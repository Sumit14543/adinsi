import { ChevronDown, Search, Check, X, RotateCcw } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import Table from '../../../../components/DeshBoardComponents/DataTable';
import { PhoneIcon, StoreIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { useNavigate } from 'react-router-dom';
import { CsGetAllDeliveryBoys } from '../../../../lib/dummyData';
import { toast } from 'sonner';

const AllPartnersComp = ({ onSelectPendingTab }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const [showAvailabilityDropdown, setShowAvailabilityDropdown] = useState(false);
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [availabilityFilter, setAvailabilityFilter] = useState('All Availability');
    const [deliveryPartners, setDeliveryPartners] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [totalResults, setTotalResults] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [isInitialLoad, setIsInitialLoad] = useState(true);

    const navigate = useNavigate();
    const rowsPerPage = 10;

    // Fetch delivery partners from API
    const fetchAllDeliveryPartners = async (page = 1) => {
        try {
            setIsLoading(true);
            const payload = {
                params: {
                    page: page,
                    length: rowsPerPage,
                    ...(searchTerm && { search: searchTerm }),
                    ...(statusFilter !== 'All Status' && { status: statusFilter }),
                    ...(availabilityFilter !== 'All Availability' && { availability: availabilityFilter })
                }
            };

            console.log("Fetching delivery partners with payload:", payload);
            const response = await CsGetAllDeliveryBoys(payload);

            if (response?.status === 200) {
                console.log("Delivery partners fetched:", response.data);

                // Handle API response structure: { page: 1, length: 1, count: 1, data: [...] }
                const partnersData = response.data.data || [];
                const total = response.data.count || 0;
                const currentPageData = response.data.page || page;
                const itemsPerPage = response.data.length || rowsPerPage;

                // Calculate total pages based on count and items per page
                const pages = Math.ceil(total / itemsPerPage);

                setDeliveryPartners(partnersData);
                setTotalResults(total);
                setTotalPages(pages);
                setCurrentPage(currentPageData);
            } else {
                throw new Error(response?.data?.message || 'Failed to fetch delivery partners');
            }
        } catch (error) {
            console.error("Error fetching delivery partners:", error);
            toast.error(error?.response?.data?.message || 'Failed to fetch delivery partners. Please try again.');
            setDeliveryPartners([]);
            setTotalResults(0);
            setTotalPages(1);
        } finally {
            setIsLoading(false);
            setIsInitialLoad(false);
        }
    };

    // Initial fetch and when filters change
    useEffect(() => {
        fetchAllDeliveryPartners(1);
    }, [searchTerm, statusFilter, availabilityFilter]);

    // Fetch when page changes
    useEffect(() => {
        if (currentPage > 1 && !isInitialLoad) {
            fetchAllDeliveryPartners(currentPage);
        }
    }, [currentPage]);

    // Handle click outside for dropdowns
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.dropdown-container')) {
                setShowStatusDropdown(false);
                setShowAvailabilityDropdown(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const handleViewDetailsClick = (row) => {
        console.log('view details', row);
        navigate('/dashboard/delivery-partners-details', { state: { data: row } });
    };

    // Helper function to get initials for avatar
    const getInitials = (name) => {
        if (!name) return '?';
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const getAmountColor = (cash) => {
        if (!cash) return { color: "text-gray-700", label: "" };
        const numericValue = typeof cash === 'string' ?
            parseInt(cash.replace(/[^0-9]/g, '')) || 0 :
            cash;

        if (numericValue > 3000) {
            return { color: "text-[#E7000B]", label: "High Risk" };
        } else if (numericValue > 1000) {
            return { color: "text-[#F54900]", label: "Warning" };
        } else {
            return { color: "text-gray-700", label: "" };
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleStatusSelect = (status) => {
        setStatusFilter(status);
        setShowStatusDropdown(false);
        setCurrentPage(1);
    };

    const handleAvailabilitySelect = (availability) => {
        setAvailabilityFilter(availability);
        setShowAvailabilityDropdown(false);
        setCurrentPage(1);
    };

    const clearFilters = () => {
        setStatusFilter('All Status');
        setAvailabilityFilter('All Availability');
        setSearchTerm('');
        setCurrentPage(1);
    };

    // Calculate stats from fetched data
    const calculateStats = () => {
        const total = totalResults;
        const active = deliveryPartners.filter(p => p.is_active === true).length;
        const inactive = deliveryPartners.filter(p => p.is_active === false).length;
        const online = deliveryPartners.filter(p => p.is_online === true).length;
        const pending = deliveryPartners.filter(p => p.is_approved === false).length;

        return [
            { id: 1, label: 'Total Partners', count: total },
            { id: 2, label: 'Active', count: active },
            { id: 3, label: 'Inactive', count: inactive },
            { id: 4, label: 'Online Now', count: online },
            { id: 5, label: 'Pending Approval', count: pending },
        ];
    };

    const partnersStatus = calculateStats();

    const getColorClass = (label) => {
        switch (label) {
            case "Total Partners":
                return 'text-gray-900';
            case "Active":
                return 'text-green-600';
            case "Inactive":
                return 'text-gray-600';
            case "Online Now":
                return 'text-blue-600';
            case "Pending Approval":
                return 'text-yellow-600';
            default:
                return 'text-gray-900';
        }
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    // Table columns - Adjusted to match API response structure
    const allPartnersColumns = [
        {
            id: 'partnerName',
            header: 'PARTNER NAME',
            accessor: 'partner_name',
            minWidth: '200px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3 pl-5",
            cellClassName: 'text-sm font-medium text-gray-900 pl-5',
            render: (row) => {
                const fullName = `${row.first_name || ''} ${row.last_name || ''}`.trim();
                return (
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                            <span className="text-xs font-medium text-gray-600">
                                {getInitials(fullName)}
                            </span>
                        </div>
                        <span className="font-medium text-gray-900">{fullName || '—'}</span>
                    </div>
                );
            }
        },

        {
            id: 'phone',
            header: 'PHONE',
            accessor: 'mobile',
            minWidth: '150px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm text-gray-600",
            render: (row) => (
                <div className="flex items-center gap-2">
                    <PhoneIcon width={14} height={14} stroke="#6B7280" />
                    <span>{row.mobile || row.phone || '—'}</span>
                </div>
            )
        },
        {
            id: 'email',
            header: 'EMAIL',
            accessor: 'email',
            minWidth: '100px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm text-gray-600 truncate",
            render: (row) => (
                <span>{row.email || '—'}</span>
            )
        },
        {
            id: 'status',
            header: 'STATUS',
            accessor: 'is_active',
            minWidth: '100px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm",
            render: (row) => {
                const status = row.is_active ? 'Active' : 'Inactive';
                const statusStyles = {
                    'Active': 'bg-[#DCFCE7] text-green-700 border border-[#0000001A]',
                    'Inactive': 'bg-gray-100 text-gray-700 border border-[#0000001A]',
                    'Suspended': 'bg-[#FFE2E2] text-[#C10007] border border-[#0000001A]',
                    'Pending Approval': 'bg-[#FFEDD4] text-[#CA3500] border border-[#0000001A]'
                };

                return (
                    <span className={`px-3 py-1.5 rounded-lg text-xs font-medium ${statusStyles[status] || 'bg-gray-100 text-gray-700'}`}>
                        {status}
                    </span>
                );
            }
        },
        {
            id: 'availability',
            header: 'AVAILABILITY',
            accessor: 'is_online',
            minWidth: '100px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm",
            render: (row) => {
                const isOnline = row.is_online === true;
                return (
                    <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                        <span className={isOnline ? 'text-green-600' : 'text-gray-500'}>
                            {isOnline ? 'Online' : 'Offline'}
                        </span>
                    </div>
                );
            }
        },
        {
            id: 'activeOrders',
            header: 'ACTIVE ORDERS',
            accessor: 'active_orders',
            minWidth: '100px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm text-gray-700",
            render: (row) => <span className="font-medium">{row.active_orders || row.activeOrders || 0}</span>
        },
        {
            id: 'cashInHand',
            header: 'CASH IN HAND',
            accessor: 'cash_in_hand',
            minWidth: '100px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm",
            render: (row) => {
                const cashAmount = row.cash_in_hand || row.cashInHand || 0;
                const formattedCash = typeof cashAmount === 'number' ? `₹${cashAmount.toLocaleString()}` : cashAmount;
                const amountInfo = getAmountColor(cashAmount);
                return (
                    <div className="flex flex-col">
                        <span className={amountInfo.color}>{formattedCash}</span>
                        {amountInfo.label && (
                            <span className={`text-xs ${amountInfo.color}`}>{amountInfo.label}</span>
                        )}
                    </div>
                );
            }
        },
        {
            id: 'action',
            header: 'ACTION',
            accessor: 'action',
            minWidth: '130px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm",
            render: (row) => (
                <button
                    onClick={() => handleViewDetailsClick(row)}
                    className="border-2 border-gray-200 hover:bg-gray-50 px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200"
                >
                    View Details
                </button>
            )
        },
    ];

    return (
        <div className="font-inter">
            {/* Stats Cards with Loading Skeleton */}
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-4'>
                {isLoading && deliveryPartners.length === 0 ? (
                    // Loading skeletons
                    [...Array(5)].map((_, index) => (
                        <div key={index} className='p-5 border border-gray-200 bg-white rounded-xl animate-pulse'>
                            <div className='h-4 bg-gray-200 rounded w-24 mb-2'></div>
                            <div className='h-8 bg-gray-200 rounded w-16'></div>
                        </div>
                    ))
                ) : (
                    partnersStatus.map((item, index) => (
                        <div 
                            key={index} 
                            onClick={() => {
                                if (item.label === 'Pending Approval' && onSelectPendingTab) {
                                    onSelectPendingTab();
                                }
                            }}
                            className={`p-5 border border-gray-200 bg-white rounded-xl transition-all ${
                                item.label === 'Pending Approval' ? 'cursor-pointer hover:border-amber-300 hover:shadow-xs' : ''
                            }`}
                        >
                            <h1 className='font-normal mb-2 text-gray-500 text-sm leading-5'>
                                {item.label}
                            </h1>
                            <h1 className={`font-bold text-3xl leading-8 ${getColorClass(item.label)}`}>
                                {item.count}
                            </h1>
                        </div>
                    ))
                )}
            </div>

            {/* Search and Filters */}
            <div className='bg-white border border-gray-200 rounded-2xl mt-6 p-3.5 flex flex-row items-center gap-3 flex-wrap relative z-30 shadow-sm'>
                {/* Search Input */}
                <div className='flex-1 relative flex items-center min-w-[260px]'>
                    <div className='absolute left-3.5 flex items-center pointer-events-none text-gray-400'>
                        <Search className="w-4 h-4" />
                    </div>
                    <input
                        type="text"
                        placeholder='Search by name, phone or store...'
                        value={searchTerm}
                        onChange={handleSearchChange}
                        disabled={isLoading}
                        className='w-full bg-gray-50/70 hover:bg-white focus:bg-white border border-gray-200 focus:border-[#00A63E] focus:ring-2 focus:ring-green-100 rounded-xl py-2.5 pl-10 pr-9 text-sm text-gray-800 placeholder:text-gray-400 transition-all outline-none'
                    />
                    {searchTerm && (
                        <button
                            type="button"
                            onClick={() => { setSearchTerm(''); setCurrentPage(1); }}
                            className='absolute right-3 text-gray-400 hover:text-gray-600 transition-colors p-0.5 rounded-full hover:bg-gray-100'
                            title="Clear search"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    )}
                </div>

                {/* Status Filter Dropdown */}
                <div className="relative dropdown-container">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowStatusDropdown(!showStatusDropdown);
                            setShowAvailabilityDropdown(false);
                        }}
                        className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all min-w-[160px] bg-white cursor-pointer ${
                            showStatusDropdown
                                ? 'border-[#00A63E] ring-2 ring-green-100 shadow-sm text-gray-900'
                                : statusFilter !== 'All Status'
                                    ? 'border-green-300 bg-green-50/40 text-green-800'
                                    : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                        <span className="truncate">{statusFilter}</span>
                        <ChevronDown
                            className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${
                                showStatusDropdown ? 'rotate-180 text-[#00A63E]' : ''
                            }`}
                        />
                    </button>

                    {showStatusDropdown && (
                        <div className='absolute top-full mt-1.5 left-0 w-52 bg-white border border-gray-100 rounded-xl shadow-xl z-50 py-1.5 ring-1 ring-black/5'>
                            {['All Status', 'Active', 'Inactive', 'Suspended', 'Pending Approval'].map((option) => {
                                const isSelected = statusFilter === option;
                                return (
                                    <button
                                        type="button"
                                        key={option}
                                        onClick={() => handleStatusSelect(option)}
                                        className={`w-full text-left px-3.5 py-2 text-sm flex items-center justify-between transition-colors ${
                                            isSelected
                                                ? 'bg-green-50 text-[#00A63E] font-medium'
                                                : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            {option === 'Active' && <span className="w-2 h-2 rounded-full bg-green-500"></span>}
                                            {option === 'Inactive' && <span className="w-2 h-2 rounded-full bg-gray-400"></span>}
                                            {option === 'Suspended' && <span className="w-2 h-2 rounded-full bg-red-500"></span>}
                                            {option === 'Pending Approval' && <span className="w-2 h-2 rounded-full bg-amber-500"></span>}
                                            {option === 'All Status' && <span className="w-2 h-2 rounded-full bg-gray-300"></span>}
                                            <span>{option}</span>
                                        </div>
                                        {isSelected && <Check className="w-4 h-4 text-[#00A63E]" />}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Availability Filter Dropdown */}
                <div className="relative dropdown-container">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowAvailabilityDropdown(!showAvailabilityDropdown);
                            setShowStatusDropdown(false);
                        }}
                        className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all min-w-[160px] bg-white cursor-pointer ${
                            showAvailabilityDropdown
                                ? 'border-[#00A63E] ring-2 ring-green-100 shadow-sm text-gray-900'
                                : availabilityFilter !== 'All Availability'
                                    ? 'border-blue-300 bg-blue-50/40 text-blue-800'
                                    : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                        <span className="truncate">{availabilityFilter}</span>
                        <ChevronDown
                            className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${
                                showAvailabilityDropdown ? 'rotate-180 text-[#00A63E]' : ''
                            }`}
                        />
                    </button>

                    {showAvailabilityDropdown && (
                        <div className='absolute top-full mt-1.5 left-0 w-48 bg-white border border-gray-100 rounded-xl shadow-xl z-50 py-1.5 ring-1 ring-black/5'>
                            {['All Availability', 'Online', 'Offline'].map((option) => {
                                const isSelected = availabilityFilter === option;
                                return (
                                    <button
                                        type="button"
                                        key={option}
                                        onClick={() => handleAvailabilitySelect(option)}
                                        className={`w-full text-left px-3.5 py-2 text-sm flex items-center justify-between transition-colors ${
                                            isSelected
                                                ? 'bg-green-50 text-[#00A63E] font-medium'
                                                : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            {option === 'Online' && <span className="w-2 h-2 rounded-full bg-green-500"></span>}
                                            {option === 'Offline' && <span className="w-2 h-2 rounded-full bg-gray-400"></span>}
                                            {option === 'All Availability' && <span className="w-2 h-2 rounded-full bg-gray-300"></span>}
                                            <span>{option}</span>
                                        </div>
                                        {isSelected && <Check className="w-4 h-4 text-[#00A63E]" />}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Clear Filters Button */}
                {(statusFilter !== 'All Status' || availabilityFilter !== 'All Availability' || searchTerm) && (
                    <button
                        onClick={clearFilters}
                        className='flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 hover:bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 transition-all'
                        disabled={isLoading}
                        title="Reset all filters"
                    >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Filters</span>
                    </button>
                )}
            </div>

            {/* Table with Loading State */}
            <div className='mt-6'>
                {deliveryPartners.length && !isLoading === 0 ? (
                    <div className='bg-white border border-gray-200 rounded-xl p-12 text-center'>
                        <p className='text-gray-500 text-lg mb-4'>No partners found matching your filters</p>
                        <button
                            onClick={clearFilters}
                            className='text-[#00A63E] hover:underline font-medium'
                        >
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <Table
                        columns={allPartnersColumns}
                        data={deliveryPartners}
                        showPagination={true}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalResults={totalResults}
                        onPageChange={handlePageChange}
                        rowsPerPage={rowsPerPage}
                        maxHeight="600px"
                        isLoading={isLoading}
                    />
                )}
            </div>
        </div>
    );
};

export default AllPartnersComp;
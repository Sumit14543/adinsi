import { ChevronDown } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import Table from '../../../../components/DeshBoardComponents/DataTable';
import { PhoneIcon, StoreIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { useNavigate } from 'react-router-dom';
import { CsGetAllDeliveryBoys } from '../../../../lib/dummyData';
import { toast } from 'sonner';

const AllPartnersComp = () => {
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
                        <div key={index} className='p-5 border border-gray-200 bg-white rounded-xl'>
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
            <div className='bg-white border border-gray-200 rounded-xl mt-6 px-4 py-3 flex flex-row items-center gap-3 flex-wrap'>
                <input
                    placeholder='Search by name, phone or store...'
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className='border border-gray-200 py-2.5 px-4 min-w-80 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent flex-1 text-sm'
                    disabled={isLoading}
                />

                {/* Status Filter Dropdown */}
                <div className="relative dropdown-container">
                    <div
                        className='border border-gray-200 rounded-lg py-2.5 px-4 flex flex-row items-center gap-6 cursor-pointer hover:bg-gray-50 min-w-40 justify-between'
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowStatusDropdown(!showStatusDropdown);
                            setShowAvailabilityDropdown(false);
                        }}
                    >
                        <span className='font-normal text-gray-700 text-sm'>
                            {statusFilter}
                        </span>
                        <ChevronDown width={16} height={16} stroke={'#9CA3AF'} className={`transition-transform duration-200 ${showStatusDropdown ? 'rotate-180' : 'rotate-0'}`} />
                    </div>

                    {showStatusDropdown && (
                        <div className='absolute top-12 left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-48 py-1'>
                            {['All Status', 'Active', 'Inactive', 'Suspended', 'Pending Approval'].map((option) => (
                                <div
                                    key={option}
                                    className={`px-4 py-2 cursor-pointer hover:bg-gray-100 text-sm ${statusFilter === option ? 'bg-gray-100 font-medium' : ''}`}
                                    onClick={() => handleStatusSelect(option)}
                                >
                                    {option}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Availability Filter Dropdown */}
                <div className="relative dropdown-container">
                    <div
                        className='border border-gray-200 rounded-lg py-2.5 px-4 flex flex-row items-center gap-6 cursor-pointer hover:bg-gray-50 min-w-40 justify-between'
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowAvailabilityDropdown(!showAvailabilityDropdown);
                            setShowStatusDropdown(false);
                        }}
                    >
                        <span className='font-normal text-gray-700 text-sm'>
                            {availabilityFilter}
                        </span>
                        <ChevronDown
                            width={16}
                            height={16}
                            stroke={'#9CA3AF'}
                            className={`transition-transform duration-200 ${showAvailabilityDropdown ? 'rotate-180' : 'rotate-0'}`}
                        />
                    </div>

                    {showAvailabilityDropdown && (
                        <div className='absolute top-12 left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-40 py-1'>
                            {['All Availability', 'Online', 'Offline'].map((option) => (
                                <div
                                    key={option}
                                    className={`px-4 py-2 cursor-pointer hover:bg-gray-100 text-sm ${availabilityFilter === option ? 'bg-gray-100 font-medium' : ''}`}
                                    onClick={() => handleAvailabilitySelect(option)}
                                >
                                    {option}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Clear Filters Button */}
                {(statusFilter !== 'All Status' || availabilityFilter !== 'All Availability' || searchTerm) && (
                    <button
                        onClick={clearFilters}
                        className='text-sm text-[#F54900] hover:text-[#d13d00] font-medium px-3 py-2'
                        disabled={isLoading}
                    >
                        Clear Filters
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
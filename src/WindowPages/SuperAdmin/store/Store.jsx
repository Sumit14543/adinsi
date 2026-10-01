import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import { CustomersIcon, CycleCountIcon, LocationIcon, MoreIcon, PhoneIcon, PlusIcon, SearchIcon, StarIcon, ViewIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { useNavigate } from 'react-router-dom';
import { GetCloudStores, UpdateCloudStoreStatus } from '../../../lib/CS_Api';
import { getApiError } from '../../../lib/error';
import { dummyStores } from '../../../lib/dummyData';
import { useAuth } from '../../../hooks/useAuth';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import SuccessfullDialog from '../../../components/DeshBoardComponents/common/SuccessfullDiloag';
import SearchDialogBox from './components/SearchDialogBox';

const Store = () => {
    const [stores, setStores] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [tableloading, setTableLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const [ShowSuccess, setShowSuccess] = useState(false);
    const abortControllerRef = useRef(null);
    const mountedRef = useRef(true);

    // Advanced filters state
    const [filters, setFilters] = useState({
        cs_code_name: '',
        cs_addr: '',
        user_name: '',
        mobile: '',
        email: '',
    });
    const [isFilterDialogOpen, setIsFilterDialogOpen] = useState(false);
    const navigate = useNavigate();
    const { user } = useAuth();
    const isOperationsManager = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(String(user?.user_type || '').toUpperCase());

    const rowsPerPage = 10;

    useEffect(() => {
        mountedRef.current = true;
        return () => { mountedRef.current = false; };
    }, []);

    // Filter helper for dummyStores
    const getFilteredDummyStores = useCallback((activeStatus, filterParams) => {
        let filtered = [...dummyStores];
        if (activeStatus === 'Active') {
            filtered = filtered.filter(s => s.is_active || s.cs_is_active || s.cs__is_active);
        } else if (activeStatus === 'Inactive') {
            filtered = filtered.filter(s => !(s.is_active || s.cs_is_active || s.cs__is_active));
        }
        if (filterParams?.cs_code_name) {
            const q = filterParams.cs_code_name.toLowerCase();
            filtered = filtered.filter(s =>
                (s.cs_name || s.cs__cs_name || '').toLowerCase().includes(q) ||
                (s.cs_code || s.cs__cs_code || '').toLowerCase().includes(q)
            );
        }
        return filtered;
    }, []);

    // Fetch stores from the API with current filters and status
    const fetchData = useCallback(async (page, activeStatus, filterParams) => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        abortControllerRef.current = new AbortController();

        setTableLoading(true);
        let isActiveParam = true;
        if (activeStatus === 'Inactive') isActiveParam = false;
        else if (activeStatus === 'All') isActiveParam = null;

        try {
            const response = await GetCloudStores({
                page,
                length: rowsPerPage,
                is_active: isActiveParam,
                cs_code_name: filterParams?.cs_code_name,
                cs_addr: filterParams?.cs_addr,
                user_name: filterParams?.user_name,
                mobile: filterParams?.mobile,
                email: filterParams?.email,
            });
            if (!mountedRef.current) return;
            const payload = response.data;
            const result = payload.data || [];
            const totalCount = payload.recordsFiltered ?? payload.recordsTotal ?? 0;

            if (result && result.length > 0) {
                setStores(result);
                setTotalResults(totalCount);
                setTotalPages(Math.ceil(totalCount / rowsPerPage) || 1);
            } else {
                const fallback = getFilteredDummyStores(activeStatus, filterParams);
                setStores(fallback);
                setTotalResults(fallback.length);
                setTotalPages(Math.ceil(fallback.length / rowsPerPage) || 1);
            }
        } catch (error) {
            if (error.name === 'AbortError' || !mountedRef.current) return;
            console.error('Failed to fetch stores:', error);
            const fallback = getFilteredDummyStores(activeStatus, filterParams);
            setStores(fallback);
            setTotalResults(fallback.length);
            setTotalPages(Math.ceil(fallback.length / rowsPerPage) || 1);
        } finally {
            if (mountedRef.current) {
                setTableLoading(false);
            }
        }
    }, [rowsPerPage, getFilteredDummyStores]);

    // Trigger fetch when page, status, or advanced filters change
    useEffect(() => {
        fetchData(currentPage, statusFilter, filters);
    }, [currentPage, statusFilter, filters, fetchData]);

    // Debounced search: update filters.cs_code_name when searchTerm changes
    useEffect(() => {
        const timer = setTimeout(() => {
            setFilters(prev => {
                if (prev.cs_code_name === searchTerm) return prev;
                return {
                    ...prev,
                    cs_code_name: searchTerm,
                };
            });
            setCurrentPage(1); // Reset to first page on search
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Handle advanced filter confirmation from dialog
    const handleFilterConfirm = (newFilters) => {
        setFilters(newFilters);
        setCurrentPage(1);
    };

    // Reset all filters and search
    const handleResetFilters = () => {
        // Clear search input
        setSearchTerm('');
        // Reset advanced filters
        setFilters({
            cs_code_name: '',
            cs_addr: '',
            user_name: '',
            mobile: '',
            email: '',
        });
        // Reset status to Active
        setStatusFilter('Active');
        // Reset page to 1
        setCurrentPage(1);
        // Close dropdown if open
        setShowStatusDropdown(false);
    };

    // Handle status filter change
    const handleStatusChange = (status) => {
        setStatusFilter(status);
        setCurrentPage(1);
        setShowStatusDropdown(false);
    };

    // Open advanced filter dialog
    const openFilterDialog = () => {
        setIsFilterDialogOpen(true);
    };

    // Status options for dropdown
    const statusOptions = ['All', 'Active', 'Inactive'];

    // Status badges configuration
    const statusbadge = [
        {
            title: 'All Stores',
            status: 'All',
            valueColor: '#166534'
        },
        {
            title: 'Active Store',
            status: 'Active',
            valueColor: '#16A34A'
        },
        {
            title: 'Inactive Store',
            status: 'Inactive',
            valueColor: '#4B5563'
        },
    ];

    // Calculate status counts based on cs__is_active
    const statusCounts = useMemo(() => {
        const counts = { Active: 0, Inactive: 0 };
        stores.forEach(store => {
            if (store.cs__is_active === true) {
                counts.Active++;
            } else {
                counts.Inactive++;
            }
        });
        return counts;
    }, [stores]);

    // Update statusbadge with actual counts
    const updatedStatusbadge = statusbadge.map(badge => ({
        ...badge,
        value: badge.status === 'Active' ? statusCounts.Active : badge.status === 'Inactive' ? statusCounts.Inactive : totalResults
    }));

    // Handle page change
    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const [togglingId, setTogglingId] = useState(null);

    const handleStatusToggle = async (row) => {
        if (!row?.cs__id) {
            toast.error('Store ID not found');
            return;
        }
        const newStatus = !row.cs__is_active;
        setTogglingId(row.cs__id);
        try {
            const response = await UpdateCloudStoreStatus(row.cs__id, { is_active: newStatus });
            const message = response.data?.message || 'Status updated successfully';
            setStores(prev => prev.map(s => s.cs__id === row.cs__id ? { ...s, cs__is_active: newStatus } : s));
            toast.success(message);
        } catch (error) {
            console.error('Failed to update store status:', error);
            toast.error(getApiError(error, 'Failed to update store status'));
        } finally {
            setTogglingId(null);
        }
    };

    // Columns definition
    const columns = [
        {
            id: 'store',
            header: 'Store',
            accessor: 'shop_no',
            cellClassName: "text-sm pl-3 font-medium text-gray-900",
            headerClassName: "flex justify-center",
            minWidth: '150px',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="font-inter font-medium text-sm text-dark leading-5">{row.cs__cs_name || row.cs_name || 'N/A'}</span>
                    <span className="font-inter font-normal text-[#7E6F67] text-[12px] leading-4">{row.cs__cs_code || row.cs_code || 'N/A'}</span>
                </div>
            )
        },
        {
            id: 'location',
            header: 'Location',
            accessor: 'city',
            cellClassName: "px-0",
            headerClassName: "flex justify-center",
            minWidth: '130px',
            render: (row) => (
                <div className='flex items-start gap-2'>
                    <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1 flex-shrink-0" />
                    <div className="flex flex-col">
                        <span className='font-inter font-normal text-sm text-[#7E6F67]'>{row.cs__cs_city || row.cs_city || 'N/A'},</span>
                        <span className="font-inter font-normal text-sm text-[#7E6F67]">{row.cs__cs_pin || row.cs_pin || 'N/A'}</span>
                    </div>
                </div>
            )
        },
        {
            id: 'contact',
            header: 'Contact',
            accessor: 'phone',
            minWidth: '180px',
            cellClassName: "",
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className="flex gap-2">
                    <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1 flex-shrink-0" />
                    <div className="flex flex-col">
                        <span className='flex items-center gap-2'>
                            <div className={`w-1.75 h-1.75 ${row?.is_mobile_verified ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>
                            <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>+91 {row.mobile || 'N/A'}</p>
                        </span>
                        <span className='flex items-center gap-2'>
                            <div className={`w-1.75 h-1.75 ${row?.is_email_verified ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>
                            <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>
                                {row.email || row.cs_email ? ((row.email || row.cs_email).length > 14 ? `${(row.email || row.cs_email).substring(0, 14)}...` : (row.email || row.cs_email)) : 'N/A'}
                            </p>
                        </span>
                    </div>
                </div>
            )
        },
        {
            id: 'order',
            header: 'Order',
            accessor: 'order',
            minWidth: '80px',
            cellClassName: "",
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className="flex justify-center">
                    <span className="font-inter font-medium text-sm text-dark">{row.order ?? row.order_count ?? 0}</span>
                </div>
            )
        },
        {
            id: 'revenue',
            header: 'Revenue',
            accessor: 'revenue',
            minWidth: '100px',
            cellClassName: "",
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className="flex justify-center">
                    <span className="font-inter font-medium text-sm text-dark">₹ {row.revenue || 0}k</span>
                </div>
            )
        },
        {
            id: 'rating',
            header: 'Rating',
            accessor: 'rating',
            minWidth: '80px',
            cellClassName: "",
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className="flex justify-center items-center gap-2">
                    <span><StarIcon stroke={'#EAB308'} /></span>
                    <span className="font-inter font-medium text-sm text-dark">{row.rating || 0}</span>
                </div>
            )
        },
        {
            id: 'radius',
            header: 'Radius',
            accessor: 'radius',
            cellClassName: "",
            headerClassName: "flex justify-center",
            minWidth: '100px',
            render: (row) => (
                <div className="flex justify-center items-center gap-2">
                    <span className="font-inter font-medium text-sm text-dark">{row.cs__cs_radius ?? row.cs_radius ?? row.radius ?? 0} km</span>
                </div>
            )
        },
        {
            id: 'manager',
            header: 'Manager',
            accessor: 'manager',
            cellClassName: "",
            headerClassName: "flex justify-center",
            minWidth: '100px',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="font-inter font-medium text-sm text-dark">
                        {row.first_name && row.last_name
                            ? `${row.first_name} ${row.last_name}`
                            : row.first_name || row.last_name || 'N/A'}
                    </span>
                    <div className='flex items-center gap-2'>
                        <span><CustomersIcon width={14} height={14} stroke={'#7E6F67'} /></span>
                        <span className="font-inter font-normal text-xs text-gray-500"> {row.facility || row.delivery_partners || 0} partners</span>
                    </div>
                </div>
            )
        },
        {
            id: 'status',
            header: 'Status',
            accessor: 'status',
            minWidth: '85px',
            headerClassName: "items-center flex justify-center",
            cellClassName: "flex items-center justify-center",
            render: (row) => {
                const isActive = row?.cs__is_active ?? row?.cs_is_active ?? row?.is_active;
                return (
                    <button
                        type="button"
                        onClick={() => !isOperationsManager && handleStatusToggle(row)}
                        disabled={isOperationsManager || togglingId === (row?.cs__id || row?.id)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            isActive ? 'bg-green' : 'bg-gray-300'
                        } ${isOperationsManager || togglingId === (row?.cs__id || row?.id) ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                        title={isOperationsManager ? (isActive ? 'Active' : 'Inactive') : (isActive ? 'Active' : 'Inactive')}
                    >
                        <span
                            className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
                                isActive ? 'translate-x-[22px]' : 'translate-x-[3px]'
                            }`}
                        />
                    </button>
                );
            }
        },
        {
            id: 'actions',
            header: 'Actions',
            accessor: 'id',
            minWidth: '80px',
            cellClassName: "flex justify-center text-center",
            headerClassName: "flex justify-center",
            render: (row) => (
                <div
                    onClick={() => navigate('/dashboard/store-details', { state: { store_id: row?.cs__id || row?.id } })}
                    className="flex gap-2 cursor-pointer"
                >
                    <button className="flex items-center justify-center p-0.5 hover:bg-gray-100 rounded-lg transition-colors">
                        <ViewIcon width={20} height={20} />
                    </button>
                </div>
            )
        }
    ];

    // Click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.status-dropdown')) {
                setShowStatusDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className='px-3 bg-gray-100 py-4 w-full'>
            {/* Header */}
            <div className='flex w-full justify-between items-center'>
                <Title title={'Stores Management'} des={'Manage all stores across the platform'} />
                {!isOperationsManager && (
                    <button
                        onClick={() => navigate('/dashboard/store-add')}
                        className="flex items-center gap-4 bg-[#12BC12] hover:bg-[#118911] px-4 py-3 rounded-2xl h-fit text-white transition-colors"
                    >
                        <PlusIcon width={20} height={20} />
                        <p className='font-inter font-medium text-[12px] leading-4'>Add New Store</p>
                    </button>
                )}
            </div>

            {/* Status badges with actual counts */}
            <div className='flex w-full mt-4 gap-3'>
                {updatedStatusbadge.map((item, index) => (
                    <div
                        key={index}
                        className='bg-light w-full gap-2 border border-bordrColor rounded-xl flex flex-col h-25 justify-center items-center p-4 cursor-pointer transition-shadow'
                        onClick={() => handleStatusChange(item.status)}
                    >
                        <p
                            className='font-inter font-bold text-3xl leading-8'
                            style={{ color: item.valueColor }}
                        >
                            {item.value}
                        </p>
                        <p className='font-inter font-normal text-sm leading-5 text-[#7E6F67]'>
                            {item.title}
                        </p>
                    </div>
                ))}
            </div>

            {/* Filter section */}
            <div className='flex gap-2 mt-4'>
                <div className='flex px-4 py-2 w-full border border-bordrColor rounded-xl bg-light items-center gap-2'>
                    <SearchIcon />
                    <input
                        placeholder='Search stores by name, code...'
                        className='font-inter font-normal text-dark text-sm placeholder:text-[#7E6F67] w-full outline-none bg-transparent'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Status Dropdown */}
                <div className="relative status-dropdown">
                    <div
                        className='flex items-center justify-between min-w-40 border border-bordrColor rounded-xl px-3 py-2 bg-white cursor-pointer hover:bg-gray-50 transition-colors'
                        onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                    >
                        <p>{statusFilter}</p>
                        <ChevronDown width={16} height={16} stroke={'#251D18'} className={`transition-transform ${showStatusDropdown ? 'rotate-180' : ''}`} />
                    </div>

                    {/* Dropdown Menu */}
                    {showStatusDropdown && (
                        <div className="absolute z-20 mt-1 w-full bg-white border border-bordrColor rounded-xl shadow-lg overflow-hidden">
                            {statusOptions.map((option) => (
                                <div
                                    key={option}
                                    className={`px-3 py-2 cursor-pointer hover:bg-gray-50 transition-colors ${statusFilter === option ? 'bg-green-50 text-green-600' : ''
                                        }`}
                                    onClick={() => handleStatusChange(option)}
                                >
                                    {option}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Filter Button */}
                <div
                    onClick={openFilterDialog}
                    className='flex items-center gap-2 border border-bordrColor rounded-xl px-3 py-2 bg-light cursor-pointer hover:bg-gray-50 transition-colors'
                >
                    <MoreIcon />
                    <h1>Filter</h1>
                </div>

                {/* Reset Button */}
                <div
                    onClick={handleResetFilters}
                    className='flex items-center gap-2 border border-bordrColor rounded-xl px-3 py-2 bg-light cursor-pointer hover:bg-gray-50 transition-colors'
                >
                    <CycleCountIcon />
                    <h1 className='font-inter text-lg text-dark font-normal'>Reset</h1>
                </div>
            </div>

            {/* Results summary */}
            {totalResults > 0 && (
                <div className="mt-2 text-sm text-gray-600">
                    Showing {((currentPage - 1) * rowsPerPage) + 1} to {Math.min(currentPage * rowsPerPage, totalResults)} of {totalResults} results
                </div>
            )}

            {/* Table */}
            <div className="mt-2 hide-scrollbar">
                {tableloading ? (
                    <Skeleton />
                ) : (
                    <DataTable
                        title="Stores Management"
                        data={stores}
                        columns={columns}
                        showPagination={true}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalResults={totalResults}
                        onPageChange={handlePageChange}
                        emptyMessage="No stores found"
                        rowsPerPage={rowsPerPage}
                        hideScrollBar={true}
                    />
                )}
            </div>

            {/* Add Store Dialog */}
            <SuccessfullDialog
                isOpen={ShowSuccess}
                onClose={() => setShowSuccess(false)}
                message={'Store Created Successfully!'}
                title={'Success'}
                type='success'
            />
            <SearchDialogBox
                isOpen={isFilterDialogOpen}
                onClose={() => setIsFilterDialogOpen(false)}
                onConfirm={handleFilterConfirm}
                initialValues={filters}
            />
        </div>
    );
};

export default Store;
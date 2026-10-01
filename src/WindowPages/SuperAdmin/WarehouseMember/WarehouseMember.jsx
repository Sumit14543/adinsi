import React, { useCallback, useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import { PlusIcon } from '../../../assets/SvgIcons/SvgIcons';
import { EmailIcon, PhoneIcon, HorizontalMoreIcon, SearchIcon, CycleCountIcon, CrossIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { GetL1Users, UpdateL1UserStatus } from '../../../lib/CS_Api';
import { getApiError } from '../../../lib/error';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';

const WarehouseMember = () => {
    const [members, setMembers] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [tableloading, setTableLoading] = useState(false);

    const [activeType, setActiveType] = useState('OPERATIONS_MANAGER');
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('Active');
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const abortControllerRef = useRef(null);
    const hasFetchedRef = useRef(false);
    const navigate = useNavigate();

    const userTypeTabs = [
        { key: 'OPERATIONS_MANAGER', label: 'Central Hub Manager' },
        { key: 'INVENTORY_MANAGER', label: 'CH-Inventory Manager' },
    ];

    const rowsPerPage = 10;

    const fetchData = useCallback(async (page, activeStatus, term, type) => {
        // Only show skeleton on the very first load; refresh silently afterwards
        const silent = hasFetchedRef.current;

        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        abortControllerRef.current = new AbortController();

        if (!silent)         setTableLoading(true);
        let isActiveParam = true;
        if (activeStatus === 'Inactive') isActiveParam = false;
        else if (activeStatus === 'All') isActiveParam = null;

        try {
            const response = await GetL1Users({
                page,
                length: rowsPerPage,
                is_active: isActiveParam,
                user_type: type,
                search: term,
            });
            const payload = response.data;
            const result = payload.data || [];
            setMembers(result);
            setTotalResults(payload.recordsFiltered ?? payload.recordsTotal ?? 0);
            setTotalPages(Math.ceil((payload.recordsFiltered ?? payload.recordsTotal ?? 0) / rowsPerPage) || 1);
        } catch (error) {
            if (error.name === 'AbortError') return;
            console.error('Failed to fetch warehouse members:', error);
            toast.error(getApiError(error, 'Failed to load warehouse members'));
            if (!silent) {
                setMembers([]);
                setTotalResults(0);
                setTotalPages(1);
            }
        } finally {
            if (!silent) setTableLoading(false);
            hasFetchedRef.current = true;
        }
    }, [rowsPerPage]);

    useEffect(() => {
        fetchData(currentPage, statusFilter, debouncedSearch, activeType);
    }, [currentPage, statusFilter, debouncedSearch, activeType, fetchData]);

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
            setCurrentPage(1); // Reset to first page on search
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Handle status filter change
    const handleStatusChange = (status) => {
        setStatusFilter(status);
        setCurrentPage(1);
        setShowStatusDropdown(false);
    };

    // Reset all filters and search
    const handleResetFilters = () => {
        setSearchTerm('');
        setStatusFilter('Active');
        setActiveType('OPERATIONS_MANAGER');
        setCurrentPage(1);
        setShowStatusDropdown(false);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const getUserTypeDisplay = (type) => {
        const map = {
            OPERATIONS_MANAGER: 'Central Hub Manager',
            INVENTORY_MANAGER: 'CH-Inventory Manager',
            STORE_ADMIN: 'Store Admin',
            SUPER_ADMIN: 'Super Admin',
            EXECUTIVE: 'Executive',
        };
        return map[type] || type || 'N/A';
    };

    const [togglingId, setTogglingId] = useState(null);

    const handleStatusToggle = async (row) => {
        if (!row?.user_id) {
            toast.error('Member ID not found');
            return;
        }
        const newStatus = !row.is_active;
        setTogglingId(row.user_id);
        try {
            const response = await UpdateL1UserStatus(row.user_id, { is_active: newStatus });
            const message = response.data?.message || 'Status updated successfully';
            setMembers(prev => prev.map(m => m.user_id === row.user_id ? { ...m, is_active: newStatus } : m));
            toast.success(message);
        } catch (error) {
            console.error('Failed to update member status:', error);
            toast.error(getApiError(error, 'Failed to update member status'));
        } finally {
            setTogglingId(null);
        }
    };

    const handleViewDetails = (memberId) => {
        console.log('Navigating with memberId:', memberId);
        navigate('/dashboard/warehouse-member-details', {
            state: { member_id: memberId }
        });
    };

    const filteredMembers = members
        .filter((m) => activeType ? m.user_type === activeType : true)
        .filter((m) => statusFilter === 'All' || m.is_active === (statusFilter === 'Active'))
        .filter((m) => {
            if (!debouncedSearch.trim()) return true;
            const q = debouncedSearch.toLowerCase();
            const name = `${m.first_name || ''} ${m.last_name || ''}`.toLowerCase();
            return (
                name.includes(q) ||
                String(m.mobile || '').includes(q) ||
                String(m.email || '').toLowerCase().includes(q) ||
                String(m.user_id ?? '').toLowerCase().includes(q)
            );
        });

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

    // Status options for dropdown
    const statusOptions = ['All', 'Active', 'Inactive'];

    const columns = [
        {
            id: 'name',
            header: 'Name',
            accessor: 'name',
            minWidth: '220px',
            headerClassName: "flex justify-center",
            cellClassName: "flex",
            render: (row) => (
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#BFE9F6] flex items-center justify-center text-sm font-semibold text-gray-700 uppercase shrink-0">
                        {row.image_urls || row.image
                            ? null
                            : `${(row.first_name || 'U')[0]}${(row.last_name || '') ? (row.last_name)[0] : ''}`}
                    </div>
                    <div className="flex flex-col min-w-0">
                        <span
                            className="font-inter font-medium text-sm text-dark leading-5 truncate"
                            title={`${row.first_name || ''} ${row.last_name || ''}`.trim()}
                        >
                            {row.first_name || ''} {row.last_name || ''}
                        </span>
                        <span className="font-inter font-normal text-[#7E6F67] text-[12px] leading-4">ID: {row.user_id}</span>
                    </div>
                </div>
            )
        },
        {
            id: 'mobile',
            header: 'Mobile',
            accessor: 'mobile',
            minWidth: '140px',
            headerClassName: "flex justify-center",
            cellClassName: "flex justify-center",
            render: (row) => (
                <div className="flex items-center justify-center gap-2">
                    <PhoneIcon width={14} height={14} stroke={'#7E6F67'} />
                    <span className="font-inter font-normal text-sm text-[#7E6F67]">{row.mobile || 'N/A'}</span>
                </div>
            )
        },
        {
            id: 'email',
            header: 'Email',
            accessor: 'email',
            minWidth: '260px',
            headerClassName: "flex justify-center",
            cellClassName: "flex",
            render: (row) => (
                <div className="flex items-center gap-2 min-w-0">
                    <EmailIcon width={14} height={14} stroke={'#7E6F67'} className="shrink-0" />
                    <span
                        className="font-inter font-normal text-sm text-[#7E6F67] truncate"
                        title={row.email || 'N/A'}
                    >
                        {row.email || 'N/A'}
                    </span>
                </div>
            )
        },
        {
            id: 'user_type',
            header: 'Role',
            accessor: 'user_type',
            minWidth: '150px',
            headerClassName: "items-center flex justify-center",
            cellClassName: "flex items-center justify-center",
            render: (row) => (
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                    {getUserTypeDisplay(row.user_type)}
                </span>
            )
        },
        {
            id: 'status',
            header: 'Status',
            accessor: 'status',
            minWidth: '85px',
            headerClassName: "items-center flex justify-center",
            cellClassName: "flex items-center justify-center",
            headerStyle: { flexGrow: 0 },
            cellStyle: { flexGrow: 0 },
            render: (row) => (
                <button
                    type="button"
                    onClick={() => handleStatusToggle(row)}
                    disabled={togglingId === row?.user_id}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        row?.is_active ? 'bg-green' : 'bg-gray-300'
                    } ${togglingId === row?.user_id ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    title={row?.is_active ? 'Active' : 'Inactive'}
                >
                    <span
                        className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
                            row?.is_active ? 'translate-x-[22px]' : 'translate-x-[3px]'
                        }`}
                    />
                </button>
            )
        },
        {
            id: 'action',
            header: 'Action',
            accessor: 'action',
            minWidth: '120px',
            headerClassName: "items-center flex justify-center",
            cellClassName: "flex justify-center",
            headerStyle: { flexGrow: 0 },
            cellStyle: { flexGrow: 0 },
            render: (row) => (
                <button
                    onClick={() => handleViewDetails(row.user_id)}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="View Details"
                >
                    <HorizontalMoreIcon width={20} height={20} stroke={'#7E6F67'} />
                </button>
            )
        },
    ];

    return (
        <div className='px-3 bg-gray-100 py-4 w-full'>
            <div className='flex w-full justify-between items-center'>
                <Title title={'Warehouse Members'} des={'Manage warehouse and L1 users'} />
                <div className='flex items-center gap-2'>
                    <div className='flex items-center gap-2 bg-light border border-bordrColor rounded-xl p-1'>
                        {userTypeTabs.map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => {
                                    setActiveType(tab.key);
                                    setCurrentPage(1);
                                }}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    activeType === tab.key
                                        ? 'bg-[#12BC12] text-white'
                                        : 'text-gray-600 hover:bg-gray-100'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={() => navigate('/dashboard/warehouse-member/add')}
                        className="flex items-center gap-2 px-4 py-2 bg-[#00A63E] text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors"
                    >
                        <PlusIcon width={16} height={16} />
                        <span>Add Member</span>
                    </button>
                </div>
            </div>

            {/* Filter section */}
            <div className='flex gap-2 mt-4'>
                <div className='flex px-4 py-2 w-full border border-bordrColor rounded-xl bg-light items-center gap-2'>
                    <SearchIcon />
                    <input
                        placeholder='Search members by name, mobile, email...'
                        className='font-inter font-normal text-dark text-sm placeholder:text-[#7E6F67] w-full outline-none bg-transparent'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchTerm && (
                        <button
                            type="button"
                            onClick={() => setSearchTerm('')}
                            className="p-0.5 rounded-full hover:bg-gray-200 transition-colors shrink-0"
                            title="Clear search"
                        >
                            <CrossIcon width={14} height={14} stroke={'#7E6F67'} />
                        </button>
                    )}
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

                {/* Reset Button */}
                <div
                    onClick={handleResetFilters}
                    className='flex items-center gap-2 border border-bordrColor rounded-xl px-3 py-2 bg-light cursor-pointer hover:bg-gray-50 transition-colors'
                >
                    <CycleCountIcon />
                    <h1 className='font-inter text-lg text-dark font-normal'>Reset</h1>
                </div>
            </div>

            <div className="mt-4">
                {tableloading ? (
                    <Skeleton />
                ) : (
                    <DataTable
                        title="Warehouse Members"
                        data={filteredMembers}
                        columns={columns}
                        showPagination={true}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalResults={totalResults}
                        onPageChange={handlePageChange}
                        isLoading={false}
                        emptyMessage="No warehouse members found"
                        rowsPerPage={rowsPerPage}
                        hideScrollBar={true}
                    />
                )}
            </div>
        </div>
    );
};

export default WarehouseMember;

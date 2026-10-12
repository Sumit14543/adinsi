import React, { useState, useMemo, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import FilterWithDropDown from '../../../../components/DeshBoardComponents/common/FilterWithDropDown'
import { ClipBoardIcon, CubeIcon, PhoneIcon, ScannerIcon2, StoreIcon } from '../../../../assets/SvgIcons/SvgIcons'
import DataTable from '../../../../components/DeshBoardComponents/DataTable'
import { ChevronDown } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '../../../../hooks/useAuth'

const EyeIcon = (props) => (
    <svg
        width={14}
        height={14}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
)

// Master picklist dataset
const initialPicklists = [
    {
        id: 1,
        order: 'ORD-2024-1234',
        picklist: 'PL-2024-001',
        store: 'Mumbai Central Store',
        storeCode: 'STR-MUM-01',
        storePhone: '+91 98765 43210',
        storeAddress: 'Unit 4, Phoenix Marketcity, Kurla, Mumbai - 400070',
        customer: {
            name: 'Rahul Sharma',
            phone: '+91 98765 43210'
        },
        items: { picked: 3, total: 3 },
        assignedTo: 'Picker 1',
        priority: 'HIGH',
        status: 'Packing',
        action: 'Pick'
    },
    {
        id: 2,
        order: 'ORD-2024-1235',
        picklist: 'PL-2024-002',
        store: 'Mumbai Central Store',
        storeCode: 'STR-MUM-01',
        storePhone: '+91 98765 43211',
        storeAddress: 'Unit 4, Phoenix Marketcity, Kurla, Mumbai - 400070',
        customer: {
            name: 'Priya Patel',
            phone: '+91 98765 43211'
        },
        items: { picked: 0, total: 2 },
        assignedTo: null,
        priority: 'EXPRESS',
        status: 'Pending',
        action: null
    },
    {
        id: 3,
        order: 'ORD-2024-1236',
        picklist: 'PL-2024-003',
        store: 'Delhi South Store',
        storeCode: 'STR-DEL-02',
        storePhone: '+91 98765 43210',
        storeAddress: 'Plot 12, Sector 18, South Delhi - 110017',
        customer: {
            name: 'Amit Kumar',
            phone: '+91 98765 43210'
        },
        items: { picked: 2, total: 2 },
        assignedTo: 'Picker 2',
        priority: 'NORMAL',
        status: 'Packed',
        action: 'Dispatch'
    },
    {
        id: 4,
        order: 'ORD-2024-1237',
        picklist: 'PL-2024-004',
        store: 'Delhi South Store',
        storeCode: 'STR-DEL-02',
        storePhone: '+91 98765 43212',
        storeAddress: 'Plot 12, Sector 18, South Delhi - 110017',
        customer: {
            name: 'Sneha Reddy',
            phone: '+91 98765 43212'
        },
        items: { picked: 1, total: 1 },
        assignedTo: 'Picker 2',
        priority: 'NORMAL',
        status: 'Packing',
        action: 'Pick'
    },
    {
        id: 5,
        order: 'ORD-2024-1238',
        picklist: 'PL-2024-005',
        store: 'Bangalore East Store',
        storeCode: 'STR-BLR-03',
        storePhone: '+91 98765 43217',
        storeAddress: 'ITPL Main Road, Whitefield, Bangalore - 560066',
        customer: {
            name: 'Rahul Sharma',
            phone: '+91 98765 43217'
        },
        items: { picked: 0, total: 2 },
        assignedTo: null,
        priority: 'EXPRESS',
        status: 'Pending',
        action: null
    },
    {
        id: 6,
        order: 'ORD-2024-1239',
        picklist: 'PL-2024-006',
        store: 'Bangalore East Store',
        storeCode: 'STR-BLR-03',
        storePhone: '+91 98765 43219',
        storeAddress: 'ITPL Main Road, Whitefield, Bangalore - 560066',
        customer: {
            name: 'Rahul Sharma',
            phone: '+91 98765 43219'
        },
        items: { picked: 1, total: 1 },
        assignedTo: 'Picker 2',
        priority: 'HIGH',
        status: 'Packed',
        action: 'Dispatch'
    },
    {
        id: 7,
        order: 'ORD-2024-1240',
        picklist: 'PL-2024-008',
        store: 'Chennai North Store',
        storeCode: 'STR-CHN-04',
        storePhone: '+91 98765 43215',
        storeAddress: '2nd Avenue, Anna Nagar, Chennai - 600040',
        customer: {
            name: 'Rahul Sharma',
            phone: '+91 98765 43215'
        },
        items: { picked: 3, total: 3 },
        assignedTo: 'Picker 2',
        priority: 'NORMAL',
        status: 'Dispatched',
        action: null
    }
];

const Picklists = ({ embedded = false }) => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const normalizedRole = String(user?.user_type || '').toUpperCase();
    const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(normalizedRole);
    const isSuperAdminOnly = Boolean(user && (normalizedRole === 'SUPER_ADMIN' || normalizedRole === 'SA'));

    // Load persisted status updates from localStorage if any
    const [picklists, setPicklists] = useState(() => {
        try {
            const saved = localStorage.getItem('ch_picklist_statuses');
            if (saved) {
                const parsed = JSON.parse(saved);
                return initialPicklists.map(item =>
                    parsed[item.order] ? { ...item, status: parsed[item.order] } : item
                );
            }
        } catch (e) {
            console.error('Error loading saved statuses', e);
        }
        return initialPicklists;
    });

    const location = useLocation();
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [activeFilter, setActiveFilter] = useState(() => {
        if (location.state?.filter === 'Packed' || location.state?.tab === 'packed') {
            return { value: 'packed', label: 'Packed' };
        }
        if (location.state?.filter === 'history' || location.state?.tab === 'packing_history') {
            return { value: 'dispatched', label: 'Dispatched' };
        }
        return { value: 'all', label: 'All Status' };
    });

    useEffect(() => {
        if (location.state?.filter === 'Packed' || location.state?.tab === 'packed') {
            setActiveFilter({ value: 'packed', label: 'Packed' });
        } else if (location.state?.filter === 'history' || location.state?.tab === 'packing_history') {
            setActiveFilter({ value: 'dispatched', label: 'Dispatched' });
        }
    }, [location.state]);
    const rowsPerPage = 10;

    // Handle interactive status update for Central Hub Admin
    const handleStatusUpdate = (orderId, newStatus) => {
        setPicklists(prev => {
            const updated = prev.map(item =>
                item.order === orderId ? { ...item, status: newStatus } : item
            );
            try {
                const statusMap = {};
                updated.forEach(item => {
                    statusMap[item.order] = item.status;
                });
                localStorage.setItem('ch_picklist_statuses', JSON.stringify(statusMap));
            } catch (e) {
                console.error('Error saving status update', e);
            }
            return updated;
        });
        toast.success(`Status for ${orderId} updated to "${newStatus}"`);
    };

    // Dynamic counts
    const counts = useMemo(() => {
        return {
            all: picklists.length,
            pending: picklists.filter(item => item.status === 'Pending').length,
            packing: picklists.filter(item => item.status === 'Packing').length,
            packed: picklists.filter(item => item.status === 'Packed').length,
            dispatched: picklists.filter(item => item.status === 'Dispatched').length,
            high: picklists.filter(item => item.priority === 'HIGH').length,
            express: picklists.filter(item => item.priority === 'EXPRESS').length,
            normal: picklists.filter(item => item.priority === 'NORMAL').length
        };
    }, [picklists]);

    const filterOptions = [
        { value: 'all', label: 'All Status', count: counts.all },
        { value: 'pending', label: 'Pending', count: counts.pending },
        { value: 'packing', label: 'Packing', count: counts.packing },
        { value: 'packed', label: 'Packed', count: counts.packed },
        { value: 'dispatched', label: 'Dispatched', count: counts.dispatched },
        { value: 'high', label: 'High Priority', count: counts.high },
        { value: 'express', label: 'Express', count: counts.express },
        { value: 'normal', label: 'Normal', count: counts.normal }
    ];

    const handleSearch = (value) => {
        setSearchTerm(value);
        setCurrentPage(1);
    };

    const handleFilterChange = (filter) => {
        setActiveFilter(filter);
        setCurrentPage(1);
    };

    // Filter data based on search and status
    const filteredData = useMemo(() => {
        return picklists.filter(item => {
            const matchesSearch = searchTerm === '' ||
                item.order.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.picklist.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.store.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (item.customer && item.customer.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (item.storeCode && item.storeCode.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (item.storePhone && item.storePhone.includes(searchTerm));

            let matchesFilter = true;
            if (activeFilter.value !== 'all') {
                switch (activeFilter.value) {
                    case 'pending':
                        matchesFilter = item.status === 'Pending';
                        break;
                    case 'packing':
                        matchesFilter = item.status === 'Packing';
                        break;
                    case 'packed':
                        matchesFilter = item.status === 'Packed';
                        break;
                    case 'dispatched':
                        matchesFilter = item.status === 'Dispatched';
                        break;
                    case 'high':
                        matchesFilter = item.priority === 'HIGH';
                        break;
                    case 'express':
                        matchesFilter = item.priority === 'EXPRESS';
                        break;
                    case 'normal':
                        matchesFilter = item.priority === 'NORMAL';
                        break;
                    default:
                        matchesFilter = true;
                }
            }

            return matchesSearch && matchesFilter;
        });
    }, [picklists, searchTerm, activeFilter]);

    const totalResults = filteredData.length;
    const totalPages = Math.ceil(totalResults / rowsPerPage) || 1;
    const paginatedData = filteredData.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Pending':
                return 'text-[#B45309] bg-[#FEF3C7] border-[#FDE68A]';
            case 'Picking':
                return 'text-[#DC2626] bg-[#FEE2E2] border-[#FECACA]';
            case 'Packing':
                return 'text-[#1447E6] bg-[#DBEAFE] border-[#BFDBFE]';
            case 'Packed':
                return 'text-[#00A63E] bg-[#E3FFF3] border-[#86EFAC]';
            case 'Dispatched':
                return 'text-[#15803D] bg-[#DCFCE7] border-[#86EFAC]';
            default:
                return 'text-gray-700 bg-gray-100 border-gray-300';
        }
    };

    // Columns: Super Admin gets original columns; Central Hub Admin gets Order ID, Store Details, No duplicate Hub, Status update
    const columns = useMemo(() => {
        if (isSuperAdminOnly) {
            // Super Admin original columns preserved
            return [
                ...(!embedded ? [{
                    header: 'CENTRAL HUB NAME',
                    accessor: 'store',
                    minWidth: '200px',
                    render: (row) => (
                        <div className="flex items-center gap-2">
                            <div className="w-12 h-12 bg-[#d8e7fb] flex justify-center items-center rounded-xl flex-shrink-0">
                                <ClipBoardIcon />
                            </div>
                            <span className="text-sm font-normal text-[#1A1C1E]">{row.store}</span>
                        </div>
                    )
                }] : []),
                {
                    header: 'PICKLIST',
                    accessor: 'picklist',
                    minWidth: '150px',
                    render: (row) => (
                        <span className="text-sm font-normal text-[#1A1C1E]">{row.picklist}</span>
                    )
                },
                {
                    header: 'ORDER',
                    accessor: 'order',
                    minWidth: '140px',
                    render: (row) => (
                        <span className="text-sm text-[#4A5565]">{row.order}</span>
                    )
                },
                {
                    header: 'CUSTOMER',
                    accessor: 'customer',
                    minWidth: '180px',
                    render: (row) => (
                        <div className="flex flex-col">
                            <span className="text-sm font-normal text-[#1A1C1E]">{row.customer?.name || row.store}</span>
                            <div className="flex items-center gap-1 text-xs text-[#5F6A7A]">
                                <PhoneIcon width={12} height={12} stroke={'#5F6A7A'} />
                                {row.customer?.phone || row.storePhone}
                            </div>
                        </div>
                    )
                },
                {
                    header: 'ITEMS',
                    accessor: 'items',
                    minWidth: '100px',
                    render: (row) => (
                        <span className={`text-sm ${row.items.picked === row.items.total ? 'text-[#00A63E]' : 'text-[#F97316]'}`}>
                            {row.items.picked}/{row.items.total} items
                        </span>
                    )
                },
                {
                    header: 'ASSIGNED TO',
                    accessor: 'assignedTo',
                    minWidth: '120px',
                    render: (row) => (
                        row.assignedTo ? (
                            <span className="text-sm text-[#1A1C1E]">{row.assignedTo}</span>
                        ) : (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toast.info(`Assign picker for ${row.order}`);
                                }}
                                className="text-sm text-[#00A63E] hover:text-green-700 font-medium cursor-pointer"
                            >
                                Assign
                            </button>
                        )
                    )
                },
                {
                    header: 'STATUS',
                    accessor: 'status',
                    minWidth: '120px',
                    render: (row) => (
                        <span className={`text-xs font-medium px-2 py-1 rounded-lg ${getStatusStyle(row.status)}`}>
                            {row.status}
                        </span>
                    )
                },
                {
                    header: 'ACTION',
                    accessor: 'action',
                    minWidth: '170px',
                    render: (row) => (
                        <div className="flex items-center gap-2">
                            {row.action && (
                                <button
                                    onClick={(e) => { e.stopPropagation(); }}
                                    className="text-xs text-dark flex items-center gap-1.5 font-medium border border-[#eeebe8] px-2.5 py-1.5 rounded-lg hover:bg-green-50 transition-colors"
                                >
                                    {row.action.toLowerCase() === 'pick' ? (
                                        <ScannerIcon2 width={14} height={14} stroke={'#000'} />
                                    ) : (
                                        <CubeIcon width={14} height={14} stroke={'#000'} />
                                    )}
                                    {row.action}
                                </button>
                            )}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    navigate('/dashboard/picklist-details', {
                                        state: { picklist: row, from: '/dashboard/picklist-packing' }
                                    });
                                }}
                                className="text-xs text-[#00A63E] bg-[#E3FFF3] border border-[#00A63E]/20 flex items-center gap-1.5 font-medium px-2.5 py-1.5 rounded-lg hover:bg-[#00A63E] hover:text-white transition-colors cursor-pointer"
                            >
                                <EyeIcon width={14} height={14} />
                                View
                            </button>
                        </div>
                    )
                }
            ];
        }

        // Central Hub Admin view (Active for Central Hub Admin / Operations Manager)
        return [
            {
                header: 'ORDER ID',
                accessor: 'order',
                minWidth: '180px',
                render: (row) => (
                    <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 bg-[#d8e7fb] flex justify-center items-center rounded-xl flex-shrink-0">
                            <ClipBoardIcon width={18} height={18} stroke={'#155DFC'} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold text-[#1A1C1E]">{row.order}</span>
                            <span className="text-xs text-[#5F6A7A]">Picklist Order</span>
                        </div>
                    </div>
                )
            },
            {
                header: 'STORE DETAILS',
                accessor: 'store',
                minWidth: '220px',
                render: (row) => (
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-green-50 border border-green-200 flex items-center justify-center flex-shrink-0">
                            <StoreIcon width={16} height={16} stroke={'#00A63E'} />
                        </div>
                        <div className="flex flex-col min-w-0">
                            <span className="text-sm font-semibold text-[#1A1C1E] truncate">{row.store}</span>
                            <div className="flex items-center gap-1.5 text-xs text-[#5F6A7A]">
                                <span className="font-mono">{row.storeCode}</span>
                                <span>•</span>
                                <div className="flex items-center gap-1">
                                    <PhoneIcon width={11} height={11} stroke={'#5F6A7A'} />
                                    <span>{row.storePhone}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            },
            {
                header: 'ITEMS',
                accessor: 'items',
                minWidth: '110px',
                render: (row) => (
                    <span className={`text-sm font-semibold ${row.items.picked === row.items.total ? 'text-[#00A63E]' : 'text-[#F97316]'}`}>
                        {row.items.picked}/{row.items.total} items
                    </span>
                )
            },
            {
                header: 'ASSIGNED TO',
                accessor: 'assignedTo',
                minWidth: '130px',
                render: (row) => (
                    row.assignedTo ? (
                        <span className="text-sm text-[#1A1C1E] font-medium">{row.assignedTo}</span>
                    ) : (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                toast.info(`Assign picker for ${row.order}`);
                            }}
                            className="text-sm text-[#00A63E] hover:text-green-700 font-medium cursor-pointer"
                        >
                            Assign Picker
                        </button>
                    )
                )
            },
            {
                header: 'STATUS',
                accessor: 'status',
                minWidth: '160px',
                render: (row) => (
                    <div
                        className="relative inline-block"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <select
                            value={row.status}
                            onChange={(e) => handleStatusUpdate(row.order, e.target.value)}
                            className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border appearance-none pr-7 cursor-pointer transition-colors outline-none focus:ring-2 focus:ring-[#00A63E]/30 ${getStatusStyle(row.status)}`}
                            title="Click to update status"
                        >
                            <option value="Pending" className="text-dark bg-white font-normal">Pending</option>
                            <option value="Picking" className="text-dark bg-white font-normal">Picking</option>
                            <option value="Packing" className="text-dark bg-white font-normal">Packing</option>
                            <option value="Packed" className="text-dark bg-white font-normal">Packed</option>
                            <option value="Dispatched" className="text-dark bg-white font-normal">Dispatched</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-current opacity-70">
                            <ChevronDown width={12} height={12} />
                        </div>
                    </div>
                )
            },
            {
                header: 'ACTION',
                accessor: 'action',
                minWidth: '170px',
                render: (row) => (
                    <div className="flex items-center gap-2">
                        {row.action && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (row.action.toLowerCase() === 'pick') {
                                        handleStatusUpdate(row.order, 'Picking');
                                    } else if (row.action.toLowerCase() === 'dispatch') {
                                        handleStatusUpdate(row.order, 'Dispatched');
                                    }
                                }}
                                className="text-xs text-dark flex items-center gap-1.5 font-medium border border-[#eeebe8] px-2.5 py-1.5 rounded-lg hover:bg-green-50 transition-colors cursor-pointer"
                            >
                                {row.action.toLowerCase() === 'pick' ? (
                                    <ScannerIcon2 width={14} height={14} stroke={'#000'} />
                                ) : (
                                    <CubeIcon width={14} height={14} stroke={'#000'} />
                                )}
                                {row.action}
                            </button>
                        )}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate('/dashboard/picklist-details', {
                                    state: { picklist: row, from: '/dashboard/picklist-packing' }
                                });
                            }}
                            className="text-xs text-[#00A63E] bg-[#E3FFF3] border border-[#00A63E]/20 flex items-center gap-1.5 font-medium px-2.5 py-1.5 rounded-lg hover:bg-[#00A63E] hover:text-white transition-colors cursor-pointer"
                            title="View Picklist Details"
                        >
                            <EyeIcon width={14} height={14} />
                            View
                        </button>
                    </div>
                )
            }
        ];
    }, [isSuperAdminOnly, navigate]);

    return (
        <div className="w-full h-full mt-4">
            {/* FilterWithDropDown Component */}
            <FilterWithDropDown
                onSearch={handleSearch}
                onFilterChange={handleFilterChange}
                filters={filterOptions}
                searchPlaceholder={isSuperAdminOnly ? "Search by picklist, order, or customer..." : "Search by Order ID, Store Name, or Store Code..."}
                showSearch={true}
                showFilterCount={true}
                className="mb-4"
            />

            {/* Data Table */}
            <div className="mt-4">
                <DataTable
                    data={paginatedData}
                    columns={columns}
                    showPagination={true}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalResults={totalResults}
                    onPageChange={setCurrentPage}
                    rowsPerPage={rowsPerPage}
                    maxHeight="calc(100vh - 350px)"
                    emptyMessage="No picklists found"
                    onRowClick={(row) =>
                        navigate('/dashboard/picklist-details', {
                            state: { picklist: row, from: '/dashboard/picklist-packing' }
                        })
                    }
                />
            </div>
        </div>
    );
};

export default Picklists;
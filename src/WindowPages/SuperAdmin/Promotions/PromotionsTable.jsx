// PromoCodesTable.jsx
import React, { useState, useEffect } from 'react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, MoreVertical, Eye, Edit, Trash2 } from 'lucide-react'; // added icons
import { toast } from 'sonner';
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2';
import { useNavigate } from 'react-router-dom';

const PromoCodesTable = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [codesData, setCodesData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('All Types');
    const [openMenuId, setOpenMenuId] = useState(null); // track which dropdown is open
    const rowsPerPage = 10;
    const navigate = useNavigate();

    // Data from the image
    const initialCodesData = [
        {
            id: 1,
            name: 'New User Welcome',
            code: 'WELCOME56',
            type: '% Off',
            value: '50% (max $100)',
            minOrder: '$299',
            usage: { used: 456, limit: 1000 },
            duration: { start: '2024-01-01', end: '2024-12-31' },
            status: 'Active',
            active: true
        },
        {
            id: 2,
            name: 'Weekend Special',
            code: 'WEEKEND25',
            type: '% Off',
            value: '25% (max $150)',
            minOrder: '$499',
            usage: { used: 234, limit: 500 },
            duration: { start: '2024-06-01', end: '2024-06-30' },
            status: 'Active',
            active: true
        },
        {
            id: 3,
            name: 'Flat $100 Off',
            code: 'FLAT100',
            type: 'Flat Off',
            value: '$100',
            minOrder: '$599',
            usage: { used: 1890, limit: 2000 },
            duration: { start: '2024-01-15', end: '2024-03-15' },
            status: 'Expired',
            active: false
        },
        {
            id: 4,
            name: 'Buy 1 Get 1 Dairy',
            code: 'BOGODAIRY',
            type: 'BOGO',
            value: '$0',
            minOrder: '$0',
            usage: { used: 0, limit: 300 },
            duration: { start: '2024-07-01', end: '2024-07-31' },
            status: 'Scheduled',
            active: true
        },
        {
            id: 5,
            name: 'Free Delivery',
            code: 'FREEDEL',
            type: 'Freebie',
            value: '$40',
            minOrder: '$399',
            usage: { used: 89, limit: 1000 },
            duration: { start: '2024-06-15', end: '2024-06-25' },
            status: 'Active',
            active: true
        }
    ];

    useEffect(() => {
        setCodesData(initialCodesData);
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (openMenuId && !event.target.closest('.menu-container')) {
                setOpenMenuId(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [openMenuId]);

    const toggleStatus = (id) => {
        setCodesData(prev =>
            prev.map(item => {
                if (item.id === id) {
                    const newStatus = item.status === 'Active' ? 'Inactive' : 'Active';
                    return { ...item, status: newStatus, active: newStatus === 'Active' };
                }
                return item;
            })
        );
    };

    const handleEdit = (code) => {
        toast.info(`Editing ${code.name}`);
    };

    const handleView = (code) => {
        navigate('/dashboard/promotions-details')
        
    };

    const handleDelete = (code) => {
        toast.error(`Deleting ${code.name}`);
        // optionally add actual delete logic here
    };

    // Unique types for filter
    const uniqueTypes = ['All Types', ...new Set(codesData.map(item => item.type))];

    // Filter logic (by name or code)
    const filteredData = codesData.filter(item => {
        const matchesSearch = searchTerm === '' ||
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.code.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = typeFilter === 'All Types' || item.type === typeFilter;
        return matchesSearch && matchesType;
    });

    // Helper: format date range
    const formatDateRange = (duration) => {
        return `${duration.start} → ${duration.end}`;
    };

    // Badge for type
    const getTypeBadge = (type) => {
        const baseClasses = 'px-3 py-1 text-xs font-semibold rounded-full border';
        switch (type) {
            case '% Off': return <span className={`${baseClasses} bg-blue-50 text-blue-700 border-blue-200`}>% Off</span>;
            case 'Flat Off': return <span className={`${baseClasses} bg-green-50 text-green-700 border-green-200`}>Flat Off</span>;
            case 'BOGO': return <span className={`${baseClasses} bg-purple-50 text-purple-700 border-purple-200`}>BOGO</span>;
            case 'Freebie': return <span className={`${baseClasses} bg-orange-50 text-orange-700 border-orange-200`}>Freebie</span>;
            default: return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>{type}</span>;
        }
    };

    // Badge for status
    const getStatusBadge = (status) => {
        const baseClasses = 'px-3 py-1 text-xs font-semibold text-center inline-flex rounded-full border';
        switch (status) {
            case 'Active': return <div className={`${baseClasses} bg-green-50 text-green-700 border-green-200`}>Active</div>;
            case 'Expired': return <span className={`${baseClasses} bg-[#F3F4F6] text-dark border-gray-200`}>Expired</span>;
            case 'Scheduled': return <span className={`${baseClasses} bg-[#d7e8ff] text-[#1E40AF] border-blue-300`}>Scheduled</span>;
            default: return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>{status}</span>;
        }
    };

    // Columns definition
    const columns = [
        {
            header: 'NAME',
            accessor: 'name',
            minWidth: '180px',
            headerClassName: 'pl-4',
            cellClassName: 'pl-4 font-medium text-gray-900',
            render: row => <span className="text-sm font-inter font-normal">{row.name}</span>
        },
        {
            header: 'CODE',
            accessor: 'code',
            minWidth: '120px',
            cellClassName: 'text-gray-600',
            render: row => <span className="text-sm border rounded-full px-3 py-1 border-bordrColor font-space-mono">{row.code}</span>
        },
        {
            header: 'TYPE',
            accessor: 'type',
            minWidth: '100px',
            render: row => getTypeBadge(row.type)
        },
        {
            header: 'VALUE',
            accessor: 'value',
            minWidth: '100px',
            render: row => <span className="text-sm font-normal">{row.value}</span>
        },
        {
            header: 'MIN ORDER',
            accessor: 'minOrder',
            minWidth: '100px',
            render: row => <span className="text-sm">{row.minOrder}</span>
        },
        {
            header: 'USAGE',
            accessor: 'usage',
            minWidth: '10px',
            headerClassName: 'flex justify-center',
            cellClassName: 'text-center',
            render: row => (
                <span className="text-sm font-normal">
                    {row.usage.used} / {row.usage.limit}
                </span>
            )
        },
        {
            header: 'DURATION',
            accessor: 'duration',
            minWidth: '180px',
            render: row => <span className="text-xs">{formatDateRange(row.duration)}</span>
        },
        {
            header: 'STATUS',
            accessor: 'status',
            minWidth: '10px',
            headerClassName: 'flex justify-center',
            cellClassName: 'flex justify-center items-center',
            render: row => getStatusBadge(row.status)
        },
        {
            header: 'ACTIVE',
            accessor: 'active',
            minWidth: '10px',
            headerClassName: 'flex justify-center',
            cellClassName: 'flex justify-center',
            render: row => (
                <label className="relative inline-flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={row.active}
                        onChange={() => {
                            toggleStatus(row.id);
                            toast.info(`${!row.active ? 'Enabled' : 'Disabled'} ${row.name}`);
                        }}
                    />
                   
                    <div className={`
    w-11 h-6 rounded-full relative
    peer-checked:after:translate-x-5 
    after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-0.5
    after:bg-white after:border-gray-300 after:border after:rounded-full
    after:h-5 after:w-5 after:transition-all
    ${row.active ? 'bg-[#00C900]' : 'bg-gray-200'}
`} />
                </label>
            )
        },
        {
            header: 'ACTIONS',
            accessor: 'actions',
            minWidth: '80px',
            headerClassName: 'flex justify-center',
            cellClassName: 'flex justify-start items-start',
            render: row => (
                <div className="relative menu-container"> {/* container for outside-click detection */}
                    <button
                        onClick={() => setOpenMenuId(openMenuId === row.id ? null : row.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <MoreVertical size={18} className='rotate-90' />
                    </button>
                    {openMenuId === row.id && (
                        <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-1">
                            <button
                                onClick={() => {
                                    handleView(row);
                                    setOpenMenuId(null);
                                }}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                            >
                                <Eye size={16} /> View
                            </button>
                            <button
                                onClick={() => {
                                    handleEdit(row);
                                    setOpenMenuId(null);
                                }}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                            >
                                <Edit size={16} /> Edit
                            </button>
                            <button
                                onClick={() => {
                                    handleDelete(row);
                                    setOpenMenuId(null);
                                }}
                                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                            >
                                <Trash2 size={16} /> Delete
                            </button>
                        </div>
                    )}
                </div>
            )
        }
    ];

    // Pagination
    const currentData = filteredData.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    if (isLoading) return <Skeleton2 />;

    return (
        <div className="w-full">
            {/* Search & Filter */}
            <div className="bg-white border border-gray-200 rounded-2xl mt-4 p-4 flex items-center gap-3">
                <div className="flex-1 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white">
                    <SearchIcon width={16} height={16} stroke="#99A1AF" />
                    <input
                        type="text"
                        placeholder="Search by name or code..."
                        className="w-full outline-none bg-transparent text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="relative min-w-40">
                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer w-full"
                    >
                        {uniqueTypes.map((type, idx) => (
                            <option key={idx} value={type}>{type}</option>
                        ))}
                    </select>
                    <ChevronDown
                        width={16}
                        height={16}
                        stroke="#000"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="mt-4 w-full overflow-x-auto">
                <DataTable
                    data={currentData}
                    columns={columns}
                    showPagination
                    currentPage={currentPage}
                    totalPages={Math.ceil(filteredData.length / rowsPerPage)}
                    totalResults={filteredData.length}
                    rowsPerPage={rowsPerPage}
                    maxHeight="600px"
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    );
};

export default PromoCodesTable;
// BundlesTable.jsx
import React, { useState, useEffect } from 'react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { SearchIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, MoreVertical, Eye, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2';
import { useNavigate } from 'react-router-dom';

const BundlesTable = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [bundlesData, setBundlesData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [openMenuId, setOpenMenuId] = useState(null);
    const rowsPerPage = 10;
    const navigate = useNavigate();

    // Data from the image
    const initialBundlesData = [
        {
            id: 1,
            name: 'Breakfast Essentials',
            products: ['2x Milk 1L', '1x Bread', '1x Eggs (6)'],
            originalPrice: '£320',
            bundlePrice: '£249',
            savings: '£71',
            sold: 1245,
            validTill: '2024-12-31',
            status: 'Active',
            active: true
        },
        {
            id: 2,
            name: 'Weekly Veggie Box',
            products: ['1x Tomatoes 1kg', '1x Onions 1kg', '1x Carrots 500g'],
            originalPrice: '£180',
            bundlePrice: '£129',
            savings: '£51',
            sold: 2340,
            validTill: '2024-12-31',
            status: 'Active',
            active: true
        },
        {
            id: 3,
            name: 'Party Snack Pack',
            products: ['2x Chips Large', '2x Soft Drinks 2L', '1x Cookies'],
            originalPrice: '£450',
            bundlePrice: '£349',
            savings: '£101',
            sold: 567,
            validTill: '2024-06-30',
            status: 'Inactive',
            active: false
        },
        {
            id: 4,
            name: 'Healthy Start Kit',
            products: ['1x Oats 500g', '1x Honey 250g', '1x Almonds 200g', '1x Green Tea'],
            originalPrice: '£720',
            bundlePrice: '£549',
            savings: '£171',
            sold: 890,
            validTill: '2024-12-31',
            status: 'Active',
            active: true
        }
    ];

    useEffect(() => {
        setBundlesData(initialBundlesData);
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
        setBundlesData(prev =>
            prev.map(item => {
                if (item.id === id) {
                    const newStatus = item.status === 'Active' ? 'Inactive' : 'Active';
                    return { ...item, status: newStatus, active: newStatus === 'Active' };
                }
                return item;
            })
        );
    };

    const handleEdit = (bundle) => {
        toast.info(`Editing ${bundle.name}`);
    };

    const handleView = (bundle) => {
        toast.info(`Viewing ${bundle.name}`);
         navigate('/dashboard/promotions-bundle-details')
    };

    const handleDelete = (bundle) => {
        toast.error(`Deleting ${bundle.name}`);
    };

    // Unique statuses for filter
    const uniqueStatuses = ['All Status', 'Active', 'Inactive'];

    // Filter logic (by name only)
    const filteredData = bundlesData.filter(item => {
        const matchesSearch = searchTerm === '' ||
            item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All Status' || item.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    // Format sold number with commas
    const formatNumber = (num) => {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    // Badge for status
    const getStatusBadge = (status) => {
        const baseClasses = 'px-3 py-1 text-xs font-semibold text-center inline-flex rounded-full border';
        switch (status) {
            case 'Active':
                return <span className={`${baseClasses} bg-green-50 text-green-700 border-green-200`}>Active</span>;
            case 'Inactive':
                return <span className={`${baseClasses} bg-gray-100 text-gray-800 border-gray-200`}>Inactive</span>;
            default:
                return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>{status}</span>;
        }
    };

    // Columns definition
    const columns = [
        {
            header: 'BUNDLE NAME',
            accessor: 'name',
            minWidth: '100px',
            headerClassName: 'pl-4',
            cellClassName: 'pl-4 font-medium text-gray-900',
            render: row => <span className="text-sm font-inter font-normal">{row.name}</span>
        },
        {
            header: 'PRODUCTS',
            accessor: 'products',
            minWidth: '150px',
            // No cellClassName to avoid flex conflicts
            render: row => (
                <div className="flex flex-wrap gap-1">
                    {row.products.map((product, idx) => (
                        <span key={idx} className="border border-bordrColor px-3 py-1 rounded-full text-[10px] text-gray-600">
                            {product}
                        </span>
                    ))}
                </div>
            )
        },
        {
            header: 'ORIGINAL PRICE',
            accessor: 'originalPrice',
            minWidth: '100px',
            render: row => <span className="text-sm font-normal text-[#7E6F67] line-through ">{row.originalPrice}</span>
        },
        {
            header: 'BUNDLE PRICE',
            accessor: 'bundlePrice',
            minWidth: '100px',
            render: row => <span className="text-sm font-normal text-[#B84F0A]">{row.bundlePrice}</span>
        },
        {
            header: 'SAVINGS',
            accessor: 'savings',
            minWidth: '10px',
            cellClassName:"",
            render: row => <span className="text-sm font-normal bg-green-100 px-3 py-1 rounded-full  text-green-600">{row.savings}</span>
        },
        {
            header: 'SOLD',
            accessor: 'sold',
            minWidth: '100px',
            headerClassName: 'flex justify-center',
            cellClassName: 'text-center',
            render: row => <span className="text-sm font-inter font-normal">{formatNumber(row.sold)}</span>
        },
        {
            header: 'VALID TILL',
            accessor: 'validTill',
            minWidth: '10px',
            render: row => <span className="text-xs text-[#7E6F67]">{row.validTill}</span>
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
            minWidth: '10px',
            headerClassName: 'flex justify-center',
            cellClassName: 'flex justify-center items-center',
            render: row => (
                <div className="relative menu-container">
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
                        placeholder="Search by bundle name..."
                        className="w-full outline-none bg-transparent text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="relative min-w-40">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer w-full"
                    >
                        {uniqueStatuses.map((status, idx) => (
                            <option key={idx} value={status}>{status}</option>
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
            <div className="mt-4 w-full  overflow-x-auto">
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

export default BundlesTable;
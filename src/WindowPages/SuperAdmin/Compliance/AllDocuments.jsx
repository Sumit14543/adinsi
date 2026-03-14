// AllDocuments.jsx
import React, { useState, useEffect } from 'react'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { SearchIcon, EditIcon, DownloadIcon, DusterbeenIcon, CheckCircleIcon, CrossCeircleIcon, AlertIcon, ClockIcon, StoreIcon } from '../../../assets/SvgIcons/SvgIcons'
import { ChevronDown, Eye, MoreHorizontal } from 'lucide-react'
import { toast } from 'sonner'
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2'
import { useNavigate } from 'react-router-dom'

const AllDocuments = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [documentsData, setDocumentsData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [storeFilter, setStoreFilter] = useState('All Stores');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [openDropdownId, setOpenDropdownId] = useState(null);
    const rowsPerPage = 10;
    const navigate = useNavigate();

    // Document data based on the image
    const initialDocumentsData = [
        {
            id: 1,
            store: 'Koramangala Store',
            documentType: 'GST Certificate',
            documentNumber: '29AABCU9603R1ZM',
            issueDate: '2023-04-01',
            expiryDate: '2099-12-31',
            status: 'Valid',
            statusType: 'valid'
        },
        {
            id: 2,
            store: 'Koramangala Store',
            documentType: 'FSSAI License',
            documentNumber: '11521999000123',
            issueDate: '2023-06-15',
            expiryDate: '2099-12-31',
            status: 'Expired',
            statusType: 'expired'
        },
        {
            id: 3,
            store: 'Koramangala Store',
            documentType: 'Trade License',
            documentNumber: 'TL/BLR/2023/12345',
            issueDate: '2024-01-01',
            expiryDate: '2099-12-31',
            status: 'Valid',
            statusType: 'valid'
        },
        {
            id: 4,
            store: 'Koramangala Store',
            documentType: 'GST Certificate',
            documentNumber: '29AABCU9603R2ZN',
            issueDate: '2024-01-20',
            expiryDate: '2099-12-31',
            status: 'Valid',
            statusType: 'valid'
        },
        {
            id: 5,
            store: 'Koramangala Store',
            documentType: 'FSSAI License',
            documentNumber: '29AABCU9603R1ZM',
            issueDate: '2024-01-20',
            expiryDate: '2099-12-31',
            status: 'Valid',
            statusType: 'valid'
        },
        {
            id: 6,
            store: 'Koramangala Store',
            documentType: 'Fire Safety',
            documentNumber: '29AABCU9603R1ZM',
            issueDate: '2024-01-20',
            expiryDate: '2099-12-31',
            status: 'Expiring Soon',
            statusType: 'warning'
        },
        {
            id: 7,
            store: 'Koramangala Store',
            documentType: 'Health Permit',
            documentNumber: '29AABCU9603R1ZM',
            issueDate: '2024-01-20',
            expiryDate: '2099-12-31',
            status: 'Valid',
            statusType: 'valid'
        },
        {
            id: 8,
            store: 'Whitefield Store',
            documentType: 'FSSAI License',
            documentNumber: 'NOT PROVIDED',
            issueDate: '-',
            expiryDate: '-',
            status: 'Pending',
            statusType: 'pending'
        }
    ];

    // Initialize state with data
    useEffect(() => {
        setDocumentsData(initialDocumentsData);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (openDropdownId && !event.target.closest('.dropdown-container')) {
                setOpenDropdownId(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [openDropdownId]);

    // Function to handle document actions
    const handleViewDetails = (document) => {
        toast.info(`Viewing details for ${document.documentType}`);
        navigate('/dashboard/compliance-view-details')
        setOpenDropdownId(null);
    };

    const handleEdit = (document) => {
        toast.info(`Editing ${document.documentType}`);
        setOpenDropdownId(null);
    };

    const handleDownload = (document) => {
        toast.success(`Downloading ${document.documentType}`);
        setOpenDropdownId(null);
    };

    const handleDelete = (document) => {
        toast.error(`Deleting ${document.documentType}`);
        setOpenDropdownId(null);
    };

    const handleMoreActions = (documentId) => {
        setOpenDropdownId(openDropdownId === documentId ? null : documentId);
    };

    // Get document type badge
    const getDocumentTypeBadge = (type) => {
        switch (type) {
            case 'GST Certificate':
                return <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-[#E0F2FE] text-[#0369A1] border border-[#b7e2f9]">GST Certificate</span>;
            case 'FSSAI License':
                return <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-[#DCFCE7] text-[#15803D] border border-[#BBF7D0]">FSSAI License</span>;
            case 'Trade License':
                return <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-[#F3E8FF] text-[#7E22CE] border border-[#E9D5FF]">Trade License</span>;
            case 'Fire Safety':
                return <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-[#FFEDD5] text-[#C2410C] border border-[#FED7AA]">Fire Safety</span>;
            case 'Health Permit':
                return <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-[#CCFBF1] text-[#0F766E] border border-[#99F6E4]">Health Permit</span>;
            default:
                return <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-gray-100 text-gray-800 border border-gray-200">{type}</span>;
        }
    };

    // Get unique stores for filter
    const uniqueStores = ['All Stores', ...new Set(documentsData.map(item => item.store))];

    // Get unique statuses for filter
    const uniqueStatuses = ['All Status', ...new Set(documentsData.map(item => item.status))];

    // Filter documents based on search, store, and status
    const filteredDocumentsData = documentsData.filter(item => {
        const matchesSearch = searchTerm === '' ||
            item.documentType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.documentNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.store?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStore = storeFilter === 'All Stores' || item.store === storeFilter;
        const matchesStatus = statusFilter === 'All Status' || item.status === statusFilter;

        return matchesSearch && matchesStore && matchesStatus;
    });

    // Get status badge
    const getStatusBadge = (status, statusType) => {
        switch (statusType) {
            case 'valid':
                return <span className="px-3 flex items-center gap-2 py-1.5 text-xs font-medium rounded-full bg-green-50 text-green-700 border border-green-200">
                    <CheckCircleIcon width={16} height={16} stroke={'#15803D'} />
                    Valid</span>;
            case 'expired':
                return <span className="px-3 py-1.5 flex items-center gap-2 text-xs font-medium rounded-full bg-red-50 text-red-700 border border-red-200">
                    <CrossCeircleIcon width={16} height={16} stroke={'#B91C1C'} />
                    Expired</span>;
            case 'warning':
                return <span className="px-3 py-1.5 flex items-center gap-2 text-xs font-medium rounded-full bg-yellow-50 text-yellow-700 border border-yellow-200">
                    <AlertIcon width={16} height={16} stroke={'#A16207'} />
                    Expiring Soon</span>;
            case 'pending':
                return <span className="px-3 py-1.5 text-xs flex items-center gap-2 font-medium rounded-full bg-[#F3F4F6] text-[#374151] border border-gray-200">
                    <ClockIcon width={16} height={16} stroke={'#374151'} />
                    Pending</span>;
            default:
                return <span className="px-3 py-1.5 flex items-center gap-2 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                    <CheckCircleIcon width={16} height={16} stroke={'#15803D'} />
                    {status}</span>;
        }
    };

    // Define columns based on the image
    const columns = [
        {
            header: 'STORE',
            accessor: 'store',
            minWidth: '200px',
            headerClassName: "flex justify-left pl-5",
            cellClassName: "pl-4 font-medium text-gray-900",
            render: (row) => (
                <div className="text-sm flex items-center gap-3 font-inter font-medium text-gray-900">
                    <div className='w-10 h-10 flex justify-center items-center rounded-full bg-[#E5F2E5]'>
                        <StoreIcon width={18} height={18} stroke={'#10A610'} />
                    </div>
                    <span className="font-medium">{row.store}</span>
                </div>
            )
        },
        {
            header: 'DOCUMENT TYPE',
            accessor: 'documentType',
            minWidth: '160px',
            headerClassName: "flex justify-start",
            cellClassName: "text-gray-900",
            render: (row) => getDocumentTypeBadge(row.documentType)
        },
        {
            header: 'DOCUMENT NUMBER',
            accessor: 'documentNumber',
            minWidth: '180px',
            headerClassName: "flex justify-start",
            cellClassName: "text-gray-600 font-mono text-sm",
            render: (row) => (
                <span className={`text-sm ${row.documentNumber === 'NOT PROVIDED' ? 'text-gray-400 italic' : 'font-mono font-medium'}`}>
                    {row.documentNumber}
                </span>
            )
        },
        {
            header: 'ISSUE DATE',
            accessor: 'issueDate',
            minWidth: '120px',
            headerClassName: "flex justify-start",
            cellClassName: "text-gray-600",
            render: (row) => (
                <span className="text-sm font-inter font-normal">{row.issueDate}</span>
            )
        },
        {
            header: 'EXPIRY DATE',
            accessor: 'expiryDate',
            minWidth: '120px',
            headerClassName: "flex justify-start",
            cellClassName: "text-gray-600",
            render: (row) => (
                <span className="text-sm font-inter font-normal">{row.expiryDate}</span>
            )
        },
        {
            header: 'STATUS',
            accessor: 'status',
            minWidth: '140px',
            headerClassName: "flex justify-center",
            cellClassName: "flex justify-center items-center",
            render: (row) => getStatusBadge(row.status, row.statusType)
        },
        {
            header: 'ACTIONS',
            accessor: 'actions',
            minWidth: '100px',
            headerClassName: "flex justify-center",
            cellClassName: "flex justify-center items-center",
            render: (row) => (
                <div className="flex items-center justify-center">
                    {/* More Actions Dropdown */}
                    <div className="relative dropdown-container">
                        <button
                            onClick={() => handleMoreActions(row.id)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
                            title="More actions"
                        >
                            <MoreHorizontal size={18} color="#4B5563" />
                        </button>

                        {/* Dropdown Menu */}
                        {openDropdownId === row.id && (
                            <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                                <button
                                    onClick={() => handleViewDetails(row)}
                                    className="w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                                >
                                    <Eye width={18} height={18} stroke="#4B5563" />
                                    <span>View Details</span>
                                </button>
                                <button
                                    onClick={() => handleEdit(row)}
                                    className="w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                                >
                                    <EditIcon width={18} height={18} fill="#4B5563" />
                                    <span>Edit Document</span>
                                </button>
                                <button
                                    onClick={() => handleDownload(row)}
                                    className="w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                                >
                                    <DownloadIcon width={18} height={18} stroke="#4B5563" />
                                    <span>Download</span>
                                </button>
                                <div className="border-t border-gray-100 my-1"></div>
                                <button
                                    onClick={() => handleDelete(row)}
                                    className="w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3"
                                >
                                    <DusterbeenIcon width={18} height={18} stroke="#EF4444" />
                                    <span>Delete</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )
        }
    ];

    // Get current page data
    const getCurrentPageData = () => {
        const startIndex = (currentPage - 1) * rowsPerPage;
        const endIndex = startIndex + rowsPerPage;
        return filteredDocumentsData.slice(startIndex, endIndex);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
        setOpenDropdownId(null); // Close any open dropdown when changing page
    };

    // Reset to first page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, storeFilter, statusFilter]);

    // Show skeleton loader while loading
    if (isLoading) {
        return <Skeleton2 />;
    }

    return (
        <div className="w-full">
            {/* Search and Filter Bar */}
            <div className='bg-white border border-gray-200 rounded-2xl mt-4 p-4 flex items-center gap-3 flex-wrap'>
                <div className='flex-1 min-w-63 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white'>
                    <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                    <input
                        type='text'
                        placeholder='Search by store or document number...'
                        className='w-full outline-none bg-transparent text-sm'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="relative min-w-44">
                    <select
                        value={storeFilter}
                        onChange={(e) => setStoreFilter(e.target.value)}
                        className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer w-full"
                    >
                        {uniqueStores.map((store, index) => (
                            <option key={index} value={store}>{store}</option>
                        ))}
                    </select>
                    <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>

                <div className="relative min-w-44">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer w-full"
                    >
                        {uniqueStatuses.map((status, index) => (
                            <option key={index} value={status}>{status}</option>
                        ))}
                    </select>
                    <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>
            </div>

            {/* Documents Table */}
            <div className='mt-4 w-full overflow-x-auto'>
                <DataTable
                    data={getCurrentPageData()}
                    columns={columns}
                    showPagination={true}
                    currentPage={currentPage}
                    totalPages={Math.ceil(filteredDocumentsData.length / rowsPerPage)}
                    totalResults={filteredDocumentsData.length}
                    rowsPerPage={rowsPerPage}
                    maxHeight="600px"
                    onPageChange={handlePageChange}
                />
            </div>
        </div>
    );
};

export default AllDocuments;
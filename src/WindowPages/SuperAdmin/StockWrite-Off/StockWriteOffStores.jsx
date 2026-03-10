import React, { useState, useEffect } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { PlusIcon, SearchIcon, EditIcon, ViewIcon, AlertIcon } from '../../../assets/SvgIcons/SvgIcons'
import { ChevronDown } from 'lucide-react'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { useNavigate } from 'react-router-dom'
import AddUser from '../../StoreAdmin/UserManagement/AddUser'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
// import AddUser from '../UserManagement/AddUser'

const StockWriteOffStores = () => {
    // State management
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [writeOffData, setWriteOffData] = useState([]);
    const [totalResults, setTotalResults] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [reasonFilter, setReasonFilter] = useState('All Reason');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [isAddUserOpen, setIsAddUserOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [dialogMode, setDialogMode] = useState('add'); // 'add' or 'edit'

    const navigate = useNavigate();

    // Mock data matching the reference image
    const mockWriteOffData = [
        {
            id: 'WO001',
            date: '10 Feb 2026',
            reason: 'Damaged',
            items: 2,
            totalQty: 2,
            valueLost: 500,
            createdBy: '10 Feb 2026',
            status: 'Approved'
        },
        {
            id: 'WO002',
            date: '08 Feb 2026',
            reason: 'Expired',
            items: 3,
            totalQty: 8,
            valueLost: 420,
            createdBy: '08 Feb 2026',
            status: 'Approved'
        },
        {
            id: 'WO003',
            date: '08 Feb 2026',
            reason: 'Damaged',
            items: 2,
            totalQty: 5,
            valueLost: 250,
            createdBy: '08 Feb 2026',
            status: 'Pending'
        },
        {
            id: 'WO004',
            date: '08 Feb 2026',
            reason: 'Lost',
            items: 4,
            totalQty: 3,
            valueLost: 180,
            createdBy: '08 Feb 2026',
            status: 'Approved'
        },
        {
            id: 'WO005',
            date: '08 Feb 2026',
            reason: 'Quality Issue',
            items: 6,
            totalQty: 12,
            valueLost: 680,
            createdBy: '08 Feb 2026',
            status: 'Pending'
        },
        {
            id: 'WO006',
            date: '08 Feb 2026',
            reason: 'Lost',
            items: 2,
            totalQty: 14,
            valueLost: 580,
            createdBy: '08 Feb 2026',
            status: 'Rejected'
        },
        {
            id: 'WO007',
            date: '08 Feb 2026',
            reason: 'Damaged',
            items: 7,
            totalQty: 10,
            valueLost: 250,
            createdBy: '08 Feb 2026',
            status: 'Approved'
        },
        {
            id: 'WO008',
            date: '08 Feb 2026',
            reason: 'Quality Issue',
            items: 3,
            totalQty: 12,
            valueLost: 450,
            createdBy: '08 Feb 2026',
            status: 'Approved'
        },
    ];

    const badge = [
        {
            title: "Total Write-Offs",
            value: 8,
        },
        {
            title: "Pending",
            value: 2,
        },
        {
            title: "Approved",
            value: 5,
        },
        {
            title: "Rejected",
            value: 1,
        },
        {
            title: "Total Value Lost",
            value: 3310,
        },
    ];

    const fetchWriteOffs = async () => {
        setLoading(true);
        try {
            // Simulate API call
            setTimeout(() => {
                setWriteOffData(mockWriteOffData);
                setTotalResults(mockWriteOffData.length);
                setTotalPages(Math.ceil(mockWriteOffData.length / 10));
                setLoading(false);
            }, 500);
        } catch (error) {
            console.error('Error fetching write-offs:', error);
            setWriteOffData(mockWriteOffData);
            setTotalResults(mockWriteOffData.length);
            setLoading(false);
        }
    };

    // Fetch write-offs data
    useEffect(() => {
        fetchWriteOffs();
    }, [currentPage]);

    const getValueColor = (title) => {
        switch (title) {
            case "Total Write-Offs":
                return "text-dark";
            case "Pending":
                return "text-[#F54900]";
            case "Approved":
                return "text-[#00A63E]";
            case "Rejected":
                return "text-[#E7000B]";
            case "Total Value Lost":
                return "text-[#9810FA]";
            default:
                return 'text-dark';
        }
    };

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'approved':
                return 'text-[#008236] bg-[#DCFCE7]';
            case 'pending':
                return 'text-[#CA3500] bg-[#FFEDD4]';
            case 'rejected':
                return 'text-[#C10007] bg-[#FFE2E2]';
            default:
                return 'text-[#364153] bg-[#F3F4F6]';
        }
    };

    const getReasonColor = (reason) => {
        switch (reason?.toLowerCase()) {
            case 'damaged':
                return 'text-[#B91C1C] bg-[#FEE2E2]';
            case 'expired':
                return 'text-[#854D0E] bg-[#FEF9C3]';
            case 'lost':
                return 'text-[#6B21A8] bg-[#F3E8FF]';
            case 'quality issue':
                return 'text-[#1E40AF] bg-[#DBEAFE]';
            default:
                return 'text-[#364153] bg-[#F3F4F6]';
        }
    };

    const handleViewDetails = (row) => {
        console.log('View details:', row);
        navigate('/dashboard/stock-writeoff-details', { state: { writeOff: row } });
    };

    const handleAddWriteOff = () => {
        navigate('/dashboard/stock-writeoff-create')
    };

    const handleCloseDialog = () => {
        setIsAddUserOpen(false);
        setSelectedUser(null);
    };

    // Filter write-offs based on search and filters
    const filteredWriteOffs = writeOffData.filter(item => {
        const matchesSearch = searchTerm === '' ||
            item.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.reason?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesReason = reasonFilter === 'All Reason' || item.reason === reasonFilter;
        const matchesStatus = statusFilter === 'All Status' || item.status === statusFilter;

        return matchesSearch && matchesReason && matchesStatus;
    });

    const capitalizeFirstLetter = (str) => {
        if (!str) return str;
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }

    // Define columns configuration matching the reference image
    const columns = [
        {
            id: 'writeOffId',
            header: 'WRITE-OFF ID',
            accessor: 'id',
            headerClassName: "text-left pl-4 ",
            cellClassName: 'text-sm font-medium text-gray-900 pl-4',
            minWidth: '150px',
            render: (row) => (
                <div className=' flex items-center gap-3'>

                    <div className='w-10 h-10 rounded-lg bg-[#FFE2E2] flex justify-center items-center'>
                        <AlertIcon width={20} height={20} stroke={'#E7000B'} />
                    </div>
                    <span className="font-medium text-gray-900">{row.id}</span>
                </div>

            )
        },
        {
            id: 'date',
            header: 'DATE',
            accessor: 'date',
            headerClassName: "text-center",
            cellClassName: 'text-sm ',
            minWidth: '100px',
            render: (row) => (

                <span>{row.date}</span>
            )
        },
        {
            id: 'reason',
            header: 'REASON',
            accessor: 'reason',
            headerClassName: "text-left ",
            cellClassName: 'text-xs',
            minWidth: '120px',
            render: (row) => (
                <span className={`px-4 py-2 rounded-lg text-xs font-medium bg-[#FFF7ED] text-[#CA3500] border border-bordrColor`}>
                    {row.reason}
                </span>
            )
        },
        {
            id: 'items',
            header: 'ITEMS',
            accessor: 'items',
            headerClassName: "text-left ",
            cellClassName: 'text-[16px] ',
            minWidth: '80px',
            render: (row) => (
                <span>{row.items}</span>
            )
        },
        {
            id: 'totalQty',
            header: 'TOTAL QTY',
            accessor: 'totalQty',
            headerClassName: "text-left",
            cellClassName: 'text-[16px] ',
            minWidth: '90px',
            render: (row) => (
                <span>{row.totalQty}</span>
            )
        },
        {
            id: 'valueLost',
            header: 'VALUE LOST',
            accessor: 'valueLost',
            headerClassName: "text-left",

            cellClassName: 'text-[16px] text-[#E7000B]',
            minWidth: '100px',
            render: (row) => (
                <span>₹{row.valueLost}</span>
            )
        },
        {
            id: 'createdBy',
            header: 'CREATED BY',
            accessor: 'createdBy',
            headerClassName: "text-center flex justify-center",
            cellClassName: 'text-sm text-center',
            minWidth: '100px',
            render: (row) => (
                <span>{row.createdBy}</span>
            )
        },
        {
            id: 'status',
            header: 'STATUS',
            accessor: 'status',
            headerClassName: "text-center flex justify-center",

            cellClassName: 'text-center',
            minWidth: '100px',
            render: (row) => (
                <span className={`px-4 py-2 rounded-lg text-xs font-medium ${getStatusColor(row.status)}`}>
                    {row.status}
                </span>
            )
        },
        {
            id: 'action',
            header: 'ACTION',
            headerClassName: "text-center flex justify-center",
            accessor: 'action',
            minWidth: '120px',
            render: (row) => {
                return (
                    <button
                        className="text-dark border border-bordrColor px-4 py-1.5 rounded-lg font-inter font-normal text-sm hover:bg-gray-50 transition-colors flex items-center gap-1"
                        onClick={() => handleViewDetails(row)}
                    >
                        View Details
                    </button>
                );
            }
        }
    ];

    const paginatedData = filteredWriteOffs.slice(
        (currentPage - 1) * 10,
        currentPage * 10
    );

    // Get unique reasons and statuses for filters
    const uniqueReasons = ['All Reason', ...new Set(writeOffData.map(item => item.reason))];
    const uniqueStatuses = ['All Status', ...new Set(writeOffData.map(item => item.status))];

    return (
        <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar bg-gray-50'>
            {/* Header  */}
            <div className='flex items-center justify-between '>
                <div className='flex items-center gap-3'>
                    <BackButton/>
                    <Title title={'Koramangala Store'} des={'Manage damaged, expired, or lost inventory'} />
                </div>
              
            </div>

            {/* status cards */}
            <div className='grid grid-cols-5 gap-4 mt-4'>
                {badge.map((item, index) => (
                    <div key={index} className='bg-white flex flex-col justify-between px-5 py-4 gap-2 w-full border-2 rounded-2xl border-gray-100 '>
                        <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
                        <p className={`font-bold text-2xl leading-8 ${getValueColor(item.title)}`}>
                            {item.title === 'Total Value Lost' ? `₹${item.value.toLocaleString()}` : item.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* filters */}
            <div className='bg-white border border-gray-200 rounded-2xl mt-4 p-4 flex items-center gap-3 '>
                <div className='flex-1 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white'>
                    <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                    <input
                        type='text'
                        placeholder='Search by Write-Off ID or Reason...'
                        className='w-full outline-none bg-transparent text-sm'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="relative">
                    <select
                        value={reasonFilter}
                        onChange={(e) => setReasonFilter(e.target.value)}
                        className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer min-w-40"
                    >
                        {uniqueReasons.map((reason, index) => (
                            <option key={index} value={reason}>{reason}</option>
                        ))}
                    </select>
                    <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>

                <div className="relative">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer min-w-40"
                    >
                        {uniqueStatuses.map((status, index) => (
                            <option key={index} value={status}>{status}</option>
                        ))}
                    </select>
                    <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>
            </div>

            {/* Table */}
            <div className='mt-4 '>
                <DataTable
                    data={paginatedData}
                    columns={columns}
                    showPagination={true}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalResults={totalResults}
                    onPageChange={(page) => setCurrentPage(page)}
                    isLoading={loading}
                    emptyMessage="No write-offs found"
                    rowsPerPage={10}
                    maxHeight="600px"
                    hideScrollBar={false}
                />
            </div>

            {/* Add/Edit Write-Off Dialog */}
            <AddUser
                isOpen={isAddUserOpen}
                onClose={handleCloseDialog}
                user={selectedUser}
                mode={dialogMode}
            />
        </div>
    );
};

export default StockWriteOffStores;
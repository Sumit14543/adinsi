// WalletRulesTable.jsx
import React, { useState, useEffect } from 'react'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons'
import { ChevronDown } from 'lucide-react'
import { toast } from 'sonner'
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2'

const WalletRulesTable = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [rulesData, setRulesData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('All Types');
    const rowsPerPage = 10;

    // Sample data based on the image
    const initialRulesData = [
        {
            id: 1,
            ruleName: 'Order Cashback',
            type: 'CASHBACK',
            value: '5% (max ₹50)',
            minOrder: '₹299',
            expiry: '30 days',
            used: 15420,
            totalCredited: 1245,
            status: 'Active',
            active: true
        },
        {
            id: 2,
            ruleName: 'Referral Bonus',
            type: 'REFERRAL',
            value: '₹100',
            minOrder: '₹299',
            expiry: '60 days',
            used: 2340,
            totalCredited: 2340,
            status: 'Active',
            active: true
        },
        {
            id: 3,
            ruleName: 'Welcome Bonus',
            type: 'SIGNUP',
            value: '₹50',
            minOrder: '-',
            expiry: '7 days',
            used: 8900,
            totalCredited: 1250,
            status: 'Active',
            active: true
        },
        {
            id: 4,
            ruleName: 'Loyalty Reward',
            type: 'LOYALTY',
            value: '₹200',
            minOrder: '-',
            expiry: '90 days',
            used: 1250,
            totalCredited: 567,
            status: 'Active',
            active: true
        },
        {
            id: 5,
            ruleName: 'Wallet Topup Bonus',
            type: 'TOPUP',
            value: '10% (max ₹100)',
            minOrder: '-',
            expiry: '365 days',
            used: 890,
            totalCredited: 567,
            status: 'Inactive',
            active: false
        },
        {
            id: 6,
            ruleName: 'Welcome Bonus',
            type: 'SIGNUP',
            value: '₹50',
            minOrder: '-',
            expiry: '7 days',
            used: 8900,
            totalCredited: 567,
            status: 'Inactive',
            active: false
        }
    ];

    // Initialize state with data
    useEffect(() => {
        setRulesData(initialRulesData);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    // Function to toggle rule status
    const toggleRuleStatus = (ruleId) => {
        setRulesData(prevData =>
            prevData.map(rule => {
                if (rule.id === ruleId) {
                    const newStatus = rule.status === 'Active' ? 'Inactive' : 'Active';
                    return {
                        ...rule,
                        status: newStatus,
                        active: newStatus === 'Active'
                    };
                }
                return rule;
            })
        );
    };

    // Function to edit rule
    const handleEditRule = (rule) => {
        toast.info(`Editing ${rule.ruleName}`);
        // Navigate to edit page or open modal
    };

    // Get unique types for filter
    const uniqueTypes = ['All Types', ...new Set(rulesData.map(item => item.type))];

    // Filter rules based on search and type
    const filteredRulesData = rulesData.filter(item => {
        const matchesSearch = searchTerm === '' ||
            item.ruleName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.type?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesType = typeFilter === 'All Types' || item.type === typeFilter;

        return matchesSearch && matchesType;
    });

    // Format number with commas
    const formatNumber = (num) => {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    // Get type badge color
    const getTypeBadge = (type) => {
        switch (type) {
            case 'CASHBACK':
                return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 border border-blue-200">CASHBACK</span>;
            case 'REFERRAL':
                return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-50 text-green-700 border border-green-200">REFERRAL</span>;
            case 'SIGNUP':
                return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-50 text-purple-700 border border-purple-200">SIGNUP</span>;
            case 'LOYALTY':
                return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-orange-50 text-orange-700 border border-orange-200">LOYALTY</span>;
            case 'TOPUP':
                return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-pink-50 text-pink-700 border border-pink-200">TOPUP</span>;
            default:
                return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">{type}</span>;
        }
    };

    // Get status badge
    const getStatusBadge = (status) => {
        switch (status) {
            case 'Active':
                return <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-green-50 text-green-700 border border-green-200">Active</span>;
            case 'Inactive':
                return <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-gray-50 text-gray-600 border border-gray-200">Inactive</span>;
            default:
                return <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-gray-100 text-gray-800">{status}</span>;
        }
    };

    // Define columns based on the image
    const columns = [
        {
            header: 'RULE NAME',
            accessor: 'ruleName',
            minWidth: '180px',
                        headerClassName: "flex justify-left pl-5",

            cellClassName: "pl-4 font-medium text-gray-900",
            render: (row) => (
                <span className="text-sm font-inter font-medium text-gray-900">{row.ruleName}</span>
            )
        },
        {
            header: 'TYPE',
            accessor: 'type',
            minWidth: '120px',
            headerClassName: "flex justify-start",


            cellClassName: "",
            render: (row) => getTypeBadge(row.type)
        },
        {
            header: 'VALUE',
            accessor: 'value',
            minWidth: '130px',
            headerClassName: "flex justify-start",


            cellClassName: "text-gray-900",
            render: (row) => (
                <span className="text-sm font-medium text-gray-900">{row.value}</span>
            )
        },
        {
            header: 'MIN ORDER',
            accessor: 'minOrder',
            minWidth: '100px',
            headerClassName: "flex justify-start",


            cellClassName: "text-gray-600",
            render: (row) => (
                <span className="text-sm">{row.minOrder}</span>
            )
        },
        {
            header: 'EXPIRY',
            accessor: 'expiry',
            minWidth: '100px',
            headerClassName: "flex justify-start",
            cellClassName: "text-gray-600 text-left",
            render: (row) => (
                <span className="text-sm">{row.expiry}</span>
            )
        },
        {
            header: 'USED',
            accessor: 'used',
            minWidth: '100px',
            headerClassName: "flex justify-center",

            cellClassName: "text-gray-900 text-center font-medium",
            render: (row) => (
                <span className="text-sm font-medium">{formatNumber(row.used)}</span>
            )
        },
        {
            header: 'TOTAL CREDITED',
            accessor: 'totalCredited',
            minWidth: '130px',
            headerClassName: "flex justify-center",

            cellClassName: "text-gray-900 text-center font-medium",
            render: (row) => (
                <span className="text-sm font-medium">{formatNumber(row.totalCredited)}</span>
            )
        },
        {
            header: 'STATUS',
            accessor: 'status',
            minWidth: '100px',
            headerClassName: "flex justify-center",

            cellClassName: "flex justify-center items-center",
            render: (row) => getStatusBadge(row.status)
        },
        {
            header: 'ACTIVE',
            accessor: 'active',
            minWidth: '100px',
            headerClassName: "flex justify-center",

            cellClassName: "flex justify-center items-center",
            render: (row) => (
                <div className="flex items-center justify-center">
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={row.active}
                            onChange={() => {
                                toggleRuleStatus(row.id);
                                toast.info(`${!row.active ? 'Enabled' : 'Disabled'} ${row.ruleName} rule`, {
                                    duration: 2000,
                                });
                            }}
                        />
                        <div className={`
                            w-11 h-6 rounded-full 
                            peer-checked:after:translate-x-5 
                            after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                            after:bg-white after:border-gray-300 after:border after:rounded-full
                            after:h-5 after:w-5 after:transition-all
                            ${row.active
                                ? 'bg-[#00C900] after:translate-x-5'
                                : 'bg-gray-200 after:translate-x-0'
                            }
                        `}></div>
                    </label>
                </div>
            )
        },
        {
            header: 'ACTIONS',
            accessor: 'actions',
            minWidth: '80px',
            headerClassName: "flex justify-center",
            cellClassName: "flex justify-center items-center",
            render: (row) => (
                <button
                    onClick={() => handleEditRule(row)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                    <EditIcon width={18} height={18} fill="#4B5563" />
                </button>
            )
        }
    ];

    // Get current page data
    const getCurrentPageData = () => {
        const startIndex = (currentPage - 1) * rowsPerPage;
        const endIndex = startIndex + rowsPerPage;
        return filteredRulesData.slice(startIndex, endIndex);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    // Show skeleton loader while loading
    if (isLoading) {
        return <Skeleton2 />;
    }

    return (
        <div className="w-full">
            {/* Search and Filter Bar */}
            <div className='bg-white border border-gray-200 rounded-2xl mt-4 p-4 flex items-center gap-3'>
                <div className='flex-1 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white'>
                    <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                    <input
                        type='text'
                        placeholder='Search rules...'
                        className='w-full outline-none bg-transparent text-sm'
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
                        {uniqueTypes.map((type, index) => (
                            <option key={index} value={type}>{type}</option>
                        ))}
                    </select>
                    <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>
            </div>

            {/* Rules Table */}
            <div className='mt-4 w-full overflow-x-auto'>
                <DataTable
                    data={getCurrentPageData()}
                    columns={columns}
                    showPagination={true}
                    currentPage={currentPage}
                    totalPages={Math.ceil(filteredRulesData.length / rowsPerPage)}
                    totalResults={filteredRulesData.length}
                    rowsPerPage={rowsPerPage}
                    maxHeight="600px"
                    onPageChange={handlePageChange}
                />
            </div>
        </div>
    );
};

export default WalletRulesTable;
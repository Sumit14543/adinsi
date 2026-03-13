import React, { useEffect, useState } from 'react'
import { NotificationIcon, AlertIcon, BellIcon2, WarningIcon, GrowIcon, SearchIcon, StoreIcon } from '../../../assets/SvgIcons/SvgIcons'
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2';
import { Eye, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const StoreCompliance = () => {
    const [loading, setLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')
    const [filterType, setFilterType] = useState('All Types')
    const rowsPerPage = 4; // Since we only have 4 stores
    const navigate = useNavigate();

    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        // Cleanup function to prevent memory leaks
        return () => clearTimeout(timer);
    }, []);

    // Store compliance data from the image
    const stores = [
        {
            id: 1,
            name: 'Koramangala Store',
            location: 'Koramangala 4th Block',
            totalDocs: 5,
            valid: 3,
            expiring: 1,
            expired: 1,
            complianceScore: 70,
        },
        {
            id: 2,
            name: 'Indiranagar Store',
            location: '100 Feet Road',
            totalDocs: 5,
            valid: 4,
            expiring: 1,
            expired: 0,
            complianceScore: 90,
        },
        {
            id: 3,
            name: 'HSR Layout Store',
            location: 'Sector 2',
            totalDocs: 5,
            valid: 5,
            expiring: 0,
            expired: 0,
            complianceScore: 100,
        },
        {
            id: 4,
            name: 'Whitefield Store',
            location: 'ITPL Main Road',
            totalDocs: 5,
            valid: 2,
            expiring: 0,
            expired: 1,
            complianceScore: 50,
        }
    ];

    // Get badge styles for document counts
    const getValidBadge = (count) => {
        return (
            <div className='flex justify-center'>
                <span className='px-3 py-1.5 text-xs font-medium rounded-full bg-green-50 text-green-700 border border-green-200'>
                    {count}
                </span>
            </div>
        );
    };

    const getExpiringBadge = (count) => {
        return (
            <div className='flex justify-center'>
                <span className='px-3 py-1.5 text-xs font-medium rounded-full bg-yellow-50 text-yellow-700 border border-yellow-200'>
                    {count}
                </span>
            </div>
        );
    };

    const getExpiredBadge = (count) => {
        return (
            <div className='flex justify-center'>
                <span className='px-3 py-1.5 text-xs font-medium rounded-full bg-red-50 text-red-700 border border-red-200'>
                    {count}
                </span>
            </div>
        );
    };

    // Get progress bar color based on score
    const getProgressBarColor = (score) => {
        if (score >= 80) return 'bg-green-500';
        if (score >= 60) return 'bg-orange-500';
        return 'bg-red-500';
    };

    // Get progress bar background color
    const getProgressBarBg = (score) => {
        if (score >= 80) return 'bg-green-100';
        if (score >= 60) return 'bg-orange-100';
        return 'bg-red-100';
    };

    // Filter stores based on search and type filter
    const filteredStores = stores.filter(store => {
        // Search filter
        const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             store.location.toLowerCase().includes(searchTerm.toLowerCase());
        
        // Type filter
        let matchesType = true;
        if (filterType === 'Valid') {
            matchesType = store.valid > 0;
        } else if (filterType === 'Expiring') {
            matchesType = store.expiring > 0;
        } else if (filterType === 'Expired') {
            matchesType = store.expired > 0;
        }
        
        return matchesSearch && matchesType;
    });

    // Get unique filter options
    const filterOptions = ['All Types', 'Valid', 'Expiring', 'Expired'];

    const handleViewDocs = ()=>{
        navigate('/dashboard/compliance-store-comliance')
    }

    // Define columns for DataTable
    const columns = [
        {
            header: 'STORE',
            accessor: 'name',
            minWidth: '180px',
            headerClassName: "flex justify-left pl-4",
            cellClassName: "pl-4 font-medium text-gray-900",
            render: (row) => (
                <span className='font-medium text-dark flex items-center gap-2 truncate'>
                    <StoreIcon width={20} height={20} stroke={'#B45309'}/>
                    {row.name}</span>
            )
        },
        {
            header: 'LOCATION',
            accessor: 'location',
            minWidth: '180px',
            headerClassName: "flex justify-start",
            cellClassName: "text-gray-600",
            render: (row) => (
                <span className='text-gray-600'>{row.location}</span>
            )
        },
        {
            header: 'TOTAL DOCS',
            accessor: 'totalDocs',
            minWidth: '100px',
            headerClassName: "flex justify-center",
            cellClassName: "text-center",
            render: (row) => (
                <span className='font-medium'>{row.totalDocs}</span>
            )
        },
        {
            header: 'VALID',
            accessor: 'valid',
            minWidth: '80px',
            headerClassName: "flex justify-center",
            cellClassName: "text-center",
            render: (row) => getValidBadge(row.valid)
        },
        {
            header: 'EXPIRING',
            accessor: 'expiring',
            minWidth: '90px',
            headerClassName: "flex justify-center",
            cellClassName: "text-center",
            render: (row) => getExpiringBadge(row.expiring)
        },
        {
            header: 'EXPIRED',
            accessor: 'expired',
            minWidth: '80px',
            headerClassName: "flex justify-center",
            cellClassName: "text-center",
            render: (row) => getExpiredBadge(row.expired)
        },
        {
            header: 'COMPLIANCE SCORE',
            accessor: 'complianceScore',
            minWidth: '180px',
            headerClassName: "flex justify-center",
            cellClassName: "flex justify-center items-center px-4",
            render: (row) => {
                const score = row.complianceScore;
                const progressColor = getProgressBarColor(score);
                const progressBg = getProgressBarBg(score);
                
                return (
                    <div className='flex items-center gap-3 w-full'>
                        <div className='flex-1 h-2 rounded-full overflow-hidden bg-gray-100'>
                            <div 
                                className={`h-full rounded-full ${progressColor}`} 
                                style={{ width: `${score}%` }}
                            />
                        </div>
                        <span className='text-sm font-medium text-gray-700 min-w-[40px]'>
                            {score}%
                        </span>
                    </div>
                );
            }
        },
        {
            header: 'ACTIONS',
            accessor: 'actions',
            minWidth: '120px',
            headerClassName: "flex justify-center",
            cellClassName: "flex justify-center items-center",
            render: (row) => (
                <div className='flex justify-center'>
                    <button onClick={()=>handleViewDocs()} className='flex items-center gap-1 text-dark border px-3 py-2 rounded-lg border-bordrColor'>
                        
                        <span className='text-sm'>View Docs</span>
                    </button>
                </div>
            )
        }
    ];

    // Reset to first page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, filterType]);

    if (loading) {
        return (
            <Skeleton2 />
        )
    }

    return (
        <div className="w-full">
            {/* Search and Filter Bar - Styled exactly like AllDocuments */}
            <div className='bg-white border border-gray-200 rounded-2xl mt-4 p-4 flex items-center gap-3 flex-wrap'>
                {/* Search Input */}
                <div className='flex-1 min-w-[250px] px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white'>
                    <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                    <input
                        type='text'
                        placeholder='Search by store or document number...'
                        className='w-full outline-none bg-transparent text-sm'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Filter Dropdown */}
                <div className="relative min-w-44">
                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer w-full"
                    >
                        {filterOptions.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                        ))}
                    </select>
                    <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>
            </div>

            {/* Data Table */}
            <div className='mt-4 w-full overflow-x-auto'>
                <DataTable
                    data={filteredStores}
                    columns={columns}
                    showPagination={true}
                    currentPage={currentPage}
                    totalPages={Math.ceil(filteredStores.length / rowsPerPage)}
                    totalResults={filteredStores.length}
                    onPageChange={setCurrentPage}
                    rowsPerPage={rowsPerPage}
                    emptyMessage="No stores found matching your criteria"
                    maxHeight="400px"
                    hideScrollBar={true}
                />
            </div>
        </div>
    );
};

export default StoreCompliance;
import React, { useState, useEffect, useMemo } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import { ClockIcon, CustomersIcon, LocationIcon, MoreIcon, Optionicon, PhoneIcon, PlusIcon, SearchIcon, StarIcon, VirticalDotesIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import AddStoreDialog from '../../../components/DeshBoardComponents/common/AddStoreDialog';
import { useNavigate } from 'react-router-dom';
import { getAllStores } from '../../../lib/api';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import SuccessfullDialog from '../../../components/DeshBoardComponents/common/SuccessfullDiloag';

const Store = () => {
    const [stores, setStores] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const [ShowSuccess, setShowSuccess] = useState(false);
    const navigate = useNavigate();

    // State for Add Store Modal
    const [isAddStoreModalOpen, setIsAddStoreModalOpen] = useState(false);

    const rowsPerPage = 10;

    const fetchData = async (page = currentPage) => {
        try {
            setLoading(true);
            const result = await getAllStores(page, rowsPerPage);
            console.log('API Response:', result);

            if (result?.status === 200) {
                toast.success('Stores fetched successfully');
                
                // Update based on your API response structure
                // Assuming the API returns { count: total, results: data[], next: url, previous: url }
                setStores(result?.data?.results || result?.data?.data || []);
                setTotalResults(result?.data?.count || 0);
                setTotalPages(Math.ceil((result?.data?.count || 0) / rowsPerPage));
            } else {
                toast.error(result?.error || "Failed to fetch stores");
            }
        } catch (err) {
            console.error('Error fetching stores:', err);
            toast.error("An error occurred while fetching stores");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData(currentPage);
    }, [currentPage]); // Refetch when page changes

    // Status options for dropdown
    const statusOptions = ['All Status', 'Active', 'Inactive'];

    // Status badges configuration
    const statusbadge = [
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
        const counts = {
            Active: 0,
            Inactive: 0
        };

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
        value: badge.status === 'Active' ? statusCounts.Active : statusCounts.Inactive
    }));

    // Filter data based on search term and status filter (client-side filtering)
    const filteredData = useMemo(() => {
        // If no search term and status is 'All Status', return all stores
        if (searchTerm === '' && statusFilter === 'All Status') {
            return stores;
        }

        // Otherwise apply filters
        return stores.filter(store => {
            // Search filter
            const searchString = searchTerm.toLowerCase();
            const matchesSearch = searchTerm === '' ||
                (store.cs__cs_name?.toLowerCase().includes(searchString) ||
                    store.cs__cs_code?.toLowerCase().includes(searchString) ||
                    store.cs__cs_city?.toLowerCase().includes(searchString) ||
                    store.cs__cs_email?.toLowerCase().includes(searchString) ||
                    store.first_name?.toLowerCase().includes(searchString) ||
                    store.last_name?.toLowerCase().includes(searchString));

            // Status filter
            let matchesStatus = true;
            if (statusFilter !== 'All Status') {
                if (statusFilter === 'Active') {
                    matchesStatus = store.cs__is_active === true;
                } else if (statusFilter === 'Inactive') {
                    matchesStatus = store.cs__is_active === false;
                }
            }

            return matchesSearch && matchesStatus;
        });
    }, [stores, searchTerm, statusFilter]);

    // Handle page change
    const handlePageChange = (page) => {
        setCurrentPage(page);
        // Scroll to top of table
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Handle search with debounce
    useEffect(() => {
        const debounceTimer = setTimeout(() => {
            if (searchTerm !== '') {
                // If searching, reset to page 1 and fetch filtered data from API
                // For now, we're doing client-side filtering
                setCurrentPage(1);
            }
        }, 500);

        return () => clearTimeout(debounceTimer);
    }, [searchTerm]);

    // Handle status filter change
    useEffect(() => {
        setCurrentPage(1);
    }, [statusFilter]);

    const handleAddStore = async (formData) => {
        // Your existing add store logic
    };

    // Status badge color mapping
    const getStatusColor = (isActive) => {
        return isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
    };

   

    // Keep all your existing columns exactly as they are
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
                    <span className="font-inter font-medium text-sm text-dark leading-5">{row.cs__cs_name
                        || 'N/A'}</span>
                    <span className="font-inter font-normal text-[#7E6F67] text-[12px] leading-4">{row.cs__cs_code || 'N/A'}</span>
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
                        <span className='font-inter font-normal text-sm text-[#7E6F67]'>{row.cs__cs_city || 'N/A'},</span>
                        <span className="font-inter font-normal text-sm text-[#7E6F67]">{row.cs__cs_pin || 'N/A'}</span>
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
                <div className="flex  gap-2">
                    <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1 flex-shrink-0" />
                    <div className="flex flex-col">
                        <span className='flex items-center gap-2'>
                            <div className={`w-1.75 h-1.75 ${row?.is_mobile_verified ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>
                            <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>+91 {row.mobile || 'N/A'}</p>
                        </span>
                        <span className='flex items-center gap-2'>
                            <div className={`w-1.75 h-1.75 ${row?.is_email_verified ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>
                            <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>
                                {row.email ? (
                                    row.email.length > 6
                                        ? `${row.email.substring(0, 14)}...`
                                        : row.email
                                ) : 'N/A'}
                            </p>
                        </span>
                    </div>
                </div>
            )
        },
        {
            id: 'timing',
            header: 'Hours',
            accessor: 'time',
            minWidth: '130px',
            cellClassName: "text-center flex justify-center",
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className="flex flex-row items-center gap-1">
                    <span><ClockIcon width={14} height={14} stroke={'#7E6F67'} /></span>
                    <span className="font-inter font-normal text-sm text-[#7E6F67]">{row.time || 'N/A'}</span>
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
                    <span className="font-inter font-medium text-sm text-dark">{row.order || 0}</span>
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
            minWidth: '10px',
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
                    <span className="font-inter font-medium text-sm text-dark">{row.radius || 0} km</span>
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
                        <span className="font-inter font-normal text-xs text-gray-500"> {row.facility || 0} partners</span>
                    </div>
                </div>
            )
        },
        {
            id: 'status',
            header: 'Status',
            accessor: 'status',
            minWidth: '10px',
            headerClassName: "items-center flex justify-center",
            cellClassName: "text-center",
            render: (row) => (
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(row?.cs__is_active)}`}>
                    {row.cs__is_active ? 'Active' : 'Inactive'}
                </span>
            )
        },
        {
            id: 'actions',
            header: 'Actions',
            accessor: 'id',
            minWidth: '10px',
            cellClassName: "flex justify-center text-center",
            headerClassName: "flex justify-center",
            render: (row) => (
                <div
                    onClick={() =>
                        navigate('/dashboard/store-details', { state: { store_id: row?.cs__id } })
                    }
                    className="flex gap-2 cursor-pointer"
                >
                    <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                        <VirticalDotesIcon />
                    </button>
                </div>
            )
        }
    ];

    // Handle click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.status-dropdown')) {
                setShowStatusDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    if (loading) {
        return <Skeleton />;
    }

    return (
        <div className='px-3 bg-gray-100 py-4 w-full'>
            {/* Header */}
            <div className='flex w-full justify-between items-center'>
                <Title title={'Stores Management'} des={'Manage all stores across the platform'} />
                <button
                    onClick={() => setIsAddStoreModalOpen(true)}
                    className="flex items-center gap-4 bg-[#12BC12] hover:bg-[#118911] px-4 py-3 rounded-2xl h-fit text-white transition-colors"
                >
                    <PlusIcon width={20} height={20} />
                    <p className='font-inter font-medium text-[12px] leading-4'>Add New Store</p>
                </button>
            </div>

            {/* Filter section */}
            <div className='flex gap-2 mt-4'>
                <div className='flex px-4 py-2 w-full border border-bordrColor rounded-xl bg-light items-center gap-2'>
                    <SearchIcon />
                    <input
                        placeholder='Search stores by name, code, or city...'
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
                        <div className="absolute z-10 mt-1 w-full bg-white border border-bordrColor rounded-xl shadow-lg overflow-hidden">
                            {statusOptions.map((option) => (
                                <div
                                    key={option}
                                    className={`px-3 py-2 cursor-pointer hover:bg-gray-50 transition-colors ${statusFilter === option ? 'bg-green-50 text-green-600' : ''
                                        }`}
                                    onClick={() => {
                                        setStatusFilter(option);
                                        setShowStatusDropdown(false);
                                    }}
                                >
                                    {option}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className='flex items-center gap-5 border border-bordrColor rounded-xl px-3 py-2 bg-light cursor-pointer hover:bg-gray-50 transition-colors'>
                    <Optionicon />
                    <MoreIcon />
                </div>
            </div>

            {/* Status badges with actual counts */}
            <div className='flex w-full mt-4 gap-3'>
                {updatedStatusbadge.map((item, index) => (
                    <div
                        key={index}
                        className='bg-light w-full gap-2 border border-bordrColor rounded-xl flex flex-col h-25 justify-center items-center p-4 cursor-pointer hover:shadow-md transition-shadow'
                        onClick={() => {
                            setStatusFilter(item.status);
                        }}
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

            {/* Results summary */}
            {totalResults > 0 && (
                <div className="mt-2 text-sm text-gray-600">
                    Showing {((currentPage - 1) * rowsPerPage) + 1} to {Math.min(currentPage * rowsPerPage, totalResults)} of {totalResults} results
                </div>
            )}

            {/* Table */}
            <div className="mt-2 hide-scrollbar">
                <DataTable
                    title="Stores Management"
                    data={filteredData} // Use filtered data for display
                    columns={columns}
                    showPagination={true}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalResults={totalResults}
                    onPageChange={handlePageChange}
                    isLoading={loading}
                    emptyMessage="No stores found"
                    rowsPerPage={rowsPerPage}
                />
            </div>

            {/* Add Store Dialog Component */}
            <AddStoreDialog
                isOpen={isAddStoreModalOpen}
                onClose={() => setIsAddStoreModalOpen(false)}
                onSubmit={handleAddStore}
            />
            <SuccessfullDialog
                isOpen={ShowSuccess}
                onClose={() => setShowSuccess(false)}
                message={'Cloude store Created Successfully ! '}
                title={'Success'}
                type='success'
            />
        </div>
    );
};

export default Store;
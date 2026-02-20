import React, { useState, useEffect, useMemo } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title';
import { ClockIcon, CustomersIcon, LocationIcon, MoreIcon, Optionicon, PhoneIcon, PlusIcon, SearchIcon, StarIcon, VirticalDotesIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { Stores } from '../../../constants/orderConstants';
import AddStoreDialog from '../../../components/DeshBoardComponents/common/AddStoreDialog';
import { useLocation, useNavigate } from 'react-router-dom';

const Store = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();


    // State for Add Store Modal
    const [isAddStoreModalOpen, setIsAddStoreModalOpen] = useState(false);

    const statusbadge = [
        {
            title: 'Active Store',
            value: 'Active',
            valueColor: '#16A34A'
        },
        {
            title: 'Inactive Store',
            value: 'Inactive',
            valueColor: '#4B5563'
        },
        {
            title: 'Suspended',
            value: 'Suspended',
            valueColor: '#DC2626'
        },
        {
            title: 'Maintenance',
            value: 'Maintenance',
            valueColor: '#F59E0B'
        }
    ]

    const statusOptions = ['All Status', 'Active', 'Inactive', 'Suspended', 'Maintenance'];

    // Calculate status counts
    const statusCounts = useMemo(() => {
        const counts = {
            Active: 0,
            Inactive: 0,
            Suspended: 0,
            Maintenance: 0
        };

        Stores.forEach(store => {
            if (counts.hasOwnProperty(store.status)) {
                counts[store.status]++;
            }
        });

        return counts;
    }, []);

    // Update statusbadge with actual counts
    const updatedStatusbadge = statusbadge.map(badge => ({
        ...badge,
        value: statusCounts[badge.value] || 0
    }));

    // Filter data based on search term and status filter
    const filteredData = useMemo(() => {
        return Stores.filter(store => {
            // Search filter
            const matchesSearch = searchTerm === '' ||
                store.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                store.shop_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
                store.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                store.manager.toLowerCase().includes(searchTerm.toLowerCase());

            // Status filter
            const matchesStatus = statusFilter === 'All Status' || store.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [searchTerm, statusFilter]);

    // Reset to first page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, statusFilter]);

    // Handle form submission from dialog
    const handleAddStore = (formData) => {
        // Here you would typically make an API call to save the store
        console.log('Form Data:', formData);

        // Show success message
        alert('Store added successfully!');

        // Close the modal
        setIsAddStoreModalOpen(false);

        // Here you would typically refresh the store list
        // For now, we'll just log the data
    };

    // Status badge color mapping
    const getStatusColor = (status) => {
        switch (status) {
            case 'Active':
                return 'bg-green-100 text-green-800';
            case 'Inactive':
                return 'bg-gray-100 text-gray-800';
            case 'Maintenance':
                return 'bg-yellow-100 text-yellow-800';
            case 'Suspended':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const columns = [
        {
            id: 'store',
            header: 'Store',
            accessor: 'shop_no',
            cellClassName: "text-sm font-medium text-gray-900 ",
            headerClassName: " flex justify-center ",
            minWidth: '100px',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="font-inter font-medium text-sm text-dark leading-5">{row.address}</span>
                    <span className="font-inter font-normal text-[#7E6F67] text-[12px] leading-4">{row.shop_no}</span>
                </div>
            )
        },
        {
            id: 'location',
            header: 'Location',
            accessor: 'city',
            cellClassName: " px-0",
            headerClassName: " flex justify-center",
            minWidth: '100px',
            render: (row) => (
                <div className='flex items-start gap-2'>
                    <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1 flex-shrink-0" />
                    <div className="flex flex-col">
                        <span className='font-inter font-normal text-sm text-[#7E6F67]'>{row.city},</span>
                        <span className="font-inter font-normal text-sm text-[#7E6F67]">{row.pin_code}</span>
                    </div>
                </div>
            )
        },
        {
            id: 'contact',
            header: 'Contact',
            accessor: 'phone',
            minWidth: '140px',
            cellClassName: " ",
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className="flex justify-center gap-2">
                    <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1 flex-shrink-0" />
                    <div className="flex flex-col">
                        <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>+91 {row.phone}</p>
                    </div>
                </div>
            )
        },
        {
            id: 'timing',
            header: 'Hours',
            accessor: 'time',
            minWidth: '130px',
            cellClassName: " text-center",
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className="flex flex-row items-center gap-1">
                    <span><ClockIcon width={14} height={14} stroke={'#7E6F67'} /></span>
                    <span className="font-inter font-normal text-sm text-[#7E6F67]">{row.time}</span>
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
                <div className="flex justify-center ">
                    <span className="font-inter font-medium text-sm text-dark">{row.order}</span>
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
                <div className="flex justify-center ">
                    <span className="font-inter font-medium text-sm text-dark">₹ {row.revenue}k</span>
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
                <div className="flex justify-center items-center gap-2 ">
                    <span><StarIcon stroke={'#EAB308'} /></span>
                    <span className="font-inter font-medium text-sm text-dark">{row.rating}</span>
                </div>
            )
        },
        {
            id: 'radius',
            header: 'Radius',
            accessor: 'radius',
            cellClassName: "",
            headerClassName: " flex justify-center",
            minWidth: '100px',
            render: (row) => (
                <div className="flex justify-center items-center gap-2 ">
                    <span className="font-inter font-medium text-sm text-dark">{row.radius} km</span>
                </div>
            )
        },
        {
            id: 'manager',
            header: 'Manager',
            accessor: 'manager',
            cellClassName: "",
            headerClassName: " flex justify-center",
            minWidth: '100px',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="font-inter font-medium text-sm text-dark">{row.manager}</span>
                    <div className='flex items-center gap-2'>
                        <span><CustomersIcon width={14} height={14} stroke={'#7E6F67'} /></span>
                        <span className="font-inter font-normal text-xs text-gray-500"> {row.facility} partners</span>
                    </div>
                </div>
            )
        },
        {
            id: 'status',
            header: 'Status',
            accessor: 'status',
            minWidth: '10px',
            headerClassName: " items-center flex justify-center",
            cellClassName: "text-center ",
            render: (row) => (
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(row.status)}`}>
                    {row.status}
                </span>
            )
        },
        {
            id: 'actions',
            header: 'Actions',
            accessor: 'id',
            minWidth: '10px',
            cellClassName: " flex justify-center text-center ",
            headerClassName: "flex justify-center ",
            render: (row) => (
                <div onClick={() => navigate('/dashboard/store-details', { state: { storeData: row } })} className="flex gap-2">
                    <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                        <VirticalDotesIcon />
                    </button>
                </div>
            )
        }
    ];

    // Calculate pagination values
    const rowsPerPage = 10;
    const totalResults = filteredData.length;
    const totalPages = Math.ceil(totalResults / rowsPerPage);
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    const paginatedData = filteredData.slice(startIndex, endIndex);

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

    return (
        <div className='px-3 bg-gray-100 py-4 w-full'>
            {/* Header  */}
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

            {/* Filter section  */}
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
                            setStatusFilter(item.title === 'Active Store' ? 'Active' :
                                item.title === 'Inactive Store' ? 'Inactive' :
                                    item.title);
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
            <div className="mt-2 text-sm text-gray-600">
                Showing {Math.min(totalResults, 1)} to {Math.min(endIndex, totalResults)} of {totalResults} results
            </div>

            {/* Table  */}
            <div className="mt-2 hide-scrollbar">
                <DataTable
                    title="Stores Management"
                    data={paginatedData}
                    columns={columns}
                    showPagination={true}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalResults={totalResults}
                    onPageChange={(page) => setCurrentPage(page)}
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
        </div>
    )
}

export default Store;
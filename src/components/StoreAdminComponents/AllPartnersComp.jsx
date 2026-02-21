import { ChevronDown } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { partnersData } from '../../constants/orderConstants';
// import Table from '../../../components/DeshBoardComponents/DataTable'
import Table from '../../components/DeshBoardComponents/DataTable';
import { PhoneIcon } from '../../assets/SvgIcons/SvgIcons';
import { useNavigate } from 'react-router-dom';

const AllPartnersComp = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [pendingCurrentPage, setPendingCurrentPage] = useState(1);
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const [showAvailabilityDropdown, setShowAvailabilityDropdown] = useState(false);
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [availabilityFilter, setAvailabilityFilter] = useState('All Availability');

    const navigate = useNavigate();
    const rowsPerPage = 10;

    useEffect(() => {
        const handleClickOutside = () => {
            setShowStatusDropdown(false);
            setShowAvailabilityDropdown(false);
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const handleViewDetailsClick = (row) => {
        console.log('review burtton', row)
        navigate('/dashboard/delivery-partners-details')
    }




    // Status options
    const statusOptions = ['All Status', 'Active', 'Inactive', 'Pending'];
    const availabilityOptions = ['All Availability', 'Online', 'Offline'];


    const getAmountColor = (cash) => {
        // Convert string like "₹1,250" to number 1250
        const numericValue = parseInt(cash.replace(/[^0-9]/g, '')) || 0;

        if (numericValue > 3000) {
            return "text-[#E7000B]"; // Red for high amount
        } else if (numericValue > 1000) {
            return "text-[#F54900]"; // Orange for medium amount
        } else {
            return "text-dark"; // Default dark
        }
    }


    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
        setPendingCurrentPage(1);

    };

    const handleStatusSelect = (status) => {
        setStatusFilter(status);
        setShowStatusDropdown(false);
        setCurrentPage(1);
    };

    const handleAvailabilitySelect = (availability) => {
        setAvailabilityFilter(availability);
        setShowAvailabilityDropdown(false);
        setCurrentPage(1);
    };

    const clearFilters = () => {
        setStatusFilter('All Status');
        setAvailabilityFilter('All Availability');
        setSearchTerm('');
        setCurrentPage(1);
    };

    const getFilteredData = () => {
        let data = partnersData;

        // Apply search filter
        if (searchTerm.trim()) {
            const searchLower = searchTerm.toLowerCase().trim();
            data = data.filter(item =>
                item.partnerName.toLowerCase().includes(searchLower) ||
                item.phone.includes(searchTerm) ||
                item.email.toLowerCase().includes(searchLower)
            );
        }

        // Apply status filter
        if (statusFilter !== 'All Status') {
            data = data.filter(item => item.status === statusFilter);
        }

        // Apply availability filter
        if (availabilityFilter !== 'All Availability') {
            data = data.filter(item => item.availability === availabilityFilter);
        }

        return data;
    };


    const partnersStatus = [
        { id: 1, label: 'Total Partners', count: 23 },
        { id: 2, label: 'Active', count: 12 },
        { id: 3, label: 'Inactive', count: 11 },
        { id: 4, label: 'Online Now', count: 5 },
        { id: 5, label: 'Pending Approval', count: 10 },
    ];

    const getColorClass = (label) => {
        switch (label) {
            case "Total Partners":
                return 'text-gray-900';
            case "Active":
                return 'text-green-600';
            case "Inactive":
                return 'text-orange-600';
            case "Online Now":
                return 'text-blue-600';
            case "Pending Approval":
                return 'text-orange-600';
            default:
                return 'text-gray-900';
        }
    };

    // Get current page data
    const getCurrentPageData = () => {
        const startIndex = (currentPage - 1) * rowsPerPage;
        const endIndex = startIndex + rowsPerPage;
        return filteredData.slice(startIndex, endIndex);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };


    const filteredData = getFilteredData();
    const totalResults = filteredData.length;
    const totalPages = Math.ceil(totalResults / rowsPerPage);

    // Table columns for All Partners
    const allPartnersColumns = [
        {
            id: 'partnerName',
            header: 'Partner Name',
            accessor: 'partnerName',
            minWidth: '190px',
            headerClassName: " flex justify-center",

            cellClassName: 'text-sm font-medium text-gray-900',
            render: (row) => {
                return (
                    <div className="flex items-center gap-3">
                        {row.partnerImage ? (
                            <img
                                src={row.partnerImage}
                                alt={row.partnerName}
                                className="w-8 h-8 rounded-full object-cover"
                            />
                        ) : (
                            <div className={`w-8 h-8 rounded-full ${getAvatarColor(row.partnerName)} flex items-center justify-center text-white font-medium text-sm`}>
                                {getInitials(row.partnerName)}
                            </div>
                        )}
                        <div>
                            <p className="font-medium text-gray-900">{row.partnerName}</p>
                            <p className="text-xs text-gray-500">ID: {row.id}</p>
                        </div>
                    </div>
                );
            }
        },
        {
            id: 'phone',
            header: 'Phone',
            accessor: 'phone',
            minWidth: '160px',
            headerClassName: " flex justify-center",
            cellClassName: "text-xs font-inter text-gray-700",
            render: (row) => (
                <div className="flex items-center gap-2">
                    <PhoneIcon width={16} height={16} stroke="#6B7280" />
                    <span>{row.phone}</span>
                </div>
            )
        },
        {
            id: 'status',
            header: 'Status',
            accessor: 'status',
            minWidth: '100px',
            headerClassName: " flex justify-center",
            cellClassName: "text-sm font-inter flex justify-center items-center",
            render: (row) => {
                const statusColor = {
                    'Active': 'bg-green-100 text-green-700',
                    'Inactive': 'bg-gray-100 text-gray-700',
                    'Pending': 'bg-yellow-100 text-yellow-700'
                }[row.status] || 'bg-gray-100 text-gray-700';

                return (
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor}`}>
                        {row.status}
                    </span>
                );
            }
        },
        {
            id: 'availability',
            header: 'Availability',
            accessor: 'availability',
            minWidth: '120px',
            cellClassName: "text-sm font-inter",
            headerClassName: " flex justify-center",
            render: (row) => {
                const availabilityColor = row.availability === 'Online' ? 'text-green-600' : 'text-gray-500';
                return (
                    <div className="flex items-center gap-2 justify-center">
                        <span className={`w-2 h-2 rounded-full ${row.availability === 'Online' ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                        <span className={availabilityColor}>{row.availability}</span>
                    </div>
                );
            }
        },
        {
            id: 'activeOrders',
            header: 'Active Orders',
            accessor: 'activeOrders',
            minWidth: '170px',
            headerClassName: " flex justify-center",
            cellClassName: "text-sm font-inter text-gray-700 text-center",
            render: (row) => (
                <span className="font-medium">{row.activeOrders}</span>
            )
        },
        {
            id: 'cashInHand',
            header: 'Cash In Hand',
            accessor: 'cashInHand',
            minWidth: '170px',
            headerClassName: " flex justify-center",
            cellClassName: "text-sm font-inter text-gray-700",
            render: (row) => {
                const numericValue = parseInt(row.cashInHand.replace(/[^0-9]/g, '')) || 0;
                return (
                    <div className={`font-normal flex flex-col justify-center items-center font-inter ${getAmountColor(row.cashInHand)} leading-6`}>
                        <p>{row.cashInHand}</p>
                        <p className="text-xs mt-1">
                            {numericValue > 3000 ? "High Risk" : numericValue > 1000 ? "Medium Risk" : "Low Risk"}
                        </p>
                    </div>
                );
            }
        },
        {
            id: 'rating',
            header: 'Rating',
            accessor: 'rating',
            minWidth: '50px',
            headerClassName: " flex justify-center",
            cellClassName: "text-sm font-inter",
            render: (row) => (
                <div className="flex items-center gap-1 justify-center">
                    <span className="text-yellow-400">★</span>
                    <span className="font-normal font-inter text-dark text-sm">{row.rating > 0 ? row.rating.toFixed(1) : 'New'}</span>
                </div>
            )
        },
        {
            id: 'action',
            header: 'Action',
            accessor: 'action',
            minWidth: '120px',
            cellClassName: "text-sm font-inter",
            headerClassName: " flex justify-center",
            render: (row) => (
                <div onClick={() => handleViewDetailsClick(row)} className="flex items-center gap-2 border border-gray-200 rounded-lg justify-center py-2 px-3 hover:bg-gray-50 cursor-pointer">
                    <p className='font-inter font-normal text-sm text-dark leading-5'>View</p>
                </div>
            )
        },
    ];
    return (
        <div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5 mt-4'>
                {partnersStatus.map((item, index) => (
                    <div key={index} className='p-5 border-2 bg-white border-gray-200 rounded-2xl'>
                        <h1 className='font-inter font-normal mb-3 text-gray-600 text-sm leading-5'>{item.label}</h1>
                        <h1 className={`font-inter font-bold text-4xl leading-8 ${getColorClass(item.label)}`}>
                            {item.count}
                        </h1>
                    </div>
                ))}
            </div>


            {/* Search and Filters */}
            <div className='bg-white border border-gray-200 rounded-xl mt-5 px-3 py-3 flex flex-row items-center gap-4 flex-wrap'>
                <input
                    placeholder={'Search by name, phone or email...'}
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className='border max-w-150 border-gray-200 py-2 px-4 min-w-96 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 flex-1'
                />


                <>

                    {/* Status Filter Dropdown */}
                    <div className="relative">
                        <div
                            className='border border-gray-200 rounded-lg py-2 px-4 flex flex-row items-center gap-10 cursor-pointer hover:bg-gray-50 min-w-40 justify-between'
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowStatusDropdown(!showStatusDropdown);
                                setShowAvailabilityDropdown(false);
                            }}
                        >
                            <h1 className='font-inter font-normal text-gray-700 text-sm leading-6'>
                                {statusFilter}
                            </h1>
                            <ChevronDown width={16} height={16} stroke={'#B2B2B2'} className={`transition-transform duration-200 ${showStatusDropdown ? 'rotate-180' : 'rotate-0'}`} />
                        </div>

                        {showStatusDropdown && (
                            <div className='absolute top-12 left-0 bg-light border border-gray-200 rounded-lg shadow-lg z-10 min-w-40'>
                                {statusOptions.map((option) => (
                                    <div
                                        key={option}
                                        className={`px-4 py-2 cursor-pointer hover:bg-gray-50 text-sm ${statusFilter === option ? 'bg-cyan-600 text-white font-medium' : ''}`}
                                        onClick={() => handleStatusSelect(option)}
                                    >
                                        {option}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Availability Filter Dropdown */}
                    <div className="relative">
                        <div
                            className='border border-gray-200 rounded-lg py-2 px-4 flex flex-row items-center gap-10 cursor-pointer hover:bg-gray-50 min-w-40 justify-between'
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowAvailabilityDropdown(!showAvailabilityDropdown);
                                setShowStatusDropdown(false);
                            }}
                        >
                            <h1 className='font-inter font-normal text-gray-700 text-sm leading-6'>
                                {availabilityFilter}
                            </h1>
                            <ChevronDown
                                width={16}
                                height={16}
                                stroke={'#B2B2B2'}
                                className={`transition-transform duration-200 ${showAvailabilityDropdown ? 'rotate-180' : 'rotate-0'}`}
                            />
                        </div>


                        {showAvailabilityDropdown && (
                            <div className='absolute top-12 left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-40'>
                                {availabilityOptions.map((option) => (
                                    <div
                                        key={option}
                                        className={`px-4 py-2 cursor-pointer hover:bg-gray-50 text-sm ${availabilityFilter === option ? 'bg-gray-100 font-medium' : ''}`}
                                        onClick={() => handleAvailabilitySelect(option)}
                                    >
                                        {option}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </>



                {/* Clear Filters Button - Show when filters are active */}
                {(statusFilter !== 'All Status' || availabilityFilter !== 'All Availability' || searchTerm) && (
                    <button
                        onClick={clearFilters}
                        className='text-sm text-[#F54900] hover:text-[#d13d00] font-medium px-3 py-2'
                    >
                        Clear Filters
                    </button>
                )}
            </div>


            <div className='mt-4'>

                {
                    filteredData.length === 0 ? (
                        <div className='bg-white border-2 border-gray-200 rounded-lg p-10 text-center'>
                            <p className='text-gray-500 text-lg'>No partners found matching your filters</p>
                            <button
                                onClick={clearFilters}
                                className='mt-4 text-[#00A63E] hover:underline'
                            >
                                Clear Filters
                            </button>
                        </div>
                    ) : (
                        <Table
                            columns={allPartnersColumns}
                            data={getCurrentPageData()}
                            showPagination={true}
                            currentPage={currentPage}
                            totalPages={totalPages}
                            totalResults={totalResults}
                            onPageChange={handlePageChange}
                            rowsPerPage={rowsPerPage}
                            // emptyMessage={`No ${selectedTab.toLowerCase()} found`}
                            maxHeight="500px"
                        />
                    )
                }


            </div>
        </div>
    )
}

export default AllPartnersComp
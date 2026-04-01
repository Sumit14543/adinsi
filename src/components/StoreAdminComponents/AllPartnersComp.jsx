import { ChevronDown } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { partnersData } from '../../constants/orderConstants';
import Table from '../../components/DeshBoardComponents/DataTable';
import { PhoneIcon, StoreIcon } from '../../assets/SvgIcons/SvgIcons';
import { useNavigate } from 'react-router-dom';

const AllPartnersComp = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const [showAvailabilityDropdown, setShowAvailabilityDropdown] = useState(false);
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [availabilityFilter, setAvailabilityFilter] = useState('All Availability');

    const navigate = useNavigate();
    const rowsPerPage = 10;


    const fatchAllDeliverypartners = async () => {
        try {
            const response = await getAllDeliveryPartners();
        }
        catch (error) { 
            console.error("Error fetching delivery partners:", error);
            console.log("Error details:", error.response?.data || error.message);
        }
        finally { }
    }

    useEffect(() => {
        fatchAllDeliverypartners();

    }, []);
    useEffect(() => {
        const handleClickOutside = () => {
            setShowStatusDropdown(false);
            setShowAvailabilityDropdown(false);
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const handleViewDetailsClick = (row) => {
        console.log('view details', row);
        // ✅ Correct way
        navigate('/dashboard/delivery-partners-details', { state: { data: row } });
    }

    // Status options
    const statusOptions = ['All Status', 'Active', 'Inactive', 'Suspended', 'Pending Approval'];
    const availabilityOptions = ['All Availability', 'Online', 'Offline'];

    // Helper function to get initials for avatar
    const getInitials = (name) => {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };



    const getAmountColor = (cash) => {
        const numericValue = parseInt(cash.replace(/[^0-9]/g, '')) || 0;

        if (numericValue > 3000) {
            return { color: "text-[#E7000B]", label: "High Risk" }; // Red for high amount
        } else if (numericValue > 1000) {
            return { color: "text-[#F54900]", label: "Warning" }; // Orange for medium amount
        } else {
            return { color: "text-gray-700", label: "" }; // Default dark
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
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

    // Enhanced mock data with 20 entries
    const getEnhancedPartnersData = () => {
        const stores = [
            'Jayanagar 4th Block',
            'Indiranagar',
            'Koramangala',
            'Whitefield',
            'HSR Layout',
            'MG Road',
            'Rajajinagar',
            'Malleshwaram',
            'BTM Layout',
            'Electronic City',
            'Yeswanthpur',
            'Banashankari',
            'Basavanagudi',
            'Jayanagar',
            'Marathahalli',
            'Bellandur',
            'Sarjapur',
            'Hebbal',
            'Nagarbhavi',
            'Vijayanagar'
        ];

        const names = [
            'Rahul Kumar', 'Priya Singh', 'Amit Sharma', 'Neha Gupta', 'Vikram Patel',
            'Pooja Reddy', 'Rajesh Khanna', 'Sunita Rao', 'Arjun Nair', 'Kavita Joshi',
            'Manoj Tiwari', 'Deepa Venkatesh', 'Suresh Iyer', 'Anjali Desai', 'Ravi Kumar',
            'Divya Menon', 'Prakash Rao', 'Meera Nair', 'Sanjay Gupta', 'Lakshmi Prasad'
        ];

        const phoneNumbers = [
            '+91 9876543210', '+91 9876543211', '+91 9876543212', '+91 9876543213', '+91 9876543214',
            '+91 9876543215', '+91 9876543216', '+91 9876543217', '+91 9876543218', '+91 9876543219',
            '+91 9876543220', '+91 9876543221', '+91 9876543222', '+91 9876543223', '+91 9876543224',
            '+91 9876543225', '+91 9876543226', '+91 9876543227', '+91 9876543228', '+91 9876543229'
        ];

        const emails = [
            'rahul.k@example.com', 'priya.s@example.com', 'amit.sharma@example.com', 'neha.g@example.com', 'vikram.p@example.com',
            'pooja.r@example.com', 'rajesh.k@example.com', 'sunita.r@example.com', 'arjun.n@example.com', 'kavita.j@example.com',
            'manoj.t@example.com', 'deepa.v@example.com', 'suresh.i@example.com', 'anjali.d@example.com', 'ravi.k@example.com',
            'divya.m@example.com', 'prakash.r@example.com', 'meera.n@example.com', 'sanjay.g@example.com', 'lakshmi.p@example.com'
        ];

        // Create 20 unique entries
        const enhancedData = [];

        for (let i = 0; i < 20; i++) {
            const cashAmount = Math.floor(Math.random() * 6000) + 200;
            const cashString = `₹${cashAmount.toLocaleString()}`;
            const amountInfo = getAmountColor(cashString);

            // Distribute statuses
            let status;
            if (i < 7) status = 'Active';
            else if (i < 11) status = 'Inactive';
            else if (i < 15) status = 'Suspended';
            else status = 'Pending Approval';

            // Distribute availability
            const availability = i % 5 === 0 || i % 7 === 0 ? 'Offline' : 'Online';

            // Distribute active orders
            const activeOrders = status === 'Active' ? Math.floor(Math.random() * 10) + 1 :
                status === 'Pending Approval' ? 0 :
                    Math.floor(Math.random() * 4);

            // Partner count
            const partnerCount = i % 3 === 0 ? Math.floor(Math.random() * 3) + 1 :
                i % 4 === 0 ? Math.floor(Math.random() * 3) + 4 :
                    Math.floor(Math.random() * 3) + 2;

            enhancedData.push({
                id: i + 1,
                partnerName: names[i],
                partnerImage: null,
                phone: phoneNumbers[i],
                email: emails[i],
                storeName: stores[i % stores.length],
                partnerCount: partnerCount,
                status: status,
                availability: availability,
                activeOrders: activeOrders,
                cashInHand: cashString,
                riskLabel: amountInfo.label
            });
        }

        return enhancedData;
    };

    const enhancedPartnersData = getEnhancedPartnersData();

    const getFilteredData = () => {
        let data = enhancedPartnersData;

        if (searchTerm.trim()) {
            const searchLower = searchTerm.toLowerCase().trim();
            data = data.filter(item =>
                item.partnerName.toLowerCase().includes(searchLower) ||
                item.phone.includes(searchTerm) ||
                item.email?.toLowerCase().includes(searchLower) ||
                item.storeName.toLowerCase().includes(searchLower)
            );
        }

        if (statusFilter !== 'All Status') {
            data = data.filter(item => item.status === statusFilter);
        }

        if (availabilityFilter !== 'All Availability') {
            data = data.filter(item => item.availability === availabilityFilter);
        }

        return data;
    };

    // Calculate stats
    const calculateStats = () => {
        const total = enhancedPartnersData.length;
        const active = enhancedPartnersData.filter(p => p.status === 'Active').length;
        const inactive = enhancedPartnersData.filter(p => p.status === 'Inactive').length;
        const online = enhancedPartnersData.filter(p => p.availability === 'Online').length;
        const pending = enhancedPartnersData.filter(p => p.status === 'Pending Approval').length;

        return [
            { id: 1, label: 'Total Partners', count: total },
            { id: 2, label: 'Active', count: active },
            { id: 3, label: 'Inactive', count: inactive },
            { id: 4, label: 'Online Now', count: online },
            { id: 5, label: 'Pending Approval', count: pending },
        ];
    };

    const partnersStatus = calculateStats();

    const getColorClass = (label) => {
        switch (label) {
            case "Total Partners":
                return 'text-gray-900';
            case "Active":
                return 'text-green-600';
            case "Inactive":
                return 'text-gray-600';
            case "Online Now":
                return 'text-blue-600';
            case "Pending Approval":
                return 'text-yellow-600';
            default:
                return 'text-gray-900';
        }
    };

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

    // Table columns - Fixed styling to work with DataTable component
    const allPartnersColumns = [
        {
            id: 'store',
            header: 'STORE',
            accessor: 'storeName',
            minWidth: '200px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3 pl-5",
            cellClassName: 'text-sm font-normal text-[#101828] pl-5',
            render: (row) => {
                return (
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#DCFCE7] border border-green-300 flex items-center justify-center">
                            <StoreIcon width={16} height={16} stroke="#008236" />
                        </div>
                        <p className="font-medium text-gray-900">{row.storeName}</p>
                    </div>
                );
            }
        },
        {
            id: 'partnerCount',
            header: 'PARTNERS',
            accessor: 'partnerCount',
            minWidth: '100px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: 'text-sm font-medium text-gray-900',
            render: (row) => {
                return (
                    <span className='font-inter text-base text-dark'>+{row.partnerCount}</span>
                );
            }
        },
        {
            id: 'phone',
            header: 'PHONE',
            accessor: 'phone',
            minWidth: '150px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm text-gray-600",
            render: (row) => (
                <div className="flex items-center gap-2">
                    <PhoneIcon width={14} height={14} stroke="#6B7280" />
                    <span>{row.phone}</span>
                </div>
            )
        },
        {
            id: 'status',
            header: 'STATUS',
            accessor: 'status',
            minWidth: '140px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm",
            render: (row) => {
                const statusStyles = {
                    'Active': 'bg-[#DCFCE7] text-green-700 border border-[#0000001A]',
                    'Inactive': 'bg-gray-100 text-gray-700 border border-[#0000001A]',
                    'Suspended': 'bg-[#FFE2E2] text-[#C10007] border border-[#0000001A]',
                    'Pending Approval': 'bg-[#FFEDD4] text-[#CA3500] border border-[#0000001A]'
                };

                return (
                    <span className={`px-3 py-1.5 rounded-lg text-xs font-medium ${statusStyles[row.status] || 'bg-gray-100 text-gray-700'}`}>
                        {row.status}
                    </span>
                );
            }
        },
        {
            id: 'availability',
            header: 'AVAILABILITY',
            accessor: 'availability',
            minWidth: '120px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm",
            render: (row) => {
                const isOnline = row.availability === 'Online';
                return (
                    <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                        <span className={isOnline ? 'text-green-600' : 'text-gray-500'}>
                            {row.availability}
                        </span>
                    </div>
                );
            }
        },
        {
            id: 'activeOrders',
            header: 'ORDERS',
            accessor: 'activeOrders',
            minWidth: '80px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm text-gray-700",
            render: (row) => <span className="font-medium">{row.activeOrders}</span>
        },
        {
            id: 'cashInHand',
            header: 'CASH IN HAND',
            accessor: 'cashInHand',
            minWidth: '140px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm",
            render: (row) => {
                const amountInfo = getAmountColor(row.cashInHand);
                return (
                    <div className="flex flex-col">
                        <span className={amountInfo.color}>{row.cashInHand}</span>
                        {amountInfo.label && (
                            <span className={`text-xs ${amountInfo.color}`}>{amountInfo.label}</span>
                        )}
                    </div>
                );
            }
        },
        {
            id: 'action',
            header: 'ACTION',
            accessor: 'action',
            minWidth: '130px',
            headerClassName: "text-xs font-semibold text-gray-500 uppercase tracking-wider py-3",
            cellClassName: "text-sm",
            render: (row) => (
                <button
                    onClick={() => handleViewDetailsClick(row)}
                    className="border-2 border-gray-200 hover:bg-gray-50 px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200"
                >
                    View Details
                </button>
            )
        },
    ];

    return (
        <div className="font-inter">
            {/* Stats Cards */}
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-4'>
                {partnersStatus.map((item, index) => (
                    <div key={index} className='p-5 border border-gray-200 bg-white rounded-xl '>
                        <h1 className='font-normal mb-2 text-gray-500 text-sm leading-5'>
                            {item.label}
                        </h1>
                        <h1 className={`font-bold text-3xl leading-8 ${getColorClass(item.label)}`}>
                            {item.count}
                        </h1>
                    </div>
                ))}
            </div>

            {/* Search and Filters */}
            <div className='bg-white border border-gray-200 rounded-xl mt-6 px-4 py-3 flex flex-row items-center gap-3 flex-wrap'>
                <input
                    placeholder='Search by name, phone or store...'
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className='border border-gray-200 py-2.5 px-4 min-w-80 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent flex-1 text-sm'
                />

                {/* Status Filter Dropdown */}
                <div className="relative">
                    <div
                        className='border border-gray-200 rounded-lg py-2.5 px-4 flex flex-row items-center gap-6 cursor-pointer hover:bg-gray-50 min-w-40 justify-between'
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowStatusDropdown(!showStatusDropdown);
                            setShowAvailabilityDropdown(false);
                        }}
                    >
                        <span className='font-normal text-gray-700 text-sm'>
                            {statusFilter}
                        </span>
                        <ChevronDown width={16} height={16} stroke={'#9CA3AF'} className={`transition-transform duration-200 ${showStatusDropdown ? 'rotate-180' : 'rotate-0'}`} />
                    </div>

                    {showStatusDropdown && (
                        <div className='absolute top-12 left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-48 py-1'>
                            {statusOptions.map((option) => (
                                <div
                                    key={option}
                                    className={`px-4 py-2 cursor-pointer hover:bg-gray-100 text-sm ${statusFilter === option ? 'bg-gray-100 font-medium' : ''}`}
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
                        className='border border-gray-200 rounded-lg py-2.5 px-4 flex flex-row items-center gap-6 cursor-pointer hover:bg-gray-50 min-w-40 justify-between'
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowAvailabilityDropdown(!showAvailabilityDropdown);
                            setShowStatusDropdown(false);
                        }}
                    >
                        <span className='font-normal text-gray-700 text-sm'>
                            {availabilityFilter}
                        </span>
                        <ChevronDown
                            width={16}
                            height={16}
                            stroke={'#9CA3AF'}
                            className={`transition-transform duration-200 ${showAvailabilityDropdown ? 'rotate-180' : 'rotate-0'}`}
                        />
                    </div>

                    {showAvailabilityDropdown && (
                        <div className='absolute top-12 left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-40 py-1'>
                            {availabilityOptions.map((option) => (
                                <div
                                    key={option}
                                    className={`px-4 py-2 cursor-pointer hover:bg-gray-100 text-sm ${availabilityFilter === option ? 'bg-gray-100 font-medium' : ''}`}
                                    onClick={() => handleAvailabilitySelect(option)}
                                >
                                    {option}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Clear Filters Button */}
                {(statusFilter !== 'All Status' || availabilityFilter !== 'All Availability' || searchTerm) && (
                    <button
                        onClick={clearFilters}
                        className='text-sm text-[#F54900] hover:text-[#d13d00] font-medium px-3 py-2'
                    >
                        Clear Filters
                    </button>
                )}
            </div>

            {/* Table */}
            <div className='mt-6'>
                {filteredData.length === 0 ? (
                    <div className='bg-white border border-gray-200 rounded-xl p-12 text-center'>
                        <p className='text-gray-500 text-lg mb-4'>No partners found matching your filters</p>
                        <button
                            onClick={clearFilters}
                            className='text-[#00A63E] hover:underline font-medium'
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
                        maxHeight="600px"
                    />
                )}
            </div>
        </div>
    );
};

export default AllPartnersComp;
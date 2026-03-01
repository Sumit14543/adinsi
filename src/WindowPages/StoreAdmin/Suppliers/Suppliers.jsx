import React, { useState, useEffect } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import Filter from '../../../components/DeshBoardComponents/common/Filter';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { EditIcon, PhoneIcon, ViewIcon, SearchIcon, BagIcon, LocationIcon, UserIcon, PlusIcon, HorizontalMoreIcon, StarIcon, EmailIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';

const Suppliers = () => {
  // State management
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [customersData, setCustomersData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeActionDropdown, setActiveActionDropdown] = useState(null);
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [filterState, setFilterState] = useState({ tab: 'all', search: '' })
  const rowsPerPage = 10;

   // Define tabs array
  const tabs = [
    { id: 'all', label: 'All', count: 6 },
    { id: 'active', label: 'Active', count: 4 },
    { id: 'inactive', label: 'Inactive', count: 1 },
    { id: 'blocked', label: 'Blocked', count: 1 }
  ]

   const handleFilterChange = (filters) => {
    setFilterState(filters)
    console.log('Filters changed:', filters)
    // Here you can fetch filtered data from API
  }

  const handleSearch = (searchTerm) => {
    console.log('Search term:', searchTerm)
    // Here you can implement search logic
  }
  

  const badge = [
    {
      title: "Total Suppliers",
      value: 20,
    },
    {
      title: "Active Suppliers",
      value: 16,
    },
    {
      title: "Inactive Suppliers",
      value: 15,
    },
    {
      title: "Blocked Suppliers",
      value: 1,
    },
    {
      title: "Total Orders",
      value: 156,
    },
    {
      title: "Total Purchases",
      value: 24580,
    },
  ];
  const handleViewDetails = (row) => {
    toast.info(`Viewing PO:`);
    console.log('View PO details:', row);
    navigate('/dashboard/suppliers-details');
   
    setActiveActionDropdown(null);
  };

  const getvalueColor = (title) => {
    switch (title) {
      case "Total Suppliers":
        return "text-dark";
      case "Active Suppliers":
        return "text-[#00A63E]";
      case "Inactive Suppliers":
        return "text-[#4A5565]";
      case "Blocked Suppliers":
        return "text-[#E7000B]";
      case "Total Orders":
        return "text-[#155DFC]";
      case "Total Purchases":
        return "text-[#9810FA]";

      default:
        return 'text-dark';
    }
  };

 
  const data = [
    {
      id: 1,
      name: "Fresh Farms Produce",
      email: "freshfarms@gmail.com",
      phone: "9876543210",
      category: "Fruits & Vegetables",
      orders: 156,
      totalValue: 12345,
      rating: 4.5,
      status: "active"
    },
    {
      id: 2,
      name: "Daily Dairy Products",
      email: "dailydairy@gmail.com",
      phone: "9876543211",
      category: "Dairy Products",
      orders: 234,
      totalValue: 45678,
      rating: 4.8,
      status: "active"
    },
    {
      id: 3,
      name: "Grain Masters",
      email: "grainmasters@gmail.com",
      phone: "9876543212",
      category: "Grains & Cereals",
      orders: 89,
      totalValue: 23456,
      rating: 4.2,
      status: "active"
    },
    {
      id: 4,
      name: "Spice Kingdom",
      email: "spicekingdom@gmail.com",
      phone: "9876543213",
      category: "Spices & Condiments",
      orders: 67,
      totalValue: 18900,
      rating: 4.6,
      status: "active"
    },
    {
      id: 5,
      name: "Beverage Bros",
      email: "beveragebros@gmail.com",
      phone: "9876543214",
      category: "Beverages",
      orders: 345,
      totalValue: 56789,
      rating: 4.7,
      status: "inactive"
    },
    {
      id: 6,
      name: "Organic Harvest",
      email: "organicharvest@gmail.com",
      phone: "9876543215",
      category: "Organic Products",
      orders: 123,
      totalValue: 34567,
      rating: 4.9,
      status: "active"
    },
    {
      id: 7,
      name: "Meat & More",
      email: "meatandmore@gmail.com",
      phone: "9876543216",
      category: "Meat & Poultry",
      orders: 98,
      totalValue: 27890,
      rating: 4.3,
      status: "blocked"
    },
    {
      id: 8,
      name: "Seafood Specialists",
      email: "seafood@gmail.com",
      phone: "9876543217",
      category: "Seafood",
      orders: 76,
      totalValue: 23456,
      rating: 4.4,
      status: "inactive"
    },
    {
      id: 9,
      name: "Bakery Delights",
      email: "bakerydelights@gmail.com",
      phone: "9876543218",
      category: "Bakery Items",
      orders: 234,
      totalValue: 18900,
      rating: 4.6,
      status: "active"
    },
    {
      id: 10,
      name: "Frozen Foods Co",
      email: "frozenfoods@gmail.com",
      phone: "9876543219",
      category: "Frozen Foods",
      orders: 167,
      totalValue: 34567,
      rating: 4.2,
      status: "active"
    },
    {
      id: 11,
      name: "Snack Factory",
      email: "snackfactory@gmail.com",
      phone: "9876543220",
      category: "Snacks & Packaged Foods",
      orders: 289,
      totalValue: 45678,
      rating: 4.5,
      status: "active"
    },
    {
      id: 12,
      name: "Pure Oils",
      email: "pureoils@gmail.com",
      phone: "9876543221",
      category: "Oils & Ghee",
      orders: 145,
      totalValue: 28900,
      rating: 4.7,
      status: "active"
    },
    {
      id: 13,
      name: "Sweet Treats",
      email: "sweettreats@gmail.com",
      phone: "9876543222",
      category: "Confectionery",
      orders: 98,
      totalValue: 15678,
      rating: 4.3,
      status: "inactive"
    },
    {
      id: 14,
      name: "Herbal Life",
      email: "herballife@gmail.com",
      phone: "9876543223",
      category: "Health Supplements",
      orders: 67,
      totalValue: 23456,
      rating: 4.8,
      status: "active"
    },
    {
      id: 15,
      name: "Baby Care Essentials",
      email: "babycare@gmail.com",
      phone: "9876543224",
      category: "Baby Products",
      orders: 123,
      totalValue: 18900,
      rating: 4.6,
      status: "active"
    },
    {
      id: 16,
      name: "Home Needs",
      email: "homeneeds@gmail.com",
      phone: "9876543225",
      category: "Household Items",
      orders: 234,
      totalValue: 23456,
      rating: 4.4,
      status: "blocked"
    },
    {
      id: 17,
      name: "Pet Supplies Plus",
      email: "petsupplies@gmail.com",
      phone: "9876543226",
      category: "Pet Products",
      orders: 89,
      totalValue: 12345,
      rating: 4.2,
      status: "inactive"
    },
    {
      id: 18,
      name: "Personal Care Hub",
      email: "personalcare@gmail.com",
      phone: "9876543227",
      category: "Personal Care",
      orders: 178,
      totalValue: 27890,
      rating: 4.5,
      status: "active"
    },
    {
      id: 19,
      name: "Cleaning Solutions",
      email: "cleaningsolutions@gmail.com",
      phone: "9876543228",
      category: "Cleaning Products",
      orders: 145,
      totalValue: 15678,
      rating: 4.3,
      status: "active"
    },
    {
      id: 20,
      name: "Paper Products Ltd",
      email: "paperproducts@gmail.com",
      phone: "9876543229",
      category: "Disposables",
      orders: 112,
      totalValue: 18900,
      rating: 4.1,
      status: "active"
    }
  ];
  

  // Fetch customers data
  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setCustomersData(data);
      setLoading(false);
    }, 500);
  }, []);
  if(loading){
    return(
      <Skeleton/>
    )
  }

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get status text
  const getStatusText = (status) => {
    return status === 'active' ? 'Active' : 'Inactive';
  };

  // Filter customers based on search and filters
  const filteredCustomers = customersData.filter(item => {
    const matchesSearch = searchTerm === '' ||
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.contact?.includes(searchTerm);

    const matchesStatus = statusFilter === 'All Status' ||
      getStatusText(item.status) === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Paginate data
  const paginatedData = filteredCustomers.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Calculate total pages
  const totalPages = Math.ceil(filteredCustomers.length / rowsPerPage);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle view customer
  const handleViewCustomer = (row) => {
    console.log('View customer:', row);
    navigate('/dashboard/customers-details')
    // Add your view logic here
  };


  // Get unique statuses for filter
  const statuses = ['All Status', 'Active', 'Inactive', 'block'];

  // Table columns configuration
  const columns = [
    {
      id: 'name',
      header: 'Supplier',
      accessor: 'name',
      minWidth: '200px',
      headerClassName: "text-center flex items-center justify-center",

      render: (row) => (
        <div className="flex items-center pl-2">


          <div className=" flex flex-col">
            <span className="font-normal  text-[16px] text-gray-900 truncate">{row.name}</span>
            <span className="font-normal text-xs text-[#6A7282] leading-4">ID:{row.id}</span>

          </div>
        </div>
      )
    },
    {
      id: 'contact',
      header: 'Contact',
      accessor: 'contact',
      minWidth: '160px',
      headerClassName: "text-center flex items-center justify-center",

      render: (row) => (
        <div>
          <div className="flex flex-row gap-2 ">
            <EmailIcon width={16} height={16} stroke={'#434241'} />
            <span className="text-sm text-[#101828] truncate">{row.email}</span>
            {/* <span className="text-xs text-gray-500">{row.email}</span> */}
          </div>
          <div className="flex flex-row gap-2">
            <PhoneIcon width={16} height={16} stroke={'#434241'} />
            <span className="text-sm text-[#434241]">{row.phone}</span>
            {/* <span className="text-xs text-gray-500">{row.email}</span> */}
          </div>
        </div>
      )
    },
    {
      id: 'category',
      header: 'Category',
      accessor: 'category',
      minWidth: '170px',
      headerClassName: "text-center flex items-center justify-center",
      render: (row) => (
        <div className='inline-flex px-3 py-1 border-bordrColor rounded-xl border'>
          <span className="text-sm text-dark leading-5 truncate">{row.category}</span>
        </div>
      )
    },
    {
      id: 'orders',
      header: 'Orders',
      accessor: 'orders',
      minWidth: '100px',
      headerClassName: "text-center flex  justify-center",
      cellClassName: "flex justify-center",
      render: (row) => (
        <div className='flex items-center gap-2 ml-2'>
          <span className="font-normal text-sm leading-5 text-gray-900">{row.orders}</span>
        </div>
      )
    },
    {
      id: 'totalValue',
      header: 'totalValue',
      accessor: 'totalValue',
      minWidth: '100px',
      headerClassName: "flex justify-center",
      cellClassName: "flex justify-center items-center ",
      render: (row) => (
        <span className="font-normal text-sm leading-5 text-dark">{formatCurrency(row.totalValue)}</span>
      )
    },
    {
      id: 'rating',
      header: 'rating',
      accessor: 'rating',
      minWidth: '120px',
      headerClassName: "text-center flex justify-center",
      cellClassName: " flex justify-center items-center ",
      render: (row) => (
        <div className='flex items-center gap-1'>
          <StarIcon width={16} height={16} fill={'#EAB308'} />
          <span className="text-sm text-[#4A5565] leading-5">{row.rating}</span>
        </div>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      minWidth: '100px',
      headerClassName: "flex justify-center",
      cellClassName: ' justify-center  flex items-center',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block ${row.status === 'active'
          ? 'bg-green-100 text-[#00A63E]'
          : row.status === 'blocked'
            ? 'bg-red-100 text-red-600'
            : 'bg-gray-100 text-gray-600'
          }`}>
          {row.status === 'active'
            ? 'Active'
            : row.status === 'blocked'
              ? 'Blocked'
              : 'Inactive'}
        </span>
      )
    },
    {
      id: 'actions',
      header: 'Action',
      accessor: 'actions',
      headerClassName: "text-center flex justify-center",
      minWidth: '100px',
      render: (row) => (
        // <div className='flex h-full justify-center'>

        //   <div onClick={() => handleViewCustomer(row)} className="flex items-center gap-2 border border-gray-200 rounded-lg justify-center py-2 px-3 hover:bg-gray-50 cursor-pointer">
        //     <HorizontalMoreIcon width={16} height={16} stroke={'#000'} />
        //   </div>
        // </div>
        <div className='flex justify-center items-center h-full relative'>
          <button
            onClick={() => setActiveActionDropdown(activeActionDropdown === row.id ? null : row.id)}
            className="text-dark border border-bordrColor p-2 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <HorizontalMoreIcon className="text-gray-500" />
          </button>

          {/* Action Dropdown */}
          {activeActionDropdown === row.id && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setActiveActionDropdown(null)}
              />
              {/* Change from right-0 to left-0 with transform to shift left */}
              <div className="absolute left-12 top-10 mt-1 w-30 flex justify-center items-center bg-white rounded-lg shadow-lg border border-gray-200 z-20 -translate-x-3/4">
                <button
                  onClick={() => handleViewDetails(row)}
                  className="w-full px-2 py-2 text-left text-xs text-gray-700 hover:bg-gray-100 flex items-center gap-2 first:rounded-t-lg"
                >
                  <Eye size={16} className="text-gray-500" />
                  View Details
                </button>

              </div>
            </>
          )}
        </div>

      )
    }
  ];

  const handleAdd= ()=>{
     navigate('/dashboard/suppliers-add-edit')
  }

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      {/* Header  */}
      <div className='flex items-center justify-between px-4'>
        <Title title={'Suppliers'} des={'Manage supplier database and relationships'} />
        <HeaderButton
          title={'Add Supplier'}
          icon={<PlusIcon width={16} height={16} />}
          className={'bg-[#00C900]   rounded-2xl px-4'}
          titleClass={'text-white font-normal text-sm leading-5'}
          hoverClass='hover:bg-green-600'
          onClick={() => handleAdd()}
        />
      </div>

      {/* Status Cards */}
      <div className='flex gap-4 mt-4'>
        {badge.map((item, index) => (
          <div key={index} className='bg-white flex flex-col justify-between px-6 py-3 gap-2 w-full border-2 rounded-2xl border-gray-200'>
            <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
              {item.title === "Total Purchases" ? `₹${item.value.toLocaleString()}` : item.value}
            </p>
          </div>
        ))}
      </div>

       <Filter 
        tabs={tabs}
        defaultTab="all"
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        showSearch={true}
        searchPlaceholder="Search suppliers..."
      />



      {/* Data Table */}
      <div className='mt-2'>
        <DataTable
          title="Customers List"
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredCustomers.length}
          onPageChange={handlePageChange}
          isLoading={loading}
          emptyMessage="No customers found"
          rowsPerPage={rowsPerPage}
          maxHeight="500px"
        />
      </div>
    </div>
  )
}

export default Suppliers;
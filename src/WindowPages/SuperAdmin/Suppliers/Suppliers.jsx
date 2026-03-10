import React, { useState, useEffect } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import Filter from '../../../components/DeshBoardComponents/common/Filter';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { EditIcon, PhoneIcon, ViewIcon, SearchIcon, BagIcon, LocationIcon, UserIcon, PlusIcon, HorizontalMoreIcon, StarIcon, EmailIcon, StoreIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';

const Suppliers = () => {
  // State management
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [suppliersData, setSuppliersData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeActionDropdown, setActiveActionDropdown] = useState(null);
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [filterState, setFilterState] = useState({ tab: 'all', search: '' })
  const rowsPerPage = 10;

   // Define tabs array
  const tabs = [
    { id: 'all', label: 'All', count: 8 },
    { id: 'active', label: 'Active', count: 4 },
    { id: 'inactive', label: 'Inactive', count: 4 },
    { id: 'bloceked', label: 'Blocked', count: 4 }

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
      value: 4,
    },
    {
      title: "Total Orders",
      value: 1256,
    },
    {
      title: "Total Purchases",
      value: 375000,
    },
  ];
  
  const handleViewDetails = (row) => {
    toast.info(`Viewing Supplier: ${row.supplier}`);
    console.log('View supplier details:', row);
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
      case "Total Orders":
        return "text-[#155DFC]";
      case "Total Purchases":
        return "text-[#9810FA]";
      default:
        return 'text-dark';
    }
  };

  // Updated data based on the reference image
  const data = [
    {
      id: 1,
      store: "Koramangala Store",
      supplier: "Fresh Farms Produce",
      email: "rajesh@freshfarms.com",
      phone: "+91 98765 43210",
      category: "Fruits & Vegetables",
      orders: 156,
      totalValue: 75000,
      status: "active"
    },
    {
      id: 2,
      store: "Koramangala Store",
      supplier: "Amul Dairy Products",
      email: "rajesh@freshfarms.com",
      phone: "+91 98765 43210",
      category: "Dairy",
      orders: 234,
      totalValue: 75000,
      status: "active"
    },
    {
      id: 3,
      store: "Koramangala Store",
      supplier: "Britannia Industries",
      email: "rajesh@freshfarms.com",
      phone: "+91 98765 43210",
      category: "Bakery & Snacks",
      orders: 89,
      totalValue: 75000,
      status: "inactive"
    },
    {
      id: 4,
      store: "Koramangala Store",
      supplier: "Hindustan Unilever",
      email: "rajesh@freshfarms.com",
      phone: "+91 98765 43210",
      category: "Household",
      orders: 178,
      totalValue: 75000,
      status: "inactive"
    },
    {
      id: 5,
      store: "Koramangala Store",
      supplier: "Hindustan Unilever",
      email: "rajesh@freshfarms.com",
      phone: "+91 98765 43210",
      category: "Groceries",
      orders: 45,
      totalValue: 75000,
      status: "active"
    },
    {
      id: 6,
      store: "Koramangala Store",
      supplier: "Hindustan Unilever",
      email: "rajesh@freshfarms.com",
      phone: "+91 98765 43210",
      category: "Bakery & Snacks",
      orders: 178,
      totalValue: 75000,
      status: "inactive"
    },
    {
      id: 7,
      store: "Koramangala Store",
      supplier: "Hindustan Unilever",
      email: "rajesh@freshfarms.com",
      phone: "+91 98765 43210",
      category: "Household",
      orders: 234,
      totalValue: 75000,
      status: "active"
    },
    {
      id: 8,
      store: "Koramangala Store",
      supplier: "Hindustan Unilever",
      email: "rajesh@freshfarms.com",
      phone: "+91 98765 43210",
      category: "Groceries",
      orders: 178,
      totalValue: 75000,
      status: "active"
    }
  ];

  // Fetch suppliers data
  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setSuppliersData(data);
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
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Get status text
  const getStatusText = (status) => {
    return status === 'active' ? 'Active' : 'Inactive';
  };

  // Filter suppliers based on search and filters
  const filteredSuppliers = suppliersData.filter(item => {
    const matchesSearch = searchTerm === '' ||
      item.supplier?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.store?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All Status' ||
      getStatusText(item.status) === statusFilter;

    // Filter by tab
    const matchesTab = filterState.tab === 'all' || 
      (filterState.tab === 'active' && item.status === 'active') ||
      (filterState.tab === 'inactive' && item.status === 'inactive');

    return matchesSearch && matchesStatus && matchesTab;
  });

  // Paginate data
  const paginatedData = filteredSuppliers.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Calculate total pages
  const totalPages = Math.ceil(filteredSuppliers.length / rowsPerPage);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle view supplier
  const handleViewSupplier = (row) => {
    console.log('View supplier:', row);
    navigate('/dashboard/suppliers-details');
  };

  // Get unique statuses for filter
  const statuses = ['All Status', 'Active', 'Inactive'];

  // Table columns configuration based on reference image
  const columns = [
    {
      id: 'store',
      header: 'Store',
      accessor: 'store',
      minWidth: '180px',
      headerClassName: "text-left pl-5",
      render: (row) => (
        <div className="flex items-center pl-2">
          <div className="flex flex-col">
            <span className="font-normal text-[16px] text-gray-900 truncate">{row.store}</span>
          </div>
        </div>
      )
    },
    {
      id: 'supplier',
      header: 'Supplier',
      accessor: 'supplier',
      minWidth: '180px',
      headerClassName: "text-left",
      render: (row) => (
        <div className="flex items-center pl-2">
          <div className="flex flex-col">
            <span className="font-normal text-[16px] text-gray-900 truncate">{row.supplier}</span>
          </div>
        </div>
      )
    },
    {
      id: 'contact',
      header: 'Contact',
      accessor: 'contact',
      minWidth: '200px',
      headerClassName: "text-left",
      render: (row) => (
        <div>
          <div className="flex flex-row gap-2 items-center truncate">
            <EmailIcon width={16} height={16} stroke={'#434241'} />
            <span className="text-sm text-[#101828] truncate">{row.email}</span>
          </div>
          <div className="flex flex-row gap-2 items-center mt-1 truncate">
            <PhoneIcon width={16} height={16} stroke={'#434241'} />
            <span className="text-sm text-[#434241]">{row.phone}</span>
          </div>
        </div>
      )
    },
    {
      id: 'category',
      header: 'Category',
      accessor: 'category',
      minWidth: '170px',
      headerClassName: "text-left",
      render: (row) => (
        <div className='inline-flex px-3 py-1 border border-gray-200 rounded-xl'>
          <span className="text-sm text-dark leading-5 truncate">{row.category}</span>
        </div>
      )
    },
    {
      id: 'orders',
      header: 'Orders',
      accessor: 'orders',
      minWidth: '80px',
      headerClassName: "text-center",
      cellClassName: "text-left",
      render: (row) => (
        <span className="font-normal text-sm leading-5 text-gray-900">{row.orders}</span>
      )
    },
    {
      id: 'totalValue',
      header: 'Total Value',
      accessor: 'totalValue',
      minWidth: '100px',
      headerClassName: "text-center",
      cellClassName: "text-left",
      render: (row) => (
        <span className="font-normal text-sm leading-5 text-dark">{formatCurrency(row.totalValue)}</span>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      minWidth: '100px',
      headerClassName: "text-center flex justify-center",
      cellClassName: 'text-center',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block ${
          row.status === 'active'
            ? 'bg-green-100 text-[#00A63E]'
            : 'bg-gray-100 text-gray-600'
        }`}>
          {row.status === 'active' ? 'Active' : 'Inactive'}
        </span>
      )
    },
    {
      id: 'actions',
      header: 'Action',
      accessor: 'actions',
      headerClassName: "text-center flex justify-center",
      minWidth: '80px',
      render: (row) => (
        <div className='flex justify-center items-center h-full relative'>
          <button
             onClick={() => handleViewDetails(row)}
            className="text-dark border flex items-center gap-2 border-gray-200 px-4 py-1.5 rounded-xl hover:bg-gray-50 transition-colors text-sm"
          >
             <Eye width={16} height={16} />
            View
          </button>

          
        </div>
      )
    }
  ];

  const handleAdd = () => {
    navigate('/dashboard/suppliers-add-edit');
  };

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      {/* Header */}
      <div className='flex items-center justify-between px-4'>
        <Title title={'Suppliers'} des={'Manage supplier database and relationships'} />
        <HeaderButton
          title={'Add Supplier'}
          icon={<PlusIcon width={16} height={16} />}
          className={'bg-[#00C900] rounded-2xl px-4'}
          titleClass={'text-white font-normal text-sm leading-5'}
          hoverClass='hover:bg-green-600'
          onClick={() => handleAdd()}
        />
      </div>

      {/* Status Cards */}
      <div className='grid grid-cols-5 gap-4 mt-4'>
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
      <div className='mt-2 bg-white rounded-2xl p-4'>
        <DataTable
          title="Suppliers List"
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredSuppliers.length}
          onPageChange={handlePageChange}
          isLoading={loading}
          emptyMessage="No suppliers found"
          rowsPerPage={rowsPerPage}
          maxHeight="600px"
        />
        
       
      </div>
    </div>
  )
}

export default Suppliers;
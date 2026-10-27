import React, { useState, useEffect, useMemo } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import Filter from '../../../components/DeshBoardComponents/common/Filter';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { EditIcon, PhoneIcon, ViewIcon, SearchIcon, BagIcon, LocationIcon, UserIcon, StoreIcon, EmailIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Customers = () => {
  // State management
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get('page'), 10);
      if (!isNaN(p) && p > 0) return p;
      const saved = parseInt(sessionStorage.getItem('storeadmin_customers_page'), 10);
      if (!isNaN(saved) && saved > 0) return saved;
    } catch {}
    return 1;
  });
  const [loading, setLoading] = useState(false);
  const [customersData, setCustomersData] = useState([]);
  const [searchTerm, setSearchTerm] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('search') || sessionStorage.getItem('storeadmin_customers_search') || '';
    } catch { return ''; }
  });
  const navigate = useNavigate();
  const [filterState, setFilterState] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return {
        tab: params.get('tab') || sessionStorage.getItem('storeadmin_customers_tab') || 'all',
        search: params.get('search') || sessionStorage.getItem('storeadmin_customers_search') || ''
      };
    } catch {
      return { tab: 'all', search: '' };
    }
  });
  const [statusFilter, setStatusFilter] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const t = params.get('tab') || sessionStorage.getItem('storeadmin_customers_tab') || 'all';
      return t === 'all' ? 'All Status' : t;
    } catch {
      return 'All Status';
    }
  });
  const rowsPerPage = 10;

  // Define dynamic tabs array based on customersData
  const tabs = useMemo(() => [
    { id: 'all', label: 'All', count: customersData.length },
    { id: 'active', label: 'Active', count: customersData.filter(c => c.status === 'active').length },
    { id: 'inactive', label: 'Inactive', count: customersData.filter(c => c.status === 'inactive').length },
    { id: 'blocked', label: 'Blocked', count: customersData.filter(c => c.status === 'blocked').length }
  ], [customersData]);

  // Define dynamic badge metrics array
  const badge = useMemo(() => [
    {
      title: "Total Customers",
      value: customersData.length,
    },
    {
      title: "Active Customers",
      value: customersData.filter(c => c.status === 'active').length,
    },
    {
      title: "Total Orders",
      value: customersData.reduce((acc, c) => acc + (c.totalOrders || 0), 0),
    },
    {
      title: "Total Revenue",
      value: customersData.reduce((acc, c) => acc + (c.totalSpent || 0), 0),
    },
  ], [customersData]);

  const handleFilterChange = (filters) => {
    setFilterState(filters);
    if (filters?.search !== undefined) setSearchTerm(filters.search);
    if (filters?.tab !== undefined) {
      if (filters.tab === 'all') setStatusFilter('All Status');
      else setStatusFilter(filters.tab);
    }
    setCurrentPage(1);
  }

  const handleSearch = (term) => {
    setSearchTerm(term || '');
    setCurrentPage(1);
  }

  const getvalueColor = (title) => {
    switch (title) {
      case "Total Customers":
        return "text-dark";
      case "Active Customers":
        return "text-[#00A63E]";
      case "Total Orders":
        return "text-[#155DFC]";
      case "Total Revenue":
        return "text-[#9810FA]";
      default:
        return 'text-dark';
    }
  };

  // Generate 20 dummy customers
  const allCustomersData = [
    // Customers specific to Selected Store (Store 1: Adinsi Store - Noida Sec 62)
    {
      id: "CUST001",
      storeId: 1,
      storeName: "Adinsi Store - Noida Sec 62",
      storeAddress: "Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309",
      name: "John Smith",
      email: "john.smith@gmail.com",
      avatar: "",
      contact: "+91 98765 43210",
      address: "Flat 402, Tower 3, Sector 62, Noida, Uttar Pradesh 201309",
      address1: "Flat 402, Tower 3, Sector 62",
      address2: "Electronic City",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201309",
      totalOrders: 45,
      totalSpent: 2850.50,
      lastOrder: "2024-02-15",
      status: "active"
    },
    {
      id: "CUST002",
      storeId: 1,
      storeName: "Adinsi Store - Noida Sec 62",
      storeAddress: "Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309",
      name: "Sarah Johnson",
      email: "sarah.j@gmail.com",
      avatar: "https://i.pravatar.cc/150?img=2",
      contact: "+91 98765 43211",
      address: "B-14, Stellar Park, Sector 62, Noida, Uttar Pradesh 201309",
      address1: "B-14, Stellar Park, Sector 62",
      address2: "Stellar Park",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201309",
      totalOrders: 32,
      totalSpent: 1940.75,
      lastOrder: "2024-02-14",
      status: "blocked"
    },
    {
      id: "CUST003",
      storeId: 1,
      storeName: "Adinsi Store - Noida Sec 62",
      storeAddress: "Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309",
      name: "Michael Brown",
      email: "michael.b@gmail.com",
      avatar: "https://i.pravatar.cc/150?img=3",
      contact: "+91 98765 43212",
      address: "House 89, Block C, Sector 63, Noida, Uttar Pradesh 201301",
      address1: "House 89, Block C, Sector 63",
      address2: "Industrial Area",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201301",
      totalOrders: 28,
      totalSpent: 1675.25,
      lastOrder: "2024-02-10",
      status: "inactive"
    },
    {
      id: "CUST004",
      storeId: 1,
      storeName: "Adinsi Store - Noida Sec 62",
      storeAddress: "Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309",
      name: "Emily Davis",
      email: "emily.d@gmail.com",
      avatar: "https://i.pravatar.cc/150?img=4",
      contact: "+91 98765 43213",
      address: "Flat 101, Express Zenith, Sector 77, Noida, Uttar Pradesh 201301",
      address1: "Flat 101, Express Zenith, Sector 77",
      address2: "Sector 77",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201301",
      totalOrders: 56,
      totalSpent: 3420.80,
      lastOrder: "2024-02-13",
      status: "active"
    },
    {
      id: "CUST005",
      storeId: 1,
      storeName: "Adinsi Store - Noida Sec 62",
      storeAddress: "Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309",
      name: "David Wilson",
      email: "david.w@gmail.com",
      avatar: "https://i.pravatar.cc/150?img=5",
      contact: "+91 98765 43214",
      address: "Plot 45, Khora Colony, Sector 62, Noida, Uttar Pradesh 201309",
      address1: "Plot 45, Khora Colony, Sector 62",
      address2: "Khora",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201309",
      totalOrders: 19,
      totalSpent: 1120.30,
      lastOrder: "2024-02-09",
      status: "active"
    },
    {
      id: "CUST006",
      storeId: 1,
      storeName: "Adinsi Store - Noida Sec 62",
      storeAddress: "Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309",
      name: "Lisa Anderson",
      email: "lisa.a@gmail.com",
      avatar: "https://i.pravatar.cc/150?img=6",
      contact: "+91 98765 43215",
      address: "House 23, Sector 59, Noida, Uttar Pradesh 201301",
      address1: "House 23, Sector 59",
      address2: "Sector 59",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201301",
      totalOrders: 41,
      totalSpent: 2560.45,
      lastOrder: "2024-02-12",
      status: "active"
    },
    {
      id: "CUST007",
      storeId: 1,
      storeName: "Adinsi Store - Noida Sec 62",
      storeAddress: "Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309",
      name: "Robert Taylor",
      email: "robert.t@gmail.com",
      avatar: "https://i.pravatar.cc/150?img=7",
      contact: "+91 98765 43216",
      address: "Flat 604, Prateek Laurel, Sector 120, Noida, Uttar Pradesh 201301",
      address1: "Flat 604, Prateek Laurel, Sector 120",
      address2: "Sector 120",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201301",
      totalOrders: 23,
      totalSpent: 1430.90,
      lastOrder: "2024-02-08",
      status: "inactive"
    },
    {
      id: "CUST008",
      storeId: 1,
      storeName: "Adinsi Store - Noida Sec 62",
      storeAddress: "Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309",
      name: "Lakshmi Devi",
      email: "lakshmi.devi@example.com",
      avatar: "https://i.pravatar.cc/150?img=8",
      contact: "+91 80881 11111",
      address: "House No. 45, Near SBI Bank, Sector 62, Noida, Uttar Pradesh 201309",
      address1: "House No. 45, Near SBI Bank",
      address2: "Sector 62",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201309",
      totalOrders: 20,
      totalSpent: 1644.50,
      lastOrder: "2024-02-11",
      status: "active"
    },
    {
      id: "CUST009",
      storeId: 1,
      storeName: "Adinsi Store - Noida Sec 62",
      storeAddress: "Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309",
      name: "William Lee",
      email: "william.l@gmail.com",
      avatar: "https://i.pravatar.cc/150?img=9",
      contact: "+91 98765 43218",
      address: "Tower 5, Supertech Capetown, Sector 74, Noida, Uttar Pradesh 201301",
      address1: "Tower 5, Supertech Capetown, Sector 74",
      address2: "Sector 74",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201301",
      totalOrders: 52,
      totalSpent: 3190.60,
      lastOrder: "2024-02-14",
      status: "active"
    },
    {
      id: "CUST010",
      storeId: 1,
      storeName: "Adinsi Store - Noida Sec 62",
      storeAddress: "Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309",
      name: "Pooja Yadav",
      email: "pooja.yadav@gmail.com",
      avatar: "https://i.pravatar.cc/150?img=10",
      contact: "+91 98765 43219",
      address: "Flat 202, Amrapali Platinum, Sector 119, Noida, Uttar Pradesh 201301",
      address1: "Flat 202, Amrapali Platinum, Sector 119",
      address2: "Sector 119",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201301",
      totalOrders: 29,
      totalSpent: 1740.35,
      lastOrder: "2024-02-07",
      status: "active"
    },

    // Customers from OTHER Stores (Must NOT be shown to Store Admin for Store 1)
    {
      id: "CUST_PUNE_01",
      storeId: 2,
      storeName: "Pune Cloud Store",
      storeAddress: "FC Road, Pune, Maharashtra 411001",
      name: "Rohit Deshmukh",
      email: "rohit.d@gmail.com",
      avatar: "https://i.pravatar.cc/150?img=11",
      contact: "+91 97654 32101",
      address: "12/B, FC Road, Shivaji Nagar, Pune, Maharashtra 411005",
      address1: "12/B, FC Road",
      address2: "Shivaji Nagar",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411005",
      totalOrders: 15,
      totalSpent: 1120.00,
      lastOrder: "2024-02-12",
      status: "active"
    },
    {
      id: "CUST_PUNE_02",
      storeId: 3,
      storeName: "Viman Nagar Store",
      storeAddress: "Viman Nagar, Pune, Maharashtra 411014",
      name: "Neha Joshi",
      email: "neha.j@gmail.com",
      avatar: "https://i.pravatar.cc/150?img=12",
      contact: "+91 97654 32102",
      address: "Plot 88, Viman Nagar, Pune, Maharashtra 411014",
      address1: "Plot 88, Viman Nagar",
      address2: "Viman Nagar",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411014",
      totalOrders: 22,
      totalSpent: 1850.00,
      lastOrder: "2024-02-11",
      status: "active"
    }
  ];

  // Fetch customers data specific to the selected store only
  useEffect(() => {
    setLoading(true);
    // Store Admin is assigned to Store 1 (Adinsi Store - Noida Sec 62)
    // Filter out customers from other stores so only selected store's customers are displayed
    const currentStoreId = 1;
    const storeSpecificCustomers = allCustomersData.filter(
      c => c.storeId === currentStoreId || !c.storeId || c.storeName === 'Adinsi Store - Noida Sec 62'
    );
    setTimeout(() => {
      setCustomersData(storeSpecificCustomers);
      setLoading(false);
    }, 300);
  }, []);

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
  const filteredCustomers = useMemo(() => {
    return customersData.filter(item => {
      const term = (searchTerm || '').trim().toLowerCase();
      const matchesSearch = !term ||
        item.name?.toLowerCase().includes(term) ||
        item.email?.toLowerCase().includes(term) ||
        item.id?.toLowerCase().includes(term) ||
        item.contact?.toLowerCase().includes(term) ||
        item.address?.toLowerCase().includes(term);

      const statusF = (statusFilter || 'All Status').toLowerCase();
      const matchesStatus = statusF === 'all status' || statusF === 'all' ||
        item.status?.toLowerCase() === statusF ||
        getStatusText(item.status).toLowerCase() === statusF;

      return matchesSearch && matchesStatus;
    });
  }, [customersData, searchTerm, statusFilter]);

  // Paginate data
  const paginatedData = filteredCustomers.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Calculate total pages
  const totalPages = Math.ceil(filteredCustomers.length / rowsPerPage);

  // Safe clamping for currentPage
  useEffect(() => {
    if (filteredCustomers.length > 0 && totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [filteredCustomers.length, totalPages, currentPage]);

  // Synchronize state with URL search params and sessionStorage across refreshes
  useEffect(() => {
    try {
      sessionStorage.setItem('storeadmin_customers_page', String(currentPage));
      sessionStorage.setItem('storeadmin_customers_tab', filterState.tab || 'all');
      sessionStorage.setItem('storeadmin_customers_search', filterState.search || searchTerm || '');

      const url = new URL(window.location.href);
      if (currentPage > 1) {
        url.searchParams.set('page', String(currentPage));
      } else {
        url.searchParams.delete('page');
      }

      if (filterState.tab && filterState.tab !== 'all') {
        url.searchParams.set('tab', filterState.tab);
      } else {
        url.searchParams.delete('tab');
      }

      const activeSearch = (filterState.search || searchTerm || '').trim();
      if (activeSearch) {
        url.searchParams.set('search', activeSearch);
      } else {
        url.searchParams.delete('search');
      }

      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch (e) {
      console.error('Failed to sync customers state to URL/storage:', e);
    }
  }, [currentPage, filterState, searchTerm]);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle view customer
  const handleViewCustomer = (row) => {
    navigate('/dashboard/customers-details', { state: { customer: row } });
  };


  // Get unique statuses for filter
  const statuses = ['All Status', 'Active', 'Inactive', 'block'];

  // Table columns configuration
  const columns = [
    {
      id: 'customer',
      header: 'Customer',
      accessor: 'name',
      minWidth: '200px',
      headerClassName: "text-center flex items-center justify-center",

      render: (row) => (
        <div className="flex items-center gap-3">
          {
            row.avatar ? (
              <img
                src={row.avatar}
                alt={row.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
              />
            ) : (
              <div className='bg-[#dbeafe] w-10 h-10 flex rounded-full justify-center items-center'>
                <UserIcon width={20} height={20} stroke={'#155DFC'} />
              </div>
            )
          }

          <div className=" flex flex-col">
            <span className="font-normal text-[16px] text-gray-900 truncate">{row.name}</span>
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
        <div className="flex flex-row items-center gap-2">
          <PhoneIcon width={16} height={16} stroke={'#99A1AF'} />
          <span className="text-sm text-gray-900">{row.contact}</span>
        </div>
      )
    },
    {
      id: 'email',
      header: 'Email',
      accessor: 'email',
      minWidth: '200px',
      headerClassName: "text-center flex items-center justify-center",

      render: (row) => (
        <div className="flex flex-row items-center gap-2">
          <EmailIcon width={16} height={16} stroke={'#99A1AF'} />
          <span className="text-sm text-gray-700 truncate">{row.email}</span>
        </div>
      )
    },
    {
      id: 'totalOrders',
      header: 'Total Orders',
      accessor: 'totalOrders',
      minWidth: '100px',
      headerClassName: "text-center flex  justify-center",
      cellClassName: "flex justify-center",
      render: (row) => (
        <div className='flex items-center gap-2 ml-2'>
          <BagIcon />
          <span className="font-normal text-sm leading-5 text-gray-900">{row.totalOrders}</span>
        </div>
      )
    },
    {
      id: 'totalSpent',
      header: 'Total Spent',
      accessor: 'totalSpent',
      minWidth: '100px',
      headerClassName: "flex justify-center",
      cellClassName: "flex justify-center items-center ",
      render: (row) => (
        <span className="font-normal text-sm leading-5 text-dark">{formatCurrency(row.totalSpent)}</span>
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
        <div className='flex h-full justify-center'>

          <div onClick={() => handleViewCustomer(row)} className="flex items-center gap-2 border border-gray-200 rounded-lg justify-center py-2 px-3 hover:bg-gray-50 cursor-pointer">
            <p className='font-inter font-normal text-sm text-dark leading-5'>View Details</p>
          </div>
        </div>

      )
    }
  ];

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      {/* Header  */}
      <div className='flex items-center justify-between px-4'>
        <Title title={'Customers'} des={'Manage customer database'} />
      </div>

      {/* Status Cards */}
      <div className='flex gap-4 mt-4'>
        {badge.map((item, index) => (
          <div key={index} className='bg-white flex flex-col justify-between px-6 py-3 gap-2 w-full border-2 rounded-2xl border-gray-200'>
            <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
              {item.title === "Total Revenue" ? `$${item.value.toLocaleString()}` : item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filter Tabs Bar */}
      <Filter
        tabs={tabs}
        defaultTab="all"
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        showSearch={true}
        searchPlaceholder="Search customer by name, email, ID or phone..."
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

export default Customers;
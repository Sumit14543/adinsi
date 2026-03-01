import React, { useState, useEffect } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import Filter from '../../../components/DeshBoardComponents/common/Filter';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { EditIcon, PhoneIcon, ViewIcon, SearchIcon, BagIcon, LocationIcon, UserIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Customers = () => {
  // State management
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [customersData, setCustomersData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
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

  const badge = [
    {
      title: "Total Customers",
      value: 20,
    },
    {
      title: "Active Customers",
      value: 16,
    },
    {
      title: "Total Orders",
      value: 156,
    },
    {
      title: "Total Revenue",
      value: 24580,
    },
  ];

  const handleFilterChange = (filters) => {
    setFilterState(filters)
    console.log('Filters changed:', filters)
    // Here you can fetch filtered data from API
  }

  const handleSearch = (searchTerm) => {
    console.log('Search term:', searchTerm)
    // Here you can implement search logic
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
    {
      id: "CUST001",
      name: "John Smith",
      email: "john.smith@email.com",
      avatar: "",
      contact: "+1 (555) 123-4567",
      address: "123 Main St, New York, NY 10001",
      totalOrders: 45,
      totalSpent: 2850.50,
      lastOrder: "2024-02-15",
      status: "active"
    },
    {
      id: "CUST002",
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      avatar: "https://i.pravatar.cc/150?img=2",
      contact: "+1 (555) 234-5678",
      address: "456 Oak Ave, Los Angeles, CA 90001",
      totalOrders: 32,
      totalSpent: 1940.75,
      lastOrder: "2024-02-14",
      status: "blocked"
    },
    {
      id: "CUST003",
      name: "Michael Brown",
      email: "michael.b@email.com",
      avatar: "https://i.pravatar.cc/150?img=3",
      contact: "+1 (555) 345-6789",
      address: "789 Pine Rd, Chicago, IL 60601",
      totalOrders: 28,
      totalSpent: 1675.25,
      lastOrder: "2024-02-10",
      status: "inactive"
    },
    {
      id: "CUST004",
      name: "Emily Davis",
      email: "emily.d@email.com",
      avatar: "https://i.pravatar.cc/150?img=4",
      contact: "+1 (555) 456-7890",
      address: "321 Elm St, Houston, TX 77001",
      totalOrders: 56,
      totalSpent: 3420.80,
      lastOrder: "2024-02-13",
      status: "active"
    },
    {
      id: "CUST005",
      name: "David Wilson",
      email: "david.w@email.com",
      avatar: "https://i.pravatar.cc/150?img=5",
      contact: "+1 (555) 567-8901",
      address: "654 Maple Dr, Phoenix, AZ 85001",
      totalOrders: 19,
      totalSpent: 1120.30,
      lastOrder: "2024-02-09",
      status: "active"
    },
    {
      id: "CUST006",
      name: "Lisa Anderson",
      email: "lisa.a@email.com",
      avatar: "https://i.pravatar.cc/150?img=6",
      contact: "+1 (555) 678-9012",
      address: "987 Cedar Ln, Philadelphia, PA 19101",
      totalOrders: 41,
      totalSpent: 2560.45,
      lastOrder: "2024-02-12",
      status: "active"
    },
    {
      id: "CUST007",
      name: "Robert Taylor",
      email: "robert.t@email.com",
      avatar: "https://i.pravatar.cc/150?img=7",
      contact: "+1 (555) 789-0123",
      address: "147 Birch Way, San Antonio, TX 78201",
      totalOrders: 23,
      totalSpent: 1430.90,
      lastOrder: "2024-02-08",
      status: "inactive"
    },
    {
      id: "CUST008",
      name: "Jennifer Martin",
      email: "jennifer.m@email.com",
      avatar: "https://i.pravatar.cc/150?img=8",
      contact: "+1 (555) 890-1234",
      address: "258 Spruce Ave, San Diego, CA 92101",
      totalOrders: 37,
      totalSpent: 2280.15,
      lastOrder: "2024-02-11",
      status: "active"
    },
    {
      id: "CUST009",
      name: "William Lee",
      email: "william.l@email.com",
      avatar: "https://i.pravatar.cc/150?img=9",
      contact: "+1 (555) 901-2345",
      address: "369 Willow Rd, Dallas, TX 75201",
      totalOrders: 52,
      totalSpent: 3190.60,
      lastOrder: "2024-02-14",
      status: "active"
    },
    {
      id: "CUST010",
      name: "Maria Garcia",
      email: "maria.g@email.com",
      avatar: "https://i.pravatar.cc/150?img=10",
      contact: "+1 (555) 012-3456",
      address: "741 Ash St, San Jose, CA 95101",
      totalOrders: 29,
      totalSpent: 1740.35,
      lastOrder: "2024-02-07",
      status: "active"
    },
    {
      id: "CUST011",
      name: "James Rodriguez",
      email: "james.r@email.com",
      avatar: "https://i.pravatar.cc/150?img=11",
      contact: "+1 (555) 123-7890",
      address: "852 Poplar Ave, Austin, TX 78701",
      totalOrders: 34,
      totalSpent: 2050.70,
      lastOrder: "2024-02-13",
      status: "active"
    },
    {
      id: "CUST012",
      name: "Patricia Martinez",
      email: "patricia.m@email.com",
      avatar: "https://i.pravatar.cc/150?img=12",
      contact: "+1 (555) 234-8901",
      address: "963 Sycamore Dr, Jacksonville, FL 32201",
      totalOrders: 18,
      totalSpent: 1080.45,
      lastOrder: "2024-02-06",
      status: "inactive"
    },
    {
      id: "CUST013",
      name: "Thomas Anderson",
      email: "thomas.a@email.com",
      avatar: "https://i.pravatar.cc/150?img=13",
      contact: "+1 (555) 345-9012",
      address: "159 Hickory Ln, Fort Worth, TX 76101",
      totalOrders: 47,
      totalSpent: 2890.25,
      lastOrder: "2024-02-12",
      status: "active"
    },
    {
      id: "CUST014",
      name: "Nancy White",
      email: "nancy.w@email.com",
      avatar: "https://i.pravatar.cc/150?img=14",
      contact: "+1 (555) 456-0123",
      address: "753 Magnolia St, Columbus, OH 43201",
      totalOrders: 31,
      totalSpent: 1890.80,
      lastOrder: "2024-02-10",
      status: "active"
    },
    {
      id: "CUST015",
      name: "Kevin Harris",
      email: "kevin.h@email.com",
      avatar: "https://i.pravatar.cc/150?img=15",
      contact: "+1 (555) 567-1234",
      address: "246 Chestnut Ave, Charlotte, NC 28201",
      totalOrders: 39,
      totalSpent: 2345.90,
      lastOrder: "2024-02-11",
      status: "active"
    },
    {
      id: "CUST016",
      name: "Laura Clark",
      email: "laura.c@email.com",
      avatar: "https://i.pravatar.cc/150?img=16",
      contact: "+1 (555) 678-2345",
      address: "135 Beech Rd, Indianapolis, IN 46201",
      totalOrders: 25,
      totalSpent: 1520.30,
      lastOrder: "2024-02-09",
      status: "inactive"
    },
    {
      id: "CUST017",
      name: "Daniel Lewis",
      email: "daniel.l@email.com",
      avatar: "https://i.pravatar.cc/150?img=17",
      contact: "+1 (555) 789-3456",
      address: "864 Fir Way, Seattle, WA 98101",
      totalOrders: 43,
      totalSpent: 2630.75,
      lastOrder: "2024-02-14",
      status: "active"
    },
    {
      id: "CUST018",
      name: "Michelle Walker",
      email: "michelle.w@email.com",
      avatar: "https://i.pravatar.cc/150?img=18",
      contact: "+1 (555) 890-4567",
      address: "297 Redwood Dr, Denver, CO 80201",
      totalOrders: 36,
      totalSpent: 2170.40,
      lastOrder: "2024-02-08",
      status: "active"
    },
    {
      id: "CUST019",
      name: "Christopher Hall",
      email: "chris.h@email.com",
      avatar: "https://i.pravatar.cc/150?img=19",
      contact: "+1 (555) 901-5678",
      address: "468 Pine St, Washington, DC 20001",
      totalOrders: 22,
      totalSpent: 1340.60,
      lastOrder: "2024-02-07",
      status: "inactive"
    },
    {
      id: "CUST020",
      name: "Amanda Young",
      email: "amanda.y@email.com",
      avatar: "https://i.pravatar.cc/150?img=20",
      contact: "+1 (555) 012-6789",
      address: "579 Cypress Ave, Boston, MA 02101",
      totalOrders: 48,
      totalSpent: 2950.25,
      lastOrder: "2024-02-13",
      status: "active"
    }
  ];

  // Fetch customers data
  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setCustomersData(allCustomersData);
      setLoading(false);
    }, 500);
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
        <div className="flex flex-row gap-2">
          <PhoneIcon width={16} height={16} stroke={'#99A1AF'} />
          <span className="text-sm text-gray-900">{row.contact}</span>
          {/* <span className="text-xs text-gray-500">{row.email}</span> */}
        </div>
      )
    },
    {
      id: 'address',
      header: 'Address',
      accessor: 'address',
      minWidth: '170px',
      headerClassName: "text-center flex items-center justify-center",
      render: (row) => (
        <div className='flex gap-2'>
          <LocationIcon width={20} height={20} stroke={'#99A1AF'} />
          <span className="text-sm text-dark leading-5 truncate">{row.address}</span>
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
      id: 'lastOrder',
      header: 'Last Order',
      accessor: 'lastOrder',
      minWidth: '120px',
      headerClassName: "text-center flex justify-center",
      cellClassName: " flex justify-center items-center ",
      render: (row) => (
        <span className="text-sm text-[#4A5565] leading-5">{formatDate(row.lastOrder)}</span>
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

      {/* <Filter /> */}
      <Filter
        tabs={tabs}
        defaultTab="all"
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        showSearch={true}
        searchPlaceholder="Search suppliers..."
      />

      {/* Filters Section - Matching Inventory style */}
      {/* <div className='bg-white border border-gray-200 rounded-2xl mt-4 p-3 flex items-center gap-3'>
        <div className='px-4 py-2 flex gap-3 w-full items-center border rounded-xl border-gray-200'>
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type='text'
            placeholder='Search by name, email, ID or contact...'
            className='w-full outline-none bg-transparent'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className='relative group'>
          <div className='flex items-center border min-w-40 justify-between border-gray-200 rounded-xl px-4 py-2 cursor-pointer bg-white'>
            <h1 className="text-sm text-gray-700">{statusFilter}</h1>
            <ChevronDown width={16} height={16} stroke={'#000'} />
          </div>
          <div className='absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10'>
            {statuses.map((status, index) => (
              <div
                key={index}
                className='px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl text-sm text-gray-700'
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </div>
            ))}
          </div>
        </div>
      </div> */}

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
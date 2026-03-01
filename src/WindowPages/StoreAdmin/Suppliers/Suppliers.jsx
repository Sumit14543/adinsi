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
  const rowsPerPage = 10;
  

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

      <Filter />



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
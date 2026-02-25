import React, { useState, useEffect } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { PlusIcon, SearchIcon, ViewIcon, EditIcon, PhoneIcon } from '../../../assets/SvgIcons/SvgIcons'
import { ChevronDown } from 'lucide-react'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import {
  TotalNumOfUsers,
} from '../../../constants/orderConstants';
import { useNavigate } from 'react-router-dom'

const UserManagement = () => {
  // State management
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [ordersData, setOrdersData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [statusFilter, setStatusFilter] = useState('All Status');

  const navigate = useNavigate();

  const badge = [
    {
      title: "Total Users",
      value: 8,
    },
    {
      title: "Active Users",
      value: 8,
    },
    {
      title: "Admins",
      value: 8,
    },
    {
      title: "Suspended",
      value: 8,
    },
  ];

  const fetchOrders = async () => {
    setLoading(true);
    try {
      // Simulate API call
      setTimeout(() => {
        setOrdersData(TotalNumOfUsers);
        setTotalResults(TotalNumOfUsers.length);
        setTotalPages(Math.ceil(TotalNumOfUsers.length / 10));
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrdersData(TotalNumOfUsers);
      setTotalResults(TotalNumOfUsers.length);
      setLoading(false);
    }
  };

  // Fetch orders data
  useEffect(() => {
    fetchOrders();
  }, [currentPage]);

  const getvalueColor = (value) => {
    switch (value) {
      case "Total Users":
        return "text-dark";
      case "Active Users":
        return "text-[#00A63E]";
      case "Admins":
        return "text-[#155DFC]";
      case "Suspended":
        return "text-[#E7000B]";
      default:
        return 'text-dark';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role) => {
    switch (role?.toLowerCase()) {
      case 'admin':
        return 'text-[#1447E6] bg-[#DBEAFE]';
      case 'manager':
        return 'text-[#008236] bg-[#DCFCE7]';
      case 'delivery boy':
        return 'text-[#8200DB] bg-[#F3E8FF]';
      case 'inventory manager':
        return 'text-[#364153] bg-[#F3F4F6]';
      default:
        return 'text-[#364153] bg-[#F3F4F6]';
    }
  };

  const handleManageOrder = (row) => {
    console.log('Manage order:', row);
    navigate('/dashboard/user-details')
    // Add your manage order logic here
  };

  // Filter orders based on search and filters
  const filteredOrders = ordersData.filter(order => {
    const matchesSearch = searchTerm === '' ||
      order.customer?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id?.toLowerCase().includes(searchTerm.toLowerCase());

    // Add role and status filtering logic based on your data structure
    return matchesSearch;
  });

  const capitalizeFirstLetter = (str) => {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();


  }

  const getInitials = (name) => {
    if (!name) return '';
    const nameParts = name.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts[nameParts.length - 1];

    return (firstName.charAt(0).toUpperCase() + lastName.charAt(0).toUpperCase());
  }
  // Define columns configuration
  const columns = [
    {
      id: 'id',
      header: 'User',
      accessor: 'id',
      headerClassName: "flex justify-center",
      cellClassName: 'text-sm font-medium text-gray-900  ',
      minWidth: '280px',
      render: (row) => (
        <div className=' flex items-center gap-3 ml-3'>
          {
            row.image  ? (
              <img
              src={row.image }
              alt='image'
              className='w-12 h-12 rounded-full'
              />
            ) : (
              <div className='bg-[#00A63E] w-13 h-13 rounded-full flex justify-center items-center'>
                <p className='font-bold text-[16px] text-white leading-6'>{getInitials(row.name)}</p>
              </div>

            )
          }

          <div>
            <h1 className='font-normal text-[16px] text-dark leading-6'>{row.name}</h1>
            <h1 className='font-normal text-sm text-[#6A7282] leading-5 mt-2'>{row.email}</h1>
            <h1 className=' font-normal text-sm text-[#6A7282] leading-5'>{row.id}</h1>


          </div>
        </div>
      )
    },
    {
      id: 'role',
      header: 'role',
      headerClassName: "flex justify-center",
      accessor: 'role',
      render: (row) => (
        <div className='flex justify-center items-center  h-full'>
          <span className={` px-4 py-2 rounded-full flex justify-center items-center ${getRoleColor(row?.role)}`}>
            <p className={`font-normal text-sm leading-4 `}>{capitalizeFirstLetter(row?.role)}</p>
          </span>
        </div>

      )
    },
    {
      id: 'department',
      header: 'Department',
      accessor: 'department',
      headerClassName: "flex justify-center",
      cellClassName: 'text-sm font-inter font-medium text-[#292929]',
      render: (row) => (
        <div className='flex items-center h-full'>
          <p className='font-normal text-[16px] leading-6 text-dark'>{row?.department}</p>
        </div>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      headerClassName: "flex justify-center",
      minWidth: '20px',

      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <span className={`w-17 h-7 justify-center items-center rounded-full ${row?.status ? 'bg-[#DCFCE7]' : 'bg-gray-100'} flex`}>
            <p className={`font-normal text-xs leading-5 ${row?.status ? 'text-[#008236]' : 'text-gray-500'}`}>{row.status ? 'Active' : 'Inactive'}</p>
          </span>
        </div>
      )
    },
    {
      id: 'join_date',
      header: 'Joined Date',
      accessor: 'join_date',
      headerClassName: "flex justify-center ",
      render: (row) => {
        const isEmpty = !row.assignTo || row.assignTo === '';
        return (
          <div className='flex justify-center h-full items-center'>
            <p className='font-normal text-[16px] text-[#364153] leading-6'>{row?.join_date}</p>
          </div>
        );
      }
    },
    {
      id: 'last_active',
      header: 'Last Active',
      accessor: 'last_active',
      // cellClassName: 'text-sm bg-pink-300' ,
      // minWidth:'100px',
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex justify-center items-center  h-full'>
          <p className='font-normal text-sm text-[#6A7282] leading-5'>{row.last_active}</p>

        </div>
      )
    },
    {
      id: 'action',
      header: 'Action',
      headerClassName: "flex justify-center",
      accessor: 'action',
      render: (row) => {
        return (
          <div className=' flex justify-center items-center  h-full  '>
            <button
              className="text-dark border border-bordrColor px-3 py-2 rounded-xl  font-inter font-normal text-sm leading-5"
              onClick={() => handleManageOrder(row)}
            >
              View Details
            </button>
          </div>
        );
      }
    }
  ];

  const paginatedData = filteredOrders.slice(
    (currentPage - 1) * 10,
    currentPage * 10
  );

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar'>
      {/* Header  */}
      <div className='flex items-center justify-between px-4'>
        <Title title={'User Management'} des={'Manage admin users, roles and permissions'} />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className={'bg-[#00A63E] rounded-lg'}
          title={'Add User'}
        />
      </div>

      {/* status  */}
      <div className='flex gap-4 mt-4'>
        {badge.map((item, index) => (
          <div key={index} className='bg-light flex flex-col justify-between p-6 w-full border-2 rounded-2xl border-bordrColor h-35'>
            <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className='bg-light border-bordrColor border rounded-2xl mt-4 p-3 flex items-center gap-3'>
        <div className='px-4 py-2 flex gap-3 w-full items-center border rounded-xl border-bordrColor'>
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type='text'
            placeholder='Search by name, email or ID...'
            className='w-full outline-none bg-transparent'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className='flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer'>
          <h1>{roleFilter}</h1>
          <ChevronDown width={16} height={16} stroke={'#000'} />
        </div>
        <div className='flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer'>
          <h1>{statusFilter}</h1>
          <ChevronDown width={16} height={16} stroke={'#000'} />
        </div>
      </div>
      <div className='mt-4'>
        <DataTable
          title="Orders Management"
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No orders found"
          rowsPerPage={10}
        />
      </div>
    </div>
  );
};

export default UserManagement;
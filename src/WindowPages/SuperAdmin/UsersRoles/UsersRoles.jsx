// UsersRoles/index.jsx
import React, { useState, useEffect, useRef } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { SearchIcon, PlusIcon, IIcon, CheckCircleIcon, EmailIcon, PhoneIcon, SuperAdminicon, StoreIcon, TruckIcon, UserIcon, SupportIcon, BlockIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Filter, MoreVertical } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import AddUserModal from './conponents/AddUserModal';
import { RiCloudOffLine, RiMicOffLine } from 'react-icons/ri';

// Dropdown Menu Component
const UserActionMenu = ({ user, onClose, onAction }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const menuItems = [
    {
      label: 'Make Store Admin',
      icon: <StoreIcon width={16} height={16} stroke={'#4A5565'} />,
      action: 'store-admin',
      color: 'text-gray-700'
    },
    {
      label: 'Make Customer Executive',
      icon: <SupportIcon width={16} height={16} stroke={'#4A5565'} />,
      action: 'customer-executive',
      color: 'text-gray-700'
    },
    {
      label: 'Make Delivery Partner',
      icon: <TruckIcon width={16} height={16} stroke={'#4A5565'} />,
      action: 'delivery-partner',
      color: 'text-gray-700'
    },
    {
      label: 'Set Active',
      icon: <CheckCircleIcon width={16} height={16} stroke={'#00A63E'} />,
      action: 'active',
      color: 'text-green-600',
      borderTop: true

    },
    {
      label: 'Set Inactive',
      icon: <RiCloudOffLine width={16} height={16} stroke={'#9CA3AF'} />,
      action: 'inactive',
      color: 'text-gray-500'
    },
    {
      label: 'Suspend User',
      icon: <BlockIcon width={16} height={16} stroke={'#EF4444'} />,
      action: 'suspend',
      color: 'text-red-600',
      borderTop: true
    }
  ];

  const handleAction = (action) => {
    onAction(user, action);
    onClose();
  };

  return (
    <div
      ref={menuRef}
      className="absolute  right-8 -top-2 mt-2 w-56 bg-white rounded-2xl shadow-lg border border-gray-200 py-1 z-100"
      style={{
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
      }}
    >
      {menuItems.map((item, index) => (
        <React.Fragment key={item.action}>
          {item.borderTop && index > 0 && (
            <div className="my-1 border-t border-gray-100" />
          )}
          <button
            onClick={() => handleAction(item.action)}
            className={`w-full px-4 py-2.5 text-sm flex items-center gap-3 hover:bg-gray-50 transition-colors ${item.color}`}
          >
            <span className="w-5 h-5 flex items-center justify-center">
              {item.icon}
            </span>
            <span className="font-medium text-xs">{item.label}</span>
          </button>
        </React.Fragment>
      ))}
    </div>
  );
};

const UsersRoles = ({ embedded = false }) => {
  // State management
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [usersData, setUsersData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [activeMenuUser, setActiveMenuUser] = useState(null);

  const navigate = useNavigate();

  // Mock user data based on the image
  const mockUsersData = [
    {
      id: 1,
      initials: 'RK',
      name: 'Rajesh Kumar',
      email: 'rajesh@freshbasket.com',
      phone: '+91 98765 43210',
      role: 'Super Admin',
      assignedStore: '—',
      status: 'Active',
      lastActive: '2 mins ago'
    },
    {
      id: 2,
      initials: 'PS',
      name: 'Priya Sharma',
      email: 'priya@freshbasket.com',
      phone: '+91 98765 43211',
      role: 'Store Admin',
      assignedStore: 'Koramangala Store',
      status: 'Active',
      lastActive: '1 hour ago'
    },
    {
      id: 3,
      initials: 'AP',
      name: 'Amit Patel',
      email: 'amit@freshbasket.com',
      phone: '+91 98765 43212',
      role: 'Store Admin',
      assignedStore: 'Indiranagar Store',
      status: 'Active',
      lastActive: '30 mins ago'
    },
    {
      id: 4,
      initials: 'SR',
      name: 'Suresh Reddy',
      email: 'suresh@delivery.com',
      phone: '+91 98765 43213',
      role: 'Delivery Partner',
      assignedStore: 'Koramangala Store',
      status: 'Active',
      lastActive: '5 mins ago'
    },
    {
      id: 5,
      initials: 'VR',
      name: 'Venkat Rao',
      email: 'venkat@delivery.com',
      phone: '+91 98765 43214',
      role: 'Delivery Partner',
      assignedStore: 'HSR Layout Store',
      status: 'Inactive',
      lastActive: '2 days ago'
    },
    {
      id: 6,
      initials: 'LD',
      name: 'Lakshmi Devi',
      email: 'lakshmi@email.com',
      phone: '+91 98765 43215',
      role: 'Customer',
      assignedStore: '—',
      status: 'Active',
      lastActive: '1 day ago'
    },
    {
      id: 7,
      initials: 'MA',
      name: 'Mohammed Ali',
      email: 'ali@email.com',
      phone: '+91 98765 43216',
      role: 'Customer',
      assignedStore: '—',
      status: 'Suspended',
      lastActive: '1 week ago'
    },
    {
      id: 8,
      initials: 'KN',
      name: 'Kavitha Nair',
      email: 'kavitha@freshbasket.com',
      phone: '+91 98765 43217',
      role: 'Store Admin',
      assignedStore: 'Whitefield Store',
      status: 'Active',
      lastActive: '15 mins ago'
    }
  ];

  const mockHubUsersData = [
    {
      id: 1,
      initials: 'RK',
      name: 'Rajesh Kumar',
      email: 'rajesh.hub@adinsi.com',
      phone: '+91 98765 43210',
      role: 'Hub Manager',
      assignedStore: 'Central Hub',
      status: 'Active',
      lastActive: 'Just now'
    },
    {
      id: 2,
      initials: 'AV',
      name: 'Anand Verma',
      email: 'anand.im@adinsi.com',
      phone: '+91 98765 43222',
      role: 'Central Hub Inventory Manager',
      assignedStore: 'Central Hub',
      status: 'Active',
      lastActive: '10 mins ago'
    },
    {
      id: 3,
      initials: 'SP',
      name: 'Suresh Patil',
      email: 'suresh.ops@adinsi.com',
      phone: '+91 98765 43233',
      role: 'Operations Supervisor',
      assignedStore: 'Central Hub',
      status: 'Active',
      lastActive: '25 mins ago'
    },
    {
      id: 4,
      initials: 'RG',
      name: 'Rahul Gupta',
      email: 'rahul.grn@adinsi.com',
      phone: '+91 98765 43244',
      role: 'Inbound GRN Lead',
      assignedStore: 'Central Hub',
      status: 'Active',
      lastActive: '40 mins ago'
    },
    {
      id: 5,
      initials: 'DJ',
      name: 'Deepak Joshi',
      email: 'deepak.pack@adinsi.com',
      phone: '+91 98765 43255',
      role: 'Pick & Pack Lead',
      assignedStore: 'Central Hub',
      status: 'Active',
      lastActive: '1 hour ago'
    },
    {
      id: 6,
      initials: 'VS',
      name: 'Vikas Singh',
      email: 'vikas.dispatch@adinsi.com',
      phone: '+91 98765 43266',
      role: 'Dispatch Lead',
      assignedStore: 'Central Hub',
      status: 'Active',
      lastActive: '2 hours ago'
    },
    {
      id: 7,
      initials: 'MY',
      name: 'Mahesh Yadav',
      email: 'mahesh.wh@adinsi.com',
      phone: '+91 98765 43277',
      role: 'Warehouse Associate',
      assignedStore: 'Central Hub',
      status: 'Active',
      lastActive: '3 hours ago'
    },
    {
      id: 8,
      initials: 'PS',
      name: 'Pooja Sharma',
      email: 'pooja.audit@adinsi.com',
      phone: '+91 98765 43288',
      role: 'Stock Auditor',
      assignedStore: 'Central Hub',
      status: 'Inactive',
      lastActive: '1 day ago'
    }
  ];

  // Summary statistics
  const summaryData = [
    {
      title: "Total Users",
      value: 8,
      color: "text-dark"
    },
    {
      title: "Super Admins",
      value: 1,
      color: "text-[#8B5CF6]"
    },
    {
      title: "Store Admins",
      value: 3,
      color: "text-[#3B82F6]"
    },
    {
      title: "Delivery Partners",
      value: 2,
      color: "text-[#F97316]"
    },
    {
      title: "Customers",
      value: 2,
      color: "text-[#00A63E]"
    },
    {
      title: "Active Users",
      value: 6,
      color: "text-[#00A63E]"
    }
  ];

  const fetchUsersData = async () => {
    setLoading(true);
    try {
      setTimeout(() => {
        const sourceData = embedded ? mockHubUsersData : mockUsersData;
        setUsersData(sourceData);
        setTotalResults(sourceData.length);
        setTotalPages(Math.ceil(sourceData.length / 10));
        setLoading(false);
      }, 300);
    } catch (error) {
      console.error('Error fetching users data:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsersData();
  }, [embedded]);

  // Calculate summary statistics dynamically
  const getSummaryStats = () => {
    const total = usersData.length;
    const superAdmins = usersData.filter(u => u.role === 'Super Admin').length;
    const storeAdmins = usersData.filter(u => u.role === 'Store Admin').length;
    const deliveryPartners = usersData.filter(u => u.role === 'Delivery Partner').length;
    const customers = usersData.filter(u => u.role === 'Customer').length;
    const activeUsers = usersData.filter(u => u.status === 'Active').length;

    return {
      total,
      superAdmins,
      storeAdmins,
      deliveryPartners,
      customers,
      activeUsers
    };
  };

  const stats = getSummaryStats();

  // Update handleAddUser function
  const handleAddUser = () => {
    setIsAddUserModalOpen(true);
  };

  // Add function to handle new user addition
  const handleUserAdded = (newUser) => {
    setUsersData(prev => [newUser, ...prev]);
  };

  // Handle user actions from dropdown menu
  const handleUserAction = (user, action) => {
    switch (action) {
      case 'store-admin':
        toast.success(`${user.name} is now a Store Admin`);
        // Update user role logic here
        break;
      case 'customer-executive':
        toast.success(`${user.name} is now a Customer Executive`);
        setUsersData(prev => prev.map(u => u.id === user.id ? { ...u, role: 'Executive' } : u));
        try {
          const stored = JSON.parse(localStorage.getItem('executives_list') || 'null') || [];
          const newExec = {
            id: `EX-${Date.now().toString().slice(-4)}`,
            initials: user.initials || user.name?.substring(0, 2).toUpperCase(),
            name: user.name,
            email: user.email,
            phone: user.phone,
            status: user.status || 'Active',
            assignedStore: user.assignedStore || 'Central Hub',
            joinedDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            callOrders: [],
            totalCallsToday: 0,
            totalCalls: 0
          };
          localStorage.setItem('executives_list', JSON.stringify([newExec, ...stored]));
        } catch (e) {}
        break;
      case 'delivery-partner':
        toast.success(`${user.name} is now a Delivery Partner`);
        // Update user role logic here
        break;
      case 'active':
        toast.success(`${user.name} status set to Active`);
        // Update user status logic here
        break;
      case 'inactive':
        toast.success(`${user.name} status set to Inactive`);
        // Update user status logic here
        break;
      case 'suspend':
        toast.warning(`${user.name} has been suspended`);
        // Update user status logic here
        break;
      default:
        break;
    }
  };

  const handleFilter = () => {
    toast.info('Opening filter options');
  };

  // Filter users data based on search and filters
  const filteredUsersData = usersData.filter(item => {
    const matchesSearch = searchTerm === '' ||
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.phone?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = roleFilter === 'All Roles' ||
      item.role === roleFilter;

    const matchesStatus = statusFilter === 'All Status' ||
      item.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  // Get unique roles for filter
  const uniqueRoles = ['All Roles', ...new Set(usersData.map(item => item.role))];
  const statusFilters = ['All Status', 'Active', 'Inactive', 'Suspended'];

  const getInitialsColor = (name) => {
    const colors = [
      'bg-blue-100 text-blue-600',
      'bg-green-100 text-green-600',
      'bg-purple-100 text-purple-600',
      'bg-orange-100 text-orange-600',
      'bg-pink-100 text-pink-600',
      'bg-indigo-100 text-indigo-600'
    ];
    const index = name.length % colors.length;
    return colors[index];
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active':
        return <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-green-50 text-[#166534] border border-green-200">Active</span>;
      case 'Inactive':
        return <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-gray-50 text-gray-600 border border-gray-200">Inactive</span>;
      case 'Suspended':
        return <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-red-50 text-red-600 border border-red-200">Suspended</span>;
      default:
        return <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-gray-50 text-gray-600 border border-gray-200">{status}</span>;
    }
  };

  const getRoleIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'super admin':
        return <SuperAdminicon width={15} height={15} stroke={'#6B21A8'} />
      case 'executive':
      case 'operations supervisor':
        return <SupportIcon width={15} height={15} stroke={'#7E6F67'} />
      case 'central hub inventory manager':
        return <StoreIcon width={15} height={15} stroke={'#1E40AF'} />
      case 'warehouse manager':
      case 'hub manager':
        return <StoreIcon width={15} height={15} stroke={'#D97706'} />
      case 'store admin':
        return <StoreIcon width={15} height={15} stroke={'#1E40AF'} />
      case 'delivery partner':
      case 'dispatch lead':
        return <TruckIcon width={15} height={15} stroke={'#166534'} />
      default:
        return <UserIcon width={15} height={15} stroke={'#000'} />
    }
  };

  const getRoleColor = (status) => {
    switch (status.toLowerCase()) {
      case 'super admin':
        return 'bg-[#E9D5FF] text-[#6B21A8] border-[#E9D5FF]';
      case 'executive':
      case 'operations supervisor':
        return 'bg-[#F3F4F6] text-[#1F2937] border-[#E5E7EB]';
      case 'central hub inventory manager':
        return 'bg-[#DBEAFE] text-[#1E40AF] border-[#BFDBFE]';
      case 'warehouse manager':
      case 'hub manager':
        return 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]';
      case 'store admin':
        return 'bg-[#DBEAFE] text-[#1E40AF] border-[#BFDBFE]';
      case 'delivery partner':
      case 'dispatch lead':
        return 'bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]';
      default:
        return 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]';
    }
  };

  const columns = [
    {
      id: 'user',
      header: 'USER',
      accessor: 'user',
      headerClassName: "text-left pl-4",
      cellClassName: 'text-sm pl-4',
      minWidth: '250px',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full ${getInitialsColor(row.name)} flex items-center justify-center font-semibold text-sm`}>
            {row.initials}
          </div>
          <div>
            <div className="font-medium text-dark text-[16px]">{row.name}</div>
            <div className="text-xs text-gray-500 mt-1">ID: {row.id}</div>
          </div>
        </div>
      )
    },
    {
      id: 'contact',
      header: 'CONTACT',
      accessor: 'contact',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '220px',
      render: (row) => (
        <div>
          <div className='flex items-center gap-2'>
            <EmailIcon width={16} height={16} stroke={'#7E6F67'} />
            <div className="text-dark font-medium">{row.email}</div>
          </div>
          <div className='flex items-center gap-2'>
            <PhoneIcon width={16} height={16} stroke={'#7E6F67'} />
            <div className="text-xs text-gray-500 mt-1">{row.phone}</div>
          </div>
        </div>
      )
    },
    {
      id: 'role',
      header: 'ROLE',
      accessor: 'role',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '130px',
      render: (row) => (
        <div className={`flex items-center gap-2 px-2 py-1 border-2 rounded-full ${getRoleColor(row.role)}`}>
          {getRoleIcon(row.role)}
          <span className="font-medium text-xs">{row.role}</span>
        </div>
      )
    },
    ...(!embedded ? [{
      id: 'assignedStore',
      header: 'ASSIGNED STORE',
      accessor: 'assignedStore',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '150px',
      render: (row) => (
        <span className={row.assignedStore === '—' ? 'text-gray-400' : 'text-dark'}>
          {row.assignedStore}
        </span>
      )
    }] : []),
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '100px',
      render: (row) => getStatusBadge(row.status)
    },
    {
      id: 'lastActive',
      header: 'LAST ACTIVE',
      accessor: 'lastActive',
      headerClassName: "text-left",
      cellClassName: 'text-sm text-[#7E6F67] font-normal',
      minWidth: '120px',
      render: (row) => (
        <span>{row.lastActive}</span>
      )
    },
    {
      id: 'action',
      header: 'ACTIONS',
      headerClassName: "text-center flex justify-center",
      cellClassName: "flex items-center justify-center gap-2",
      accessor: 'action',
      minWidth: '100px',
      render: (row) => {
        return (
          <div className="flex items-center gap-2 relative">
            <button
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setActiveMenuUser(activeMenuUser?.id === row.id ? null : row)}
            >
              <MoreVertical width={16} height={16} stroke="#4A5565" className='rotate-90' />
            </button>
            
            {activeMenuUser?.id === row.id && (
              <UserActionMenu
                user={row}
                onClose={() => setActiveMenuUser(null)}
                onAction={handleUserAction}
              />
            )}
          </div>
        );
      }
    }
  ];

  const itemsPerPage = 10;
  const paginatedData = filteredUsersData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setTotalPages(Math.ceil(filteredUsersData.length / itemsPerPage));
    setTotalResults(filteredUsersData.length);
  }, [filteredUsersData]);

  const hubSummaryData = [
    { title: "Total Hub Staff", value: usersData.length, color: "text-dark" },
    { title: "Hub Managers", value: usersData.filter(u => (u.role || '').toLowerCase().includes('manager')).length, color: "text-[#1E40AF]" },
    { title: "Operations Leads", value: usersData.filter(u => (u.role || '').toLowerCase().includes('lead') || (u.role || '').toLowerCase().includes('supervisor')).length, color: "text-[#8B5CF6]" },
    { title: "Warehouse Staff", value: usersData.filter(u => (u.role || '').toLowerCase().includes('warehouse') || (u.role || '').toLowerCase().includes('auditor')).length, color: "text-[#D97706]" },
    { title: "Active Staff", value: usersData.filter(u => u.status === 'Active').length, color: "text-[#00A63E]" },
    { title: "Inactive", value: usersData.filter(u => u.status === 'Inactive').length, color: "text-[#EF4444]" }
  ];

  return (
    <div className={`w-full ${embedded ? 'px-0 py-0 bg-transparent' : 'h-full px-5 py-3 overflow-y-auto hide-scrollbar bg-gray-50'}`}>
      {/* Header */}
      {!embedded && (
        <div className='flex items-center justify-between px-4'>
          <div>
            <Title
              title={'Users & Roles'}
              des={'Manage platform users and their access levels'}
              titleClassName={'font-bold text-2xl text-dark'}
            />
          </div>
          <HeaderButton
            icon={<PlusIcon width={16} height={16} />}
            className={'bg-[#00A63E] border border-gray-200 rounded-lg text-white hover:bg-green-700'}
            title={'Add New User'}
            onClick={handleAddUser}
          />
        </div>
      )}

      {/* Summary Cards */}
      {!embedded && (
        <div className='grid grid-cols-6 gap-4 mt-4'>
          {summaryData.map((item, index) => {
            let value = item.value;
            if (item.title === "Total Users") value = stats.total;
            if (item.title === "Super Admins") value = stats.superAdmins;
            if (item.title === "Store Admins") value = stats.storeAdmins;
            if (item.title === "Delivery Partners") value = stats.deliveryPartners;
            if (item.title === "Customers") value = stats.customers;
            if (item.title === "Active Users") value = stats.activeUsers;

            return (
              <div key={index} className='bg-white flex flex-col justify-between px-5 py-4 gap-2 w-full border-2 rounded-2xl border-gray-100'>
                <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
                <p className={`font-bold text-2xl leading-8 ${item.color}`}>
                  {value}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Search and Filters */}
      <div className={`bg-white border border-gray-200 rounded-2xl ${embedded ? 'mt-0' : 'mt-4'} p-4 flex items-center gap-3`}>
        <div className='flex-1 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white'>
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type='text'
            placeholder='Search by name, email, or phone...'
            className='w-full outline-none bg-transparent text-sm'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {embedded && (
          <HeaderButton
            icon={<PlusIcon width={16} height={16} />}
            className={'bg-[#00A63E] border border-gray-200 rounded-lg text-white hover:bg-green-700'}
            title={'Add Hub Staff'}
            onClick={handleAddUser}
          />
        )}

        <button
          onClick={handleFilter}
          className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl bg-white hover:bg-gray-50 transition-colors"
        >
          <Filter width={16} height={16} stroke={'#4A5565'} />
          <span className="text-sm font-medium text-gray-700">Filter</span>
        </button>

        <div className="relative">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer min-w-40"
          >
            {uniqueRoles.map((role, index) => (
              <option key={index} value={role}>{role}</option>
            ))}
          </select>
          <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer min-w-40"
          >
            {statusFilters.map((status, index) => (
              <option key={index} value={status}>{status}</option>
            ))}
          </select>
          <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Table */}
      <div className='mt-4 w-full  overflow-x-auto'>
        <DataTable
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No users found"
          rowsPerPage={itemsPerPage}
          maxHeight="600px"
          hideScrollBar={true}
        />
      </div>
     
      <AddUserModal
        isOpen={isAddUserModalOpen}
        onClose={() => setIsAddUserModalOpen(false)}
        onUserAdded={handleUserAdded}
      />
    </div>
  );
};

export default UsersRoles;
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, CycleCountIcon, UserIcon, PhoneIcon, EmailIcon,  } from '../../../assets/SvgIcons/SvgIcons'; // adjust icon imports
import { ChevronDown, Filter } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import AddUser from './AddUser';
import FilterDialogBox from './FilterDialogBox';
import { CSgetAllusers } from '../../../lib/dummyData';
import { getApiError } from '../../../lib/error';

const UserManagement = () => {
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [usersData, setUsersData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [usernameFilter, setUsernameFilter] = useState('');
  const [mobileFilter, setMobileFilter] = useState('');
  const [emailFilter, setEmailFilter] = useState('');

  // Dialog states
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [dialogMode, setDialogMode] = useState('add');
  const [isFilterDialogOpen, setIsFilterDialogOpen] = useState(false);

  const navigate = useNavigate();

  // Options for dropdowns
  const roleOptions = ['All Roles', 'Admin', 'CH-Inventory Manager', 'Delivery Boy']; // map to user_type codes
  const statusOptions = ['All Status', 'Active', 'Inactive'];

  const rowsPerPage = 10;

  // Helper to map user_type to display role
  const getRoleDisplay = (userType) => {
    switch (userType) {
      case 'AD': return 'Admin';
      case 'IM': return 'CH-Inventory Manager';
      case 'DM': return 'Delivery Boy';
      default: return userType;
    }
  };

  // Fetch users from API
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      // Build filters object for API
      const filters = {
        user_name: usernameFilter || undefined,
        mobile: mobileFilter || undefined,
        email: emailFilter || undefined,
      };

      const response = await CSgetAllusers(currentPage, rowsPerPage, filters);

      if (response?.status === 200) {
        const data = response.data?.results || response.data?.data || [];
        const count = response.data?.count || data.length;
        setUsersData(data);
        setTotalResults(count);
        setTotalPages(Math.ceil(count / rowsPerPage));
      } else {
        toast.error(response?.data?.message || 'Failed to fetch users');
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error(getApiError(error, 'An error occurred while fetching users'));
    } finally {
      setLoading(false);
    }
  }, [currentPage, usernameFilter, mobileFilter, emailFilter]);

  // Fetch when page or advanced filters change
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Client-side filtering for role, status, and search
  const filteredUsers = useMemo(() => {
    let filtered = [...usersData];

    // Search by name, email, mobile
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(user =>
        `${user.first_name} ${user.last_name}`.toLowerCase().includes(term) ||
        user.email?.toLowerCase().includes(term) ||
        user.mobile?.includes(term)
      );
    }

    // Role filter (map user_type to display role)
    if (roleFilter !== 'All Roles') {
      filtered = filtered.filter(user => {
        const displayRole = getRoleDisplay(user.user_type);
        return displayRole === roleFilter;
      });
    }

    // Status filter (is_active)
    if (statusFilter !== 'All Status') {
      const isActive = statusFilter === 'Active';
      filtered = filtered.filter(user => user.is_active === isActive);
    }

    return filtered;
  }, [usersData, searchTerm, roleFilter, statusFilter]);

  // Update pagination based on filtered data
  useEffect(() => {
    setTotalResults(filteredUsers.length);
    setTotalPages(Math.ceil(filteredUsers.length / rowsPerPage));
    setCurrentPage(1);
  }, [filteredUsers]);

  // Paginate filtered data
  const paginatedData = filteredUsers.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Handlers
  const handleAddUser = () => {
    setSelectedUser(null);
    setDialogMode('add');
    setIsAddUserOpen(true);
  };

  const handleCloseDialog = () => {
    setIsAddUserOpen(false);
    setSelectedUser(null);
  };

  const handleViewDetails = (user) => {
    // Pass user data to next screen
    navigate('/dashboard/user-details', { state: { user } });
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setRoleFilter('All Roles');
    setStatusFilter('All Status');
    setUsernameFilter('');
    setMobileFilter('');
    setEmailFilter('');
  };

  const handleApplyAdvancedFilters = (filters) => {
    setUsernameFilter(filters.username);
    setMobileFilter(filters.mobile);
    setEmailFilter(filters.email);
  };

  // Helper functions for UI
  const getvalueColor = (title) => {
    switch (title) {
      case "Total Users": return "text-dark";
      case "Active Users": return "text-[#00A63E]";
      case "Admins": return "text-[#155DFC]";
      case "Suspended": return "text-[#E7000B]";
      default: return "text-dark";
    }
  };

  const getRoleColor = (userType) => {
    const role = getRoleDisplay(userType);
    switch (role?.toLowerCase()) {
      case 'admin': return 'text-[#1447E6] bg-[#DBEAFE]';
      case 'ch-inventory manager':
      case 'inventory manager': return 'text-[#364153] bg-[#F3F4F6]';
      case 'delivery boy': return 'text-[#8200DB] bg-[#F3E8FF]';
      default: return 'text-[#364153] bg-[#F3F4F6]';
    }
  };

  const capitalizeFirstLetter = (str) => {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  };

  const getFullName = (first, last) => {
    return `${capitalizeFirstLetter(first)} ${capitalizeFirstLetter(last)}`;
  };

  // Update badge counts from filtered data
  const totalUsers = filteredUsers.length;
  const activeUsers = filteredUsers.filter(u => u.is_active === true).length;
  const admins = filteredUsers.filter(u => u.user_type === 'AD').length;
  const suspended = filteredUsers.filter(u => u.is_active === false).length;

  const badgeData = [
    { title: "Total Users", value: totalUsers },
    { title: "Active Users", value: activeUsers },
    { title: "Admins", value: admins },
    { title: "Suspended", value: suspended },
  ];

  // Columns configuration
  const columns = [
    {
      id: 'user',
      header: 'User',
      headerClassName: "flex justify-center",
      cellClassName: 'text-sm font-medium text-gray-900',
      minWidth: '280px',
      render: (row) => (
        <div className='flex items-start gap-3 ml-3'>
          <div className='bg-blue-100 w-10 h-10 rounded-full flex justify-center items-center shrink-0'>
            <UserIcon width={20} height={20} />
          </div>
          <div>
            <h1 className='font-normal text-[16px] text-dark leading-6'>
              {getFullName(row.first_name, row.last_name)}
            </h1>
            <div className='flex items-center gap-1 mt-1'>
              <div className={`w-2 h-2 rounded-full ${row.is_mobile_verified ? 'bg-green-500':'bg-red-500'}`}/>
              <PhoneIcon width={14} height={14} stroke={'#6A7282'} />
              <span className='font-normal text-sm text-[#6A7282]'>{row.mobile}</span>
            </div>
            <div className='flex items-center gap-1 mt-1'>
              <div className={`w-2 h-2 rounded-full ${row.is_email_verified ? 'bg-green-500':'bg-red-500'}`}/>
              <EmailIcon width={14} height={14} stroke={'#6A7282'} />
              <span className='font-normal text-sm text-[#6A7282]  max-w-45 truncate'>{row.email}</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'role',
      header: 'Role',
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <span className={`px-4 py-2 rounded-full flex justify-center items-center ${getRoleColor(row.user_type)}`}>
            <p className='font-normal text-sm leading-4'>{getRoleDisplay(row.user_type)}</p>
          </span>
        </div>
      )
    },
    {
      id: 'status',
      header: 'Status',
      headerClassName: "flex justify-center",
      minWidth: '20px',
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <span className={`w-17 h-7 justify-center items-center rounded-full ${row.is_active ? 'bg-[#DCFCE7]' : 'bg-gray-100'} flex`}>
            <p className={`font-normal text-xs leading-5 ${row.is_active ? 'text-[#008236]' : 'text-gray-500'}`}>
              {row.is_active ? 'Active' : 'Inactive'}
            </p>
          </span>
        </div>
      )
    },
     {
    id: 'join_date',
    header: 'Join Date',
    accessor: 'join_date',
    headerClassName: "flex justify-center",
    render: (row) => (
      <div className='flex justify-center h-full items-center'>
        <p className='font-normal text-[16px] text-[#364153] leading-6'>{row?.join_date || '—'}</p>
      </div>
    )
  },
  {
    id: 'last_active',
    header: 'Last Active',
    accessor: 'last_active',
    headerClassName: "flex justify-center",
    render: (row) => (
      <div className='flex justify-center items-center h-full'>
        <p className='font-normal text-sm text-[#6A7282] leading-5'>{row?.last_active || '—'}</p>
      </div>
    )
  },
    {
      id: 'action',
      header: 'Action',
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex justify-center items-center h-full gap-2'>
          <button
            className="text-dark border border-bordrColor px-3 py-2 rounded-xl font-inter font-normal text-sm leading-5 hover:bg-gray-50"
            onClick={() => handleViewDetails(row)}
          >
            View Details
          </button>
        </div>
      )
    }
  ];

  return (
    <div className='w-full bg-gray-100 h-full px-5 py-3 overflow-y-auto hide-scrollbar'>
      {/* Header */}
      <div className='flex items-center justify-between px-4'>
        <Title title={'User Management'} des={'Manage admin users, roles and permissions'} />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className={'bg-[#00A63E] rounded-lg'}
          title={'Add User'}
          onClick={handleAddUser}
        />
      </div>

      {/* Badges */}
      <div className='flex gap-4 mt-4'>
        {badgeData.map((item, index) => (
          <div key={index} className='bg-light flex flex-col justify-between p-6 w-full border-2 rounded-2xl border-bordrColor h-35'>
            <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div className='bg-light border-bordrColor border rounded-2xl mt-4 p-3 flex items-center gap-3 flex-wrap'>
        <div className='px-4 py-2 flex gap-3 w-full md:w-auto flex-1 items-center border rounded-xl border-bordrColor'>
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type='text'
            placeholder='Search by name, email or mobile...'
            className='w-full outline-none bg-transparent'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Role dropdown */}
        <div className='relative min-w-40'>
          <div className='flex items-center border justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white'>
            <h1>{roleFilter}</h1>
            <ChevronDown width={16} height={16} stroke={'#000'} />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="absolute inset-0 opacity-0 cursor-pointer"
          >
            {roleOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>

        {/* Status dropdown */}
        <div className='relative min-w-40'>
          <div className='flex items-center border justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white'>
            <h1>{statusFilter}</h1>
            <ChevronDown width={16} height={16} stroke={'#000'} />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="absolute inset-0 opacity-0 cursor-pointer"
          >
            {statusOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>

        {/* Filter button */}
        <div
          className='flex hover:bg-gray-100 items-center border gap-4 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer'
          onClick={() => setIsFilterDialogOpen(true)}
        >
          <Filter width={16} height={16} stroke={'#000'} />
          <h1>Filter</h1>
        </div>

        {/* Reset button */}
        <div
          className='flex hover:bg-gray-100 items-center border gap-4 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer'
          onClick={handleResetFilters}
        >
          <CycleCountIcon width={16} height={16} stroke={'#000'} />
          <h1>Reset</h1>
        </div>
      </div>

      {/* Table */}
      <div className='mt-4'>
        <DataTable
          title="Users List"
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No users found"
          rowsPerPage={rowsPerPage}
        />
      </div>

      {/* Dialogs */}
      <AddUser
        isOpen={isAddUserOpen}
        onClose={handleCloseDialog}
        user={selectedUser}
        mode={dialogMode}
      />
      <FilterDialogBox
        isOpen={isFilterDialogOpen}
        onClose={() => setIsFilterDialogOpen(false)}
        onFind={handleApplyAdvancedFilters}
        initialFilters={{
          username: usernameFilter,
          mobile: mobileFilter,
          email: emailFilter,
        }}
      />
    </div>
  );
};

export default UserManagement;
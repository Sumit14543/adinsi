// CHUserManagement.jsx
// Central Hub - User Management (Manage Central Hub Admin & Inventory Manager)
import React, { useState, useEffect, useMemo, useRef } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { 
  SearchIcon, 
  PlusIcon, 
  EmailIcon, 
  PhoneIcon, 
  CheckCircleIcon, 
  BlockIcon 
} from '../../../assets/SvgIcons/SvgIcons';
import { MoreVertical, Eye, EyeOff, Trash2 } from 'lucide-react';
import { RiCloudOffLine } from 'react-icons/ri';
import { toast } from 'sonner';

// Initial Mock Users for Central Hub
const initialHubUsers = [
  {
    id: 'USR-8901',
    name: 'OM Sharma',
    initials: 'OS',
    email: 'om.sharma@adinsi.com',
    phone: '+91 98765 43210',
    role: 'Central Hub Admin',
    status: 'Active',
    lastActive: '2 mins ago',
    createdAt: '2026-08-15'
  },
  {
    id: 'USR-8902',
    name: 'Rajesh Verma',
    initials: 'RV',
    email: 'rajesh.verma@adinsi.com',
    phone: '+91 98111 22334',
    role: 'Central Hub Inventory Manager',
    status: 'Active',
    lastActive: '1 hour ago',
    createdAt: '2026-08-20'
  },
  {
    id: 'USR-8903',
    name: 'Sunita Rao',
    initials: 'SR',
    email: 'sunita.rao@adinsi.com',
    phone: '+91 97234 56789',
    role: 'Central Hub Admin',
    status: 'Inactive',
    lastActive: '3 days ago',
    createdAt: '2026-09-01'
  },
  {
    id: 'USR-8904',
    name: 'Vikram Patil',
    initials: 'VP',
    email: 'vikram.patil@adinsi.com',
    phone: '+91 96345 67890',
    role: 'Central Hub Inventory Manager',
    status: 'Active',
    lastActive: 'Yesterday',
    createdAt: '2026-09-12'
  }
];

// Helper to get / set users from localStorage
const getStoredHubUsers = () => {
  try {
    const raw = localStorage.getItem('central_hub_users_v2');
    if (!raw) {
      localStorage.setItem('central_hub_users_v2', JSON.stringify(initialHubUsers));
      return initialHubUsers;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse central_hub_users', e);
    return initialHubUsers;
  }
};

const saveStoredHubUsers = (users) => {
  try {
    localStorage.setItem('central_hub_users_v2', JSON.stringify(users));
  } catch (e) {
    console.error('Failed to save central_hub_users', e);
  }
};

// 3-dot Action Menu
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
      label: 'Set Active',
      icon: <CheckCircleIcon width={16} height={16} stroke={'#00A63E'} />,
      action: 'active',
      color: 'text-green-600',
      show: user.status !== 'Active'
    },
    {
      label: 'Set Inactive',
      icon: <RiCloudOffLine width={16} height={16} stroke={'#9CA3AF'} />,
      action: 'inactive',
      color: 'text-gray-600',
      show: user.status !== 'Inactive'
    },
    {
      label: 'Suspend User',
      icon: <BlockIcon width={16} height={16} stroke={'#EF4444'} />,
      action: 'suspend',
      color: 'text-red-600',
      show: user.status !== 'Suspended',
      borderTop: true
    },
    {
      label: 'Delete User',
      icon: <Trash2 className="w-4 h-4 text-red-600" />,
      action: 'delete',
      color: 'text-red-600',
      borderTop: true
    }
  ].filter(i => i.show !== false);

  const handleAction = (action) => {
    onAction(user, action);
    onClose();
  };

  return (
    <div
      ref={menuRef}
      className="absolute right-8 top-0 mt-1 w-44 bg-white rounded-2xl shadow-xl border border-gray-200 py-1.5 z-50 animate-in fade-in duration-100"
    >
      {menuItems.map((item, index) => (
        <React.Fragment key={item.action}>
          {item.borderTop && index > 0 && (
            <div className="my-1 border-t border-gray-100" />
          )}
          <button
            type="button"
            onClick={() => handleAction(item.action)}
            className={`w-full px-4 py-2 text-xs font-medium flex items-center gap-2.5 hover:bg-gray-50 transition-colors cursor-pointer ${item.color}`}
          >
            <span className="w-4 h-4 flex items-center justify-center shrink-0">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </button>
        </React.Fragment>
      ))}
    </div>
  );
};

const CHUserManagement = ({ embedded = false }) => {
  const [users, setUsers] = useState(() => getStoredHubUsers());
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeMenuUser, setActiveMenuUser] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const itemsPerPage = 10;

  // Form State for Add User
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: 'Central Hub Inventory Manager',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Avatar colors
  const getInitialsColor = (name) => {
    const colors = [
      'bg-blue-100 text-blue-700',
      'bg-green-100 text-green-700',
      'bg-purple-100 text-purple-700',
      'bg-amber-100 text-amber-700',
      'bg-rose-100 text-rose-700'
    ];
    let hash = 0;
    for (let i = 0; i < (name || '').length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  // Role Badge
  const getRoleBadge = (role) => {
    const isCHA = role?.toLowerCase().includes('admin');
    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
        isCHA 
          ? 'bg-purple-50 text-purple-700 border-purple-200' 
          : 'bg-blue-50 text-blue-700 border-blue-200'
      }`}>
        <span className={`w-1.5 h-1.5 rounded-full ${isCHA ? 'bg-purple-600' : 'bg-blue-600'}`}></span>
        {isCHA ? 'Central Hub Admin' : 'Central Hub Inventory Manager'}
      </span>
    );
  };

  // Status Badge
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-[#008236] border border-green-200">
            <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
            Active
          </span>
        );
      case 'Inactive':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gray-50 text-gray-600 border border-gray-200">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
            Inactive
          </span>
        );
      case 'Suspended':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-600 border border-red-200">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
            Suspended
          </span>
        );
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">{status}</span>;
    }
  };

  // Summary Metrics
  const stats = useMemo(() => {
    const total = users.length;
    const active = users.filter(u => u.status === 'Active').length;
    const inactive = users.filter(u => u.status === 'Inactive').length;
    const suspended = users.filter(u => u.status === 'Suspended').length;
    return [
      { title: 'Total Users', value: total, color: 'text-gray-900' },
      { title: 'Active Users', value: active, color: 'text-[#00A63E]' },
      { title: 'Inactive Users', value: inactive, color: 'text-gray-500' },
      { title: 'Suspended Users', value: suspended, color: 'text-red-500' },
    ];
  }, [users]);

  // Filtering
  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      // Role filter
      if (roleFilter !== 'All Roles') {
        const isTargetAdmin = roleFilter.toLowerCase().includes('admin');
        const isUserAdmin = u.role?.toLowerCase().includes('admin');
        if (isTargetAdmin !== isUserAdmin) return false;
      }
      // Status filter
      if (statusFilter !== 'All Status' && u.status !== statusFilter) {
        return false;
      }
      // Search term
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        const matchName = u.name?.toLowerCase().includes(term);
        const matchEmail = u.email?.toLowerCase().includes(term);
        const matchPhone = u.phone?.includes(term);
        const matchId = u.id?.toLowerCase().includes(term);
        const matchRole = u.role?.toLowerCase().includes(term);
        if (!matchName && !matchEmail && !matchPhone && !matchId && !matchRole) return false;
      }
      return true;
    });
  }, [users, roleFilter, statusFilter, searchTerm]);

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage) || 1;
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, currentPage]);

  // Actions
  const handleUserAction = (targetUser, action) => {
    let updated;
    if (action === 'delete') {
      updated = users.filter(u => u.id !== targetUser.id);
      toast.success(`${targetUser.name} deleted successfully`);
    } else {
      const newStatus = action === 'active' ? 'Active' : action === 'inactive' ? 'Inactive' : 'Suspended';
      updated = users.map(u => u.id === targetUser.id ? { ...u, status: newStatus } : u);
      toast.success(`${targetUser.name} status updated to ${newStatus}`);
    }
    setUsers(updated);
    saveStoredHubUsers(updated);
  };

  // Add User Validation & Submit
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handlePhoneChange = (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.startsWith('91')) val = val.slice(2);
    if (val.length > 10) val = val.slice(0, 10);
    setFormData(prev => ({ ...prev, phone: val }));
    if (errors.phone) setErrors(prev => ({ ...prev, phone: null }));
  };

  const handleOpenAddModal = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      role: 'Central Hub Inventory Manager',
      password: ''
    });
    setErrors({});
    setIsAddModalOpen(true);
  };

  const handleSubmitAddUser = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email Address is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) newErrors.email = 'Enter a valid email address';

    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (formData.phone.length !== 10) newErrors.phone = 'Phone number must be 10 digits';

    if (!formData.role) newErrors.role = 'Role is required';

    if (!formData.password.trim()) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const parts = formData.fullName.trim().split(' ');
      const initials = parts.map(p => p[0]).join('').toUpperCase().substring(0, 2) || 'CH';
      const newUser = {
        id: `USR-${Date.now().toString().slice(-4)}`,
        name: formData.fullName.trim(),
        initials,
        email: formData.email.trim().toLowerCase(),
        phone: `+91 ${formData.phone.trim()}`,
        role: formData.role || 'Central Hub Inventory Manager',
        status: 'Active',
        lastActive: 'Just now',
        createdAt: new Date().toISOString().split('T')[0]
      };

      const updated = [newUser, ...users];
      setUsers(updated);
      saveStoredHubUsers(updated);
      setIsSubmitting(false);
      setIsAddModalOpen(false);
      toast.success(`${newUser.role} "${newUser.name}" created successfully!`);
    }, 600);
  };

  // Columns definition
  const columns = [
    {
      id: 'user',
      header: 'USER',
      minWidth: '240px',
      headerClassName: 'pl-4',
      cellClassName: 'pl-4',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full shrink-0 ${getInitialsColor(row.name)} flex items-center justify-center font-bold text-sm shadow-2xs`}>
            {row.initials}
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-gray-900 text-sm truncate">{row.name}</div>
            <div className="text-xs font-mono text-gray-400 mt-0.5">ID: {row.id}</div>
          </div>
        </div>
      )
    },
    {
      id: 'contact',
      header: 'CONTACT',
      minWidth: '220px',
      render: (row) => (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-800">
            <EmailIcon width={14} height={14} stroke={'#6B7280'} />
            <span className="truncate">{row.email}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <PhoneIcon width={14} height={14} stroke={'#9CA3AF'} />
            <span>{row.phone}</span>
          </div>
        </div>
      )
    },
    {
      id: 'role',
      header: 'ROLE',
      minWidth: '240px',
      render: (row) => getRoleBadge(row.role)
    },
    {
      id: 'status',
      header: 'STATUS',
      minWidth: '120px',
      render: (row) => getStatusBadge(row.status)
    },
    {
      id: 'lastActive',
      header: 'LAST ACTIVE',
      minWidth: '130px',
      render: (row) => (
        <span className="text-xs text-gray-500 font-medium">
          {row.lastActive || 'Recently'}
        </span>
      )
    },
    {
      id: 'actions',
      header: 'ACTIONS',
      minWidth: '100px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex items-center justify-center',
      render: (row) => (
        <div className="relative">
          <button
            type="button"
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer text-gray-500 hover:text-gray-800"
            onClick={() => setActiveMenuUser(activeMenuUser?.id === row.id ? null : row)}
            title="User actions"
          >
            <MoreVertical width={16} height={16} className="rotate-90" />
          </button>

          {activeMenuUser?.id === row.id && (
            <UserActionMenu
              user={row}
              onClose={() => setActiveMenuUser(null)}
              onAction={handleUserAction}
            />
          )}
        </div>
      )
    }
  ];

  return (
    <div className={`w-full ${embedded ? 'p-0 bg-transparent' : 'h-full px-5 py-3 overflow-y-auto hide-scrollbar bg-gray-50 flex flex-col gap-4 font-inter'}`}>
      {/* Header */}
      {!embedded && (
        <div className="flex items-center justify-between px-1">
          <Title
            title="User Management"
            des="Manage Central Hub Admin and Inventory Manager staff members"
            titleClassName="font-bold text-2xl text-gray-900"
          />
          <HeaderButton
            icon={<PlusIcon width={18} height={18} />}
            className="bg-[#00A63E] border border-green-600 rounded-xl text-white hover:bg-green-700 shadow-xs cursor-pointer"
            title="Add User"
            onClick={handleOpenAddModal}
          />
        </div>
      )}

      {/* Summary Cards */}
      {!embedded && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((item, index) => (
            <div key={index} className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs flex flex-col justify-between gap-1">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{item.title}</span>
              <span className={`text-2xl font-bold ${item.color}`}>{item.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Search and Filters */}
      <div className="bg-white border border-gray-200 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex-1 min-w-[260px] px-3 py-2 flex items-center gap-2.5 border rounded-xl border-gray-200 bg-gray-50/50 focus-within:bg-white focus-within:border-gray-300 transition-colors">
          <SearchIcon width={16} height={16} stroke={'#9CA3AF'} />
          <input
            type="text"
            placeholder="Search by name, email, phone, role, or ID..."
            className="w-full outline-none bg-transparent text-sm text-gray-800 placeholder-gray-400"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <CustomDropdown
            value={roleFilter}
            onChange={(val) => {
              setRoleFilter(val);
              setCurrentPage(1);
            }}
            options={['All Roles', 'Central Hub Admin', 'Central Hub Inventory Manager']}
            className="w-56"
          />
          <CustomDropdown
            value={statusFilter}
            onChange={(val) => {
              setStatusFilter(val);
              setCurrentPage(1);
            }}
            options={['All Status', 'Active', 'Inactive', 'Suspended']}
            className="w-36"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="w-full overflow-x-auto bg-white rounded-2xl border border-gray-200 shadow-2xs">
        <DataTable
          data={paginatedUsers}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredUsers.length}
          onPageChange={(page) => setCurrentPage(page)}
          emptyMessage="No users found in Central Hub."
          rowsPerPage={itemsPerPage}
          maxHeight="600px"
          hideScrollBar={true}
        />
      </div>

      {/* Add User Modal */}
      <Dialog
        isOpen={isAddModalOpen}
        onClose={() => !isSubmitting && setIsAddModalOpen(false)}
        title="Add User"
        size="md"
        footer={
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="addHubUserForm"
              disabled={isSubmitting}
              className="px-5 py-2 text-sm font-medium text-white bg-[#00A63E] hover:bg-green-700 rounded-xl shadow-xs transition-colors cursor-pointer min-w-[140px] flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Creating...</span>
                </>
              ) : (
                'Add User'
              )}
            </button>
          </div>
        }
      >
        <form id="addHubUserForm" onSubmit={handleSubmitAddUser} className="space-y-4 font-inter">
          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              placeholder="e.g. Rahul Sharma"
              value={formData.fullName}
              onChange={handleInputChange}
              disabled={isSubmitting}
              className={`w-full px-3 py-2 text-sm border rounded-xl outline-none transition-colors ${
                errors.fullName ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-300 focus:border-green-500'
              }`}
            />
            {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>}
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="rahul.sharma@adinsi.com"
              value={formData.email}
              onChange={handleInputChange}
              disabled={isSubmitting}
              className={`w-full px-3 py-2 text-sm border rounded-xl outline-none transition-colors ${
                errors.email ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-300 focus:border-green-500'
              }`}
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 text-sm bg-gray-100 text-gray-600 border border-r-0 border-gray-300 rounded-l-xl select-none">
                +91
              </span>
              <input
                type="tel"
                placeholder="XXXXXXXXXX"
                value={formData.phone}
                onChange={handlePhoneChange}
                disabled={isSubmitting}
                maxLength={10}
                className={`w-full px-3 py-2 text-sm border rounded-r-xl outline-none transition-colors ${
                  errors.phone ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-300 focus:border-green-500'
                }`}
              />
            </div>
            {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
          </div>

          {/* Select Role: Central Hub Admin or Central Hub Inventory Manager */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Role <span className="text-red-500">*</span>
            </label>
            <CustomDropdown
              value={formData.role}
              onChange={(val) => {
                setFormData(prev => ({ ...prev, role: val }));
                if (errors.role) setErrors(prev => ({ ...prev, role: null }));
              }}
              options={[
                { value: 'Central Hub Admin', label: 'Central Hub Admin' },
                { value: 'Central Hub Inventory Manager', label: 'Central Hub Inventory Manager' }
              ]}
              placeholder="Select Role"
              showCheckmark={true}
              disabled={isSubmitting}
              className="w-full"
              triggerClassName={`w-full py-2.5 px-3 rounded-xl border text-sm font-medium transition-colors bg-white ${
                errors.role ? 'border-red-500' : 'border-gray-300 hover:border-gray-400'
              }`}
              menuClassName="border-gray-200 shadow-xl rounded-xl z-50 py-1"
            />
            {errors.role && <p className="mt-1 text-xs text-red-500">{errors.role}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="At least 6 characters"
                value={formData.password}
                onChange={handleInputChange}
                disabled={isSubmitting}
                className={`w-full pl-3 pr-10 py-2 text-sm border rounded-xl outline-none transition-colors ${
                  errors.password ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-300 focus:border-green-500'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
          </div>
        </form>
      </Dialog>
    </div>
  );
};

export default CHUserManagement;

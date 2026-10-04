import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import Filter from '../../../components/DeshBoardComponents/common/Filter';
import { PlusIcon, SearchIcon, PhoneIcon, EmailIcon, UserIcon, StoreIcon } from '../../../assets/SvgIcons/SvgIcons';
import { PhoneCall, ShoppingBag, CheckCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { getStoredExecutives, saveExecutive } from './executiveData';
import { useAuth } from '../../../hooks/useAuth';

const Executives = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const normalizedRole = String(user?.user_type || '').toUpperCase();
  const isSuperAdmin = normalizedRole === 'SUPER_ADMIN' || normalizedRole === 'SA' || !user;

  useEffect(() => {
    if (user && !isSuperAdmin) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, isSuperAdmin, navigate]);

  const [executivesList, setExecutivesList] = useState(() => getStoredExecutives());
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const rowsPerPage = 10;

  // New Executive Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '+91 ',
    assignedStore: 'Koramangala Store'
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync on window focus or storage changes
  useEffect(() => {
    const refreshList = () => {
      setExecutivesList(getStoredExecutives());
    };
    window.addEventListener('focus', refreshList);
    window.addEventListener('storage', refreshList);
    return () => {
      window.removeEventListener('focus', refreshList);
      window.removeEventListener('storage', refreshList);
    };
  }, []);

  // Summary Metrics
  const summaryMetrics = useMemo(() => {
    const total = executivesList.length;
    const active = executivesList.filter(e => e.status === 'Active').length;
    const totalOrdersToday = executivesList.reduce((acc, curr) => {
      const todayOrders = (curr.callOrders || []).filter(o => o.isToday).length;
      return acc + todayOrders;
    }, 0);
    const totalCallsToday = executivesList.reduce((acc, curr) => acc + (curr.totalCallsToday || 0), 0);

    return [
      {
        title: 'Total Executives',
        value: total,
        des: 'Registered team members',
        icon: <UserIcon width={20} height={20} stroke={'#2563EB'} />,
        color: 'text-dark'
      },
      {
        title: 'Active Executives',
        value: active,
        des: 'Currently available',
        icon: <CheckCircle className="w-5 h-5 text-[#008236]" />,
        color: 'text-[#008236]'
      },
      {
        title: 'Total Orders Today',
        value: totalOrdersToday,
        des: 'Call-assisted orders',
        icon: <ShoppingBag className="w-5 h-5 text-[#9333EA]" />,
        color: 'text-[#9333EA]'
      },
      {
        title: 'Total Calls Today',
        value: totalCallsToday,
        des: 'Handled customer calls',
        icon: <PhoneCall className="w-5 h-5 text-[#CA8A04]" />,
        color: 'text-[#CA8A04]'
      }
    ];
  }, [executivesList]);

  // Tab Counts
  const tabCounts = useMemo(() => {
    return {
      all: executivesList.length,
      active: executivesList.filter(e => e.status === 'Active').length,
      inactive: executivesList.filter(e => e.status === 'Inactive').length
    };
  }, [executivesList]);

  // Tabs for standard Filter component
  const tabs = useMemo(() => [
    { id: 'all', label: 'All', count: tabCounts.all },
    { id: 'active', label: 'Active', count: tabCounts.active },
    { id: 'inactive', label: 'Inactive', count: tabCounts.inactive }
  ], [tabCounts]);

  const handleFilterChange = (filters) => {
    setActiveTab(filters.tab);
    setSearchTerm(filters.search || '');
    setCurrentPage(1);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  // Filtered List
  const filteredExecutives = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();
    return executivesList.filter(item => {
      if (activeTab === 'active' && item.status !== 'Active') return false;
      if (activeTab === 'inactive' && item.status !== 'Inactive') return false;

      if (!search) return true;
      return (
        item.name?.toLowerCase().includes(search) ||
        item.email?.toLowerCase().includes(search) ||
        item.phone?.toLowerCase().includes(search) ||
        item.assignedStore?.toLowerCase().includes(search)
      );
    });
  }, [executivesList, activeTab, searchTerm]);

  // Paginated List
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredExecutives.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredExecutives, currentPage, rowsPerPage]);

  const totalPages = Math.ceil(filteredExecutives.length / rowsPerPage) || 1;

  // View Details Handler
  const handleViewDetails = (executive) => {
    navigate('/dashboard/executive-details', { state: { executive } });
  };

  // Avatar Initials Color
  const getInitialsColor = (name = '') => {
    const colors = [
      'bg-blue-100 text-blue-700',
      'bg-purple-100 text-purple-700',
      'bg-green-100 text-[#008236]',
      'bg-amber-100 text-amber-700',
      'bg-rose-100 text-rose-700'
    ];
    const charCode = name.charCodeAt(0) || 0;
    return colors[charCode % colors.length];
  };

  // Add Executive Form Handlers
  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email address is invalid';
    }
    if (!formData.phone.trim() || formData.phone === '+91 ') {
      errors.phone = 'Phone number is required';
    } else if (formData.phone.replace(/\D/g, '').length < 10) {
      errors.phone = 'Valid 10-digit phone number is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreateExecutive = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const nameParts = formData.fullName.trim().split(' ');
      const initials = nameParts.map(p => p[0]).join('').toUpperCase().substring(0, 2) || 'EX';

      const newExecutive = {
        id: `EX-${Date.now().toString().slice(-4)}`,
        initials,
        name: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        status: 'Active',
        assignedStore: formData.assignedStore || 'Central Hub',
        joinedDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        callOrders: [],
        totalCallsToday: 0,
        totalCalls: 0
      };

      const updated = saveExecutive(newExecutive);
      setExecutivesList(updated);

      // Also register to general users list in localStorage if needed
      try {
        const users = JSON.parse(localStorage.getItem('registered_users') || '[]');
        localStorage.setItem('registered_users', JSON.stringify([
          {
            id: Date.now(),
            name: newExecutive.name,
            email: newExecutive.email,
            phone: newExecutive.phone,
            role: 'Executive',
            status: 'Active',
            assignedStore: newExecutive.assignedStore
          },
          ...users
        ]));
      } catch (err) {}

      setIsSubmitting(false);
      setIsAddModalOpen(false);
      setFormData({
        fullName: '',
        email: '',
        phone: '+91 ',
        assignedStore: 'Koramangala Store'
      });
      toast.success(`Executive ${newExecutive.name} added successfully!`);
    }, 400);
  };

  // Table Columns
  const columns = [
    {
      id: 'name',
      header: 'FULL NAME',
      accessor: 'name',
      minWidth: '220px',
      headerClassName: 'text-left pl-4',
      cellClassName: 'pl-4',
      render: (row) => (
        <div className="flex items-center gap-3 py-1">
          <div className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-xs shrink-0 ${getInitialsColor(row.name)}`}>
            {row.initials || row.name?.substring(0, 2).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-[#101828] leading-5">{row.name}</span>
            <span className="text-xs text-[#6A7282]">{row.assignedStore || 'Customer Support'}</span>
          </div>
        </div>
      )
    },
    {
      id: 'phone',
      header: 'PHONE NUMBER',
      accessor: 'phone',
      minWidth: '170px',
      headerClassName: 'text-left',
      render: (row) => (
        <div className="flex items-center gap-2">
          <PhoneIcon width={15} height={15} stroke={'#7E6F67'} />
          <span className="text-sm text-[#434241] font-normal">{row.phone}</span>
        </div>
      )
    },
    {
      id: 'email',
      header: 'EMAIL',
      accessor: 'email',
      minWidth: '220px',
      headerClassName: 'text-left',
      render: (row) => (
        <span className="text-sm text-[#434241] font-normal">{row.email}</span>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      minWidth: '110px',
      headerClassName: 'text-center flex justify-center',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block ${
          row.status === 'Active' ? 'bg-[#DCFCE7] text-[#008236]' : 'bg-gray-100 text-gray-600'
        }`}>
          {row.status}
        </span>
      )
    },
    {
      id: 'actions',
      header: 'ACTION',
      accessor: 'actions',
      minWidth: '120px',
      headerClassName: 'text-center flex justify-center',
      render: (row) => (
        <div className="flex justify-center items-center h-full">
          <button
            onClick={() => handleViewDetails(row)}
            className="text-dark border border-bordrColor px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors text-sm cursor-pointer"
          >
            View Details
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Title
          title={'Executives'}
          des={'Customer support team handling phone calls and assisted orders'}
        />
        <HeaderButton
          onClick={() => setIsAddModalOpen(true)}
          icon={<PlusIcon width={18} height={18} stroke={'#fff'} />}
          title={'Add Executive'}
          titleClass={'text-white font-medium text-sm'}
          hoverClass={'hover:bg-opacity-90'}
        />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mt-2">
        {summaryMetrics.map((item, index) => (
          <div
            key={index}
            className="bg-white flex flex-col justify-between px-5 py-4 gap-1 w-full border-2 rounded-2xl border-gray-200"
          >
            <div className="flex items-center justify-between">
              <h1 className="font-normal text-[#4A5565] text-xs leading-4">{item.title}</h1>
              {item.icon}
            </div>
            <p className={`font-bold text-2xl leading-7 mt-2 ${item.color}`}>
              {item.value}
            </p>
            <p className="font-normal text-xs text-[#6A7282]">{item.des}</p>
          </div>
        ))}
      </div>

      <Filter
        tabs={tabs}
        defaultTab="all"
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        showSearch={true}
        searchPlaceholder="Search by name, email, phone..."
      />

      {/* Executives Data Table */}
      <div className="mt-1">
        <DataTable
          title="Executive Team Members"
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredExecutives.length}
          onPageChange={(page) => setCurrentPage(page)}
          rowsPerPage={rowsPerPage}
          emptyMessage="No executive records found"
          maxHeight="520px"
        />
      </div>

      {/* Add Executive Modal */}
      {isAddModalOpen && (
        <Dialog
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Add New Executive"
          size="md"
        >
          <form onSubmit={handleCreateExecutive} className="space-y-4 p-2">
            <div>
              <label className="block text-xs font-medium text-[#4A5565] mb-1">Full Name *</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Ramesh Chandra"
                  className="w-full border border-bordrColor rounded-xl px-3 py-2 text-sm text-dark focus:outline-none focus:ring-1 focus:ring-green"
                />
              </div>
              {formErrors.fullName && <p className="text-red-500 text-xs mt-1">{formErrors.fullName}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-[#4A5565] mb-1">Email Address *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. ramesh@adinsi.com"
                className="w-full border border-bordrColor rounded-xl px-3 py-2 text-sm text-dark focus:outline-none focus:ring-1 focus:ring-green"
              />
              {formErrors.email && <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-[#4A5565] mb-1">Phone Number *</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => {
                  let v = e.target.value;
                  if (!v.startsWith('+91 ')) v = '+91 ' + v.replace(/^\+91\s*/, '');
                  setFormData({ ...formData, phone: v });
                }}
                placeholder="+91 98765 43210"
                className="w-full border border-bordrColor rounded-xl px-3 py-2 text-sm text-dark focus:outline-none focus:ring-1 focus:ring-green"
              />
              {formErrors.phone && <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-[#4A5565] mb-1">Assigned Store / Hub</label>
              <select
                value={formData.assignedStore}
                onChange={(e) => setFormData({ ...formData, assignedStore: e.target.value })}
                className="w-full border border-bordrColor rounded-xl px-3 py-2 text-sm text-dark bg-white focus:outline-none focus:ring-1 focus:ring-green cursor-pointer"
              >
                <option value="Koramangala Store">Koramangala Store</option>
                <option value="Indiranagar Store">Indiranagar Store</option>
                <option value="Whitefield Store">Whitefield Store</option>
                <option value="HSR Layout Store">HSR Layout Store</option>
                <option value="Central Hub">Central Hub Support</option>
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-bordrColor">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 text-sm rounded-xl border border-bordrColor text-dark hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 text-sm font-medium rounded-xl bg-green text-white hover:bg-opacity-90 transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? 'Adding...' : 'Add Executive'}
              </button>
            </div>
          </form>
        </Dialog>
      )}
    </div>
  );
};

export default Executives;

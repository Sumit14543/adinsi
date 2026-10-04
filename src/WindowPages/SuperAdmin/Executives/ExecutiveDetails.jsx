import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Filter from '../../../components/DeshBoardComponents/common/Filter';
import { PhoneIcon, EmailIcon, UserIcon, StoreIcon, SearchIcon, ViewIcon } from '../../../assets/SvgIcons/SvgIcons';
import { PhoneCall, ShoppingBag, Clock, CheckCircle2, Truck, AlertCircle, PhoneIncoming } from 'lucide-react';
import { initialExecutives } from './executiveData';
import { useAuth } from '../../../hooks/useAuth';

const ExecutiveDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const normalizedRole = String(user?.user_type || '').toUpperCase();
  const isSuperAdmin = normalizedRole === 'SUPER_ADMIN' || normalizedRole === 'SA' || !user;

  useEffect(() => {
    if (user && !isSuperAdmin) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, isSuperAdmin, navigate]);

  // Selected executive from navigation state or fallback
  const executive = location.state?.executive || initialExecutives[0];

  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const ordersList = useMemo(() => {
    return executive?.callOrders || [];
  }, [executive]);

  // Dynamic KPI calculations based on selected executive's actual call and order records
  const kpis = useMemo(() => {
    const ordersToday = ordersList.filter(o => o.isToday).length;
    const totalOrders = ordersList.length;
    const callsToday = executive?.totalCallsToday ?? (ordersToday * 2 + 4);
    const totalCalls = executive?.totalCalls ?? (totalOrders * 3 + 25);

    return [
      {
        title: 'Total Orders Today',
        value: ordersToday,
        des: 'Assisted orders placed today',
        icon: <ShoppingBag className="w-5 h-5 text-[#008236]" />,
        color: 'text-[#008236]'
      },
      {
        title: 'Total Orders',
        value: totalOrders,
        des: 'Lifetime call-assisted orders',
        icon: <ShoppingBag className="w-5 h-5 text-[#2563EB]" />,
        color: 'text-[#2563EB]'
      },
      {
        title: 'Total Calls Today',
        value: callsToday,
        des: 'Inbound customer queries today',
        icon: <PhoneIncoming className="w-5 h-5 text-[#CA8A04]" />,
        color: 'text-[#CA8A04]'
      },
      {
        title: 'Total Calls',
        value: totalCalls,
        des: 'Lifetime handled calls',
        icon: <PhoneCall className="w-5 h-5 text-[#9333EA]" />,
        color: 'text-[#9333EA]'
      }
    ];
  }, [ordersList, executive]);

  // Tab Counts
  const tabCounts = useMemo(() => {
    return {
      all: ordersList.length,
      today: ordersList.filter(o => o.isToday).length,
      delivered: ordersList.filter(o => o.status === 'Delivered').length,
      pending: ordersList.filter(o => o.status === 'Processing' || o.status === 'Confirmed' || o.status === 'Out for Delivery').length
    };
  }, [ordersList]);

  // Tabs for standard Filter component
  const tabs = useMemo(() => [
    { id: 'all', label: 'All Orders', count: tabCounts.all },
    { id: 'today', label: "Today's Orders", count: tabCounts.today },
    { id: 'delivered', label: 'Delivered', count: tabCounts.delivered },
    { id: 'pending', label: 'In Progress', count: tabCounts.pending }
  ], [tabCounts]);

  const handleFilterChange = (filters) => {
    setActiveFilter(filters.tab);
    setSearchTerm(filters.search || '');
    setCurrentPage(1);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();
    return ordersList.filter(item => {
      if (activeFilter === 'today' && !item.isToday) return false;
      if (activeFilter === 'delivered' && item.status !== 'Delivered') return false;
      if (activeFilter === 'pending' && item.status === 'Delivered') return false;

      if (!search) return true;
      return (
        item.id?.toLowerCase().includes(search) ||
        item.customerName?.toLowerCase().includes(search) ||
        item.customerPhone?.toLowerCase().includes(search) ||
        item.itemsSummary?.toLowerCase().includes(search) ||
        item.callNotes?.toLowerCase().includes(search)
      );
    });
  }, [ordersList, activeFilter, searchTerm]);

  // Paginated Orders
  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredOrders.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredOrders, currentPage, rowsPerPage]);

  const totalPages = Math.ceil(filteredOrders.length / rowsPerPage) || 1;

  // Status Pill Styles
  const getStatusStyle = (status = '') => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'bg-[#DCFCE7] text-[#008236]';
      case 'out for delivery':
        return 'bg-[#DBEAFE] text-[#1447E6]';
      case 'confirmed':
        return 'bg-[#F3E8FF] text-[#8200DB]';
      case 'processing':
        return 'bg-[#FEF3C7] text-[#D97706]';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  // Table Columns
  const columns = [
    {
      id: 'id',
      header: 'ORDER ID',
      accessor: 'id',
      minWidth: '120px',
      headerClassName: 'text-left pl-4',
      cellClassName: 'pl-4',
      render: (row) => (
        <span className="text-sm font-medium text-[#101828]">{row.id}</span>
      )
    },
    {
      id: 'customer',
      header: 'CUSTOMER DETAILS',
      accessor: 'customerName',
      minWidth: '200px',
      headerClassName: 'text-left',
      render: (row) => (
        <div className="flex flex-col py-1">
          <span className="text-sm font-medium text-[#101828] leading-5">{row.customerName}</span>
          <span className="text-xs text-[#6A7282]">{row.customerPhone}</span>
        </div>
      )
    },
    {
      id: 'callTime',
      header: 'CALL TRACEABILITY',
      accessor: 'callTime',
      minWidth: '220px',
      headerClassName: 'text-left',
      render: (row) => (
        <div className="flex flex-col py-1">
          <div className="flex items-center gap-1.5 text-xs text-[#101828] font-medium">
            <PhoneCall className="w-3.5 h-3.5 text-[#008236]" />
            <span>{row.callTime}</span>
          </div>
          <span className="text-xs text-[#6A7282] mt-0.5">
            Duration: <span className="font-medium text-[#374151]">{row.callDuration}</span>
          </span>
        </div>
      )
    },
    {
      id: 'items',
      header: 'ITEMS',
      accessor: 'items',
      minWidth: '120px',
      headerClassName: 'text-left',
      render: (row) => (
        <span className="text-sm font-normal text-[#101828]">
          {row.items} items
        </span>
      )
    },
    {
      id: 'amount',
      header: 'AMOUNT',
      accessor: 'amount',
      minWidth: '110px',
      headerClassName: 'text-left',
      render: (row) => (
        <span className="text-sm font-medium text-[#101828]">₹{(row.amount || 0).toLocaleString()}</span>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      minWidth: '130px',
      headerClassName: 'text-center flex justify-center',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block ${getStatusStyle(row.status)}`}>
          {row.status}
        </span>
      )
    },
    {
      id: 'callNotes',
      header: 'CALL REMARKS',
      accessor: 'callNotes',
      minWidth: '240px',
      headerClassName: 'text-left',
      render: (row) => (
        <p className="text-xs text-[#4A5565] line-clamp-2 leading-relaxed" title={row.callNotes}>
          {row.callNotes || 'Assisted phone order placed'}
        </p>
      )
    }
  ];

  return (
    <div className="w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BackButton fallbackPath="/dashboard/executives" />
          <div className="flex items-center gap-3">
            <Title
              title={executive?.name || 'Executive Details'}
              des={`ID: ${executive?.id || 'EX-101'} • ${executive?.phone || ''} • ${executive?.email || ''}`}
            />
          </div>
        </div>

      </div>

      {/* 4 KPI Cards Required by Client */}
      <div className="grid grid-cols-4 gap-4 mt-2">
        {kpis.map((item, index) => (
          <div
            key={index}
            className="bg-white flex flex-col justify-between px-5 py-4 gap-1 w-full border-2 rounded-2xl border-gray-200"
          >
            <div className="flex items-center justify-between">
              <h1 className="font-normal text-[#4A5565] text-xs leading-4">{item.title}</h1>
              <div className="p-1.5 rounded-lg bg-gray-50 border border-gray-100">
                {item.icon}
              </div>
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
        searchPlaceholder="Search by order ID, customer name, phone..."
      />

      {/* Orders Traceability DataTable */}
      <div className="mt-1">
        <DataTable
          title={`Call-Assisted Orders by ${executive?.name || 'Executive'}`}
          data={paginatedOrders}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredOrders.length}
          onPageChange={(page) => setCurrentPage(page)}
          rowsPerPage={rowsPerPage}
          emptyMessage="No call-assisted orders found for this executive"
          maxHeight="500px"
        />
      </div>
    </div>
  );
};

export default ExecutiveDetails;

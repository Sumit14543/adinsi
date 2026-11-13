import React, {useState, useMemo, useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import Card from '../DeliveryPartners/components/Card';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import FilterWithDropDown from '../../../components/DeshBoardComponents/common/FilterWithDropDown';
import CreatePOModal from './CreatePO';
import {
  FileIcon,
  RupeeIcon,
  TruckIcon,
  CheckCircleIcon,
  DeliveredIcon,
  PlusIcon
} from '../../../assets/SvgIcons/SvgIcons';
import { Clock, Eye } from 'lucide-react';
import { toast } from 'sonner';

const initialRequestsData = [
  {
    id: 1,
    requestId: 'REQ-2024-001',
    poNumber: 'REQ-2024-001',
    createdDate: '2024-01-15',
    itemsCount: 40,
    items: ['Mixed Vegetables', 'Fruits', 'Dairy Products'],
    totalAmount: 45000,
    status: 'delivered'
  },
  {
    id: 2,
    requestId: 'REQ-2024-002',
    poNumber: 'REQ-2024-002',
    createdDate: '2024-01-18',
    itemsCount: 28,
    items: ['Milk', 'Cheese', 'Yogurt', 'Paneer'],
    totalAmount: 38500,
    status: 'shipped'
  },
  {
    id: 3,
    requestId: 'REQ-2024-003',
    poNumber: 'REQ-2024-003',
    createdDate: '2024-01-20',
    itemsCount: 31,
    items: ['Bakery Flour', 'Sugar', 'Baking Powder'],
    totalAmount: 22400,
    status: 'pending'
  },
  {
    id: 4,
    requestId: 'REQ-2024-004',
    poNumber: 'REQ-2024-004',
    createdDate: '2024-01-10',
    itemsCount: 41,
    items: ['Beverages', 'Juices', 'Soda'],
    totalAmount: 52000,
    status: 'delivered'
  },
  {
    id: 5,
    requestId: 'REQ-2024-005',
    poNumber: 'REQ-2024-005',
    createdDate: '2024-01-22',
    itemsCount: 35,
    items: ['Meat', 'Poultry', 'Eggs'],
    totalAmount: 67800,
    status: 'pending'
  },
  {
    id: 6,
    requestId: 'REQ-2024-006',
    poNumber: 'REQ-2024-006',
    createdDate: '2024-01-25',
    itemsCount: 50,
    items: ['Rice', 'Wheat Atta', 'Pulses'],
    totalAmount: 89000,
    status: 'confirmed'
  }
];

const CentralHubRestockRequests = () => {
  const navigate = useNavigate();
  const [requestsSearch, setRequestsSearch] = useState('');
  const [requestsFilter, setRequestsFilter] = useState({ value: 'all', label: 'All Status' });
  const [requestsPage, setRequestsPage] = useState(1);
  const [loading] = useState(false);
  const [isCreatePOModalOpen, setIsCreatePOModalOpen] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('modal') === 'restock' || params.get('create') === 'true') return true;
      return sessionStorage.getItem('central_hub_restock_modal_open') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (isCreatePOModalOpen) {
        sessionStorage.setItem('central_hub_restock_modal_open', 'true');
        url.searchParams.set('modal', 'restock');
      } else {
        sessionStorage.removeItem('central_hub_restock_modal_open');
        url.searchParams.delete('modal');
        url.searchParams.delete('create');
      }
      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch (e) {
      console.error(e);
    }
  }, [isCreatePOModalOpen]);
  const [refreshKey, setRefreshKey] = useState(0);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount || 0);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-[#DCFCE7] text-[#008236]';
      case 'shipped':
        return 'bg-[#F3E8FF] text-[#8200DB]';
      case 'confirmed':
        return 'bg-[#DBEAFE] text-[#1447E6]';
      case 'pending':
        return 'bg-[#FEF9C3] text-[#854D0E]';
      default:
        return 'bg-[#F3F4F6] text-[#364153]';
    }
  };

  const getStatusText = (status) => {
    if (!status) return '';
    switch (status) {
      case 'delivered':
        return 'Delivered';
      case 'shipped':
        return 'Shipped';
      case 'confirmed':
        return 'Confirmed';
      case 'pending':
        return 'Pending';
      default:
        const s = String(status || 'pending'); return s.charAt(0).toUpperCase() + s.slice(1);
    }
  };

  const getValueColor = (title) => {
    switch (title) {
      case 'Total Orders':
      case 'Total Requests':
        return 'text-[#2563EB]';
      case 'Pending':
        return 'text-[#CA8A04]';
      case 'Shipped':
        return 'text-[#9333EA]';
      case 'Confirmed':
        return 'text-[#2563EB]';
      case 'Delivered':
        return 'text-[#16A34A]';
      case 'Total Value':
        return 'text-[#B84F0A]';
      default:
        return 'text-dark';
    }
  };

  const filteredRequests = useMemo(() => {
    let list = [...initialRequestsData];
    try {
      const stored = JSON.parse(localStorage.getItem('restocking_requests') || '[]');
      if (Array.isArray(stored) && stored.length > 0) {
        const formatted = stored.map((r, i) => ({
          ...r,
          id: r.id || `REQ-LOCAL-${i}`,
          requestId: r.requestId || r.poNumber || r.id || `REQ-00${i + 7}`,
          poNumber: r.poNumber || r.requestId || r.id || `REQ-00${i + 7}`,
          createdDate: r.createdDate || (r.createdAt ? new Date(r.createdAt).toISOString().split('T')[0] : '2026-10-14'),
          itemsCount: r.itemsCount || (Array.isArray(r.items) ? r.items.length : 1),
          items: Array.isArray(r.items) ? r.items.map(it => (typeof it === 'string' ? it : it.name || it.product || 'Item')) : ['Item'],
          totalAmount: r.totalAmount || (Array.isArray(r.items) ? r.items.reduce((s, it) => s + (it.price || 100) * (it.quantity || 1), 0) : 15000),
          status: String(r.status || 'pending').toLowerCase()
        }));
        list = [...formatted, ...list];
      }
    } catch (e) {
      console.error(e);
    }

    if (requestsFilter.value !== 'all') {
      list = list.filter(r => r.status === requestsFilter.value);
    }
    if (requestsSearch) {
      const q = requestsSearch.toLowerCase();
      list = list.filter(r =>
        (r.requestId && r.requestId.toLowerCase().includes(q)) ||
        (Array.isArray(r.items) && r.items.some(it => String(it || '').toLowerCase().includes(q))) ||
        (r.status && r.status.toLowerCase().includes(q))
      );
    }
    return list;
  }, [requestsFilter, requestsSearch, refreshKey]);

  const paginatedRequests = useMemo(() => {
    return filteredRequests.slice((requestsPage - 1) * 10, requestsPage * 10);
  }, [filteredRequests, requestsPage]);

  const requestBadges = useMemo(() => [
    {
      title: 'Total Requests',
      value: filteredRequests.length,
      icon: <FileIcon width={24} height={24} stroke={'#2563EB'} />
    },
    {
      title: 'Pending',
      value: filteredRequests.filter(r => r.status === 'pending').length,
      icon: <Clock width={24} height={24} stroke={'#CA8A04'} />
    },
    {
      title: 'Shipped',
      value: filteredRequests.filter(r => r.status === 'shipped').length,
      icon: <TruckIcon width={24} height={24} stroke={'#9333EA'} />
    },
    {
      title: 'Confirmed',
      value: filteredRequests.filter(r => r.status === 'confirmed').length,
      icon: <CheckCircleIcon width={24} height={24} stroke={'#2563EB'} />
    },
    {
      title: 'Delivered',
      value: filteredRequests.filter(r => r.status === 'delivered').length,
      icon: <DeliveredIcon width={24} height={24} stroke={'#16A34A'} />
    },
    {
      title: 'Total Value',
      value: filteredRequests.reduce((sum, r) => sum + (r.totalAmount || 0), 0),
      icon: <RupeeIcon width={24} height={24} stroke={'#B84F0A'} />
    }
  ], [filteredRequests]);

  const requestFilterOptions = useMemo(() => [
    { value: 'all', label: 'All Status', count: filteredRequests.length, icon: <FileIcon width={16} height={16} stroke={'#6B7280'} /> },
    { value: 'pending', label: 'Pending', count: filteredRequests.filter(r => r.status === 'pending').length, icon: <Clock width={16} height={16} stroke={'#CA8A04'} /> },
    { value: 'shipped', label: 'Shipped', count: filteredRequests.filter(r => r.status === 'shipped').length, icon: <TruckIcon width={16} height={16} stroke={'#9333EA'} /> },
    { value: 'confirmed', label: 'Confirmed', count: filteredRequests.filter(r => r.status === 'confirmed').length, icon: <CheckCircleIcon width={16} height={16} stroke={'#2563EB'} /> },
    { value: 'delivered', label: 'Delivered', count: filteredRequests.filter(r => r.status === 'delivered').length, icon: <DeliveredIcon width={16} height={16} stroke={'#16A34A'} /> }
  ], [filteredRequests]);

  const requestColumns = [
    {
      id: 'requestId',
      header: 'Request ID',
      accessor: 'requestId',
      headerClassName: 'justify-center text-center',
      cellClassName: 'justify-center text-center',
      minWidth: '150px',
      render: (row) => (
        <div className='flex flex-col items-center justify-center text-center'>
          <p className='font-normal text-[16px] text-dark leading-6'>{row.requestId || row.poNumber}</p>
          {row.id && <p className='font-normal text-[12px] text-[#6A7282] leading-4'>ID: {row.id}</p>}
        </div>
      )
    },
    {
      id: 'date',
      header: 'Date',
      accessor: 'createdDate',
      headerClassName: 'justify-center text-center',
      cellClassName: 'justify-center text-center',
      minWidth: '130px',
      render: (row) => (
        <div className='flex justify-center items-center'>
          <p className='font-normal text-sm text-[#7E6F67] leading-5'>{formatDate(row.createdDate)}</p>
        </div>
      )
    },
    {
      id: 'items',
      header: 'Items',
      accessor: 'items',
      headerClassName: 'justify-center text-center',
      cellClassName: 'justify-center text-center',
      minWidth: '120px',
      render: (row) => {
        const count = row.itemsCount || (Array.isArray(row.items) ? row.items.length : 1);
        return (
          <div className='flex justify-center items-center'>
            <div className='border-bordrColor rounded-2xl border-2 px-3 py-1 flex justify-center items-center'>
              <p className='font-inter font-medium text-xs text-dark leading-4'>{count} items</p>
            </div>
          </div>
        );
      }
    },
    {
      id: 'amount',
      header: 'Amount',
      accessor: 'totalAmount',
      headerClassName: 'justify-center text-center',
      cellClassName: 'justify-center text-center',
      minWidth: '130px',
      render: (row) => (
        <div className='flex justify-center items-center'>
          <p className='font-normal text-[14px] text-dark leading-5'>{formatCurrency(row.totalAmount)}</p>
        </div>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      headerClassName: 'justify-center text-center',
      cellClassName: 'justify-center text-center',
      minWidth: '130px',
      render: (row) => (
        <div className='flex justify-center items-center'>
          <span className={`px-3 py-1.5 rounded-full text-xs font-medium inline-block ${getStatusStyle(row.status)}`}>
            {getStatusText(row.status)}
          </span>
        </div>
      )
    },
    {
      id: 'view',
      header: 'View',
      accessor: 'action',
      headerClassName: 'justify-center text-center',
      cellClassName: 'justify-center text-center',
      minWidth: '110px',
      render: (row) => (
        <div className='flex justify-center items-center'>
          <button
            type="button"
            onClick={() => {
              navigate(`/dashboard/purchase-order-details?request=${row.requestId || row.poNumber || row.id}`, {
                state: { request: row, poData: row }
              });
            }}
            className="px-3.5 py-1.5 border border-bordrColor rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-1.5 cursor-pointer text-gray-700 shadow-2xs hover:text-gray-900 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-gray-500" />
            <span>View</span>
          </button>
        </div>
      )
    }
  ];

  const handleCreatePOModal = (newPO) => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      {/* Header */}
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3'>
        <div className='flex items-center gap-3'>
          <BackButton fallbackPath="/dashboard" />
          <Title
            title={'Restock'}
            des={'Create and track supplier orders for restocking'}
          />
        </div>
        <div className="flex items-center gap-2.5">
          <HeaderButton
            icon={<PlusIcon width={16} height={16} stroke={'#fff'} />}
            className={'bg-[#00A63E] hover:bg-green-700 rounded-xl text-white font-semibold cursor-pointer shadow-xs'}
            title={'Restock'}
            onClick={() => setIsCreatePOModalOpen(true)}
          />
        </div>
      </div>

      {/* Status Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3'>
        {requestBadges.map((item, index) => (
          <Card key={index} className='w-30 flex gap-3 flex-col p-4'>
            <div className='flex items-center justify-between'>
              <span className='font-inter text-sm text-[#7E6F67] leading-5'>{item.title}</span>
              {item.icon}
            </div>
            <span className={`font-inter font-bold text-2xl leading-8 ${getValueColor(item.title)}`}>
              {item.title === "Total Value" ? formatCurrency(item.value) : item.value}
            </span>
          </Card>
        ))}
      </div>

      {/* Filter */}
      <FilterWithDropDown
        onSearch={(query) => {
          setRequestsSearch(query);
          setRequestsPage(1);
        }}
        onFilterChange={(filter) => {
          setRequestsFilter(filter);
          setRequestsPage(1);
        }}
        filters={requestFilterOptions}
        searchPlaceholder="Search by Request ID, items, or status..."
        showSearch={true}
        showFilterCount={true}
      />

      {/* Data Table */}
      <div className='mt-2'>
        <DataTable
          title="Restock List"
          data={paginatedRequests}
          columns={requestColumns}
          showPagination={true}
          currentPage={requestsPage}
          totalPages={Math.ceil(filteredRequests.length / 10) || 1}
          totalResults={filteredRequests.length}
          onPageChange={(page) => setRequestsPage(page)}
          isLoading={loading}
          emptyMessage="No restock requests found"
          rowsPerPage={10}
        />
      </div>

      <CreatePOModal
        isOpen={isCreatePOModalOpen}
        onClose={() => {
          sessionStorage.removeItem('central_hub_restock_modal_open');
          sessionStorage.removeItem('central_hub_restock_draft');
          try {
            const url = new URL(window.location.href);
            url.searchParams.delete('modal');
            url.searchParams.delete('create');
            window.history.replaceState(window.history.state, '', url.pathname + url.search);
          } catch (e) {}
          setIsCreatePOModalOpen(false);
        }}
        onCreatePO={(newPO) => {
          sessionStorage.removeItem('central_hub_restock_modal_open');
          sessionStorage.removeItem('central_hub_restock_draft');
          try {
            const url = new URL(window.location.href);
            url.searchParams.delete('modal');
            url.searchParams.delete('create');
            window.history.replaceState(window.history.state, '', url.pathname + url.search);
          } catch (e) {}
          setIsCreatePOModalOpen(false);
          handleCreatePOModal(newPO);
        }}
        isCentralHubAdmin={true}
      />
    </div>
  );
};

export default CentralHubRestockRequests;

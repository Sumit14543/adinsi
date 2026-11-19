// StockAlerts.jsx
import React, { useState, useEffect, useMemo } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import Dialog from '../../../components/DeshBoardComponents/common/Dialog'
import { 
  TrendingUp, 
  AlertTriangle, 
  TrendingDown, 
  Bell, 
  ShoppingBag,
  Search,
  X,
  Eye,
  Clock,
  CheckCircle2,
  XCircle,
  Trash2,
  Send
} from 'lucide-react'
import { toast } from 'sonner'
import InventoryThresholds, { initialInventoryData } from './InventoryThresholds'
import Notifications from './Notifications'
import ReviewSubmitRequestModal from './ReviewSubmitRequestModal'
import { useAuth } from '../../../hooks/useAuth'
import StoreInventoryStockAlerts from './StoreInventoryStockAlerts'
import { 
  getStoredRestockRequests, 
  updateRestockRequest,
  updateRestockRequestStatus
} from '../../SuperAdmin/StockAlerts/restockRequestsHelper'

const StockAlerts = () => {
  const { user } = useAuth()
  const rawRole = (user?.user_type || user?.role || user?.role_name || '').toUpperCase()
  const isStoreInventoryManager = 
    rawRole === 'STORE_INVENTORY_MANAGER' || 
    rawRole === 'SIM' || 
    (rawRole.includes('INVENTORY') && !rawRole.includes('CENTRAL') && !rawRole.includes('HUB'));

  if (isStoreInventoryManager) {
    return <StoreInventoryStockAlerts />
  }

  return <StoreAdminStockAlerts user={user} />;
};

const StoreAdminStockAlerts = ({ user }) => {
  const [selectedTab, setSelectedTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('tab') || '').toLowerCase().trim();
      if (q === 'restock' || q === 'restock-requests' || q === 'restock_requests') return 'Restock Requests';
      if (q === 'notifications' || q === 'notification' || q === 'notification receiving' || q === 'receiving') {
        return 'Notifications';
      }
      if (q === 'thresholds' || q === 'inventory-thresholds') return 'Inventory Thresholds';
      const saved = sessionStorage.getItem('storeadmin_stock_alerts_tab');
      if (saved && ['Inventory Thresholds', 'Restock Requests', 'Notifications'].includes(saved)) {
        return saved;
      }
    } catch {}
    return 'Inventory Thresholds';
  });

  const [unreadCount, setUnreadCount] = useState(20);
  const [selectedRows, setSelectedRows] = useState([]);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const currentStoreName = user?.store_name || user?.store || 'Noida Sector 62 Cloud Store';

  // Restock Requests state synced from storage
  const [restockRequestsList, setRestockRequestsList] = useState(() => getStoredRestockRequests());
  const [requestSearchTerm, setRequestSearchTerm] = useState('');
  const [requestStatusFilter, setRequestStatusFilter] = useState('All');
  const [selectedRequestDetails, setSelectedRequestDetails] = useState(null);
  const [requestsPage, setRequestsPage] = useState(1);
  const requestsPerPage = 10;

  const refreshRequests = () => {
    setRestockRequestsList(getStoredRestockRequests());
  };

  useEffect(() => {
    window.addEventListener('storage', refreshRequests);
    window.addEventListener('focus', refreshRequests);
    return () => {
      window.removeEventListener('storage', refreshRequests);
      window.removeEventListener('focus', refreshRequests);
    };
  }, []);

  // Sync unread count from localStorage 'store_admin_notifications'
  const syncUnreadCount = () => {
    try {
      const stored = localStorage.getItem('store_admin_notifications');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          const unread = parsed.filter(item => !item.read).length;
          setUnreadCount(unread > 0 ? unread : 0);
          return;
        }
      }
      setUnreadCount(20); // Default matching reference mockup
    } catch {
      setUnreadCount(20);
    }
  };

  useEffect(() => {
    syncUnreadCount();

    const handleStorageChange = (e) => {
      if (e.key === 'store_admin_notifications') {
        syncUnreadCount();
      }
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('store_admin_notification_updated', syncUnreadCount);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('store_admin_notification_updated', syncUnreadCount);
    };
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem('storeadmin_stock_alerts_tab', selectedTab);
      const url = new URL(window.location.href);
      if (selectedTab === 'Notifications') {
        url.searchParams.set('tab', 'notifications');
      } else if (selectedTab === 'Restock Requests') {
        url.searchParams.set('tab', 'restock-requests');
      } else {
        url.searchParams.delete('tab');
      }
      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch {}
  }, [selectedTab]);

  // Status Filter for Inventory Thresholds
  const [activeFilter, setActiveFilter] = useState('All Low Stock');

  const pendingRequestsCount = useMemo(() => {
    return restockRequestsList.filter(r => {
      const st = String(r.status || '').toLowerCase();
      return st.includes('pending');
    }).length;
  }, [restockRequestsList]);

  const requestCounts = useMemo(() => {
    let pending = 0;
    let approved = 0;
    let rejected = 0;
    restockRequestsList.forEach(r => {
      const st = String(r.status || '').toLowerCase();
      if (st.includes('approved')) approved++;
      else if (st.includes('rejected')) rejected++;
      else pending++;
    });
    return {
      total: restockRequestsList.length,
      pending,
      approved,
      rejected
    };
  }, [restockRequestsList]);

  const filteredRestockRequests = useMemo(() => {
    return restockRequestsList.filter(req => {
      if (requestStatusFilter !== 'All') {
        const st = String(req.status || '').toLowerCase();
        if (requestStatusFilter === 'Pending' && !st.includes('pending')) return false;
        if (requestStatusFilter === 'Approved' && !st.includes('approved')) return false;
        if (requestStatusFilter === 'Rejected' && !st.includes('rejected')) return false;
      }
      if (requestSearchTerm.trim()) {
        const term = requestSearchTerm.toLowerCase();
        const matchId = req.id?.toLowerCase().includes(term);
        const matchBy = req.requestedBy?.toLowerCase().includes(term);
        const matchHub = req.hubStore?.toLowerCase().includes(term);
        const matchItems = req.items?.some(i => i.product?.toLowerCase().includes(term) || i.sku?.toLowerCase().includes(term));
        if (!matchId && !matchBy && !matchHub && !matchItems) return false;
      }
      return true;
    });
  }, [restockRequestsList, requestStatusFilter, requestSearchTerm]);

  const totalRequestsPages = Math.ceil(filteredRestockRequests.length / requestsPerPage) || 1;
  const currentRequestsPageData = useMemo(() => {
    const start = (requestsPage - 1) * requestsPerPage;
    return filteredRestockRequests.slice(start, start + requestsPerPage);
  }, [filteredRestockRequests, requestsPage]);

  const formatStatus = (rawStatus) => {
    if (!rawStatus) return 'Pending Review';
    const s = String(rawStatus).toLowerCase();
    if (s.includes('approve')) return 'Approved';
    if (s.includes('reject')) return 'Rejected';
    return 'Pending Review';
  };

  const getRequestStatusBadge = (status) => {
    const formatted = formatStatus(status);
    if (formatted === 'Approved') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-green-100 text-green-800 border border-green-200">
          <CheckCircle2 className="w-3 h-3 text-green-600" /> Approved
        </span>
      );
    }
    if (formatted === 'Rejected') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-red-100 text-red-800 border border-red-200">
          <XCircle className="w-3 h-3 text-red-600" /> Rejected
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-amber-100 text-amber-800 border border-amber-200">
        <Clock className="w-3 h-3 text-amber-600" /> Pending Review
      </span>
    );
  };

  const requestColumns = [
    {
      header: 'Request ID',
      accessor: 'id',
      minWidth: '130px',
      headerClassName: 'pl-2',
      cellClassName: 'pl-2',
      render: (row) => (
        <span className="font-mono text-sm font-semibold text-gray-900">
          {row.id || row.requestId}
        </span>
      )
    },
    {
      header: 'Requested By',
      accessor: 'requestedBy',
      minWidth: '180px',
      headerClassName: 'pl-2',
      cellClassName: 'pl-2',
      render: (row) => {
        // Just the Store Inventory Manager's name, nothing else
        const managerName = (row.requestedBy && !row.requestedBy.toLowerCase().includes('store') && !row.requestedBy.toLowerCase().includes('cloud') && !row.requestedBy.toLowerCase().includes('central'))
          ? row.requestedBy
          : (row.inventoryManager || 'Priya Sharma');
        return (
          <span className="text-sm font-semibold text-gray-900">{managerName}</span>
        );
      }
    },
    {
      header: 'Number of Products',
      accessor: 'totalItems',
      minWidth: '160px',
      headerClassName: 'pl-2',
      cellClassName: 'pl-2',
      render: (row) => {
        const count = row.items?.length || row.totalItems || 0;
        return (
          <span className="text-sm font-inter font-medium text-gray-900">
            {count} {count === 1 ? 'Product' : 'Products'}
          </span>
        );
      }
    },
    {
      header: 'Status',
      accessor: 'status',
      minWidth: '130px',
      headerClassName: 'pl-2',
      cellClassName: 'pl-2',
      render: (row) => getRequestStatusBadge(row.status)
    },
    {
      header: 'Action',
      accessor: 'action',
      minWidth: '110px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedRequestDetails(row.rawRequest || row)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white hover:bg-gray-100 border border-gray-300 rounded-lg shadow-2xs transition-colors cursor-pointer"
          title="View Restock Request"
        >
          <Eye className="w-3.5 h-3.5 text-gray-500" />
          <span>View</span>
        </button>
      )
    }
  ];

  const tabs = [
    {
      title: 'Inventory Thresholds',
      badge: 0
    },
    {
      title: 'Restock Requests',
      badge: pendingRequestsCount
    },
    {
      title: 'Notifications',
      badge: unreadCount > 0 ? unreadCount : 3
    }
  ];

  // 4 Top KPI Cards matching reference image
  const kpiCards = [
    {
      title: 'Total Low Stock',
      value: 20,
      des: 'All items requiring restock',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center">
          <TrendingUp className="w-4 h-4" />
        </div>
      ),
      filter: 'All Low Stock'
    },
    {
      title: 'Critical Items',
      value: 10,
      des: 'Immediate action needed',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center">
          <AlertTriangle className="w-4 h-4" />
        </div>
      ),
      filter: 'Critical'
    },
    {
      title: 'Low Stock Items',
      value: 10,
      des: 'Below min threshold',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-500 flex items-center justify-center">
          <TrendingDown className="w-4 h-4" />
        </div>
      ),
      filter: 'Low Stock'
    },
    {
      title: 'Unread Alerts',
      value: unreadCount,
      des: 'Pending notifications',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-500 flex items-center justify-center">
          <Bell className="w-4 h-4" />
        </div>
      ),
      filter: 'alerts'
    }
  ];

  return (
    <div className='w-full h-full px-6 py-5 overflow-y-auto hide-scrollbar flex flex-col bg-white'>
      {/* Standard Page Title Header matching other pages */}
      <div className='flex items-center justify-between mb-6'>
        <Title
          title={'Stock Alerts'}
          des={'Monitor low stock levels, adjust order quantities, and request replenishment'}
        />
      </div>

      {/* 4 KPI Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'>
        {kpiCards.map((card, index) => (
          <div
            key={index}
            onClick={() => {
              if (card.filter === 'alerts') {
                setSelectedTab('Notifications');
              } else {
                setSelectedTab('Inventory Thresholds');
                setActiveFilter(card.filter);
              }
            }}
            className='bg-white rounded-xl p-4 border border-gray-200 transition-all cursor-pointer hover:shadow-sm'
          >
            <div className='flex items-center justify-between mb-1'>
              <span className='text-xs font-medium text-gray-600 font-inter'>
                {card.title}
              </span>
              {card.icon}
            </div>
            <div className='text-3xl font-bold text-gray-900 font-inter mt-1'>
              {card.value}
            </div>
            <span className='text-xs text-gray-400 font-inter mt-1 block'>
              {card.des}
            </span>
          </div>
        ))}
      </div>

      {/* Tabs and Action Button Row */}
      <div className='flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-4'>
        <div className='inline-flex items-center gap-1.5 bg-gray-100 p-1.5 rounded-2xl border border-gray-200'>
          {tabs.map((item, index) => {
            const isSelected = selectedTab === item.title;
            return (
              <button
                key={index}
                onClick={() => setSelectedTab(item.title)}
                className={`px-5 py-2.5 relative rounded-xl text-sm font-semibold font-inter transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>{item.title}</span>
                {item.badge > 0 && (
                  <span className='ml-2.5 px-2 py-0.5 text-xs font-bold text-white bg-[#22C55E] rounded-full inline-flex items-center justify-center min-w-5 h-5'>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Action Buttons */}
        {selectedTab === 'Inventory Thresholds' && (
          <button
            type='button'
            onClick={() => setIsReviewModalOpen(true)}
            className='inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl text-sm font-semibold font-inter text-white bg-[#00A63E] hover:bg-[#008f35] shadow-sm transition-all cursor-pointer'
          >
            <ShoppingBag className='w-4 h-4 text-white' />
            <span>Review & Submit Request</span>
            <span className='ml-1 w-6 h-6 rounded-full bg-white text-[#00A63E] font-bold text-xs flex items-center justify-center shadow-xs'>
              {selectedRows.length > 0 ? selectedRows.length : 3}
            </span>
          </button>
        )}
      </div>

      {/* Tab Content */}
      {selectedTab === 'Inventory Thresholds' ? (
        <InventoryThresholds 
          activeFilter={activeFilter} 
          setActiveFilter={setActiveFilter} 
          selectedRows={selectedRows}
          setSelectedRows={setSelectedRows}
        />
      ) : selectedTab === 'Restock Requests' ? (
        <div className="mt-4 flex flex-col gap-3 pb-6">
          {/* Filter Bar */}
          <div className="bg-white p-3 rounded-xl border border-gray-200 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            {/* Status Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { label: 'All Requests', val: 'All', count: requestCounts.total },
                { label: 'Pending Review', val: 'Pending', count: requestCounts.pending },
                { label: 'Approved', val: 'Approved', count: requestCounts.approved },
                { label: 'Rejected', val: 'Rejected', count: requestCounts.rejected }
              ].map(st => {
                const isActive = requestStatusFilter === st.val;
                return (
                  <button
                    key={st.val}
                    type="button"
                    onClick={() => {
                      setRequestStatusFilter(st.val);
                      setRequestsPage(1);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                      isActive
                        ? 'bg-gray-900 text-white shadow-xs'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <span>{st.label}</span>
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-800'}`}>
                      {st.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 grow sm:grow-0">
              <div className="relative min-w-[240px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={requestSearchTerm}
                  onChange={(e) => {
                    setRequestSearchTerm(e.target.value);
                    setRequestsPage(1);
                  }}
                  placeholder="Search request ID, store, items..."
                  className="w-full text-xs pl-8 pr-7 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00A63E]"
                />
                {requestSearchTerm && (
                  <button
                    type="button"
                    onClick={() => {
                      setRequestSearchTerm('');
                      setRequestsPage(1);
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Table */}
          <DataTable
            data={currentRequestsPageData}
            columns={requestColumns}
            showPagination={true}
            currentPage={requestsPage}
            totalPages={totalRequestsPages}
            totalResults={filteredRestockRequests.length}
            rowsPerPage={requestsPerPage}
            maxHeight="520px"
            emptyMessage="No restock requests match your filter criteria."
            onPageChange={(page) => setRequestsPage(page)}
          />
        </div>
      ) : (
        <Notifications />
      )}

      {/* Restock Request Details Modal */}
      {selectedRequestDetails && (() => {
        const orderItems = (selectedRequestDetails?.items && selectedRequestDetails.items.length > 0)
          ? selectedRequestDetails.items
          : (selectedRequestDetails?.itemsList && selectedRequestDetails.itemsList.length > 0)
            ? selectedRequestDetails.itemsList
            : [];

        const handleSubmitRestockRequestToCentralHub = () => {
          const reqId = selectedRequestDetails.id || selectedRequestDetails.requestId;
          updateRestockRequestStatus(reqId, 'Pending Central Hub Approval', 'Restock request submitted to Central Hub by Store Admin.');
          
          try {
            const chNotifs = JSON.parse(localStorage.getItem('central_hub_notifications') || '[]');
            chNotifs.unshift({
              id: `notif-${Date.now()}`,
              title: 'New Restock Request Submitted',
              message: `Store Admin (${currentStoreName}) submitted Restock Request ${reqId} for Central Hub review.`,
              type: 'restock',
              requestId: reqId,
              date: new Date().toISOString(),
              read: false
            });
            localStorage.setItem('central_hub_notifications', JSON.stringify(chNotifs));

            const adminNotifs = JSON.parse(localStorage.getItem('admin_notifications') || '[]');
            adminNotifs.unshift({
              id: `notif-${Date.now()}`,
              title: 'New Restock Request Submitted',
              message: `Store Admin (${currentStoreName}) submitted Restock Request ${reqId}.`,
              type: 'restock',
              requestId: reqId,
              date: new Date().toISOString(),
              read: false
            });
            localStorage.setItem('admin_notifications', JSON.stringify(adminNotifs));
          } catch (e) {
            console.error('Error saving notification', e);
          }

          setRestockRequestsList(getStoredRestockRequests());
          toast.success(`Restock Request ${reqId} submitted to Central Hub successfully!`);
          setSelectedRequestDetails(null);
        };

        const handleDeleteItem = (index) => {
          const nextItems = [...orderItems];
          if (nextItems.length <= 1) {
            toast.error('A restock request must have at least one product.');
            return;
          }
          nextItems.splice(index, 1);
          const updated = {
            ...selectedRequestDetails,
            items: nextItems,
            totalItems: nextItems.length
          };
          setSelectedRequestDetails(updated);
          updateRestockRequest(updated);
          setRestockRequestsList(getStoredRestockRequests());
          toast.success('Product deleted from restock request.');
        };

        return (
          <Dialog
            isOpen={true}
            onClose={() => setSelectedRequestDetails(null)}
            title=""
            size="xl"
          >
            <div className="w-full">
              {/* Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 -mt-2">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag width={20} height={20} className="text-[#00A63E]" />
                  <h2 className="font-inter font-bold text-lg text-gray-900">Restock Request Details</h2>
                  <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 border border-gray-200">
                    {selectedRequestDetails.id || selectedRequestDetails.requestId}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-medium text-[#7E6F67]">
                    Total Products:
                  </span>
                  <span className="text-xs font-bold px-3 py-1 rounded-full border bg-[#DCFCE7] text-[#008236] border-[#BBF7D0]">
                    {orderItems.length} {orderItems.length === 1 ? 'Product' : 'Products'}
                  </span>
                </div>
              </div>

              {/* Items Table */}
              <div className="w-full overflow-x-auto border border-gray-200 rounded-xl">
                <table className="w-full text-left">
                  <thead className="bg-[#F6F5F466] border-b border-gray-200">
                    <tr>
                      <th className="text-left p-3 text-sm font-semibold text-[#7E6F67]">Product</th>
                      <th className="text-left p-3 text-sm font-semibold text-[#7E6F67]">SKU</th>
                      <th className="text-left p-3 text-sm font-semibold text-[#7E6F67]">Supplier</th>
                      <th className="text-left p-3 text-sm font-semibold text-[#7E6F67]">Days of Stock</th>
                      <th className="text-left p-3 text-sm font-semibold text-[#7E6F67]">Current / Min</th>
                      <th className="text-center p-3 text-sm font-semibold text-[#7E6F67]">Order Qty</th>
                      <th className="text-center p-3 text-sm font-semibold text-[#7E6F67]">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderItems.map((item, index) => {
                      const isCritical = String(item.status || '').toLowerCase().includes('critical');
                      return (
                        <tr
                          key={item.sku || index}
                          className="border-b border-gray-200 hover:bg-gray-50/60 transition-colors"
                        >
                          <td className="p-3 font-inter font-medium text-sm text-gray-900">
                            {item.product || item.name}
                          </td>
                          <td className="p-3 font-mono text-xs text-[#7E6F67]">{item.sku}</td>
                          <td className="p-3 font-inter text-xs text-gray-800">
                            {item.supplier || 'Unassigned'}
                          </td>
                          <td className="p-3 font-inter text-xs font-semibold">
                            <span className={isCritical ? 'text-red-600' : 'text-amber-600'}>
                              {item.daysOfStock || (isCritical ? '0.4 days' : '1.5 days')}
                            </span>
                          </td>
                          <td className="p-3 font-inter text-xs text-gray-700">
                            <span className="font-semibold text-gray-900">{item.stockLevel ?? 0}</span> / {item.minStock ?? 20} {item.stockUnit || ''}
                          </td>
                          <td className="p-3 text-center">
                            <span className="border-2 rounded-full inline-flex items-center py-1 px-3 justify-center border-gray-200 text-xs font-bold font-inter text-gray-900">
                              x{item.orderQty || item.qty || item.requestedQty || 1}
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            <button
                              type="button"
                              onClick={() => handleDeleteItem(index)}
                              className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center"
                              title="Delete product from request"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Action Controls / Footer */}
              <div className="mt-5 flex items-center justify-between gap-3 pt-3 border-t border-gray-200">
                <span className="text-xs text-gray-500">
                  Request ID: <strong className="text-gray-800 font-mono">{selectedRequestDetails.id || selectedRequestDetails.requestId}</strong>
                  <span className="ml-2 text-gray-500">
                    • Requested by: <strong className="text-gray-700">
                      {(selectedRequestDetails.requestedBy && !selectedRequestDetails.requestedBy.toLowerCase().includes('store') && !selectedRequestDetails.requestedBy.toLowerCase().includes('cloud') && !selectedRequestDetails.requestedBy.toLowerCase().includes('central')) ? selectedRequestDetails.requestedBy : 'Priya Sharma'}
                    </strong>
                  </span>
                  {selectedRequestDetails.status && (
                    <span className="ml-2">
                      • Status: <strong className={`font-semibold ${
                        formatStatus(selectedRequestDetails.status) === 'Approved' ? 'text-green-700' :
                        formatStatus(selectedRequestDetails.status) === 'Rejected' ? 'text-red-700' :
                        'text-amber-700'
                      }`}>
                        {formatStatus(selectedRequestDetails.status)}
                      </strong>
                    </span>
                  )}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRequestDetails(null)}
                    className="px-4 py-2 text-xs font-semibold text-gray-700 bg-white hover:bg-gray-100 border border-gray-300 rounded-xl transition cursor-pointer"
                  >
                    Close
                  </button>
                  {formatStatus(selectedRequestDetails.status) !== 'Approved' && formatStatus(selectedRequestDetails.status) !== 'Rejected' && (
                    <button
                      type="button"
                      onClick={handleSubmitRestockRequestToCentralHub}
                      className="px-5 py-2 text-xs font-semibold text-white bg-[#00A63E] hover:bg-[#008236] rounded-xl shadow-xs transition cursor-pointer flex items-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Restock Request</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Dialog>
        );
      })()}

      {/* Review & Submit Request Modal to Central Hub */}
      <ReviewSubmitRequestModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        selectedProducts={
          selectedRows.length > 0
            ? initialInventoryData.filter(i => selectedRows.includes(i.id))
            : initialInventoryData.slice(0, 3)
        }
        allLowStockProducts={initialInventoryData}
        onSubmitSuccess={() => {
          setSelectedRows([]);
          refreshRequests();
        }}
      />
    </div>
  );
};

export default StockAlerts;

// StockAlerts.jsx
import React, { useState, useEffect } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import { 
  AlertIcon, 
  BellIcon2, 
  GrowIcon, 
  LowStockIcon 
} from '../../../assets/SvgIcons/SvgIcons'
import { 
  TrendingUp, 
  AlertTriangle, 
  TrendingDown, 
  Bell, 
  Inbox,
  FileText,
  ShoppingBag 
} from 'lucide-react'
import InventoryThresholds, { initialInventoryData } from './InventoryThresholds'
import Notifications from './Notifications'
import ReviewSubmitRequestModal from './ReviewSubmitRequestModal'
import { useAuth } from '../../../hooks/useAuth'
import StoreInventoryStockAlerts from './StoreInventoryStockAlerts'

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

  const [selectedTab, setSelectedTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('tab') || '').toLowerCase().trim();
      if (q === 'notifications' || q === 'notification' || q === 'notification receiving' || q === 'receiving') {
        return 'Notifications';
      }
      if (q === 'thresholds' || q === 'inventory-thresholds') return 'Inventory Thresholds';
      const saved = sessionStorage.getItem('storeadmin_stock_alerts_tab');
      if (saved && ['Inventory Thresholds', 'Notifications'].includes(saved)) {
        return saved;
      }
    } catch {}
    return 'Inventory Thresholds';
  });

  const [unreadCount, setUnreadCount] = useState(20);
  const [selectedRows, setSelectedRows] = useState([]);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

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
      } else {
        url.searchParams.delete('tab');
      }
      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch {}
  }, [selectedTab]);

  // Status Filter for Inventory Thresholds
  const [activeFilter, setActiveFilter] = useState('All Low Stock');

  const tabs = [
    {
      title: 'Inventory Thresholds',
      badge: 0
    },
    {
      title: 'Notifications',
      badge: 3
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

      {/* Tabs and Review & Submit Request Button Row */}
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
                {item.title === 'Notifications' && item.badge > 0 && (
                  <span className='ml-2.5 px-2 py-0.5 text-xs font-bold text-white bg-[#22C55E] rounded-full inline-flex items-center justify-center min-w-5 h-5'>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Review & Submit Request Button matching Image 2 */}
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
      ) : (
        <Notifications />
      )}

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
        }}
      />
    </div>
  );
};

export default StockAlerts;

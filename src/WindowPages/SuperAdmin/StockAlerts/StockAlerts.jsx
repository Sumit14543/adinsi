// StockAlerts.jsx
import React, {useState, useEffect} from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { AlertIcon, BellIcon2, FlashIcon, GrowIcon, LowStockIcon, SettingIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import InventoryThresholds from './InventoryThresholds'
import Notifications from './Notifications'
import AutoGeneratePO from './AutoGereatePO'
import { useAuth } from '../../../hooks/useAuth'
import CHStockAlerts from '../../Inventerymanger/StockAlerts/CHStockAlerts'

const StockAlerts = ({ embedded = false }) => {
  const { user } = useAuth()
  const normalizedRole = String(user?.user_type || '').toUpperCase()
  const isCentralHubRole = [
    'OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER',
    'INVENTORY_MANAGER', 'IM', 'HUB_INVENTORY_MANAGER', 'CENTRAL_HUB_INVENTORY_MANAGER'
  ].includes(normalizedRole) || normalizedRole.includes('INVENTORY') || normalizedRole.includes('HUB');

  // When logged in as Central Hub Admin / Manager, render the dedicated CH Stock Alerts component
  if (isCentralHubRole) {
    return <CHStockAlerts embedded={embedded} />
  }

  return <SuperAdminStockAlerts embedded={embedded} />;
};

const SuperAdminStockAlerts = ({ embedded }) => {
  // Original SuperAdmin StockAlerts view
  const [selectedTab, setselectedTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('tab') || '').toLowerCase().trim();
      if (q === 'notifications' || q === 'notification') return 'Notifications';
      if (q === 'thresholds' || q === 'inventory-thresholds') return 'Inventory Thresholds';
      const saved = sessionStorage.getItem('superadmin_stock_alerts_tab');
      if (saved && ['Inventory Thresholds', 'Notifications'].includes(saved)) return saved;
    } catch {}
    return 'Inventory Thresholds';
  });

  React.useEffect(() => {
    try {
      sessionStorage.setItem('superadmin_stock_alerts_tab', selectedTab);
      if (!embedded) {
        const url = new URL(window.location.href);
        if (selectedTab === 'Notifications') url.searchParams.set('tab', 'notifications');
        else url.searchParams.delete('tab');
        window.history.replaceState(window.history.state, '', url.pathname + url.search);
      }
    } catch {}
  }, [selectedTab, embedded]);
  const [isPODialogOpen, setIsPODialogOpen] = useState(false)

  const handleAlertseeting = () => {
    toast.info('Alert Setting Clicked')
  }

  const handleAutoGeneratePO = () => {
    setIsPODialogOpen(true)
  }

  const tabs = [
    {
      title: 'Inventory Thresholds',
      badge: 0
    },
    {
      title: 'Notifications',
      badge: 3
    }
  ]

  const badge = [
    {
      title: 'Critical Items',
      value: 12,
      icon: <div className="p-2 bg-red-100 rounded-lg"><AlertIcon width={20} height={20} stroke={'#DC2626'} /></div>,
      des: 'Immediate action needed',
      filter: 'Critical'
    },
    {
      title: 'Low Stock Items',
      value: 23,
      icon: <div className="p-2 bg-yellow-100 rounded-lg"><LowStockIcon width={20} height={20} stroke={'#CA8A04'} /></div>,
      des: "Below min threshold",
      filter: 'Low Stock'
    },
    {
      title: 'Overstock Items',
      value: 56,
      icon: <div className="p-2 bg-purple-100 rounded-lg"><GrowIcon width={20} height={20} stroke={'#9333EA'} /></div>,
      des: "Above max threshold",
      filter: 'Overstock'
    },
    {
      title: 'Unread Alerts',
      value: 34,
      icon: <div className="p-2 bg-blue-100 rounded-lg"><BellIcon2 width={20} height={20} stroke={'#2563EB'} /></div>,
      des: "Pending notifications",
      filter: 'alerts'
    },
  ];

  return (
    <div className={embedded ? 'w-full max-w-full' : 'w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50'}>
      {/* Header */}
      {!embedded && (
        <div className='flex justify-between items-center mb-6'>
          <Title
            title={'Stock Alerts'}
            des={'Monitor stock levels and manage reorder thresholds'}
          />
        </div>
      )}

      {/* Status Cards */}
      {!embedded && (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4'>
          {badge.map((item, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl p-4 border transition-all border-bordrColor`}
            >
              <div className='flex items-center justify-between mb-1'>
                <span className='text-sm text-gray-600'>{item.title}</span>
                {item.icon}
              </div>
              <div className='flex items-baseline justify-between'>
                <span className={`text-2xl font-bold item.title}`}>
                  {item.value}
                </span>
              </div>
              <span className='text-xs text-gray-500'>{item.des}</span>
            </div>
          ))}
        </div>
      )}

      {/* Tabs */}
      <div>
        <div className='inline-flex gap-2 bg-[#E1E2E080] px-3 py-2 rounded-2xl'>
          {tabs.map((item, index) => (
            <button 
              key={index}
              onClick={() => setselectedTab(item.title)} 
              className={`px-3 py-2 relative rounded-xl ${selectedTab === item.title ? 'text-dark bg-white' : 'text-[#7E6F67]'} transition-all duration-100`}
            >
              {item.title}
              {
                item.badge > 0 && <span className='w-5 h-5 justify-center font-medium items-center text-white text-xs flex absolute -top-1 -right-2 bg-[#00A63E] rounded-full'>
                  {item.badge}
                </span>
              }
            </button>
          ))}
        </div>
      </div>

      {
        selectedTab === 'Inventory Thresholds' ? (
          <InventoryThresholds embedded={embedded} />
        ) : (
          <Notifications />
        )
      }

      <AutoGeneratePO 
        isOpen={isPODialogOpen}
        onClose={() => setIsPODialogOpen(false)}
      />
    </div>
  )
}

export default StockAlerts

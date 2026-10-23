// StockAlerts.jsx
import React, { useState } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { AlertIcon, BellIcon2, FlashIcon, GrowIcon, LowStockIcon, SettingIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import InventoryThresholds from './InventoryThresholds'
import Notifications from './Notifications'
import AutoGeneratePO from './AutoGereatePO'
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

  const [selectedTab, setselectedTab] = useState('Inventory Thresholds')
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
    <div className='w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50'>
      {/* Header */}
      <div className='flex justify-between items-center mb-6'>
        <Title
          title={'Stock Alerts'}
          des={'Monitor stock levels and manage reorder thresholds'}
        />

        <div className='flex items-center gap-3'>
          <HeaderButton
            onClick={handleAutoGeneratePO}
            icon={<FlashIcon width={20} height={20} stroke={'#fff'} />}
            title={'Auto Generate POs'}
            titleClass={'text-white'}
            hoverClass={'hover:bg-green-600'}
            className={'bg-green-600 rounded-lg px-4 py-2'}
          />
          <HeaderButton
            onClick={() => handleAlertseeting()}
            icon={<SettingIcon width={20} height={20} stroke={'#374151'} />}
            title={'Alert Settings'}
            titleClass={'text-gray-700'}
            hoverClass={'hover:bg-gray-100'}
            className={'bg-white border border-gray-200 rounded-lg px-4 py-2'}
          />
        </div>
      </div>

      {/* Status Cards - Clickable for filtering */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4'>
        {badge.map((item, index) => (
          <div
            key={index}
            className={`bg-white rounded-xl p-4 border transition-all cursor-pointer border-bordrColor`}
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
          <InventoryThresholds />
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
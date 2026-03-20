// StockAlerts.jsx
import React, { useState } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { AlertIcon, BellIcon2, FlashIcon, GrowIcon, LowStockIcon, SettingIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import StockAlertTable from './StockAlertTable'
import RestockTable from './RestockTable'

const StockAlerts = () => {
  const [selectedTab, setselectedTab] = useState('Stock Alert')




  const tabs = [
    {
      title: 'Stock Alert',
      badge: 0
    },
    {
      title: 'Restock',
      badge: 3
    }
  ]



  return (
    <div className='w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50'>
      {/* Header */}
      <div className='flex justify-between items-center mb-4'>
        <Title
          title={'Stock Alerts'}
          des={'Monitor stock levels and manage reorder thresholds'}
        />

      </div>
      {/* Tabs */}
      <div>
        <div className='inline-flex gap-2 mb-0 bg-[#E1E2E080] px-3 py-2 rounded-2xl'>
          {tabs.map((item, index) => (
            <button
              key={index}
              onClick={() => setselectedTab(item.title)}
              className={`px-8 py-2 relative rounded-xl ${selectedTab === item.title ? 'text-dark bg-white' : 'text-[#7E6F67]'} transition-all duration-100`}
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
        selectedTab === 'Stock Alert' ? (
          <StockAlertTable />
        ) : (
          <RestockTable />
        )
      }


    </div>
  )
}

export default StockAlerts  
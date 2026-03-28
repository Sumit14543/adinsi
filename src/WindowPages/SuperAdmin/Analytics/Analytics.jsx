import React, { useState } from 'react'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { ExportIcon, PlusIcon, ChevronDownIcon, CalenderIcon, StoreIcon } from '../../../assets/SvgIcons/SvgIcons'
import StatusBadge from './components/StatusBadge'
import RevenueTrendCard from './components/RevenueTrendCard'
import DailyOrders from './components/DailyOrders'
import RevenueByStore from './components/RevenueByStore'
import CustomerGrowth from './components/CustomerGrowth'
import StorePerformanceComparison from './components/StorePerformanceComparison'

const Analytics = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('Last 7 days')
  const [selectedStore, setSelectedStore] = useState('All Stores')

  const timeRanges = ['Last 7 days', 'Last 30 days', 'Last 90 days', 'This year', 'Custom range']
  const stores = ['All Stores', 'Mumbai Central Store', 'Delhi South Store', 'Bangalore East Store', 'Pune City Store', 'Chennai North Store', 'Kolkata West Store', 'Nagpur Central Store']



  return (
    <div className='w-full h-screen p-5 overflow-y-auto hide-scrollbar bg-gray-100 pb-30'>

      {/* header  */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3 '>
         
          <Title title={'Platform Analytics'} des={'Comprehensive insights across all stores'} />
        </div>
        <div className='flex items-center gap-3'>
          {/* Time Range Dropdown */}

          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <CalenderIcon width={20} height={20} stroke="#666" />
            </div>
            <select
              value={selectedTimeRange}
              onChange={(e) => setSelectedTimeRange(e.target.value)}
              className="appearance-none bg-white border-2 border-gray-200 rounded-xl px-4 py-2 pr-10 pl-10 text-dark font-medium focus:outline-none  cursor-pointer"
            >
              {timeRanges.map((range) => (
                <option key={range} value={range}>{range}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <ChevronDownIcon width={16} height={16} stroke="#666" />
            </div>
          </div>

          {/* Store Dropdown */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <StoreIcon width={20} height={20} stroke="#666" />
            </div>
            <select
              value={selectedStore}
              onChange={(e) => setSelectedStore(e.target.value)}
              className="appearance-none bg-white border-2 border-gray-200 rounded-xl px-4 py-2 pr-10 pl-10 text-dark font-medium focus:outline-none  cursor-pointer"
            >
              {stores.map((store) => (
                <option key={store} value={store}>{store}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <ChevronDownIcon width={16} height={16} stroke="#666" />
            </div>
          </div>

          <HeaderButton
            icon={<ExportIcon width={20} height={20} stroke={'#000'} />}
            className={'bg-white border-2 border-gray-200 rounded-xl '}
            title={'Export'}
            titleClass={'text-dark'}
            hoverClass='hover:bg-gray-200'
          />
        </div>
      </div>

      {/* Baget  */}
      <StatusBadge />

      {/* body  */}
      <div>
        <div className='grid grid-cols-2 gap-4'>
          <RevenueTrendCard />
          <DailyOrders />

        </div>
        <div className='grid grid-cols-[1fr_2fr]  mt-4 gap-4'>
          <RevenueByStore />
          <CustomerGrowth />

        </div>
        <StorePerformanceComparison/>

      </div>
    </div>
  )
}

export default Analytics
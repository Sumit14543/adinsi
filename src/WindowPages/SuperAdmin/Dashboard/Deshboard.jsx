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

const Deshboard = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('Last 7 days')
  const [selectedStore, setSelectedStore] = useState('All Stores')

  const timeRanges = ['Last 7 days', 'Last 30 days', 'Last 90 days', 'This year', 'Custom range']
  const stores = ['All Stores', 'Mumbai Central Store', 'Delhi South Store', 'Bangalore East Store', 'Pune City Store', 'Chennai North Store', 'Kolkata West Store', 'Nagpur Central Store']



  return (
    <div className='w-full h-screen p-5 overflow-y-auto hide-scrollbar bg-gray-100 pb-30'>

      {/* header  */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3 '>

          <Title title={'Platform Dashboard'} des={'Overview of all stores and platform metrics'} />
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
        <StorePerformanceComparison />

      </div>
    </div>
  )
}

export default Deshboard
// StockAlerts.jsx
import React from 'react'
import StockAlertTable from './StockAlertTable'

const StockAlerts = () => {
  return (
    <div className='w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50'>
      <StockAlertTable />
    </div>
  )
}

export default StockAlerts
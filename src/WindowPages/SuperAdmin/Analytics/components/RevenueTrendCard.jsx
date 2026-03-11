import React from 'react'
import Card from '../../../StoreAdmin/DeliveryPartners/components/Card'

const RevenueTrendCard = () => {
  const revenueData = [
    { date: '8 Jan', value: 165000 },
    { date: '9 Jan', value: 198000 },
    { date: '10 Jan', value: 145000 },
    { date: '11 Jan', value: 210000 },
    { date: '12 Jan', value: 185000 },
    { date: '13 Jan', value: 155000 },
    { date: '14 Jan', value: 175000 }
  ]

  const maxValue = Math.max(...revenueData.map(d => d.value))
  const minValue = 0
  const totalRevenue = revenueData.reduce((sum, item) => sum + item.value, 0)
  const avgRevenue = Math.round(totalRevenue / revenueData.length)

  // Find peak day
  const peakDay = revenueData.reduce((max, item) => 
    item.value > max.value ? item : max, revenueData[0])

  return (
    <Card>
      <div className="p-4">
        {/* Header with legend */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-dark">Revenue Trend</h3>
          <div className="flex items-center gap-2">
            <span className="flex items-center text-xs text-gray-500">
              <span className="w-3 h-3 bg-primary rounded-full mr-1"></span>
              Daily Revenue
            </span>
          </div>
        </div>

        {/* Chart area */}
        <div className="relative">
          {/* Grid lines */}
          <div className="absolute w-full h-48 flex flex-col justify-between pointer-events-none">
            {[220000, 165000, 110000, 55000, 0].map((value, index) => (
              <div key={index} className="flex items-center w-full">
                <span className="text-xs text-gray-400 w-12">{`¥${value/1000}k`}</span>
                <div className="flex-1 border-b border-gray-200 border-dashed"></div>
              </div>
            ))}
          </div>

          {/* Bars */}
          <div className="flex items-end justify-around h-48 ml-12 relative z-10">
            {revenueData.map((item, index) => {
              const height = (item.value / maxValue) * 100
              const isPeak = item.date === peakDay.date
              
              return (
                <div key={index} className="flex flex-col items-center w-full max-w-[50px] group">
                  {/* Tooltip */}
                  <div className="relative mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                      ¥{item.value.toLocaleString()}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
                    </div>
                  </div>
                  
                  {/* Bar */}
                  <div 
                    className={`w-full rounded-t-md transition-all duration-300 cursor-pointer ${
                      isPeak ? 'bg-green-500' : 'bg-primary hover:bg-primary-dark'
                    }`}
                    style={{ height: `${height}%` }}
                  />
                  
                  {/* Date label */}
                  <span className="text-xs text-gray-500 mt-2">{item.date}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-3 gap-3 mt-8">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Total</p>
            <p className="text-sm font-bold text-dark">¥{(totalRevenue/1000).toFixed(0)}k</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Average</p>
            <p className="text-sm font-bold text-dark">¥{(avgRevenue/1000).toFixed(0)}k</p>
          </div>
          <div className={`rounded-lg p-3 ${peakDay.value > 200000 ? 'bg-green-50' : 'bg-gray-50'}`}>
            <p className="text-xs text-gray-500 mb-1">Peak</p>
            <p className="text-sm font-bold text-dark">{peakDay.date}</p>
            <p className="text-xs font-medium text-green-600">¥{(peakDay.value/1000).toFixed(0)}k</p>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default RevenueTrendCard
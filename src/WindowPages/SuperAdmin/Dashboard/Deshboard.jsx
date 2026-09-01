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
import { useAuth } from '../../../hooks/useAuth'
import { PieChart, Pie, Cell, Tooltip as ReTooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

// Product-related components for INVENTORY_MANAGER / OPERATIONS_MANAGER
const ProductCategoryDistribution = () => {
  const data = [
    { name: 'Electronics', value: 320, color: '#3B82F6' },
    { name: 'Food & Beverages', value: 280, color: '#10B981' },
    { name: 'Kitchen', value: 210, color: '#F59E0B' },
    { name: 'Health', value: 180, color: '#8B5CF6' },
    { name: 'Others', value: 294, color: '#EC4899' },
  ]
  return (
    <div className="bg-white rounded-xl shadow-lg border border-bordrColor p-6 w-full">
      <h2 className="text-xl font-bold text-gray-800">Products by Category</h2>
      <p className="text-gray-500 text-sm mt-1">Distribution across top categories</p>
      <div className="h-[300px] mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value" labelLine={false} label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`}>
              {data.map((e,i)=><Cell key={i} fill={e.color} stroke="#fff" strokeWidth={2}/>)}
            </Pie>
            <ReTooltip formatter={(v)=>[`${v} products`, 'Count']} />
            <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{fontSize:'12px', paddingTop:'12px'}}/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

const StockStatusOverview = () => {
  const data = [
    { status: 'In Stock', count: 987, color: '#10B981' },
    { status: 'Low Stock', count: 156, color: '#F59E0B' },
    { status: 'Out of Stock', count: 43, color: '#EF4444' },
  ]
  return (
    <div className="bg-white rounded-xl shadow-lg border border-bordrColor p-6 w-full">
      <h2 className="text-xl font-bold text-gray-800">Stock Status Overview</h2>
      <p className="text-gray-500 text-sm mt-1">Current inventory health</p>
      <div className="h-[300px] mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={48} margin={{top:10, right:20, left:0, bottom:5}}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false}/>
            <XAxis dataKey="status" tick={{fill:'#4B5563', fontSize:12, fontWeight:500}} axisLine={{stroke:'#9CA3AF'}} tickLine={{stroke:'#9CA3AF'}}/>
            <YAxis tick={{fill:'#4B5563', fontSize:12}} axisLine={{stroke:'#9CA3AF'}} tickLine={{stroke:'#9CA3AF'}}/>
            <ReTooltip cursor={{fill:'#F3F4F6'}} formatter={(v)=>[`${v} products`, 'Count']}/>
            <Bar dataKey="count" radius={[8,8,0,0]}>
              {data.map((e,i)=><Cell key={i} fill={e.color}/>)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

const TopProductsTable = () => {
  const products = [
    { sku: 'SKU-001', name: 'Wireless Headset Pro', category: 'Electronics', stock: 45, status: 'In Stock' },
    { sku: 'SKU-002', name: 'Ergonomic Keyboard', category: 'Electronics', stock: 3, status: 'Low Stock' },
    { sku: 'SKU-003', name: 'Organic Coffee Beans', category: 'Food & Beverages', stock: 0, status: 'Out of Stock' },
    { sku: 'SKU-004', name: 'Stainless Water Bottle', category: 'Kitchen', stock: 12, status: 'In Stock' },
    { sku: 'SKU-005', name: 'Vitamin C Supplement', category: 'Health', stock: 5, status: 'Low Stock' },
  ]
  const getStatusStyle = (s) => {
    if(s==='In Stock') return 'bg-[#DCFCE7] text-[#166534] border border-[#0000001A]'
    if(s==='Low Stock') return 'bg-[#FFEDD5] text-[#9A3412] border border-[#0000001A]'
    return 'bg-[#FFE2E2] text-[#991B1B] border border-[#0000001A]'
  }
  return (
    <div className="bg-white rounded-xl shadow-lg border border-bordrColor mt-4 overflow-hidden">
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-800">Top Products by Stock</h2>
        <p className="text-gray-500 text-sm mt-1">Product-wise inventory overview</p>
      </div>
      <div className="overflow-x-auto px-4 pb-4">
        <table className="w-full">
          <thead>
            <tr className="text-xs font-semibold text-gray-500 uppercase">
              <th className="px-4 py-3 text-left">SKU</th>
              <th className="px-4 py-3 text-left">Product</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-center">Stock</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p)=>(
              <tr key={p.sku} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-medium text-gray-700">{p.sku}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{p.name}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{p.category}</td>
                <td className="px-4 py-3 text-sm text-center font-semibold">{p.stock}</td>
                <td className="px-4 py-3 text-center"><span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(p.status)}`}>{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const Deshboard = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('Last 7 days')
  const [selectedStore, setSelectedStore] = useState('All Stores')
  const { user } = useAuth()
  const normalizedRole = String(user?.user_type || '').toUpperCase()
  const isRestricted = ['OPERATIONS_MANAGER', 'INVENTORY_MANAGER', 'IM', 'HUB_INVENTORY_MANAGER'].includes(normalizedRole)

  const timeRanges = ['Last 7 days', 'Last 30 days', 'Last 90 days', 'This year', 'Custom range']
  const stores = ['All Stores', 'Mumbai Central Store', 'Delhi South Store', 'Bangalore East Store', 'Pune City Store', 'Chennai North Store', 'Kolkata West Store', 'Nagpur Central Store']



  return (
    <div className='w-full h-screen p-5 overflow-y-auto hide-scrollbar bg-gray-100 pb-30'>

      {/* header  */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3 '>
          <Title title={isRestricted ? 'Product Dashboard' : 'Platform Dashboard'} des={isRestricted ? 'Product & inventory overview' : 'Overview of all stores and platform metrics'} />
        </div>
       
      </div>

      {/* Baget  */}
      <StatusBadge />

      {/* body  */}
      {isRestricted ? (
        <div>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
            <ProductCategoryDistribution />
            <StockStatusOverview />
          </div>
          <TopProductsTable />
          <div className='grid grid-cols-1 gap-4 mt-4'>
            <DailyOrders />
          </div>
        </div>
      ) : (
        <div>
          <div className='grid grid-cols-2 gap-4'>
           <CustomerGrowth />
            <DailyOrders />
          </div>
          <StorePerformanceComparison />
        </div>
      )}
    </div>
  )
}

export default Deshboard
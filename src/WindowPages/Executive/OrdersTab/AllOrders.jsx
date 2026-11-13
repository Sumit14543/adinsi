import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { SearchIcon } from '../../../assets/SvgIcons/SvgIcons'
import { ChevronDown, ChevronLeft, ChevronRight, Eye, X } from 'lucide-react'

const defaultStoreList = [
  { name: 'Indiranagar Central Store', code: 'Store #102', address: '12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru - 560038', phone: '+91 80 2520 1102', manager: 'Rajesh Kumar' },
  { name: 'Koramangala Store', code: 'Store #105', address: '80 Feet Road, 4th Block, Koramangala, Bengaluru - 560034', phone: '+91 80 2553 1105', manager: 'Praveen Nair' },
  { name: 'Whitefield Store', code: 'Store #108', address: 'ITPL Main Road, Whitefield, Bengaluru - 560066', phone: '+91 80 2845 1108', manager: 'Sunil Rao' }
];

const ordersData = [
  { id: 'ORD-1001', customer: { name: 'Aarav Sharma', phone: '+91 98765 43210', email: 'aarav.sharma@gmail.com', address: '12, MG Road, Bengaluru' }, payment: 'UPI', status: 'Delivered', partner: 'Rahul Verma', time: '10:24 AM', amount: 1249, type: 'Delivery', store: defaultStoreList[0] },
  { id: 'ORD-1002', customer: { name: 'Priya Patel', phone: '+91 91234 56789', email: 'priya.patel@gmail.com', address: '45, Lake View St, Mumbai' }, payment: 'Card', status: 'Out for Delivery', partner: 'Suresh Kumar', time: '11:05 AM', amount: 899, type: 'Delivery', store: defaultStoreList[1] },
  { id: 'ORD-1003', customer: { name: 'Vikram Singh', phone: '+91 99887 66554', email: 'vikram.singh@gmail.com', address: '7, Civil Lines, Pune' }, payment: 'COD', status: 'Pending', partner: 'Unassigned', time: '11:42 AM', amount: 2149, type: 'Pickup', store: defaultStoreList[2] },
  { id: 'ORD-1004', customer: { name: 'Neha Gupta', phone: '+91 90000 11223', email: 'neha.gupta@gmail.com', address: '88, Park Street, Kolkata' }, payment: 'Wallet', status: 'Cancelled', partner: 'Unassigned', time: '12:15 PM', amount: 499, type: 'Delivery', store: defaultStoreList[0] },
  { id: 'ORD-1005', customer: { name: 'Rohan Mehta', phone: '+91 98111 22334', email: 'rohan.mehta@gmail.com', address: '23, Nehru Nagar, Jaipur' }, payment: 'UPI', status: 'Delivered', partner: 'Amit Yadav', time: '12:48 PM', amount: 1599, type: 'Delivery', store: defaultStoreList[1] },
  { id: 'ORD-1006', customer: { name: 'Sneha Reddy', phone: '+91 97654 32109', email: 'sneha.reddy@gmail.com', address: '9, Banjara Hills, Hyderabad' }, payment: 'Card', status: 'Pending', partner: 'Unassigned', time: '01:10 PM', amount: 749, type: 'Pickup', store: defaultStoreList[2] },
  { id: 'ORD-1007', customer: { name: 'Karan Malhotra', phone: '+91 96543 21098', email: 'karan.malhotra@gmail.com', address: '34, Sector 17, Chandigarh' }, payment: 'COD', status: 'Out for Delivery', partner: 'Rahul Verma', time: '01:35 PM', amount: 1899, type: 'Delivery', store: defaultStoreList[0] },
  { id: 'ORD-1008', customer: { name: 'Anjali Nair', phone: '+91 95432 10987', email: 'anjali.nair@gmail.com', address: '5, Marine Drive, Kochi' }, payment: 'Wallet', status: 'Delivered', partner: 'Suresh Kumar', time: '02:02 PM', amount: 329, type: 'Delivery', store: defaultStoreList[1] },
  { id: 'ORD-1009', customer: { name: 'Deepak Joshi', phone: '+91 94321 09876', email: 'deepak.joshi@gmail.com', address: '61, Cantonment, Lucknow' }, payment: 'UPI', status: 'Cancelled', partner: 'Unassigned', time: '02:20 PM', amount: 1099, type: 'Pickup', store: defaultStoreList[2] },
  { id: 'ORD-1010', customer: { name: 'Meera Iyer', phone: '+91 93210 98765', email: 'meera.iyer@gmail.com', address: '18, T Nagar, Chennai' }, payment: 'Card', status: 'Delivered', partner: 'Amit Yadav', time: '02:55 PM', amount: 2450, type: 'Delivery', store: defaultStoreList[0] },
  { id: 'ORD-1011', customer: { name: 'Sanjay Kapoor', phone: '+91 92109 87654', email: 'sanjay.kapoor@gmail.com', address: '27, Model Town, Delhi' }, payment: 'COD', status: 'Pending', partner: 'Unassigned', time: '03:12 PM', amount: 640, type: 'Delivery', store: defaultStoreList[1] },
  { id: 'ORD-1012', customer: { name: 'Pooja Desai', phone: '+91 91098 76543', email: 'pooja.desai@gmail.com', address: '52, CG Road, Ahmedabad' }, payment: 'UPI', status: 'Out for Delivery', partner: 'Rahul Verma', time: '03:40 PM', amount: 1320, type: 'Pickup', store: defaultStoreList[2] },
  { id: 'ORD-1013', customer: { name: 'Arjun Rao', phone: '+91 90987 65432', email: 'arjun.rao@gmail.com', address: '14, Indiranagar, Bengaluru' }, payment: 'Wallet', status: 'Delivered', partner: 'Suresh Kumar', time: '04:05 PM', amount: 980, type: 'Delivery', store: defaultStoreList[0] },
  { id: 'ORD-1014', customer: { name: 'Divya Menon', phone: '+91 89876 54321', email: 'divya.menon@gmail.com', address: '3, Fort Area, Goa' }, payment: 'Card', status: 'Cancelled', partner: 'Unassigned', time: '04:28 PM', amount: 275, type: 'Delivery', store: defaultStoreList[1] },
  { id: 'ORD-1015', customer: { name: 'Rahul Bhat', phone: '+91 88765 43210', email: 'rahul.bhat@gmail.com', address: '40, Rajouri Garden, Delhi' }, payment: 'COD', status: 'Delivered', partner: 'Amit Yadav', time: '04:50 PM', amount: 1750, type: 'Pickup', store: defaultStoreList[2] },
  { id: 'ORD-1016', customer: { name: 'Kavya Shetty', phone: '+91 87654 32109', email: 'kavya.shetty@gmail.com', address: '21, Kadri, Mangalore' }, payment: 'UPI', status: 'Pending', partner: 'Unassigned', time: '05:15 PM', amount: 560, type: 'Delivery', store: defaultStoreList[0] },
  { id: 'ORD-1017', customer: { name: 'Nikhil Saxena', phone: '+91 86543 21098', email: 'nikhil.saxena@gmail.com', address: '66, Hazratganj, Lucknow' }, payment: 'Card', status: 'Out for Delivery', partner: 'Rahul Verma', time: '05:38 PM', amount: 2020, type: 'Delivery', store: defaultStoreList[1] },
  { id: 'ORD-1018', customer: { name: 'Ritu Agarwal', phone: '+91 85432 10987', email: 'ritu.agarwal@gmail.com', address: '11, Bistupur, Jamshedpur' }, payment: 'Wallet', status: 'Delivered', partner: 'Suresh Kumar', time: '06:00 PM', amount: 410, type: 'Pickup', store: defaultStoreList[2] },
  { id: 'ORD-1019', customer: { name: 'Manish Tiwari', phone: '+91 84321 09876', email: 'manish.tiwari@gmail.com', address: '8, Sadar Bazaar, Nagpur' }, payment: 'COD', status: 'Cancelled', partner: 'Unassigned', time: '06:22 PM', amount: 1180, type: 'Delivery', store: defaultStoreList[0] },
  { id: 'ORD-1020', customer: { name: 'Shruti Pillai', phone: '+91 83210 98765', email: 'shruti.pillai@gmail.com', address: '29, Vashi, Navi Mumbai' }, payment: 'UPI', status: 'Delivered', partner: 'Amit Yadav', time: '06:45 PM', amount: 890, type: 'Delivery', store: defaultStoreList[1] },
];

const statusStyles = {
  Delivered: 'bg-green-50 text-green-700 border-green-200',
  'Out for Delivery': 'bg-blue-50 text-blue-700 border-blue-200',
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Cancelled: 'bg-red-50 text-red-700 border-red-200',
}

const paymentStyles = {
  UPI: 'bg-purple-50 text-purple-700 border-purple-200',
  Card: 'bg-blue-50 text-blue-700 border-blue-200',
  COD: 'bg-orange-50 text-orange-700 border-orange-200',
  Wallet: 'bg-teal-50 text-teal-700 border-teal-200',
}

const FilterSelect = ({ value, onChange, options, className = '' }) => (
  <CustomDropdown
    value={value}
    onChange={onChange}
    options={options}
    className={className || "w-full"}
    triggerClassName="w-full"
  />
)

const AllOrders = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Status')
  const [paymentFilter, setPaymentFilter] = useState('All Payment Methods')
  const [typeFilter, setTypeFilter] = useState('All Order Types')
  const [timeFilter, setTimeFilter] = useState('Today')
  const [currentPage, setCurrentPage] = useState(1)
  const rowsPerPage = 10

  const filteredData = useMemo(() => {
    return ordersData.filter((row) => {
      const matchesSearch =
        searchTerm === '' ||
        row.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.customer.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === 'All Status' || row.status === statusFilter
      const matchesPayment = paymentFilter === 'All Payment Methods' || row.payment === paymentFilter
      const matchesType = typeFilter === 'All Order Types' || row.type === typeFilter
      return matchesSearch && matchesStatus && matchesPayment && matchesType
    })
  }, [searchTerm, statusFilter, paymentFilter, typeFilter])

  const totalPages = Math.max(1, Math.ceil(filteredData.length / rowsPerPage))
  const startResult = filteredData.length === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1
  const endResult = Math.min(currentPage * rowsPerPage, filteredData.length)
  const currentData = filteredData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  )

  const columns = [
    {
      header: 'ORDER ID',
      accessor: 'id',
      minWidth: '120px',
      headerClassName: 'pl-4',
      cellClassName: 'pl-4',
      render: (row) => <span className="text-sm font-medium text-[#24374C]">{row.id}</span>,
    },
    {
      header: 'CUSTOMER',
      accessor: 'customer',
      minWidth: '180px',
      render: (row) => (
        <div>
          <p className="text-sm font-medium text-gray-900">{row.customer.name}</p>
          <p className="text-xs text-gray-500">{row.customer.phone}</p>
        </div>
      ),
    },
    {
      header: 'PAYMENT',
      accessor: 'payment',
      minWidth: '110px',
      render: (row) => (
        <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${paymentStyles[row.payment] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
          {row.payment}
        </span>
      ),
    },
    {
      header: 'STATUS',
      accessor: 'status',
      minWidth: '140px',
      render: (row) => (
        <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${statusStyles[row.status] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
          {row.status}
        </span>
      ),
    },
    {
      header: 'DELIVERY PARTNER',
      accessor: 'partner',
      minWidth: '150px',
      render: (row) => (
        <span className={`text-sm ${row.partner === 'Unassigned' ? 'text-gray-400 italic' : 'text-gray-700'}`}>
          {row.partner}
        </span>
      ),
    },
    {
      header: 'TIME',
      accessor: 'time',
      minWidth: '100px',
      render: (row) => <span className="text-sm text-gray-600">{row.time}</span>,
    },
    {
      header: 'AMOUNT',
      accessor: 'amount',
      minWidth: '100px',
      render: (row) => <span className="text-sm font-semibold text-[#24374C]">₹{row.amount.toLocaleString()}</span>,
    },
    {
      header: 'ACTION',
      accessor: 'action',
      minWidth: '90px',
      headerClassName: 'flex justify-center',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <button
          onClick={() => navigate('/dashboard/order-details', { state: { order: row } })}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-black hover:bg-[#F0FCF2] text-sm font-medium transition-colors border"
          title="View"
        >
          <Eye size={16} />
          View
        </button>
      ),
    },
  ]

  return (
    <div className="p-6 w-full">
      {/* Heading */}
      <div className="mb-4">
        <h1 className="font-inter font-semibold text-2xl text-[#24374C]">All Orders</h1>
        <p className="font-inter text-sm text-[#7F808D] mt-1">
          Manage and track customer orders
        </p>
      </div>

      {/* Filter Row */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex-1 min-w-[300px] px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white focus-within:border-gray-400 focus-within:ring-1 focus-within:ring-gray-200 transition-all">
          <SearchIcon width={16} height={16} stroke="#99A1AF" className="shrink-0" />
          <input
            type="text"
            placeholder="Search by order ID or customer..."
            className="w-full outline-none bg-transparent text-sm text-gray-800 placeholder:text-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors shrink-0 cursor-pointer"
              title="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <FilterSelect
            value={statusFilter}
            onChange={setStatusFilter}
            options={['All Status', 'Delivered', 'Out for Delivery', 'Pending', 'Cancelled']}
            className="min-w-[135px]"
          />
          <FilterSelect
            value={paymentFilter}
            onChange={setPaymentFilter}
            options={['All Payment Methods', 'UPI', 'Card', 'COD', 'Wallet']}
            className="min-w-[175px]"
          />
          <FilterSelect
            value={typeFilter}
            onChange={setTypeFilter}
            options={['All Order Types', 'Delivery', 'Pickup']}
            className="min-w-[145px]"
          />
          <FilterSelect
            value={timeFilter}
            onChange={setTimeFilter}
            options={['Today', 'Yesterday', 'This Week', 'This Month', 'All']}
            className="min-w-[120px]"
          />
        </div>
      </div>

      {/* Table */}
      <div className="mt-4 w-full overflow-x-auto">
        <DataTable
          data={currentData}
          columns={columns}
          showPagination={false}
          isLoading={false}
          emptyMessage="No orders found"
          maxHeight="600px"
          footer={
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Page <span className="font-medium">{currentPage}</span> of{' '}
                <span className="font-medium">{totalPages}</span>
                <span className="mx-2 text-gray-300">|</span>
                Showing <span className="font-medium">{startResult}-{endResult}</span> of{' '}
                <span className="font-medium">{filteredData.length}</span>
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage <= 1}
                  className="px-3 py-1.5 flex items-center gap-1 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage >= totalPages}
                  className="px-3 py-1.5 flex items-center gap-1 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          }
        />
      </div>
    </div>
  )
}

export default AllOrders

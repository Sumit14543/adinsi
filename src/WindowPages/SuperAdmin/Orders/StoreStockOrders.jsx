import React, { useState, useMemo } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import FilterWithDropDown from '../../../components/DeshBoardComponents/common/FilterWithDropDown';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import Card from '../DeliveryPartners/components/Card';
import { StoreIcon, CubeIcon, ClockIcon, CheckCircleIcon, PhoneIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Eye, CheckCircle2, Clock, Truck, AlertCircle, ShoppingBag, X } from 'lucide-react';
import { toast } from 'sonner';

// Mock initial Store Stock Orders dataset received from Stores
const initialStoreStockOrders = [
  {
    id: 'SSO-2026-001',
    orderId: 'SSO-2026-001',
    storeName: 'Indiranagar Store #102',
    storeCode: 'STR-IND-102',
    storeCity: 'Bengaluru',
    storePhone: '+91 98765 43210',
    requestedBy: 'Priya Sharma (Store Admin)',
    orderDate: '11 Oct 2026',
    orderTime: '10:30 AM',
    itemsCount: 5,
    totalQty: 240,
    totalAmount: 18450,
    priority: 'HIGH',
    status: 'Pending',
    itemsList: [
      { product: 'Amul Taaza Homogenised Toned Milk 1L', sku: 'MILK-001', requestedQty: 100, unit: 'L', unitPrice: 54 },
      { product: 'Aashirvaad Select Sharbati Atta 5kg', sku: 'ATTA-002', requestedQty: 40, unit: 'bags', unitPrice: 285 },
      { product: 'Fortune Sunlite Refined Sunflower Oil 1L', sku: 'OIL-003', requestedQty: 50, unit: 'L', unitPrice: 145 },
      { product: 'Tata Salt Vaccum Evaporated 1kg', sku: 'SALT-004', requestedQty: 30, unit: 'pkts', unitPrice: 28 },
      { product: 'India Gate Feast Rozzana Basmati Rice 5kg', sku: 'RICE-005', requestedQty: 20, unit: 'bags', unitPrice: 380 }
    ]
  },
  {
    id: 'SSO-2026-002',
    orderId: 'SSO-2026-002',
    storeName: 'Koramangala Store #105',
    storeCode: 'STR-KOR-105',
    storeCity: 'Bengaluru',
    storePhone: '+91 98765 43211',
    requestedBy: 'Rajesh Kumar (Store Admin)',
    orderDate: '11 Oct 2026',
    orderTime: '11:15 AM',
    itemsCount: 3,
    totalQty: 130,
    totalAmount: 12200,
    priority: 'EXPRESS',
    status: 'Processing',
    itemsList: [
      { product: 'Amul Salted Butter 500g', sku: 'BTR-001', requestedQty: 50, unit: 'pcs', unitPrice: 275 },
      { product: 'Cadbury Dairy Milk Silk Chocolate 150g', sku: 'CHK-002', requestedQty: 40, unit: 'pcs', unitPrice: 175 },
      { product: 'Nescafe Classic Instant Coffee Glass Jar 200g', sku: 'COF-003', requestedQty: 40, unit: 'jars', unitPrice: 620 }
    ]
  },
  {
    id: 'SSO-2026-003',
    orderId: 'SSO-2026-003',
    storeName: 'HSR Layout Store #101',
    storeCode: 'STR-HSR-101',
    storeCity: 'Bengaluru',
    storePhone: '+91 98765 43212',
    requestedBy: 'Amit Patel (Store Admin)',
    orderDate: '10 Oct 2026',
    orderTime: '04:45 PM',
    itemsCount: 4,
    totalQty: 180,
    totalAmount: 15600,
    priority: 'NORMAL',
    status: 'Ready for Dispatch',
    itemsList: [
      { product: 'Surf Excel Matic Front Load Detergent 2kg', sku: 'DET-001', requestedQty: 50, unit: 'pkts', unitPrice: 420 },
      { product: 'Dettol Original Germ Protection Handwash 200ml', sku: 'HW-002', requestedQty: 60, unit: 'pcs', unitPrice: 99 },
      { product: 'Colgate Strong Teeth Toothpaste 500g', sku: 'PST-003', requestedQty: 40, unit: 'pcs', unitPrice: 240 },
      { product: 'Vim Dishwash Gel Lemon 750ml', sku: 'DW-004', requestedQty: 30, unit: 'bottles', unitPrice: 155 }
    ]
  },
  {
    id: 'SSO-2026-004',
    orderId: 'SSO-2026-004',
    storeName: 'Whitefield Store #108',
    storeCode: 'STR-WFD-108',
    storeCity: 'Bengaluru',
    storePhone: '+91 98765 43213',
    requestedBy: 'Sneha Reddy (Store Admin)',
    orderDate: '09 Oct 2026',
    orderTime: '02:00 PM',
    itemsCount: 6,
    totalQty: 320,
    totalAmount: 26800,
    priority: 'NORMAL',
    status: 'Dispatched',
    itemsList: [
      { product: 'Organic Tomatoes Fresh Farm 1kg', sku: 'VEG-001', requestedQty: 100, unit: 'kg', unitPrice: 38 },
      { product: 'Fresh Potatoes Pahadi 1kg', sku: 'VEG-002', requestedQty: 80, unit: 'kg', unitPrice: 28 },
      { product: 'Green Capsicum Fresh 500g', sku: 'VEG-003', requestedQty: 40, unit: 'kg', unitPrice: 45 },
      { product: 'Shimla Fresh Red Apples 1kg', sku: 'FRT-004', requestedQty: 50, unit: 'kg', unitPrice: 160 },
      { product: 'Robusta Golden Bananas 1 Dozen', sku: 'FRT-005', requestedQty: 50, unit: 'doz', unitPrice: 60 }
    ]
  },
  {
    id: 'SSO-2026-005',
    orderId: 'SSO-2026-005',
    storeName: 'JP Nagar Store #104',
    storeCode: 'STR-JPN-104',
    storeCity: 'Bengaluru',
    storePhone: '+91 98765 43214',
    requestedBy: 'Vikram Singh (Store Admin)',
    orderDate: '08 Oct 2026',
    orderTime: '09:20 AM',
    itemsCount: 2,
    totalQty: 90,
    totalAmount: 8900,
    priority: 'HIGH',
    status: 'Delivered',
    itemsList: [
      { product: 'Tata Tea Gold Premium Leaf Tea 500g', sku: 'TEA-001', requestedQty: 50, unit: 'pkts', unitPrice: 310 },
      { product: 'Brooke Bond Red Label Natural Care Tea 1kg', sku: 'TEA-002', requestedQty: 40, unit: 'pkts', unitPrice: 560 }
    ]
  }
];

const StoreStockOrders = () => {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('central_hub_store_stock_orders');
      return saved ? JSON.parse(saved) : initialStoreStockOrders;
    } catch {
      return initialStoreStockOrders;
    }
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState({ value: 'all', label: 'All Status' });
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const saveOrders = (updated) => {
    setOrders(updated);
    try {
      localStorage.setItem('central_hub_store_stock_orders', JSON.stringify(updated));
    } catch (e) {
      console.error('Error saving store stock orders', e);
    }
  };

  const handleStatusChange = (orderId, newStatus) => {
    const updated = orders.map(ord => ord.id === orderId ? { ...ord, status: newStatus } : ord);
    saveOrders(updated);
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(prev => ({ ...prev, status: newStatus }));
    }
    toast.success(`Order ${orderId} status updated to ${newStatus}`);
  };

  const counts = useMemo(() => {
    return {
      all: orders.length,
      pending: orders.filter(o => o.status === 'Pending').length,
      processing: orders.filter(o => o.status === 'Processing').length,
      ready: orders.filter(o => o.status === 'Ready for Dispatch').length,
      dispatched: orders.filter(o => o.status === 'Dispatched').length,
      delivered: orders.filter(o => o.status === 'Delivered').length,
    };
  }, [orders]);

  const badges = [
    { title: 'Total Store Orders', value: orders.length, icon: <ShoppingBag className="w-5 h-5 text-gray-700" /> },
    { title: 'Pending Orders', value: counts.pending, icon: <Clock className="w-5 h-5 text-amber-600" /> },
    { title: 'Processing', value: counts.processing, icon: <CubeIcon width={20} height={20} stroke="#155DFC" /> },
    { title: 'Ready to Dispatch', value: counts.ready, icon: <Truck className="w-5 h-5 text-purple-600" /> },
  ];

  const filterOptions = [
    { value: 'all', label: 'All Status', count: counts.all },
    { value: 'Pending', label: 'Pending', count: counts.pending },
    { value: 'Processing', label: 'Processing', count: counts.processing },
    { value: 'Ready for Dispatch', label: 'Ready for Dispatch', count: counts.ready },
    { value: 'Dispatched', label: 'Dispatched', count: counts.dispatched },
    { value: 'Delivered', label: 'Delivered', count: counts.delivered },
  ];

  const filteredOrders = useMemo(() => {
    return orders.filter(item => {
      const q = searchTerm.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.orderId.toLowerCase().includes(q) ||
        item.storeName.toLowerCase().includes(q) ||
        item.storeCode.toLowerCase().includes(q) ||
        item.requestedBy.toLowerCase().includes(q);

      const matchFilter = activeFilter.value === 'all' || item.status === activeFilter.value;
      return matchSearch && matchFilter;
    });
  }, [orders, searchTerm, activeFilter]);

  const totalResults = filteredOrders.length;
  const totalPages = Math.max(Math.ceil(totalResults / rowsPerPage), 1);
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredOrders.slice(start, start + rowsPerPage);
  }, [filteredOrders, currentPage]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-inter font-medium rounded-full bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
            Pending
          </span>
        );
      case 'Processing':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-inter font-medium rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8]" />
            Processing
          </span>
        );
      case 'Ready for Dispatch':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-inter font-medium rounded-full bg-[#FAF5FF] text-[#7E22CE] border border-[#E9D5FF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7E22CE]" />
            Ready for Dispatch
          </span>
        );
      case 'Dispatched':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-inter font-medium rounded-full bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6D28D9]" />
            Dispatched
          </span>
        );
      case 'Delivered':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-inter font-medium rounded-full bg-[#DCFCE7] text-[#008236] border border-[#BBF7D0]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#008236]" />
            Delivered
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-inter font-medium rounded-full bg-gray-100 text-gray-700 border border-gray-200">
            {status}
          </span>
        );
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'EXPRESS':
        return <span className="px-2 py-0.5 text-[11px] font-bold rounded-md bg-red-100 text-red-700">EXPRESS</span>;
      case 'HIGH':
        return <span className="px-2 py-0.5 text-[11px] font-bold rounded-md bg-amber-100 text-amber-700">HIGH</span>;
      default:
        return <span className="px-2 py-0.5 text-[11px] font-bold rounded-md bg-gray-100 text-gray-600">NORMAL</span>;
    }
  };

  const columns = [
    {
      id: 'orderId',
      header: 'ORDER ID',
      accessor: 'orderId',
      minWidth: '150px',
      render: (row) => (
        <div className="flex flex-col py-1">
          <span className="font-semibold text-dark text-sm">{row.orderId}</span>
          <span className="text-xs text-gray-500">{row.orderDate}, {row.orderTime}</span>
        </div>
      )
    },
    {
      id: 'store',
      header: 'REQUESTING STORE',
      accessor: 'storeName',
      minWidth: '220px',
      render: (row) => (
        <div className="flex items-center gap-2 py-1">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
            <StoreIcon width={16} height={16} stroke="#059669" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-medium text-dark text-sm truncate" title={row.storeName}>{row.storeName}</span>
            <span className="text-xs text-gray-500">{row.requestedBy}</span>
          </div>
        </div>
      )
    },
    {
      id: 'items',
      header: 'ITEMS & QTY',
      accessor: 'itemsCount',
      minWidth: '130px',
      render: (row) => (
        <div className="flex flex-col py-1">
          <span className="font-semibold text-dark text-sm">{row.itemsCount} Products</span>
          <span className="text-xs text-gray-500">{row.totalQty} Units total</span>
        </div>
      )
    },
    {
      id: 'amount',
      header: 'TOTAL VALUE',
      accessor: 'totalAmount',
      minWidth: '130px',
      render: (row) => (
        <span className="font-bold text-dark text-sm">₹{row.totalAmount.toLocaleString()}</span>
      )
    },
    {
      id: 'status',
      header: 'ORDER STATUS',
      accessor: 'status',
      minWidth: '160px',
      render: (row) => (
        <div className="flex items-center gap-2">
          {getStatusBadge(row.status)}
        </div>
      )
    },
    {
      id: 'action',
      header: 'ACTION',
      accessor: 'id',
      minWidth: '130px',
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedOrder(row)}
          className="text-dark border flex items-center gap-1.5 border-gray-200 px-3 py-1.5 rounded-xl hover:bg-gray-50 transition-colors text-xs font-medium cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Review</span>
        </button>
      )
    }
  ];

  return (
    <div className="w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-50">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Title
          title="Store Stock Orders"
          des="Inward replenishment order requests submitted by individual retail stores to this Central Hub"
        />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {badges.map((b, i) => (
          <Card key={i} className="flex flex-col p-4 bg-white border border-gray-200 rounded-2xl">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm text-gray-500 font-medium">{b.title}</span>
              {b.icon}
            </div>
            <span className="text-2xl font-bold text-dark">{b.value}</span>
          </Card>
        ))}
      </div>

      {/* Search & Filter */}
      <FilterWithDropDown
        onSearch={(term) => {
          setSearchTerm(term);
          setCurrentPage(1);
        }}
        onFilterChange={(f) => {
          setActiveFilter(f);
          setCurrentPage(1);
        }}
        filters={filterOptions}
        searchPlaceholder="Search store orders by Order ID, Store Name, or requester..."
        showSearch={true}
        showFilterCount={true}
      />

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-200">
        <DataTable
          data={paginatedOrders}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={setCurrentPage}
          emptyMessage="No store stock orders found"
          rowsPerPage={rowsPerPage}
        />
      </div>

      {/* Order Review Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-2xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-bordrColor animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-bordrColor flex items-start justify-between bg-white">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="font-inter font-semibold text-lg text-dark">
                    Store Order:
                  </h3>
                  <span className="font-mono text-sm font-bold text-[#00A63E] bg-green-50 px-2.5 py-0.5 rounded-lg border border-green-200">
                    {selectedOrder.orderId}
                  </span>
                </div>
                <p className="font-inter font-normal text-xs text-[#7E6F67] mt-1">
                  Requested by <span className="font-semibold text-dark">{selectedOrder.requestedBy}</span> for <span className="font-semibold text-dark">{selectedOrder.storeName}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-dark hover:bg-gray-100 transition-colors cursor-pointer"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 flex-1">
              {/* Quick Status Bar Card */}
              <div className="bg-[#F8FAFC] border border-bordrColor rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-inter text-xs text-[#7E6F67] font-medium">Current Status:</span>
                  <div>{getStatusBadge(selectedOrder.status)}</div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="font-inter text-xs text-[#7E6F67] font-medium">Update Status:</span>
                  <CustomDropdown
                    value={selectedOrder.status}
                    onChange={(val) => handleStatusChange(selectedOrder.id, val)}
                    options={[
                      { value: 'Pending', label: 'Pending' },
                      { value: 'Processing', label: 'Processing' },
                      { value: 'Ready for Dispatch', label: 'Ready for Dispatch' },
                      { value: 'Dispatched', label: 'Dispatched' },
                      { value: 'Delivered', label: 'Delivered' }
                    ]}
                    className="min-w-[170px]"
                    triggerClassName="py-1.5 px-3 text-xs font-semibold rounded-xl border border-bordrColor bg-white shadow-2xs"
                  />
                </div>
              </div>

              {/* Product items list */}
              <div>
                <h4 className="font-inter font-semibold text-sm text-dark mb-3">
                  Requested Products ({selectedOrder.itemsList.length})
                </h4>
                <div className="border border-bordrColor rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <div className="overflow-x-auto max-h-[300px]">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-[#F8FAFC] border-b border-bordrColor sticky top-0 z-10">
                        <tr>
                          <th className="px-4 py-3 font-inter font-medium text-xs text-[#7E6F67] uppercase tracking-wider">Product Name</th>
                          <th className="px-4 py-3 font-inter font-medium text-xs text-[#7E6F67] uppercase tracking-wider">SKU</th>
                          <th className="px-4 py-3 text-center font-inter font-medium text-xs text-[#7E6F67] uppercase tracking-wider">Requested Qty</th>
                          <th className="px-4 py-3 text-right font-inter font-medium text-xs text-[#7E6F67] uppercase tracking-wider">Unit Price</th>
                          <th className="px-4 py-3 text-right font-inter font-medium text-xs text-[#7E6F67] uppercase tracking-wider">Subtotal</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 bg-white">
                        {selectedOrder.itemsList.map((item, idx) => (
                          <tr key={idx} className="hover:bg-gray-50/70 transition-colors">
                            <td className="px-4 py-3 font-inter font-medium text-sm text-dark leading-tight">
                              {item.product}
                            </td>
                            <td className="px-4 py-3 font-mono text-xs text-[#7E6F67] whitespace-nowrap">
                              {item.sku}
                            </td>
                            <td className="px-4 py-3 text-center whitespace-nowrap font-inter">
                              <span className="border-2 rounded-full border-bordrColor py-1 px-3 text-xs font-inter font-bold text-dark inline-block">
                                {item.requestedQty} {item.unit}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right font-inter font-normal text-xs text-[#7E6F67] whitespace-nowrap">
                              ₹{item.unitPrice}
                            </td>
                            <td className="px-4 py-3 text-right font-inter font-bold text-sm text-dark whitespace-nowrap">
                              ₹{(item.requestedQty * item.unitPrice).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-[#F8FAFC] border-t border-bordrColor">
                        <tr>
                          <td colSpan="4" className="px-4 py-3 text-right font-inter font-semibold text-xs text-[#7E6F67]">
                            Total Order Value:
                          </td>
                          <td className="px-4 py-3 text-right font-inter font-bold text-base text-[#00A63E] whitespace-nowrap">
                            ₹{selectedOrder.totalAmount.toLocaleString()}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-bordrColor bg-gray-50/60 flex flex-wrap items-center justify-between gap-3">
              <span className="font-inter text-xs text-[#7E6F67]">
                Order Date: <strong className="text-dark font-medium">{selectedOrder.orderDate}, {selectedOrder.orderTime}</strong>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="px-4 py-2 font-inter font-medium text-xs text-dark bg-white hover:bg-gray-100 border border-bordrColor rounded-xl transition-colors cursor-pointer"
                >
                  Close
                </button>
                {selectedOrder.status === 'Pending' && (
                  <button
                    type="button"
                    onClick={() => {
                      handleStatusChange(selectedOrder.id, 'Processing');
                      setSelectedOrder(null);
                    }}
                    className="px-5 py-2 font-inter font-semibold text-xs text-white bg-[#00A63E] hover:bg-[#008236] rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Accept & Process Order</span>
                  </button>
                )}
                {selectedOrder.status === 'Processing' && (
                  <button
                    type="button"
                    onClick={() => {
                      handleStatusChange(selectedOrder.id, 'Ready for Dispatch');
                      setSelectedOrder(null);
                    }}
                    className="px-5 py-2 font-inter font-semibold text-xs text-white bg-[#00A63E] hover:bg-[#008236] rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Truck className="w-4 h-4" />
                    <span>Mark Ready for Dispatch</span>
                  </button>
                )}
                {selectedOrder.status === 'Ready for Dispatch' && (
                  <button
                    type="button"
                    onClick={() => {
                      handleStatusChange(selectedOrder.id, 'Dispatched');
                      setSelectedOrder(null);
                    }}
                    className="px-5 py-2 font-inter font-semibold text-xs text-white bg-[#00A63E] hover:bg-[#008236] rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Truck className="w-4 h-4" />
                    <span>Dispatch Order</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoreStockOrders;

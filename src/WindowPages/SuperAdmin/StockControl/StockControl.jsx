import React, { useState } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { SearchIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Eye, AlertTriangle, CheckCircle, Clock, XCircle, FileText, Package } from 'lucide-react';

const mockCycleCounts = [
  {
    countId: 'CC-1001',
    store: 'Main Street Store',
    scheduledDate: '10 Feb 2026',
    countedBy: 'Priya Sharma',
    systemItems: 50,
    physicalItems: 47,
    varianceQty: -3,
    damageQty: 2,
    writeOffGenerated: true,
    status: 'Completed',
    completedDate: '10 Feb 2026',
    itemsList: [
      { product: 'Fresh Whole Milk 1L', sku: 'MLK-001', systemCount: 20, physicalCount: 18, variance: -2, reason: 'Damaged (Leaking)' },
      { product: 'Organic White Bread', sku: 'BRD-002', systemCount: 30, physicalCount: 29, variance: -1, reason: 'Expired' },
    ]
  },
  {
    countId: 'CC-1002',
    store: 'Downtown Market',
    scheduledDate: '08 Feb 2026',
    countedBy: 'Rajesh Kumar',
    systemItems: 80,
    physicalItems: 80,
    varianceQty: 0,
    damageQty: 0,
    writeOffGenerated: false,
    status: 'Completed',
    completedDate: '08 Feb 2026',
    itemsList: [
      { product: 'Basmati Rice 5kg', sku: 'RCE-003', systemCount: 80, physicalCount: 80, variance: 0, reason: 'Matched' }
    ]
  },
  {
    countId: 'CC-1003',
    store: 'Westside Mall',
    scheduledDate: '08 Feb 2026',
    countedBy: 'Suresh Gowda',
    systemItems: 40,
    physicalItems: 35,
    varianceQty: -5,
    damageQty: 5,
    writeOffGenerated: true,
    status: 'Pending',
    completedDate: '-',
    itemsList: [
      { product: 'Refined Sunflower Oil 1L', sku: 'OIL-004', systemCount: 40, physicalCount: 35, variance: -5, reason: 'Damaged Packaging' }
    ]
  },
  {
    countId: 'CC-1004',
    store: 'Eastside Plaza',
    scheduledDate: '06 Feb 2026',
    countedBy: 'Anand Verma',
    systemItems: 65,
    physicalItems: 62,
    varianceQty: -3,
    damageQty: 3,
    writeOffGenerated: true,
    status: 'Completed',
    completedDate: '06 Feb 2026',
    itemsList: [
      { product: 'Dark Roast Coffee 250g', sku: 'COF-005', systemCount: 65, physicalCount: 62, variance: -3, reason: 'Quality Issue / Seal Broken' }
    ]
  },
  {
    countId: 'CC-1005',
    store: 'Northgate Center',
    scheduledDate: '04 Feb 2026',
    countedBy: 'Pooja Hegde',
    systemItems: 100,
    physicalItems: 90,
    varianceQty: -10,
    damageQty: 8,
    writeOffGenerated: true,
    status: 'Returned',
    completedDate: '05 Feb 2026',
    itemsList: [
      { product: 'Instant Noodles Pack', sku: 'NDL-012', systemCount: 100, physicalCount: 90, variance: -10, reason: 'Carton Damaged & Lost' }
    ]
  }
];

const mockWriteOffs = [
  {
    id: 'WO-1001',
    countId: 'CC-1001',
    date: '10 Feb 2026',
    store: 'Main Street Store',
    product: 'Fresh Whole Milk 1L',
    sku: 'MLK-001',
    reason: 'Damaged',
    qty: 2,
    valueLost: 130,
    status: 'Approved',
    approvedBy: 'Super Admin'
  },
  {
    id: 'WO-1002',
    countId: 'CC-1001',
    date: '10 Feb 2026',
    store: 'Main Street Store',
    product: 'Organic White Bread',
    sku: 'BRD-002',
    reason: 'Expired',
    qty: 1,
    valueLost: 40,
    status: 'Approved',
    approvedBy: 'Super Admin'
  },
  {
    id: 'WO-1003',
    countId: 'CC-1003',
    date: '08 Feb 2026',
    store: 'Westside Mall',
    product: 'Refined Sunflower Oil 1L',
    sku: 'OIL-004',
    reason: 'Damaged',
    qty: 5,
    valueLost: 800,
    status: 'Pending',
    approvedBy: '-'
  },
  {
    id: 'WO-1004',
    countId: 'CC-1004',
    date: '06 Feb 2026',
    store: 'Eastside Plaza',
    product: 'Dark Roast Coffee 250g',
    sku: 'COF-005',
    reason: 'Quality Issue',
    qty: 3,
    valueLost: 960,
    status: 'Approved',
    approvedBy: 'Super Admin'
  },
  {
    id: 'WO-1005',
    countId: 'CC-1005',
    date: '05 Feb 2026',
    store: 'Northgate Center',
    product: 'Instant Noodles Pack',
    sku: 'NDL-012',
    reason: 'Lost',
    qty: 10,
    valueLost: 250,
    status: 'Approved',
    approvedBy: 'Super Admin'
  }
];

const StockControl = ({ embedded = false }) => {
  const [activeTab, setActiveTab] = useState('cycle_counts');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [selectedWriteOff, setSelectedWriteOff] = useState(null);

  // Filter Cycle Counts
  const filteredCycleCounts = mockCycleCounts.filter(item => {
    const q = searchTerm.toLowerCase();
    const matchesSearch = !searchTerm || item.countId.toLowerCase().includes(q) || item.store.toLowerCase().includes(q) || item.countedBy.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All Status' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Filter Write Offs
  const filteredWriteOffs = mockWriteOffs.filter(item => {
    const q = searchTerm.toLowerCase();
    const matchesSearch = !searchTerm || item.id.toLowerCase().includes(q) || item.product.toLowerCase().includes(q) || item.sku.toLowerCase().includes(q) || item.store.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All Status' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
      case 'Approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Returned':
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getReasonBadge = (reason) => {
    switch (reason) {
      case 'Damaged':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Expired':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Quality Issue':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const cycleCountColumns = [
    {
      id: 'countId',
      header: 'AUDIT ID',
      accessor: 'countId',
      render: (row) => (
        <div>
          <span className="font-semibold text-sm text-gray-900">{row.countId}</span>
          <div className="text-xs text-gray-500">{row.scheduledDate}</div>
        </div>
      )
    },
    {
      id: 'store',
      header: 'STORE NAME',
      accessor: 'store',
      render: (row) => <span className="font-medium text-sm text-gray-900">{row.store}</span>
    },
    {
      id: 'countedBy',
      header: 'COUNTED BY',
      accessor: 'countedBy',
      render: (row) => <span className="text-sm text-gray-700">{row.countedBy}</span>
    },
    {
      id: 'systemVsPhysical',
      header: 'SYSTEM / PHYSICAL',
      render: (row) => (
        <span className="text-sm font-medium text-gray-900">
          {row.systemItems} / <span className="text-blue-600">{row.physicalItems}</span>
        </span>
      )
    },
    {
      id: 'variance',
      header: 'VARIANCE / DAMAGE',
      render: (row) => (
        <div>
          <span className={`text-sm font-semibold ${row.varianceQty < 0 ? 'text-red-600' : 'text-green-600'}`}>
            {row.varianceQty === 0 ? 'No Variance' : `${row.varianceQty} items`}
          </span>
          {row.damageQty > 0 && (
            <div className="text-xs text-amber-700 font-medium">({row.damageQty} Damaged & Written off)</div>
          )}
        </div>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      render: (row) => (
        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${getStatusBadge(row.status)}`}>
          {row.status}
        </span>
      )
    },
    {
      id: 'action',
      header: 'ACTION',
      headerClassName: 'flex justify-center',
      render: (row) => (
        <div className="flex justify-center">
          <button
            onClick={() => setSelectedAudit(row)}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 transition cursor-pointer"
            title="View Audit & Write-off Details"
          >
            <Eye className="w-4 h-4 text-[#155DFC]" />
          </button>
        </div>
      )
    }
  ];

  const writeOffColumns = [
    {
      id: 'id',
      header: 'WRITE-OFF ID',
      accessor: 'id',
      render: (row) => (
        <div>
          <span className="font-semibold text-sm text-gray-900">{row.id}</span>
          <div className="text-xs text-gray-500">Ref: {row.countId}</div>
        </div>
      )
    },
    {
      id: 'store',
      header: 'STORE NAME',
      accessor: 'store',
      render: (row) => <span className="font-medium text-sm text-gray-900">{row.store}</span>
    },
    {
      id: 'product',
      header: 'PRODUCT & SKU',
      render: (row) => (
        <div>
          <div className="font-medium text-sm text-gray-900">{row.product}</div>
          <div className="text-xs text-gray-500">SKU: {row.sku}</div>
        </div>
      )
    },
    {
      id: 'reason',
      header: 'REASON',
      accessor: 'reason',
      render: (row) => (
        <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${getReasonBadge(row.reason)}`}>
          {row.reason}
        </span>
      )
    },
    {
      id: 'qty',
      header: 'QTY LOST',
      accessor: 'qty',
      render: (row) => <span className="font-semibold text-sm text-red-600">-{row.qty} pcs</span>
    },
    {
      id: 'valueLost',
      header: 'VALUE LOST',
      accessor: 'valueLost',
      render: (row) => <span className="font-bold text-sm text-gray-900">₹{row.valueLost.toLocaleString()}</span>
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      render: (row) => (
        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${getStatusBadge(row.status)}`}>
          {row.status}
        </span>
      )
    },
    {
      id: 'action',
      header: 'ACTION',
      headerClassName: 'flex justify-center',
      render: (row) => (
        <div className="flex justify-center">
          <button
            onClick={() => setSelectedWriteOff(row)}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 transition cursor-pointer"
            title="View Details"
          >
            <Eye className="w-4 h-4 text-[#155DFC]" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className={`flex flex-col w-full ${embedded ? 'px-0 py-1 pb-10' : 'px-4 py-2 pb-20'}`}>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <Title
            title="Store Stock Control"
            des="Unified Super Admin view for store cycle counts, stock audits, variances, and write-off records"
          />
        </div>
      </div>

      {/* KPI Cards Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
          <span className="text-xs font-medium text-gray-500">Total Cycle Counts</span>
          <div className="text-2xl font-bold text-gray-900 mt-1">{mockCycleCounts.length}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
          <span className="text-xs font-medium text-gray-500">Pending Audits</span>
          <div className="text-2xl font-bold text-amber-600 mt-1">
            {mockCycleCounts.filter(c => c.status === 'Pending').length}
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
          <span className="text-xs font-medium text-gray-500">Total Variance Items</span>
          <div className="text-2xl font-bold text-red-600 mt-1">
            {mockCycleCounts.reduce((acc, c) => acc + Math.abs(c.varianceQty), 0)} pcs
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
          <span className="text-xs font-medium text-gray-500">Total Write-Off Value</span>
          <div className="text-2xl font-bold text-[#155DFC] mt-1">
            ₹{mockWriteOffs.reduce((acc, w) => acc + w.valueLost, 0).toLocaleString()}
          </div>
        </div>
      </div>

      {/* Navigation Tabs Switcher */}
      <div className="flex items-center gap-2 border-b border-gray-200 mb-4">
        <button
          type="button"
          onClick={() => setActiveTab('cycle_counts')}
          className={`px-4 py-2.5 text-sm font-semibold transition border-b-2 cursor-pointer ${
            activeTab === 'cycle_counts'
              ? 'border-[#00A63E] text-[#00A63E]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Cycle Counts & Audits ({filteredCycleCounts.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('write_offs')}
          className={`px-4 py-2.5 text-sm font-semibold transition border-b-2 cursor-pointer ${
            activeTab === 'write_offs'
              ? 'border-[#00A63E] text-[#00A63E]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Stock Write-Offs & Variances ({filteredWriteOffs.length})
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-gray-200 rounded-2xl p-3 mb-4 flex items-center gap-3 flex-wrap">
        <div className="flex-1 min-w-50 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white">
          <SearchIcon width={16} height={16} stroke="#99A1AF" />
          <input
            type="text"
            placeholder={activeTab === 'cycle_counts' ? "Search by Audit ID, Store, or Counted By..." : "Search by Write-off ID, SKU, Product, or Store..."}
            className="w-full outline-none bg-transparent text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-8 text-sm font-medium text-gray-700 outline-none cursor-pointer"
          >
            <option value="All Status">All Status</option>
            <option value="Completed">Completed / Approved</option>
            <option value="Pending">Pending</option>
            <option value="Returned">Returned / Rejected</option>
          </select>
          <ChevronDown width={16} height={16} stroke="#000" className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Data Tables */}
      {activeTab === 'cycle_counts' ? (
        <DataTable
          title="Store Cycle Counts & Audit Records"
          data={filteredCycleCounts}
          columns={cycleCountColumns}
          emptyMessage="No cycle counts found matching filters"
        />
      ) : (
        <DataTable
          title="Merged Stock Write-Off & Damage Logs"
          data={filteredWriteOffs}
          columns={writeOffColumns}
          emptyMessage="No write-off logs found matching filters"
        />
      )}

      {/* Audit Detail Modal */}
      {selectedAudit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-150">
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Cycle Count Audit Details</h3>
                <p className="text-xs text-gray-500">ID: {selectedAudit.countId} • {selectedAudit.store}</p>
              </div>
              <button
                onClick={() => setSelectedAudit(null)}
                className="text-gray-400 hover:text-gray-600 font-bold text-xl cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 bg-gray-50 p-3 rounded-2xl">
              <div>
                <span className="text-xs text-gray-500">Scheduled Date</span>
                <div className="text-sm font-semibold">{selectedAudit.scheduledDate}</div>
              </div>
              <div>
                <span className="text-xs text-gray-500">Counted By</span>
                <div className="text-sm font-semibold">{selectedAudit.countedBy}</div>
              </div>
              <div>
                <span className="text-xs text-gray-500">System vs Physical</span>
                <div className="text-sm font-semibold text-blue-600">{selectedAudit.systemItems} vs {selectedAudit.physicalItems}</div>
              </div>
              <div>
                <span className="text-xs text-gray-500">Total Variance</span>
                <div className="text-sm font-semibold text-red-600">{selectedAudit.varianceQty} pcs</div>
              </div>
            </div>

            <h4 className="text-sm font-bold text-gray-900 mb-2">Item Variance & Damage Log</h4>
            <div className="border border-gray-200 rounded-xl overflow-hidden max-h-60 overflow-y-auto mb-4">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-100 border-b text-gray-700">
                  <tr>
                    <th className="p-2.5">Product & SKU</th>
                    <th className="p-2.5 text-center">System</th>
                    <th className="p-2.5 text-center">Physical</th>
                    <th className="p-2.5 text-center">Variance</th>
                    <th className="p-2.5">Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {selectedAudit.itemsList.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="p-2.5 font-medium text-gray-900">
                        {item.product}
                        <div className="text-[11px] text-gray-500">SKU: {item.sku}</div>
                      </td>
                      <td className="p-2.5 text-center font-semibold">{item.systemCount}</td>
                      <td className="p-2.5 text-center font-semibold text-blue-600">{item.physicalCount}</td>
                      <td className={`p-2.5 text-center font-bold ${item.variance < 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {item.variance}
                      </td>
                      <td className="p-2.5">
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">
                          {item.reason}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setSelectedAudit(null)}
                className="px-5 py-2 bg-gray-900 text-white text-xs font-semibold rounded-xl hover:bg-black transition cursor-pointer"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Write Off Detail Modal */}
      {selectedWriteOff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl animate-in fade-in zoom-in duration-150">
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Stock Write-Off Record</h3>
                <p className="text-xs text-gray-500">ID: {selectedWriteOff.id} • Ref Audit: {selectedWriteOff.countId}</p>
              </div>
              <button
                onClick={() => setSelectedWriteOff(null)}
                className="text-gray-400 hover:text-gray-600 font-bold text-xl cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs mb-5">
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Store Name:</span>
                <span className="font-semibold text-gray-900">{selectedWriteOff.store}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Product Name:</span>
                <span className="font-semibold text-gray-900">{selectedWriteOff.product}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Product SKU:</span>
                <span className="font-mono text-gray-900">{selectedWriteOff.sku}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Write-off Reason:</span>
                <span className="font-bold text-amber-700">{selectedWriteOff.reason}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Quantity Lost:</span>
                <span className="font-bold text-red-600">{selectedWriteOff.qty} pcs</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Total Value Lost:</span>
                <span className="font-bold text-lg text-gray-900">₹{selectedWriteOff.valueLost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Approval Status:</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${getStatusBadge(selectedWriteOff.status)}`}>
                  {selectedWriteOff.status}
                </span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setSelectedWriteOff(null)}
                className="px-5 py-2 bg-gray-900 text-white text-xs font-semibold rounded-xl hover:bg-black transition cursor-pointer"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockControl;

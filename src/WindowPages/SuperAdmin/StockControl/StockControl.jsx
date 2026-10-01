import React, { useState } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { SearchIcon, PlusIcon, ClipBoardIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Eye, AlertTriangle, CheckCircle, Clock, XCircle, FileText, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';

// Helper to render person (name on top, role on bottom)
const renderPersonCell = (person) => {
  if (!person) return <span className="text-gray-400 text-xs font-inter">-</span>;
  let name = '';
  let role = '';
  if (typeof person === 'object') {
    name = person.name;
    role = person.role;
  } else {
    const match = person.match(/^(.*?)(?:\s*\((.*?)\))?$/);
    name = match ? match[1].trim() : person;
    role = match && match[2] ? match[2].trim() : '';
  }
  return (
    <div className="flex flex-col py-0.5 justify-center">
      <span className="font-inter font-medium text-[13px] text-dark leading-tight">{name}</span>
      {role && <span className="font-inter font-normal text-[11px] text-[#7E6F67] leading-tight mt-0.5">{role}</span>}
    </div>
  );
};

const mockCycleCounts = [
  {
    countId: 'AUD-2026-001',
    requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
    countedBy: { name: 'Priya Sharma', role: 'CH-Inventory Manager' },
    auditType: 'Full Count',
    schedulePattern: 'Once',
    scheduledDate: '24 Sep 2026',
    completedDate: '24 Sep 2026',
    store: 'Adinsi Store HSR Layout',
    systemItems: 190,
    physicalItems: 183,
    varianceQty: -7,
    damageQty: 5,
    writeOffGenerated: true,
    status: 'Completed',
    itemsList: [
      { product: 'Fortune Sunlite Refined Sunflower Oil 1L', sku: 'SKU-OIL-1024', systemCount: 45, physicalCount: 42, variance: -3, reason: 'Leakage / Seal Broken' },
      { product: 'Aashirvaad Select Sharbati Atta 5kg', sku: 'SKU-ATT-5082', systemCount: 60, physicalCount: 58, variance: -2, reason: 'Packaging Torn' },
      { product: 'Amul Salted Butter Pasteurized 500g', sku: 'SKU-BTR-2041', systemCount: 35, physicalCount: 33, variance: -2, reason: 'Near Expiry Spoilage' },
      { product: 'Tata Tea Gold Premium Leaf Tea 500g', sku: 'SKU-TEA-3301', systemCount: 50, physicalCount: 50, variance: 0, reason: 'Matched' },
    ]
  },
  {
    countId: 'AUD-2026-002',
    requestedBy: { name: 'Ananya Deshmukh', role: 'Super Admin' },
    countedBy: { name: 'Rajesh Kumar', role: 'CH-Inventory Manager' },
    auditType: 'Category Count (Dairy)',
    schedulePattern: 'Weekly',
    scheduledDate: '25 Sep 2026',
    completedDate: '-',
    store: 'Adinsi Store Indiranagar',
    systemItems: 80,
    physicalItems: 80,
    varianceQty: 0,
    damageQty: 0,
    writeOffGenerated: false,
    status: 'In Progress',
    itemsList: [
      { product: 'India Gate Feast Rozzana Basmati Rice 5kg', sku: 'SKU-RCE-8812', systemCount: 80, physicalCount: 80, variance: 0, reason: 'Matched' }
    ]
  },
  {
    countId: 'AUD-2026-003',
    requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
    countedBy: { name: 'Suresh Gowda', role: 'CH-Inventory Manager' },
    auditType: 'Partial Count',
    schedulePattern: 'Once',
    scheduledDate: '26 Sep 2026',
    completedDate: '-',
    store: 'Adinsi Store Koramangala',
    systemItems: 40,
    physicalItems: 35,
    varianceQty: -5,
    damageQty: 5,
    writeOffGenerated: true,
    status: 'Pending',
    itemsList: [
      { product: 'Cadbury Celebrations Rich Dry Fruit Box 177g', sku: 'SKU-BOX-4410', systemCount: 40, physicalCount: 35, variance: -5, reason: 'Outer Box Crushed' }
    ]
  },
  {
    countId: 'AUD-2026-004',
    requestedBy: { name: 'Ananya Deshmukh', role: 'Super Admin' },
    countedBy: { name: 'Priya Sharma', role: 'CH-Inventory Manager' },
    auditType: 'Location Count (Zone A)',
    schedulePattern: 'Monthly',
    scheduledDate: '28 Sep 2026',
    completedDate: '-',
    store: 'Adinsi Store Whitefield',
    systemItems: 65,
    physicalItems: 62,
    varianceQty: -3,
    damageQty: 3,
    writeOffGenerated: true,
    status: 'Partial',
    itemsList: [
      { product: 'Nescafe Classic Instant Coffee Glass Jar 200g', sku: 'SKU-COF-9022', systemCount: 65, physicalCount: 62, variance: -3, reason: 'Glass Jar Damaged' }
    ]
  },
  {
    countId: 'AUD-2026-005',
    requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
    countedBy: { name: 'Vikram Mehta', role: 'CH-Inventory Manager' },
    auditType: 'Full Count',
    schedulePattern: 'Bi-Weekly',
    scheduledDate: '20 Sep 2026',
    completedDate: '21 Sep 2026',
    store: 'Adinsi Store HSR Layout',
    systemItems: 100,
    physicalItems: 90,
    varianceQty: -10,
    damageQty: 8,
    writeOffGenerated: true,
    status: 'Completed',
    itemsList: [
      { product: 'Surf Excel Matic Front Load Detergent 2kg', sku: 'SKU-DET-6110', systemCount: 100, physicalCount: 90, variance: -10, reason: 'Transit Bag Leakage' }
    ]
  }
];

const mockWriteOffs = [
  {
    id: 'WO-1001',
    countId: 'AUD-2026-001',
    date: '24 Sep 2026',
    store: 'Adinsi Store HSR Layout',
    product: 'Fortune Sunlite Refined Sunflower Oil 1L',
    sku: 'SKU-OIL-1024',
    reason: 'Leakage / Seal Broken',
    qty: 3,
    unitPrice: 145,
    valueLost: 435,
    approvedBy: 'Super Admin',
    status: 'Approved'
  },
  {
    id: 'WO-1002',
    countId: 'AUD-2026-003',
    date: '26 Sep 2026',
    store: 'Adinsi Store Koramangala',
    product: 'Refined Sunflower Oil 1L',
    sku: 'OIL-004',
    reason: 'Leakage',
    qty: 5,
    unitPrice: 140,
    valueLost: 700,
    approvedBy: 'Pending Review',
    status: 'Pending'
  },
  {
    id: 'WO-1003',
    countId: 'AUD-2026-005',
    date: '21 Sep 2026',
    store: 'Adinsi Store HSR Layout',
    product: 'Instant Noodles Pack',
    sku: 'NDL-012',
    reason: 'Lost in Transit',
    qty: 8,
    unitPrice: 25,
    valueLost: 200,
    approvedBy: 'Super Admin',
    status: 'Approved'
  }
];

const StockControl = ({ embedded = false }) => {
  const { user } = useAuth();
  const normalizedRole = String(user?.user_type || '').toUpperCase();
  const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(normalizedRole);

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('cycle_counts');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');

  // Modal State
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [selectedWriteOff, setSelectedWriteOff] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
      case 'Approved':
        return 'text-[#008236] bg-[#DCFCE7] border-green-300';
      case 'In Progress':
        return 'text-[#CA3500] bg-[#FFEDD4] border-amber-300';
      case 'Pending':
        return 'text-blue-700 bg-blue-50 border-blue-200';
      case 'Partial':
        return 'text-purple-700 bg-purple-50 border-purple-200';
      default:
        return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const filteredCycleCounts = mockCycleCounts.filter(item => {
    const reqStr = typeof item.requestedBy === 'object' ? `${item.requestedBy.name} ${item.requestedBy.role}` : item.requestedBy;
    const countStr = typeof item.countedBy === 'object' ? `${item.countedBy.name} ${item.countedBy.role}` : item.countedBy;
    const matchesSearch =
      searchTerm === '' ||
      item.countId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.store.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reqStr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      countStr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.auditType.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'All Status' || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const filteredWriteOffs = mockWriteOffs.filter(item => {
    const matchesSearch =
      searchTerm === '' ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.countId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.store.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'All Status' || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Table Columns for Stock Audit Records (Matching requested specification)
  const cycleCountColumns = [
    {
      id: 'countId',
      header: 'AUDIT ID',
      accessor: 'countId',
      headerClassName: "text-left pl-4 whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-sm font-medium text-gray-900 pl-4 whitespace-nowrap',
      minWidth: '200px',
      render: (row) => (
        <div className='flex items-center gap-2.5'>
          <div className='w-8 h-8 rounded-lg flex justify-center items-center bg-[#d7e7fc] flex-shrink-0'>
            <ClipBoardIcon width={16} height={16} stroke={'#155DFC'} />
          </div>
          <span className="font-inter font-medium text-[13px] text-blue-600 tracking-wide">{row.countId}</span>
        </div>
      )
    },
    ...(!isCentralHubAdmin ? [{
      id: 'store',
      header: 'CENTRAL HUB',
      accessor: 'store',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-900 font-medium whitespace-nowrap',
      minWidth: '220px',
      render: (row) => <span className="font-inter font-medium text-[13px] text-dark tracking-wide">{row.store}</span>
    }] : []),
    {
      id: 'requestedBy',
      header: 'REQUESTED BY',
      accessor: 'requestedBy',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-800 whitespace-nowrap',
      minWidth: '200px',
      render: (row) => renderPersonCell(row.requestedBy)
    },
    {
      id: 'countedBy',
      header: 'COUNTED BY',
      accessor: 'countedBy',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-800 whitespace-nowrap',
      minWidth: '200px',
      render: (row) => renderPersonCell(row.countedBy)
    },
    {
      id: 'auditType',
      header: 'AUDIT TYPE',
      accessor: 'auditType',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs font-semibold text-gray-900 whitespace-nowrap',
      minWidth: '190px',
      render: (row) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-inter font-medium bg-gray-100 text-gray-800 border border-gray-200">
          {row.auditType}
        </span>
      )
    },
    {
      id: 'schedulePattern',
      header: 'SCHEDULE PATTERN',
      accessor: 'schedulePattern',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-600 whitespace-nowrap',
      minWidth: '170px',
      render: (row) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-inter font-medium bg-blue-50 text-blue-700 border border-blue-200">
          {row.schedulePattern}
        </span>
      )
    },
    {
      id: 'scheduledDate',
      header: 'SCHEDULE DATE',
      accessor: 'scheduledDate',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-700 font-medium whitespace-nowrap',
      minWidth: '150px',
      render: (row) => <span className="font-inter font-medium text-xs text-dark">{row.scheduledDate}</span>
    },
    {
      id: 'completedDate',
      header: 'COMPLETED DATE',
      accessor: 'completedDate',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-700 whitespace-nowrap',
      minWidth: '160px',
      render: (row) => (
        <span className={row.completedDate === '-' ? 'font-inter font-medium text-xs text-gray-400' : 'font-inter font-medium text-xs text-dark'}>
          {row.completedDate}
        </span>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      headerClassName: "text-center flex justify-center whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-center whitespace-nowrap',
      minWidth: '140px',
      render: (row) => {
        let badgeClass = 'bg-gray-100 text-gray-700 border-gray-200';
        if (row.status === 'Completed') badgeClass = 'bg-[#DCFCE7] text-[#008236] border-green-300';
        if (row.status === 'In Progress') badgeClass = 'bg-[#FFEDD4] text-[#CA3500] border-amber-300';
        if (row.status === 'Pending') badgeClass = 'bg-blue-50 text-blue-700 border-blue-200';
        if (row.status === 'Partial') badgeClass = 'bg-purple-50 text-purple-700 border-purple-200';

        return (
          <span className={`px-3 py-1 rounded-full text-xs font-inter font-medium border ${badgeClass}`}>
            {row.status}
          </span>
        );
      }
    },
    {
      id: 'action',
      header: 'VIEW',
      headerClassName: "text-center flex justify-center whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider bg-[#BFE9F6]",
      cellClassName: "flex items-center justify-center whitespace-nowrap",
      accessor: 'action',
      minWidth: '110px',
      render: (row) => (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedAudit(row);
          }}
          className="text-blue-600 border border-blue-200 bg-blue-50/50 hover:bg-blue-100 px-3 py-1.5 rounded-xl font-medium text-xs transition cursor-pointer flex items-center gap-1 shadow-xs hover:shadow"
        >
          <Eye className="w-3.5 h-3.5" />
          View
        </button>
      )
    }
  ];

  const writeOffColumns = [
    {
      id: 'id',
      header: 'WRITE-OFF ID',
      accessor: 'id',
      minWidth: '120px',
      render: (row) => <span className="font-mono text-xs font-bold text-red-600">{row.id}</span>
    },
    {
      id: 'countId',
      header: 'AUDIT ID',
      accessor: 'countId',
      minWidth: '120px',
      render: (row) => <span className="font-mono text-xs text-blue-600 font-bold">{row.countId}</span>
    },
    ...(!isCentralHubAdmin ? [{
      id: 'store',
      header: 'CENTRAL HUB',
      accessor: 'store',
      minWidth: '180px',
      render: (row) => <span className="text-sm font-medium text-gray-900">{row.store}</span>
    }] : []),
    {
      id: 'product',
      header: 'PRODUCT & SKU',
      accessor: 'product',
      minWidth: '200px',
      render: (row) => (
        <div>
          <p className="text-sm font-semibold text-gray-900">{row.product}</p>
          <p className="text-xs text-gray-500 font-mono">SKU: {row.sku}</p>
        </div>
      )
    },
    {
      id: 'qty',
      header: 'QTY LOST',
      accessor: 'qty',
      minWidth: '100px',
      render: (row) => <span className="text-sm font-bold text-red-600">{row.qty} pcs</span>
    },
    {
      id: 'valueLost',
      header: 'TOTAL VALUE',
      accessor: 'valueLost',
      minWidth: '120px',
      render: (row) => <span className="text-sm font-bold text-gray-900">₹{row.valueLost}</span>
    },
    {
      id: 'reason',
      header: 'REASON',
      accessor: 'reason',
      minWidth: '140px',
      render: (row) => <span className="text-xs text-gray-700 bg-gray-100 px-2 py-1 rounded-md">{row.reason}</span>
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      minWidth: '110px',
      render: (row) => (
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${row.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
          {row.status}
        </span>
      )
    },
    {
      id: 'action',
      header: 'VIEW',
      minWidth: '90px',
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedWriteOff(row)}
          className="text-blue-600 border border-blue-200 bg-blue-50/50 hover:bg-blue-100 px-3 py-1.5 rounded-xl font-medium text-xs transition cursor-pointer flex items-center gap-1"
        >
          <Eye className="w-3.5 h-3.5" />
          View
        </button>
      )
    }
  ];

  const finalCycleCountColumns = embedded 
    ? cycleCountColumns.filter(c => c.id !== 'store') 
    : cycleCountColumns;

  const finalWriteOffColumns = embedded 
    ? writeOffColumns.filter(c => c.id !== 'store') 
    : writeOffColumns;

  return (
    <div className={`flex flex-col w-full ${embedded ? 'px-0 py-1 pb-10' : 'px-4 py-2 pb-20'}`}>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <Title
            title="Stock Audit"
            des={embedded ? "Stock audits, cycle counts, variances, and write-off records" : "Unified Super Admin view for central hub stock audits, cycle counts, variances, and write-off records"}
          />
        </div>
        {!embedded && (
          <HeaderButton
            icon={<PlusIcon width={16} height={16} />}
            className={'bg-[#00A63E] hover:bg-green-700 rounded-xl text-white font-bold cursor-pointer'}
            title={'Schedule Audit'}
            onClick={() => navigate('/dashboard/stock-control/schedule')}
          />
        )}
      </div>

      {/* KPI Cards Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
          <span className="text-xs font-medium text-gray-500">Total Audits</span>
          <div className="text-2xl font-bold text-gray-900 mt-1">{mockCycleCounts.length}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
          <span className="text-xs font-medium text-gray-500">Pending Audits</span>
          <div className="text-2xl font-bold text-amber-600 mt-1">
            {mockCycleCounts.filter(c => c.status === 'Pending' || c.status === 'In Progress').length}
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
          Stock Audits ({filteredCycleCounts.length})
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
            placeholder={activeTab === 'cycle_counts' ? (embedded ? "Search by Audit ID, requester, or assignee..." : "Search by Audit ID, Central Hub, requester, or assignee...") : (embedded ? "Search by Write-off ID, SKU, or Product..." : "Search by Write-off ID, SKU, Product, or Central Hub...")}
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
            <option value="Completed">Completed</option>
            <option value="In Progress">In Progress</option>
            <option value="Pending">Pending</option>
            <option value="Partial">Partial</option>
          </select>
          <ChevronDown width={16} height={16} stroke="#000" className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Data Tables */}
      {activeTab === 'cycle_counts' ? (
        <DataTable
          title={embedded ? "Stock Audit Records" : "Central Hub Stock Audit Records"}
          data={filteredCycleCounts}
          columns={finalCycleCountColumns}
          emptyMessage="No stock audits found matching filters"
          hideScrollBar={false}
        />
      ) : (
        <DataTable
          title="Merged Stock Write-Off & Damage Logs"
          data={filteredWriteOffs}
          columns={finalWriteOffColumns}
          emptyMessage="No write-off logs found matching filters"
          hideScrollBar={false}
        />
      )}

      {/* Audit Detail Modal */}
      {selectedAudit && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
            <div className="sticky -top-6 -mx-6 px-6 pt-6 pb-3 bg-white z-50 border-b border-gray-100 flex justify-between items-center mb-4">
              <div>
                <h3 className="text-lg font-inter font-bold text-dark">
                  Stock Audit Details
                </h3>
                <p className="text-xs font-inter font-normal text-[#7E6F67] mt-0.5">
                  Audit ID: <span className="font-medium text-blue-600">{selectedAudit.countId}</span>{!embedded && <> • Central Hub: <span className="font-medium text-dark">{selectedAudit.store}</span></>}
                </p>
              </div>
              <button onClick={() => setSelectedAudit(null)} className="text-gray-400 hover:text-gray-600 font-bold text-xl cursor-pointer p-1 bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center">✕</button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-[#F9FAFB] p-4 rounded-xl border border-gray-100">
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Requested By</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">
                    {typeof selectedAudit.requestedBy === 'object' ? `${selectedAudit.requestedBy.name} (${selectedAudit.requestedBy.role})` : selectedAudit.requestedBy}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Counted By</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">
                    {typeof selectedAudit.countedBy === 'object' ? `${selectedAudit.countedBy.name} (${selectedAudit.countedBy.role})` : selectedAudit.countedBy}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Audit Type</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">{selectedAudit.auditType}</p>
                </div>
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Schedule Pattern</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">{selectedAudit.schedulePattern}</p>
                </div>
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Scheduled Date</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">{selectedAudit.scheduledDate || '-'}</p>
                </div>
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Completion Date</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">{selectedAudit.completedDate || '-'}</p>
                </div>
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Status</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">{selectedAudit.status || '-'}</p>
                </div>
                {!embedded && (
                  <div>
                    <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Central Hub</span>
                    <p className="font-inter font-medium text-[13px] text-dark mt-1 truncate" title={selectedAudit.store}>{selectedAudit.store}</p>
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h4 className="font-inter font-bold text-dark text-sm">Item Variance & Damage Log</h4>
                  {selectedAudit.itemsList && (
                    <span className="text-xs text-gray-500 font-medium">
                      {selectedAudit.itemsList.length} items logged
                    </span>
                  )}
                </div>

                {isCentralHubAdmin ? (
                  /* Original Card View for Central Hub */
                  <div className="border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                    {selectedAudit.itemsList && selectedAudit.itemsList.map((item, idx) => (
                      <div key={idx} className="p-3 flex justify-between items-center bg-white">
                        <div>
                          <p className="font-inter font-bold text-dark text-sm">{item.product}</p>
                          <p className="text-[12px] font-inter font-normal text-[#7E6F67]">SKU: {item.sku} • Reason: {item.reason}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-inter font-medium text-xs text-dark">Sys Qty: {item.systemCount} | Physical: {item.physicalCount}</p>
                          <p className={`font-inter font-bold text-xs ${item.variance < 0 ? 'text-red-600' : 'text-green-600'}`}>Variance: {item.variance}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* New Table View for Super Admin */
                  <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-[#F8FAFC] border-b border-gray-200">
                          <tr>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-[#4A5565] tracking-wider min-w-[190px]">
                              Product & SKU
                            </th>
                            <th scope="col" className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] tracking-wider min-w-[85px]">
                              System
                            </th>
                            <th scope="col" className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] tracking-wider min-w-[85px]">
                              Physical
                            </th>
                            <th scope="col" className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] tracking-wider min-w-[90px]">
                              Variance
                            </th>
                            <th scope="col" className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] tracking-wider min-w-[150px]">
                              Reason
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                          {(!selectedAudit.itemsList || selectedAudit.itemsList.length === 0) ? (
                            <tr>
                              <td colSpan={5} className="px-4 py-6 text-center text-xs text-gray-500">
                                No item variance or damage records found for this audit.
                              </td>
                            </tr>
                          ) : (
                            selectedAudit.itemsList.map((item, idx) => {
                              const isNegativeVariance = item.variance < 0;
                              const isPositiveVariance = item.variance > 0;
                              return (
                                <tr key={idx} className="hover:bg-gray-50/70 transition-colors">
                                  {/* Product & SKU Column */}
                                  <td className="px-4 py-3.5">
                                    <div className="flex flex-col">
                                      <span className="font-semibold text-dark text-sm leading-tight">
                                        {item.product}
                                      </span>
                                      <span className="text-[12px] font-mono text-[#7E6F67] mt-0.5">
                                        SKU: {item.sku}
                                      </span>
                                    </div>
                                  </td>

                                  {/* System Column */}
                                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                                    <span className="font-bold text-sm text-dark">
                                      {item.systemCount ?? '-'}
                                    </span>
                                  </td>

                                  {/* Physical Column */}
                                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                                    <span className="font-bold text-sm text-[#155DFC]">
                                      {item.physicalCount ?? '-'}
                                    </span>
                                  </td>

                                  {/* Variance Column */}
                                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                                    <span className={`font-bold text-sm ${
                                      isNegativeVariance 
                                        ? 'text-[#E7000B]' 
                                        : isPositiveVariance 
                                          ? 'text-[#008236]' 
                                          : 'text-gray-700'
                                    }`}>
                                      {isPositiveVariance ? `+${item.variance}` : item.variance}
                                    </span>
                                  </td>

                                  {/* Reason Column */}
                                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${
                                      item.reason === 'Matched' || item.reason === 'None'
                                        ? 'bg-[#DCFCE7] text-[#008236] border-green-200'
                                        : 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]'
                                    }`}>
                                      {item.reason || '-'}
                                    </span>
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={() => setSelectedAudit(null)} className="px-5 py-2.5 bg-gray-900 text-white rounded-xl text-xs font-inter font-medium hover:bg-gray-800 cursor-pointer">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Write Off Detail Modal */}
      {selectedWriteOff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
            <div className="sticky -top-6 -mx-6 px-6 pt-6 pb-3 bg-white z-50 border-b border-gray-100 flex justify-between items-center mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Write-Off Record Details</h3>
                <p className="text-xs text-gray-500">ID: {selectedWriteOff.id} • Linked Audit: {selectedWriteOff.countId}</p>
              </div>
              <button onClick={() => setSelectedWriteOff(null)} className="text-gray-400 hover:text-gray-600 font-bold text-xl cursor-pointer p-1 bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Product:</span>
                <span className="font-bold text-gray-900">{selectedWriteOff.product} ({selectedWriteOff.sku})</span>
              </div>
              {!embedded && (
                <div className="flex justify-between py-1 border-b">
                  <span className="text-gray-500">Central Hub:</span>
                  <span className="font-semibold text-gray-900">{selectedWriteOff.store}</span>
                </div>
              )}
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Qty Lost / Damaged:</span>
                <span className="font-bold text-red-600">{selectedWriteOff.qty} pcs</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Total Value Lost:</span>
                <span className="font-bold text-gray-900">₹{selectedWriteOff.valueLost}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Reason:</span>
                <span className="font-semibold text-gray-800">{selectedWriteOff.reason}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Approved By:</span>
                <span className="font-semibold text-gray-900">{selectedWriteOff.approvedBy}</span>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={() => setSelectedWriteOff(null)} className="px-4 py-2 bg-gray-900 text-white rounded-xl text-xs font-semibold hover:bg-gray-800">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockControl;

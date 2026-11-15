import React, { useState, useEffect, useMemo } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { SearchIcon, PlusIcon, ClipBoardIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Eye, Building2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import { toast } from 'sonner';

// Master Write-Off data aligned with Central Hub Stock Control
const defaultWriteOffs = [
  {
    id: 'WO-1001',
    countId: 'AUD-2026-001',
    auditId: 'AUD-2026-001',
    date: '24 Sep 2026',
    store: 'Adinsi Store HSR Layout',
    product: 'Fortune Sunlite Refined Sunflower Oil 1L',
    sku: 'SKU-OIL-1024',
    reason: 'Leakage / Seal Broken',
    qty: 3,
    qtyLost: '3 pcs',
    unitPrice: 145,
    valueLost: 435,
    totalValue: '₹435',
    approvedBy: 'Super Admin',
    status: 'Approved',
    disposition: 'Disposed',
    comment: 'Damaged bottles disposed at store bio-waste area.'
  },
  {
    id: 'WO-1002',
    countId: 'AUD-2026-003',
    auditId: 'AUD-2026-003',
    date: '26 Sep 2026',
    store: 'Adinsi Store Koramangala',
    product: 'Refined Sunflower Oil 1L',
    sku: 'OIL-004',
    reason: 'Leakage',
    qty: 5,
    qtyLost: '5 pcs',
    unitPrice: 140,
    valueLost: 700,
    totalValue: '₹700',
    approvedBy: 'Pending Review',
    status: 'Pending'
  },
  {
    id: 'WO-1003',
    countId: 'AUD-2026-005',
    auditId: 'AUD-2026-005',
    date: '21 Sep 2026',
    store: 'Adinsi Store HSR Layout',
    product: 'Instant Noodles Pack',
    sku: 'NDL-012',
    reason: 'Lost in Transit',
    qty: 8,
    qtyLost: '8 pcs',
    unitPrice: 25,
    valueLost: 200,
    totalValue: '₹200',
    approvedBy: 'Super Admin',
    status: 'Approved'
  },
  {
    id: 'WO-1004',
    countId: 'AUD-2026-002',
    auditId: 'AUD-2026-002',
    date: '18 Sep 2026',
    store: 'Adinsi Store Indiranagar',
    product: 'Amul Salted Butter 500g',
    sku: 'DAI-BTR-002',
    reason: 'Cold Chain Failure / Melted',
    qty: 4,
    qtyLost: '4 pcs',
    unitPrice: 275,
    valueLost: 1100,
    totalValue: '₹1,100',
    approvedBy: 'Super Admin',
    status: 'Approved'
  },
  {
    id: 'WO-1005',
    countId: 'AUD-2026-004',
    auditId: 'AUD-2026-004',
    date: '15 Sep 2026',
    store: 'Adinsi Store Whitefield',
    product: 'Aashirvaad Shudh Chakki Atta 10kg',
    sku: 'GRN-ATA-010',
    reason: 'Packaging Torn / Moisture',
    qty: 2,
    qtyLost: '2 pcs',
    unitPrice: 460,
    valueLost: 920,
    totalValue: '₹920',
    approvedBy: 'Pending Review',
    status: 'Pending'
  }
];

const StockWriteOff = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  let storedUserType = '';
  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    storedUserType = u?.user_type || u?.role || '';
  } catch (e) {}
  const rawRole = String(user?.user_type || user?.role || storedUserType || localStorage.getItem('role') || localStorage.getItem('userRole') || '').toUpperCase();
  const isSuperAdmin = (['SA', 'SUPER_ADMIN'].includes(rawRole)) && !rawRole.includes('STORE');

  const [writeOffsData, setWriteOffsData] = useState(() => {
    try {
      const saved = localStorage.getItem('store_stock_writeoffs');
      if (saved) return JSON.parse(saved);
    } catch {}
    return defaultWriteOffs;
  });

  // State management with URL search params and sessionStorage persistence
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get('page'), 10);
      if (!isNaN(p) && p > 0) return p;
      const saved = parseInt(sessionStorage.getItem('store_writeoff_page'), 10);
      if (!isNaN(saved) && saved > 0) return saved;
    } catch {}
    return 1;
  });

  const [searchTerm, setSearchTerm] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('search') || sessionStorage.getItem('store_writeoff_search') || '';
    } catch {
      return '';
    }
  });

  const [statusFilter, setStatusFilter] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('status') || sessionStorage.getItem('store_writeoff_status') || 'All Status';
    } catch {
      return 'All Status';
    }
  });

  const [selectedWriteOff, setSelectedWriteOff] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const woId = params.get('writeoff_id') || sessionStorage.getItem('store_writeoff_selected_id');
      if (woId) {
        const found = defaultWriteOffs.find(w => (w.id === woId || w.writeOffId === woId));
        if (found) return found;
      }
    } catch {}
    return null;
  });

  const [modalDisposition, setModalDisposition] = useState(() => selectedWriteOff?.disposition || 'Disposed');
  const [modalComment, setModalComment] = useState(() => selectedWriteOff?.comment || '');

  const handleOpenWriteOffModal = (row) => {
    setSelectedWriteOff(row);
    setModalDisposition(row.disposition || 'Disposed');
    setModalComment(row.comment || '');
  };

  const handleSaveWriteOffDisposition = () => {
    if (!selectedWriteOff) return;
    const targetId = selectedWriteOff.id || selectedWriteOff.writeOffId;
    const updated = writeOffsData.map(item => {
      if ((item.id || item.writeOffId) === targetId) {
        return {
          ...item,
          disposition: modalDisposition,
          comment: modalComment.trim()
        };
      }
      return item;
    });
    setWriteOffsData(updated);
    try {
      localStorage.setItem('store_stock_writeoffs', JSON.stringify(updated));
    } catch {}
    toast.success(`Write-off ${targetId} disposition updated successfully!`);
    setSelectedWriteOff(null);
  };

  const rowsPerPage = 10;

  // Filter write-offs matching Central Hub logic
  const filteredWriteOffs = useMemo(() => {
    return writeOffsData.filter(item => {
      const term = (searchTerm || '').trim().toLowerCase();
      const matchesSearch = !term ||
        item.id.toLowerCase().includes(term) ||
        (item.countId && item.countId.toLowerCase().includes(term)) ||
        (item.product && item.product.toLowerCase().includes(term)) ||
        (item.sku && item.sku.toLowerCase().includes(term)) ||
        (item.reason && item.reason.toLowerCase().includes(term));

      const matchesStatus = statusFilter === 'All Status' || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [writeOffsData, searchTerm, statusFilter]);

  const totalResults = filteredWriteOffs.length;
  const totalPages = Math.max(Math.ceil(totalResults / rowsPerPage), 1);

  // Safe clamping for currentPage
  useEffect(() => {
    if (filteredWriteOffs.length > 0 && totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [filteredWriteOffs.length, totalPages, currentPage]);

  // Synchronize state with URL search params and sessionStorage across refreshes
  useEffect(() => {
    try {
      sessionStorage.setItem('store_writeoff_page', String(currentPage));
      sessionStorage.setItem('store_writeoff_search', searchTerm || '');
      sessionStorage.setItem('store_writeoff_status', statusFilter || 'All Status');

      if (selectedWriteOff) {
        sessionStorage.setItem('store_writeoff_selected_id', selectedWriteOff.id || selectedWriteOff.writeOffId);
      } else {
        sessionStorage.removeItem('store_writeoff_selected_id');
      }

      const url = new URL(window.location.href);
      if (currentPage > 1) {
        url.searchParams.set('page', String(currentPage));
      } else {
        url.searchParams.delete('page');
      }

      if (searchTerm && searchTerm.trim()) {
        url.searchParams.set('search', searchTerm.trim());
      } else {
        url.searchParams.delete('search');
      }

      if (statusFilter && statusFilter !== 'All Status') {
        url.searchParams.set('status', statusFilter);
      } else {
        url.searchParams.delete('status');
      }

      if (selectedWriteOff) {
        url.searchParams.set('writeoff_id', selectedWriteOff.id || selectedWriteOff.writeOffId);
      } else {
        url.searchParams.delete('writeoff_id');
      }

      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch (e) {
      console.error('Failed to sync write-off state to URL/storage:', e);
    }
  }, [currentPage, searchTerm, statusFilter, selectedWriteOff]);

  const paginatedWriteOffs = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredWriteOffs.slice(start, start + rowsPerPage);
  }, [filteredWriteOffs, currentPage]);

  // Table Columns exactly matching Central Hub Stock Control
  const columns = [
    {
      id: 'id',
      header: 'WRITE-OFF ID',
      accessor: 'id',
      minWidth: '120px',
      render: (row) => <span className="font-mono text-xs font-bold text-red-600">{row.id || row.writeOffId}</span>
    },
    {
      id: 'countId',
      header: 'AUDIT ID',
      accessor: 'countId',
      minWidth: '120px',
      render: (row) => (
        <span 
          onClick={() => navigate('/dashboard/cycle-count', { state: { tab: 'audits', search: row.countId || row.auditId } })}
          className="font-mono text-xs text-blue-600 font-bold hover:underline cursor-pointer"
        >
          {row.countId || row.auditId}
        </span>
      )
    },
    {
      id: 'product',
      header: 'PRODUCT & SKU',
      accessor: 'product',
      minWidth: '320px',
      render: (row) => (
        <div className="flex flex-col py-1 justify-center max-w-[310px]">
          <p className="text-sm font-semibold text-gray-900 leading-snug break-words">{row.product}</p>
          <p className="text-xs text-gray-500 font-mono mt-0.5">SKU: {row.sku}</p>
        </div>
      )
    },
    {
      id: 'qty',
      header: 'QTY LOST',
      accessor: 'qty',
      minWidth: '110px',
      render: (row) => <span className="text-sm font-bold text-red-600">{row.qtyLost || `${row.qty} pcs`}</span>
    },
    {
      id: 'valueLost',
      header: 'TOTAL VALUE',
      accessor: 'valueLost',
      minWidth: '120px',
      render: (row) => <span className="text-sm font-bold text-gray-900">{row.totalValue || `₹${row.valueLost}`}</span>
    },
    {
      id: 'reason',
      header: 'REASON',
      accessor: 'reason',
      minWidth: '170px',
      render: (row) => <span className="text-xs text-gray-700 bg-gray-100 px-2 py-1 rounded-md">{row.reason}</span>
    },
    ...(isSuperAdmin ? [{
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      minWidth: '120px',
      render: (row) => (
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${row.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
          {row.status}
        </span>
      )
    }] : []),
    {
      id: 'disposition',
      header: 'DISPOSITION STATUS',
      accessor: 'disposition',
      minWidth: '170px',
      render: (row) => {
        if (row.status !== 'Approved') {
          return <span className="text-xs text-gray-400 font-inter">-</span>;
        }
        if (row.disposition === 'Return Pending') {
          return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-300 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Return Pending
            </span>
          );
        }
        if (row.disposition === 'Disposed') {
          return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-300 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
              Disposed
            </span>
          );
        }
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium text-gray-500 bg-gray-100 border border-gray-200 w-fit">
            Pending Action
          </span>
        );
      }
    },
    {
      id: 'comment',
      header: 'COMMENTS',
      accessor: 'comment',
      minWidth: '240px',
      render: (row) => (
        <div className="py-1">
          {row.comment ? (
            <span className="font-inter text-xs text-gray-700 leading-relaxed break-words">
              {row.comment}
            </span>
          ) : (
            <span className="text-xs text-gray-400 font-inter">-</span>
          )}
        </div>
      )
    },
    {
      id: 'action',
      header: 'VIEW',
      minWidth: '100px',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleOpenWriteOffModal(row)}
          className="text-blue-600 border border-blue-200 bg-blue-50/50 hover:bg-blue-100 px-3 py-1.5 rounded-xl font-medium text-xs transition cursor-pointer flex items-center gap-1"
        >
          <Eye className="w-3.5 h-3.5" />
          View
        </button>
      )
    }
  ];

  const totalValueLost = writeOffsData.reduce((acc, w) => acc + (w.valueLost || parseInt(String(w.totalValue || '0').replace(/[^0-9]/g, ''), 10) || 0), 0);
  const totalVarianceQty = writeOffsData.reduce((acc, w) => acc + (w.qty || parseInt(String(w.qtyLost || '0').replace(/[^0-9]/g, ''), 10) || 0), 0);

  return (
    <div className="flex flex-col w-full px-4 py-2 pb-20 bg-gray-50 min-h-screen">
      {/* Page Header matching Central Hub */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <Title
            title="Stock Audit"
            des="Store inventory stock audits, cycle counts, variances, and write-off records"
          />
        </div>
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className="bg-[#00A63E] hover:bg-green-700 rounded-xl text-white font-bold cursor-pointer"
          title="Schedule Audit"
          onClick={() => navigate('/dashboard/cycle-count/schedule')}
        />
      </div>

      {/* KPI Cards Summary matching Central Hub Stock Control */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
          <span className="text-xs font-medium text-gray-500">Total Audits</span>
          <div className="text-2xl font-bold text-gray-900 mt-1">5</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
          <span className="text-xs font-medium text-gray-500">Pending Audits</span>
          <div className="text-2xl font-bold text-amber-600 mt-1">2</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
          <span className="text-xs font-medium text-gray-500">Total Variance Items</span>
          <div className="text-2xl font-bold text-red-600 mt-1">{totalVarianceQty} pcs</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
          <span className="text-xs font-medium text-gray-500">Total Write-Off Value</span>
          <div className="text-2xl font-bold text-[#155DFC] mt-1">₹{totalValueLost.toLocaleString()}</div>
        </div>
      </div>

      {/* Navigation Tabs Switcher */}
      <div className="flex items-center gap-2 border-b border-gray-200 mb-4">
        <button
          type="button"
          onClick={() => navigate('/dashboard/cycle-count', { state: { tab: 'audits' } })}
          className="px-4 py-2.5 text-sm font-semibold transition border-b-2 border-transparent text-gray-500 hover:text-gray-700 cursor-pointer"
        >
          Stock Audits (5)
        </button>
        <button
          type="button"
          className="px-4 py-2.5 text-sm font-semibold transition border-b-2 border-[#00A63E] text-[#00A63E] cursor-pointer"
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
            placeholder="Search by Write-off ID, SKU, Product, or Reason..."
            className="w-full outline-none bg-transparent text-sm"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <CustomDropdown
          value={statusFilter}
          onChange={(val) => {
            setStatusFilter(val);
            setCurrentPage(1);
          }}
          options={['All Status', 'Approved', 'Pending', 'In Progress', 'Completed']}
          className="min-w-40"
        />
      </div>

      {/* Data Table */}
      <DataTable
        title="Merged Stock Write-Off & Damage Logs"
        data={paginatedWriteOffs}
        columns={columns}
        showPagination={true}
        currentPage={currentPage}
        totalPages={totalPages}
        totalResults={totalResults}
        onPageChange={setCurrentPage}
        rowsPerPage={rowsPerPage}
        emptyMessage="No write-off logs found matching filters"
        hideScrollBar={false}
      />

      {/* Write-Off Detail Modal matching Central Hub exact layout */}
      {selectedWriteOff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
            <div className="sticky -top-6 -mx-6 px-6 pt-6 pb-3 bg-white z-50 border-b border-gray-100 flex justify-between items-center mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Write-Off Record Details</h3>
                <p className="text-xs text-gray-500">ID: {selectedWriteOff.id || selectedWriteOff.writeOffId} • Linked Audit: {selectedWriteOff.countId || selectedWriteOff.auditId}</p>
              </div>
              <button 
                onClick={() => setSelectedWriteOff(null)} 
                className="text-gray-400 hover:text-gray-600 font-bold text-xl cursor-pointer p-1 bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Product:</span>
                <span className="font-bold text-gray-900">{selectedWriteOff.product} ({selectedWriteOff.sku})</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Store:</span>
                <span className="font-semibold text-gray-900">{selectedWriteOff.store || 'Adinsi Store HSR Layout'}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Qty Lost / Damaged:</span>
                <span className="font-bold text-red-600">{selectedWriteOff.qtyLost || (selectedWriteOff.qty ? selectedWriteOff.qty + ' pcs' : '')}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Total Value Lost:</span>
                <span className="font-bold text-gray-900">{selectedWriteOff.totalValue || (selectedWriteOff.valueLost ? '₹' + selectedWriteOff.valueLost : '')}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Reason:</span>
                <span className="font-semibold text-gray-800">{selectedWriteOff.reason}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Approved By:</span>
                <span className="font-semibold text-gray-900">{selectedWriteOff.approvedBy || 'Super Admin'}</span>
              </div>

              {selectedWriteOff.status === 'Approved' && (
                <div className="pt-2 mt-2 border-t border-gray-100 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Disposition Action <span className="text-red-500">*</span>
                    </label>
                    <CustomDropdown
                      value={modalDisposition}
                      onChange={(val) => setModalDisposition(val)}
                      options={[
                        { value: 'Disposed', label: 'Disposed' },
                        { value: 'Return Pending', label: 'Return Pending' }
                      ]}
                      placeholder="Select disposition action..."
                      className="w-full"
                      triggerClassName="w-full text-xs py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl font-medium text-gray-800 hover:bg-white focus:ring-2 focus:ring-green-500/20"
                      menuClassName="z-[9999] shadow-xl border border-gray-100 rounded-xl bg-white"
                      showCheckmark={true}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Comment / Remarks
                    </label>
                    <textarea
                      rows={3}
                      value={modalComment}
                      onChange={(e) => setModalComment(e.target.value)}
                      placeholder="Enter remarks or disposal notes..."
                      className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-[#00A63E] transition resize-none text-gray-800 placeholder:text-gray-400"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button 
                type="button"
                onClick={() => setSelectedWriteOff(null)} 
                className="px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-xl text-xs font-semibold transition cursor-pointer"
              >
                Close
              </button>
              {selectedWriteOff.status === 'Approved' && (
                <button
                  type="button"
                  onClick={handleSaveWriteOffDisposition}
                  className="px-5 py-2 bg-[#00A63E] hover:bg-green-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer shadow-xs"
                >
                  Save
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockWriteOff;

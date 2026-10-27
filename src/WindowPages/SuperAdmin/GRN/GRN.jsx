import React, { useState, useEffect, useMemo } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import Filter from '../../../components/DeshBoardComponents/common/Filter';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { EditIcon, PhoneIcon, ViewIcon, SearchIcon, BagIcon, LocationIcon, UserIcon, PlusIcon, HorizontalMoreIcon, StarIcon, EmailIcon, FileIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import { useAuth } from '../../../hooks/useAuth';

import UpdateGRNModal from './components/UpdateGRNModal';

const GRN = ({ embedded = false, hideStoreColumn = false }) => {
  const { user } = useAuth();
  const normalizedRole = String(user?.user_type || user?.role || user?.role_name || '').toUpperCase();
  const isCentralHubAdmin = [
    'OPERATIONS_MANAGER',
    'CENTRAL_HUB_ADMIN',
    'CHA',
    'CENTRAL_HUB_MANAGER',
    'CENTRAL_HUB_INVENTORY_MANAGER',
    'INVENTORY_MANAGER',
    'CH_INVENTORY_MANAGER',
    'IM',
    'HUB_INVENTORY_MANAGER'
  ].some(r => normalizedRole.includes(r.replace(/\s+/g, '_')) || normalizedRole.replace(/_/g, ' ').includes(r));

  // State management
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get('page'), 10);
      if (!isNaN(p) && p > 0) return p;
      const saved = parseInt(sessionStorage.getItem('superadmin_grn_page'), 10);
      if (!isNaN(saved) && saved > 0) return saved;
    } catch {}
    return 1;
  });
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('search') || sessionStorage.getItem('superadmin_grn_search') || '';
    } catch { return ''; }
  });
  const [filterState, setFilterState] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return {
        tab: params.get('tab') || sessionStorage.getItem('superadmin_grn_tab') || 'all',
        search: params.get('search') || sessionStorage.getItem('superadmin_grn_search') || ''
      };
    } catch {
      return { tab: 'all', search: '' };
    }
  });
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('modal') === 'update_grn' || sessionStorage.getItem('superadmin_grn_update_open') === 'true';
    } catch { return false; }
  });
  const [selectedGRNForUpdate, setSelectedGRNForUpdate] = useState(() => {
    try {
      const saved = sessionStorage.getItem('superadmin_grn_update_data');
      if (saved) return JSON.parse(saved);
    } catch {}
    return null;
  });
  const [refreshKey, setRefreshKey] = useState(0);
  const navigate = useNavigate();
  const rowsPerPage = 10;

  // GRN Data matching the image and synced with generated restock POs & updated GRNs
  const grnData = useMemo(() => {
    let generatedGRNs = [];
    const updatedGRNsMap = JSON.parse(localStorage.getItem('updated_grns') || '{}');

    try {
      const generatedPOs = JSON.parse(localStorage.getItem('generated_purchase_orders') || '[]');
      generatedGRNs = generatedPOs.map(po => {
        const item = {
          id: po.id,
          store: po.store,
          grnNumber: po.grnNumber,
          poNumber: po.poNumber,
          supplier: po.supplier,
          date: new Date(po.createdDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          items: po.itemsCount || (po.itemsList ? po.itemsList.length : 4),
          expectedQty: po.itemsList ? po.itemsList.reduce((acc, i) => acc + (i.orderedQty || 0), 0) : 100,
          receivedQty: 0,
          amount: `₹${(po.totalAmount || 0).toLocaleString()}`,
          status: 'Pending',
          itemsList: po.itemsList
        };
        const key = item.grnNumber || item.id;
        if (updatedGRNsMap[key]) {
          return { ...item, ...updatedGRNsMap[key] };
        }
        return item;
      });
    } catch (e) {}

    const defaultList = [
      { id: 1, store: "Koramangala Store", grnNumber: "GRN008", poNumber: "PO001", supplier: "Fresh Farms Pvt Ltd", date: "12 Feb 2026", items: 8, expectedQty: 190, receivedQty: 187, amount: "₹4,500", status: "Active" },
      { id: 2, store: "Indiranagar Store", grnNumber: "GRN008", poNumber: "PO002", supplier: "Dairy Valley Suppliers", date: "11 Feb 2026", items: 5, expectedQty: 100, receivedQty: 98, amount: "₹5,200", status: "Partial" },
      { id: 3, store: "Whitefield Store", grnNumber: "GRN008", poNumber: "PO003", supplier: "Golden Grains Co", date: "10 Feb 2026", items: 12, expectedQty: 200, receivedQty: 200, amount: "₹8,900", status: "Active" },
      { id: 4, store: "JP Nagar Store", grnNumber: "GRN008", poNumber: "PO004", supplier: "Fruit Paradise", date: "09 Feb 2026", items: 10, expectedQty: 180, receivedQty: 175, amount: "₹7,200", status: "Completed" },
      { id: 5, store: "HSR Layout Store", grnNumber: "GRN008", poNumber: "PO005", supplier: "Fresh Farms Pvt Ltd", date: "08 Feb 2026", items: 6, expectedQty: 120, receivedQty: 0, amount: "₹3,800", status: "Returned" },
      { id: 6, store: "MG Road Store", grnNumber: "GRN008", poNumber: "PO003", supplier: "Golden Grains Co", date: "10 Feb 2026", items: 12, expectedQty: 200, receivedQty: 200, amount: "₹8,900", status: "Pending" },
      { id: 7, store: "Bannerghatta Store", grnNumber: "GRN008", poNumber: "PO004", supplier: "Fruit Paradise", date: "09 Feb 2026", items: 10, expectedQty: 180, receivedQty: 175, amount: "₹7,200", status: "Completed" },
      { id: 8, store: "Electronic City Store", grnNumber: "GRN008", poNumber: "PO004", supplier: "Fruit Paradise", date: "09 Feb 2026", items: 10, expectedQty: 180, receivedQty: 175, amount: "₹7,200", status: "Active" },
      { id: 9, store: "Marathahalli Store", grnNumber: "GRN009", poNumber: "PO006", supplier: "Organic Harvest Farms", date: "07 Feb 2026", items: 15, expectedQty: 250, receivedQty: 245, amount: "₹12,500", status: "Completed" },
      { id: 10, store: "Bellandur Store", grnNumber: "GRN010", poNumber: "PO007", supplier: "Fresh Catch Seafood", date: "06 Feb 2026", items: 8, expectedQty: 80, receivedQty: 72, amount: "₹9,800", status: "Partial" },
      { id: 11, store: "Sarjapur Store", grnNumber: "GRN011", poNumber: "PO008", supplier: "Pure Dairy Products", date: "05 Feb 2026", items: 7, expectedQty: 150, receivedQty: 150, amount: "₹6,700", status: "Completed" },
      { id: 12, store: "Hebbal Store", grnNumber: "GRN012", poNumber: "PO009", supplier: "Spice World", date: "04 Feb 2026", items: 20, expectedQty: 300, receivedQty: 0, amount: "₹15,200", status: "Returned" },
      { id: 13, store: "Yeshwanthpur Store", grnNumber: "GRN013", poNumber: "PO010", supplier: "Bakery Essentials Co", date: "03 Feb 2026", items: 9, expectedQty: 180, receivedQty: 165, amount: "₹5,900", status: "Active" },
      { id: 14, store: "Rajajinagar Store", grnNumber: "GRN014", poNumber: "PO011", supplier: "Premium Meats", date: "02 Feb 2026", items: 11, expectedQty: 140, receivedQty: 140, amount: "₹14,300", status: "Completed" },
      { id: 15, store: "Malleshwaram Store", grnNumber: "GRN015", poNumber: "PO012", supplier: "Green Valley Produce", date: "01 Feb 2026", items: 16, expectedQty: 220, receivedQty: 210, amount: "₹8,400", status: "Pending" },
      { id: 16, store: "Jayanagar Store", grnNumber: "GRN016", poNumber: "PO013", supplier: "Herbal Life Supplements", date: "31 Jan 2026", items: 13, expectedQty: 160, receivedQty: 155, amount: "₹11,200", status: "Completed" },
      { id: 17, store: "Basavanagudi Store", grnNumber: "GRN017", poNumber: "PO014", supplier: "Frozen Foods Ltd", date: "30 Jan 2026", items: 18, expectedQty: 280, receivedQty: 0, amount: "₹16,800", status: "Returned" },
      { id: 18, store: "Vijayanagar Store", grnNumber: "GRN018", poNumber: "PO015", supplier: "Daily Bread Bakery", date: "29 Jan 2026", items: 6, expectedQty: 90, receivedQty: 85, amount: "₹3,600", status: "Partial" },
      { id: 19, store: "R T Nagar Store", grnNumber: "GRN019", poNumber: "PO016", supplier: "Tropical Fruits Inc", date: "28 Jan 2026", items: 14, expectedQty: 200, receivedQty: 200, amount: "₹9,500", status: "Completed" },
      { id: 20, store: "Kammanahalli Store", grnNumber: "GRN020", poNumber: "PO017", supplier: "Organic Grains Co", date: "27 Jan 2026", items: 22, expectedQty: 350, receivedQty: 340, amount: "₹18,200", status: "Pending" },
      { id: 21, store: "Frazer Town Store", grnNumber: "GRN021", poNumber: "PO018", supplier: "Fresh Dairy Products", date: "26 Jan 2026", items: 8, expectedQty: 120, receivedQty: 115, amount: "₹5,800", status: "Completed" },
      { id: 22, store: "Cox Town Store", grnNumber: "GRN022", poNumber: "PO019", supplier: "Spice Garden", date: "25 Jan 2026", items: 17, expectedQty: 240, receivedQty: 230, amount: "₹13,400", status: "Partial" },
      { id: 23, store: "Richmond Town Store", grnNumber: "GRN023", poNumber: "PO020", supplier: "Premium Beverages", date: "24 Jan 2026", items: 12, expectedQty: 180, receivedQty: 175, amount: "₹10,200", status: "Completed" },
      { id: 24, store: "Langford Town Store", grnNumber: "GRN024", poNumber: "PO021", supplier: "Fresh Catch Fisheries", date: "23 Jan 2026", items: 9, expectedQty: 110, receivedQty: 0, amount: "₹7,900", status: "Returned" },
      { id: 25, store: "Shivajinagar Store", grnNumber: "GRN025", poNumber: "PO022", supplier: "Organic Valley", date: "22 Jan 2026", items: 19, expectedQty: 290, receivedQty: 285, amount: "₹15,600", status: "Pending" },
      { id: 26, store: "Vasanth Nagar Store", grnNumber: "GRN026", poNumber: "PO023", supplier: "Bakery Fresh", date: "21 Jan 2026", items: 7, expectedQty: 100, receivedQty: 98, amount: "₹4,200", status: "Completed" },
      { id: 27, store: "Seshadripuram Store", grnNumber: "GRN027", poNumber: "PO024", supplier: "Meat Masters", date: "20 Jan 2026", items: 15, expectedQty: 200, receivedQty: 190, amount: "₹17,300", status: "Partial" },
    ];

    return [
      ...generatedGRNs,
      ...defaultList.map(item => {
        const key = item.grnNumber || item.id;
        if (updatedGRNsMap[key]) {
          return { ...item, ...updatedGRNsMap[key] };
        }
        return item;
      })
    ];
  }, [refreshKey]);

  // Compute tab counts dynamically from master data with useMemo
  const counts = useMemo(() => {
    const res = { all: grnData.length, active: 0, pending: 0, partial: 0, completed: 0, returned: 0 };
    for (let i = 0; i < grnData.length; i++) {
      const st = grnData[i].status?.toLowerCase();
      if (res[st] !== undefined) res[st]++;
    }
    return res;
  }, [grnData]);

  // Define tabs array
  const tabs = useMemo(() => [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'active', label: 'Active', count: counts.active },
    { id: 'pending', label: 'Pending', count: counts.pending },
    { id: 'partial', label: 'Partial', count: counts.partial },
    { id: 'completed', label: 'Completed', count: counts.completed },
    { id: 'returned', label: 'Returned', count: counts.returned }
  ], [counts]);

  const handleFilterChange = (filters) => {
    setFilterState(filters);
    setCurrentPage(1);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const badge = useMemo(() => [
    { title: "Total GRNs", value: counts.all },
    { title: "Pending", value: counts.pending },
    { title: "Partial Received", value: counts.partial },
    { title: "Completed", value: counts.completed },
    { title: "Returned", value: counts.returned },
    {
      title: "Total Value",
      value: grnData.reduce((acc, item) => acc + (parseInt((item.amount || '').toString().replace(/[^0-9]/g, ''), 10) || 0), 0)
    },
  ], [grnData, counts]);

  const handleViewDetails = (row) => {
    navigate('/dashboard/grn-details', { state: { grnData: row, storeName: row?.store } });
  };

  const getvalueColor = (title) => {
    switch (title) {
      case "Total GRNs":
        return "text-dark";
      case "Pending":
        return "text-[#F54900]";
      case "Partial Received":
        return "text-[#155DFC]";
      case "Completed":
        return "text-[#00A63E]";
      case "Items Received":
        return "text-[#9810FA]";
      case "Total Value":
        return "text-[#008236]";
      default:
        return 'text-dark';
    }
  };

  const getStatusColor = (status = '') => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-[#E0F2FE] text-[#0284C7]';
      case 'completed':
        return 'bg-[#DCFCE7] text-[#008236]';
      case 'pending':
        return 'bg-[#F5FCDC] text-[#008236]';
      case 'partial':
        return 'bg-[#DBEAFE] text-[#1447E6]';
      case 'returned':
        return 'bg-[#FFD4D4] text-[#CA3500]';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  // Filter GRNs based on search and active tab filter with useMemo
  const filteredGrns = useMemo(() => {
    const activeTab = filterState.tab || 'all';
    const currentSearch = (filterState.search || searchTerm || '').toLowerCase().trim();

    return grnData.filter(item => {
      const matchesTab = activeTab === 'all' || item.status?.toLowerCase() === activeTab.toLowerCase();
      if (!matchesTab) return false;
      if (!currentSearch) return true;

      return (
        item.grnNumber?.toLowerCase().includes(currentSearch) ||
        item.poNumber?.toLowerCase().includes(currentSearch) ||
        item.store?.toLowerCase().includes(currentSearch)
      );
    });
  }, [grnData, filterState.tab, filterState.search, searchTerm]);

  // Paginate data
  const paginatedData = filteredGrns.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Calculate total pages
  const totalPages = Math.ceil(filteredGrns.length / rowsPerPage);

  // Safe clamping for currentPage
  useEffect(() => {
    if (filteredGrns.length > 0 && totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [filteredGrns.length, totalPages, currentPage]);

  // Synchronize state with URL search params and sessionStorage across refreshes
  useEffect(() => {
    try {
      sessionStorage.setItem('superadmin_grn_page', String(currentPage));
      sessionStorage.setItem('superadmin_grn_tab', filterState.tab || 'all');
      sessionStorage.setItem('superadmin_grn_search', filterState.search || searchTerm || '');

      const url = new URL(window.location.href);
      if (currentPage > 1) {
        url.searchParams.set('page', String(currentPage));
      } else {
        url.searchParams.delete('page');
      }

      if (filterState.tab && filterState.tab !== 'all') {
        url.searchParams.set('tab', filterState.tab);
      } else {
        url.searchParams.delete('tab');
      }

      const activeSearch = (filterState.search || searchTerm || '').trim();
      if (activeSearch) {
        url.searchParams.set('search', activeSearch);
      } else {
        url.searchParams.delete('search');
      }

      if (isUpdateModalOpen && selectedGRNForUpdate) {
        url.searchParams.set('modal', 'update_grn');
        if (selectedGRNForUpdate.id || selectedGRNForUpdate.grnNumber) {
          url.searchParams.set('grn_id', String(selectedGRNForUpdate.id || selectedGRNForUpdate.grnNumber));
        }
        sessionStorage.setItem('superadmin_grn_update_open', 'true');
        sessionStorage.setItem('superadmin_grn_update_data', JSON.stringify(selectedGRNForUpdate));
      } else {
        url.searchParams.delete('modal');
        url.searchParams.delete('grn_id');
        sessionStorage.removeItem('superadmin_grn_update_open');
        sessionStorage.removeItem('superadmin_grn_update_data');
      }

      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch (e) {
      console.error('Failed to sync GRN state to URL/storage:', e);
    }
  }, [currentPage, filterState, searchTerm, isUpdateModalOpen, selectedGRNForUpdate]);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Table columns configuration for GRN
  const columns = [
    ...(!isCentralHubAdmin && !embedded && !hideStoreColumn ? [{
      id: 'store',
      header: 'CENTRAL HUB NAME',
      accessor: 'store',
      minWidth: '150px',
      headerClassName: "text-left pl-4",
      cellClassName: "pl-4 font-normal",
      render: (row) => (
        <div className='flex items-center gap-3'>
          <span className="text-sm font-normal text-[#101828] truncate">{row.store}</span>
        </div>
      )
    }] : []),
    {
      id: 'poNumber',
      header: 'GRN / PO',
      accessor: 'poNumber',
      minWidth: '130px',
      headerClassName: "text-left ",
      cellClassName: "flex justify-start items-center",
      render: (row) => (
        <div className='flex flex-col'>
          <span className="text-sm font-normal text-[#101828]">{row.grnNumber}</span>
          <span className="text-xs font-normal text-[#155DFC]">{row.poNumber}</span>
        </div>
      )
    },
    {
      id: 'date',
      header: 'DATE',
      accessor: 'date',
      minWidth: '120px',
      headerClassName: "text-left",
      cellClassName: "flex justify-start items-center",

      render: (row) => (
        <span className="text-sm text-[#434241]">{row.date}</span>
      )
    },
    {
      id: 'items',
      header: 'ITEMS',
      accessor: 'items',
      minWidth: '80px',
      headerClassName: "text-left",
      cellClassName: "flex justify-start items-center",

      render: (row) => (
        <span className="text-sm text-[#434241]">{row.items}</span>
      )
    },
    {
      id: 'qty',
      header: 'QTY (EXP/REC)',
      accessor: 'qty',
      minWidth: '140px',
      headerClassName: "text-left",
      cellClassName: "flex justify-start items-center",

      render: (row) => (
        <span className="text-sm text-[#434241]">
          {row.expectedQty} / {row.receivedQty}
        </span>
      )
    },
    {
      id: 'amount',
      header: 'AMOUNT',
      accessor: 'amount',
      minWidth: '100px',
      headerClassName: "text-center flex justify-center",
      cellClassName: "flex justify-center items-center",

      render: (row) => (
        <span className="text-sm font-normal text-[#101828]">{row.amount}</span>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      minWidth: '100px',
      headerClassName: "text-center flex justify-center",
      cellClassName: "flex justify-center items-center",

      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block ${getStatusColor(row.status)}`}>
          {row.status}
        </span>
      )
    },
    {
      id: 'actions',
      header: 'ACTION',
      accessor: 'actions',
      headerClassName: "text-center flex justify-center",
      minWidth: isCentralHubAdmin ? '80px' : '100px',
      render: (row) => {
        const isActive = (row.status || '').toLowerCase() === 'active';

        return isCentralHubAdmin ? (
          <div className='flex justify-center items-center gap-3 h-full'>
            <button
              onClick={() => handleViewDetails(row)}
              className="flex items-center justify-center p-1 text-[#292929] hover:opacity-70 transition-opacity cursor-pointer"
              title="View Details"
            >
              <ViewIcon width={20} height={20} />
            </button>
            {isActive && (
              <button
                onClick={() => {
                  setSelectedGRNForUpdate(row);
                  setIsUpdateModalOpen(true);
                }}
                className="flex items-center justify-center p-1 text-[#292929] hover:opacity-70 transition-opacity cursor-pointer"
                title="Edit / Update GRN"
              >
                <EditIcon width={18} height={18} />
              </button>
            )}
          </div>
        ) : (
          <div className='flex justify-center items-center h-full relative'>
            <button
              onClick={() => handleViewDetails(row)}
              className="text-dark border border-bordrColor px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors text-sm cursor-pointer"
            >
              View Details
            </button>
          </div>
        );
      }
    }
  ];

 

  return (
    <div className={`w-full ${embedded ? 'px-0 py-0 gap-2 bg-transparent' : 'h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 bg-gray-100'} flex flex-col`}>
      {/* Header - View-only: GRN now nested under Store → GRN (no create/edit) */}
      {!embedded && (
        <div className='flex items-center justify-between px-4'>
          <Title title={'Goods Receipt Note (GRN)'} des={'Receive inventory from approved purchase orders'} />
        </div>
      )}

      {/* Status Cards */}
      {!embedded && (
        <div className='grid grid-cols-6 gap-4 mt-4'>
          {badge.map((item, index) => (
            <div key={index} className='bg-white flex flex-col justify-between px-4 py-3 gap-1 w-full border-2 rounded-2xl border-gray-200'>
              <h1 className='font-normal text-[#4A5565] text-xs leading-4'>{item?.title}</h1>
              <p className={`font-bold text-xl leading-7 ${getvalueColor(item.title)}`}>
                {item.title === "Total Value" ? `₹${item.value.toLocaleString()}` : item.value}
              </p>
            </div>
          ))}
        </div>
      )}

      <Filter
        tabs={tabs}
        defaultTab="all"
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        showSearch={true}
        searchPlaceholder="Search GRN or PO..."
      />

      {/* Data Table */}
      <div className='mt-2'>
        <DataTable
          title="Goods Receipt Notes"
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredGrns.length}
          onPageChange={handlePageChange}
          isLoading={loading}
          emptyMessage="No GRN records found"
          rowsPerPage={rowsPerPage}
          maxHeight="500px"
        />
      </div>

      {/* Update GRN Modal - Exclusively for Central Hub Admin */}
      {isCentralHubAdmin && isUpdateModalOpen && selectedGRNForUpdate && (
        <UpdateGRNModal
          isOpen={isUpdateModalOpen}
          onClose={() => {
            setIsUpdateModalOpen(false);
            setSelectedGRNForUpdate(null);
          }}
          grnData={selectedGRNForUpdate}
          onUpdateSuccess={(updatedData) => {
            setRefreshKey(prev => prev + 1);
            setIsUpdateModalOpen(false);
            setSelectedGRNForUpdate(null);
            toast.success("GRN received items and inventory updated successfully!");
          }}
        />
      )}
    </div>
  )
}

export default GRN;
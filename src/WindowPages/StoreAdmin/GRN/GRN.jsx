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
import UpdateGRNModal from '../../SuperAdmin/GRN/components/UpdateGRNModal';

const GRN = () => {
  const { user } = useAuth();
  const rawRole = (user?.user_type || user?.role || user?.role_name || '').toUpperCase();
  const isStoreInventoryManager = 
    rawRole === 'STORE_INVENTORY_MANAGER' || 
    rawRole === 'SIM' || 
    (rawRole.includes('INVENTORY') && !rawRole.includes('CENTRAL') && !rawRole.includes('HUB'));

  // State management with persistence
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get('page'), 10);
      if (!isNaN(p) && p > 0) return p;
      const saved = sessionStorage.getItem('storeadmin_grn_page');
      if (saved && Number(saved) > 0) return Number(saved);
    } catch {}
    return 1;
  });
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get('search') || '';
    } catch { return ''; }
  });
  const [selectedGRNForUpdate, setSelectedGRNForUpdate] = useState(() => {
    try {
      const saved = sessionStorage.getItem('storeadmin_grn_selected_update');
      if (saved) return JSON.parse(saved);
    } catch {}
    return null;
  });
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('modal') === 'update_grn') return true;
      return Boolean(sessionStorage.getItem('storeadmin_grn_selected_update'));
    } catch {}
    return false;
  });
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const handleStorage = () => setRefreshKey(k => k + 1);
    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', handleStorage);
    };
  }, []);
  const navigate = useNavigate();
  const [filterState, setFilterState] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlTab = params.get('tab');
      const urlSearch = params.get('search');
      if (urlTab || urlSearch) {
        return { tab: urlTab || 'all', search: urlSearch || '' };
      }
      const saved = sessionStorage.getItem('storeadmin_grn_filter');
      if (saved) return JSON.parse(saved);
    } catch {}
    return { tab: 'all', search: '' };
  });
  const rowsPerPage = 10;

  // GRN Data synced with generated restock POs and updated GRNs
  const grnData = useMemo(() => {
    let generatedGRNs = [];
    const updatedGRNsMap = JSON.parse(localStorage.getItem('updated_grns') || '{}');
    try {
      const generatedPOs = JSON.parse(localStorage.getItem('generated_purchase_orders') || '[]');
      generatedGRNs = generatedPOs.map(po => {
        const item = {
          id: po.id,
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
      { id: 1, grnNumber: "GRN008", poNumber: "SO001", supplier: "Fresh Farms Pvt Ltd", date: "12 Feb 2026", items: 8, expectedQty: 190, receivedQty: 187, amount: "₹4,500", status: "Active" },
      { id: 2, grnNumber: "GRN008", poNumber: "SO002", supplier: "Dairy Valley Suppliers", date: "11 Feb 2026", items: 5, expectedQty: 100, receivedQty: 98, amount: "₹5,200", status: "Partial" },
      { id: 3, grnNumber: "GRN008", poNumber: "SO003", supplier: "Golden Grains Co", date: "10 Feb 2026", items: 12, expectedQty: 200, receivedQty: 200, amount: "₹8,900", status: "Active" },
      { id: 4, grnNumber: "GRN008", poNumber: "SO004", supplier: "Fruit Paradise", date: "09 Feb 2026", items: 10, expectedQty: 180, receivedQty: 175, amount: "₹7,200", status: "Completed" },
      { id: 5, grnNumber: "GRN008", poNumber: "SO005", supplier: "Fresh Farms Pvt Ltd", date: "08 Feb 2026", items: 6, expectedQty: 120, receivedQty: 0, amount: "₹3,800", status: "Returned" },
      { id: 6, grnNumber: "GRN008", poNumber: "SO003", supplier: "Golden Grains Co", date: "10 Feb 2026", items: 12, expectedQty: 200, receivedQty: 200, amount: "₹8,900", status: "Pending" },
      { id: 7, grnNumber: "GRN008", poNumber: "SO004", supplier: "Fruit Paradise", date: "09 Feb 2026", items: 10, expectedQty: 180, receivedQty: 175, amount: "₹7,200", status: "Completed" },
      { id: 8, grnNumber: "GRN008", poNumber: "SO004", supplier: "Fruit Paradise", date: "09 Feb 2026", items: 10, expectedQty: 180, receivedQty: 175, amount: "₹7,200", status: "Active" },
      { id: 9, grnNumber: "GRN009", poNumber: "SO006", supplier: "Organic Harvest Farms", date: "07 Feb 2026", items: 15, expectedQty: 250, receivedQty: 245, amount: "₹12,500", status: "Completed" },
      { id: 10, grnNumber: "GRN010", poNumber: "SO007", supplier: "Fresh Catch Seafood", date: "06 Feb 2026", items: 8, expectedQty: 80, receivedQty: 72, amount: "₹9,800", status: "Partial" },
      { id: 11, grnNumber: "GRN011", poNumber: "SO008", supplier: "Pure Dairy Products", date: "05 Feb 2026", items: 7, expectedQty: 150, receivedQty: 150, amount: "₹6,700", status: "Completed" },
      { id: 12, grnNumber: "GRN012", poNumber: "SO009", supplier: "Spice World", date: "04 Feb 2026", items: 20, expectedQty: 300, receivedQty: 0, amount: "₹15,200", status: "Returned" },
      { id: 13, grnNumber: "GRN013", poNumber: "SO010", supplier: "Bakery Essentials Co", date: "03 Feb 2026", items: 9, expectedQty: 180, receivedQty: 165, amount: "₹5,900", status: "Active" },
      { id: 14, grnNumber: "GRN014", poNumber: "SO011", supplier: "Premium Meats", date: "02 Feb 2026", items: 11, expectedQty: 140, receivedQty: 140, amount: "₹14,300", status: "Completed" },
      { id: 15, grnNumber: "GRN015", poNumber: "SO012", supplier: "Green Valley Produce", date: "01 Feb 2026", items: 16, expectedQty: 220, receivedQty: 210, amount: "₹8,400", status: "Pending" },
      { id: 16, grnNumber: "GRN016", poNumber: "SO013", supplier: "Herbal Life Supplements", date: "31 Jan 2026", items: 13, expectedQty: 160, receivedQty: 155, amount: "₹11,200", status: "Completed" },
      { id: 17, grnNumber: "GRN017", poNumber: "SO014", supplier: "Frozen Foods Ltd", date: "30 Jan 2026", items: 18, expectedQty: 280, receivedQty: 0, amount: "₹16,800", status: "Returned" },
      { id: 18, grnNumber: "GRN018", poNumber: "SO015", supplier: "Daily Bread Bakery", date: "29 Jan 2026", items: 6, expectedQty: 90, receivedQty: 85, amount: "₹3,600", status: "Partial" },
      { id: 19, grnNumber: "GRN019", poNumber: "SO016", supplier: "Tropical Fruits Inc", date: "28 Jan 2026", items: 14, expectedQty: 200, receivedQty: 200, amount: "₹9,500", status: "Completed" },
      { id: 20, grnNumber: "GRN020", poNumber: "SO017", supplier: "Organic Grains Co", date: "27 Jan 2026", items: 22, expectedQty: 350, receivedQty: 340, amount: "₹18,200", status: "Pending" },
      { id: 21, grnNumber: "GRN021", poNumber: "SO018", supplier: "Fresh Dairy Products", date: "26 Jan 2026", items: 8, expectedQty: 120, receivedQty: 115, amount: "₹5,800", status: "Completed" },
      { id: 22, grnNumber: "GRN022", poNumber: "SO019", supplier: "Spice Garden", date: "25 Jan 2026", items: 17, expectedQty: 240, receivedQty: 230, amount: "₹13,400", status: "Partial" },
      { id: 23, grnNumber: "GRN023", poNumber: "SO020", supplier: "Premium Beverages", date: "24 Jan 2026", items: 12, expectedQty: 180, receivedQty: 175, amount: "₹10,200", status: "Active" },
      { id: 24, grnNumber: "GRN024", poNumber: "SO021", supplier: "Fresh Catch Fisheries", date: "23 Jan 2026", items: 9, expectedQty: 110, receivedQty: 0, amount: "₹7,900", status: "Returned" },
      { id: 25, grnNumber: "GRN025", poNumber: "SO022", supplier: "Organic Valley", date: "22 Jan 2026", items: 19, expectedQty: 290, receivedQty: 285, amount: "₹15,600", status: "Pending" },
      { id: 26, grnNumber: "GRN026", poNumber: "SO023", supplier: "Bakery Fresh", date: "21 Jan 2026", items: 7, expectedQty: 100, receivedQty: 98, amount: "₹4,200", status: "Completed" },
      { id: 28, grnNumber: "GRN028", poNumber: "SO025", supplier: "Fresh Farms Pvt Ltd", date: "19 Jan 2026", items: 11, expectedQty: 150, receivedQty: 148, amount: "₹6,900", status: "Completed" }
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
      case "Active":
        return "text-[#00A63E]";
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

  const getStatusColor = (status) => {
    switch ((status || '').toLowerCase()) {
      case 'active':
        return 'bg-[#DCFCE7] text-[#008236]';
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
        item.supplier?.toLowerCase().includes(currentSearch)
      );
    });
  }, [grnData, filterState.tab, filterState.search, searchTerm]);

  // Paginate data
  const paginatedData = filteredGrns.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Calculate total pages
  const totalPages = Math.max(Math.ceil(filteredGrns.length / rowsPerPage), 1);

  // Synchronize state with URL and sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem('storeadmin_grn_page', String(currentPage));
      sessionStorage.setItem('storeadmin_grn_filter', JSON.stringify(filterState));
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
      if (filterState.search) {
        url.searchParams.set('search', filterState.search);
      } else {
        url.searchParams.delete('search');
      }
      if (isUpdateModalOpen && selectedGRNForUpdate) {
        sessionStorage.setItem('storeadmin_grn_selected_update', JSON.stringify(selectedGRNForUpdate));
        url.searchParams.set('modal', 'update_grn');
        if (selectedGRNForUpdate.grnNumber || selectedGRNForUpdate.id) {
          url.searchParams.set('grn_id', String(selectedGRNForUpdate.grnNumber || selectedGRNForUpdate.id));
        }
      } else {
        sessionStorage.removeItem('storeadmin_grn_selected_update');
        url.searchParams.delete('modal');
        url.searchParams.delete('grn_id');
      }
      window.history.replaceState({ ...window.history.state }, '', url.pathname + url.search);
    } catch (e) {}
  }, [currentPage, filterState, isUpdateModalOpen, selectedGRNForUpdate]);

  // Adjust page only when data is loaded and currentPage is out of bounds
  useEffect(() => {
    if (filteredGrns.length > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages, filteredGrns.length]);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Table columns configuration for GRN
  const columns = useMemo(() => {
    if (isStoreInventoryManager) {
      return [
        {
          id: 'poNumber',
          header: 'GRN / SO',
          accessor: 'poNumber',
          minWidth: '130px',
          headerClassName: "text-left pl-4",
          cellClassName: "pl-4 font-normal",
          render: (row) => (
            <div className='flex flex-col'>
              <span className="text-sm font-normal text-[#101828]">{row.grnNumber}</span>
              <span className="text-xs font-normal text-[#155DFC]">{row.poNumber?.replace(/^PO/i, 'SO') || row.poNumber}</span>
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
          minWidth: '100px',
          render: (row) => {
            const isActive = (row.status || '').toLowerCase() === 'active';

            return (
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
            );
          }
        }
      ];
    }

    // Default columns for other roles (e.g. Store Admin)
    return [
      {
        id: 'grnNumber',
        header: 'GRN NUMBER',
        accessor: 'grnNumber',
        minWidth: '150px',
        headerClassName: "text-left pl-4",
        cellClassName: "pl-4 font-normal",
        render: (row) => (
          <div className='flex items-center gap-3'>
            <div className=' flex items-center w-10 h-10 rounded-lg bg-[#DCFCE7] justify-center'>
              <FileIcon width={20} height={20} stroke={'#00A63E'} />
            </div>
            <span className="text-sm font-normal text-[#101828]">{row.grnNumber}</span>
          </div>
        )
      },
      {
        id: 'poNumber',
        header: 'SO NUMBER',
        accessor: 'poNumber',
        minWidth: '100px',
        headerClassName: "text-left ",
        cellClassName: "flex justify-start items-center",
        render: (row) => (
          <span className="text-sm text-[#155DFC]">{row.poNumber?.replace(/^PO/i, 'SO') || row.poNumber}</span>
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
        minWidth: '160px',
        render: (row) => {
          const isActive = (row.status || '').toLowerCase() === 'active';

          return (
            <div className='flex justify-center items-center gap-2 h-full relative'>
              <button
                onClick={() => handleViewDetails(row)}
                className="text-dark border border-bordrColor px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors text-sm cursor-pointer"
              >
                View Details
              </button>
              {isActive && (
                <button
                  onClick={() => {
                    setSelectedGRNForUpdate(row);
                    setIsUpdateModalOpen(true);
                  }}
                  className="text-dark border border-bordrColor px-2.5 py-1.5 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-1 cursor-pointer"
                  title="Edit GRN"
                >
                  <EditIcon width={14} height={14} />
                  <span>Edit</span>
                </button>
              )}
            </div>
          );
        }
      }
    ];
  }, [isStoreInventoryManager]);

  const handleCreateGRN = () => {
    navigate('/dashboard/grn-craete');
  }

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      {/* Header  */}
      <div className='flex items-center justify-between px-4'>
        <Title title={'Goods Receipt Note (GRN)'} des={'Receive inventory from approved purchase orders'} />
      </div>

      {/* Status Cards */}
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

      <Filter
        tabs={tabs}
        defaultTab="all"
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        showSearch={true}
        searchPlaceholder="Search GRN or SO..."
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

      {/* Update GRN Modal */}
      <UpdateGRNModal
        isOpen={isUpdateModalOpen}
        onClose={() => {
          setIsUpdateModalOpen(false);
          setSelectedGRNForUpdate(null);
          try {
            sessionStorage.removeItem('storeadmin_grn_selected_update');
            const url = new URL(window.location.href);
            url.searchParams.delete('modal');
            url.searchParams.delete('grn_id');
            window.history.replaceState({ ...window.history.state }, '', url.pathname + url.search);
          } catch {}
        }}
        grnData={selectedGRNForUpdate}
        hideSupplier={true}
        isStoreAdmin={true}
        orderLabel="SO"
        onUpdateSuccess={() => {
          setRefreshKey(prev => prev + 1);
        }}
      />
    </div>
  )
}

export default GRN;

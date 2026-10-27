import React, { useState, useEffect } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { CubeIcon, PlusIcon, SearchIcon, EditIcon, GrowIcon, LowStockIcon, ErrorIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import { ChevronDown, Package, Scale, Box, Droplet, Eye } from 'lucide-react'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../hooks/useAuth'
import AddProduct from './AddProduct'
import ImageModal from './ImageModal'

// Sample inventory data with 20 entries
const sampleInventoryData = [
  {
    id: '1',
    store: 'Jayanagar 4th Block',
    storeId: '1',
    totalSku: 48,
    status: 'critical',
    currentStock: 5,
    unit: 'kg',
    inventoryValue: 87500,
    lastUpdated: '2 hrs ago'
  },
  {
    id: '2',
    store: 'Jayanagar 4th Block',
    storeId: '1',
    totalSku: 48,
    status: 'low_stock',
    currentStock: 12,
    unit: 'kg',
    inventoryValue: 92000,
    lastUpdated: '1 hr ago'
  },
  {
    id: '3',
    store: 'Jayanagar 4th Block',
    storeId: '1',
    totalSku: 52,
    status: 'in_stock',
    currentStock: 45,
    unit: 'kg',
    inventoryValue: 78300,
    lastUpdated: '3 hrs ago'
  },
  {
    id: '4',
    store: 'Jayanagar 4th Block',
    storeId: '1',
    totalSku: 52,
    status: 'low_stock',
    currentStock: 8,
    unit: 'units',
    inventoryValue: 78300,
    lastUpdated: '1 day ago'
  },
  {
    id: '5',
    store: 'Jayanagar 4th Block',
    storeId: '1',
    totalSku: 52,
    status: 'critical',
    currentStock: 3,
    unit: 'bags',
    inventoryValue: 78300,
    lastUpdated: '1 day ago'
  },
  {
    id: '6',
    store: 'Jayanagar 4th Block',
    storeId: '1',
    totalSku: 56,
    status: 'in_stock',
    currentStock: 25,
    unit: 'dozen',
    inventoryValue: 78300,
    lastUpdated: '48 hrs ago'
  },
  {
    id: '7',
    store: 'Jayanagar 4th Block',
    storeId: '1',
    totalSku: 44,
    status: 'in_stock',
    currentStock: 18,
    unit: 'kg',
    inventoryValue: 78300,
    lastUpdated: '3 hrs ago'
  },
  {
    id: '8',
    store: 'Jayanagar 4th Block',
    storeId: '1',
    totalSku: 52,
    status: 'in_stock',
    currentStock: 22,
    unit: 'units',
    inventoryValue: 78300,
    lastUpdated: '3 hrs ago'
  },
  {
    id: '9',
    store: 'Indiranagar 1st Stage',
    storeId: '2',
    totalSku: 62,
    status: 'in_stock',
    currentStock: 38,
    unit: 'kg',
    inventoryValue: 124500,
    lastUpdated: '5 hrs ago'
  },
  {
    id: '10',
    store: 'Indiranagar 1st Stage',
    storeId: '2',
    totalSku: 62,
    status: 'low_stock',
    currentStock: 7,
    unit: 'units',
    inventoryValue: 124500,
    lastUpdated: '5 hrs ago'
  },
  {
    id: '11',
    store: 'Koramangala 5th Block',
    storeId: '3',
    totalSku: 54,
    status: 'critical',
    currentStock: 2,
    unit: 'bags',
    inventoryValue: 67200,
    lastUpdated: '6 hrs ago'
  },
  {
    id: '12',
    store: 'Koramangala 5th Block',
    storeId: '3',
    totalSku: 54,
    status: 'in_stock',
    currentStock: 42,
    unit: 'kg',
    inventoryValue: 67200,
    lastUpdated: '6 hrs ago'
  },
  {
    id: '13',
    store: 'HSR Layout Sector 2',
    storeId: '4',
    totalSku: 58,
    status: 'in_stock',
    currentStock: 67,
    unit: 'kg',
    inventoryValue: 98300,
    lastUpdated: '12 hrs ago'
  },
  {
    id: '14',
    store: 'HSR Layout Sector 2',
    storeId: '4',
    totalSku: 58,
    status: 'low_stock',
    currentStock: 9,
    unit: 'dozen',
    inventoryValue: 98300,
    lastUpdated: '12 hrs ago'
  },
  {
    id: '15',
    store: 'Whitefield Main Road',
    storeId: '5',
    totalSku: 46,
    status: 'in_stock',
    currentStock: 31,
    unit: 'units',
    inventoryValue: 54100,
    lastUpdated: '1 day ago'
  },
  {
    id: '16',
    store: 'Whitefield Main Road',
    storeId: '5',
    totalSku: 46,
    status: 'critical',
    currentStock: 4,
    unit: 'kg',
    inventoryValue: 54100,
    lastUpdated: '1 day ago'
  },
  {
    id: '17',
    store: 'Electronic City Phase 1',
    storeId: '6',
    totalSku: 51,
    status: 'in_stock',
    currentStock: 29,
    unit: 'liters',
    inventoryValue: 78900,
    lastUpdated: '2 days ago'
  },
  {
    id: '18',
    store: 'Electronic City Phase 1',
    storeId: '6',
    totalSku: 51,
    status: 'low_stock',
    currentStock: 6,
    unit: 'bags',
    inventoryValue: 78900,
    lastUpdated: '2 days ago'
  },
  {
    id: '19',
    store: 'Marathahalli Bridge',
    storeId: '7',
    totalSku: 49,
    status: 'in_stock',
    currentStock: 23,
    unit: 'units',
    inventoryValue: 63200,
    lastUpdated: '2 days ago'
  },
  {
    id: '20',
    store: 'Marathahalli Bridge',
    storeId: '7',
    totalSku: 49,
    status: 'critical',
    currentStock: 1,
    unit: 'kg',
    inventoryValue: 63200,
    lastUpdated: '2 days ago'
  }
];

const Inventory = ({ embedded = false }) => {
  const { user } = useAuth();
  const normalizedRole = String(user?.user_type || user?.role || user?.role_name || '').toUpperCase();
  const isInventoryManager = ['INVENTORY_MANAGER', 'IM', 'HUB_INVENTORY_MANAGER', 'CENTRAL_HUB_INVENTORY_MANAGER'].includes(normalizedRole) || (normalizedRole.includes('INVENTORY') && !normalizedRole.includes('SUPER') && !normalizedRole.includes('STORE'));
  const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(normalizedRole);

  // State management
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get('page'), 10);
      if (!isNaN(p) && p > 0) return p;
      const saved = parseInt(sessionStorage.getItem('superadmin_inventory_page'), 10);
      if (!isNaN(saved) && saved > 0) return saved;
    } catch {}
    return 1;
  });
  const [loading, setLoading] = useState(false);
  const [inventoryData, setInventoryData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('search') || sessionStorage.getItem('superadmin_inventory_search') || '';
    } catch { return ''; }
  });
  const [statusFilter, setStatusFilter] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('status') || sessionStorage.getItem('superadmin_inventory_status') || 'All Status';
    } catch { return 'All Status'; }
  });
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [dialogMode, setDialogMode] = useState('add');

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.status-filter-container')) {
        setIsStatusOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigate = useNavigate();

  useEffect(() => {
    if (isCentralHubAdmin || isInventoryManager) {
      navigate('/dashboard/inventory-details', { replace: true });
    }
  }, [isCentralHubAdmin, isInventoryManager, navigate]);

  const handleViewStore = (row) => {
    navigate('/dashboard/inventory-details', {
      state: { store: row }
    });
  };

  // Badge data - updated with calculated values from 20 entries
  const badge = [
    {
      title: "Total Central Hubs",
      value: 7, // 7 unique hubs
    },
    {
      title: "Total Products",
      value: sampleInventoryData.reduce((sum, item) => sum + item.totalSku, 0),
    },
    {
      title: "Low Stock Warning",
      value: sampleInventoryData.filter(item => item.status === 'low_stock').length,
    },
    {
      title: "Total Inventory Value",
      value: sampleInventoryData.reduce((sum, item) => sum + item.inventoryValue, 0),
    },
  ];

  // Fetch inventory data
  const fetchInventory = async () => {
    setLoading(true);
    try {
      const hubStock = JSON.parse(localStorage.getItem('central_hub_inventory_stock') || '{}');
      const extraTotal = Object.values(hubStock).reduce((a, b) => a + (Number(b) || 0), 0);
      const updatedSample = sampleInventoryData.map((item, idx) => {
        if (extraTotal > 0 && idx < 5) {
          const added = Math.round(extraTotal / 5);
          const newStock = item.currentStock + added;
          return {
            ...item,
            currentStock: newStock,
            status: newStock > 15 ? 'in_stock' : newStock > 5 ? 'low_stock' : 'critical'
          };
        }
        return item;
      });

      setTimeout(() => {
        setInventoryData(updatedSample);
        setTotalResults(updatedSample.length);
        setTotalPages(Math.ceil(updatedSample.length / 10));
        setLoading(false);
      }, 300);
    } catch (error) {
      console.error('Error fetching inventory:', error);
      setInventoryData(sampleInventoryData);
      setTotalResults(sampleInventoryData.length);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, [currentPage]);

  const getvalueColor = (title) => {
    switch (title) {
      case "Total Central Hubs":
        return "text-dark";
      case "Total Products":
        return "text-[#155DFC]";
      case "Low Stock Warning":
        return "text-[#F54900]";
      case "Total Inventory Value":
        return "text-[#00A63E]";
      default:
        return 'text-dark';
    }
  };

  const getStockStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'in_stock':
        return 'text-[#008236] bg-[#DCFCE7]';
      case 'low_stock':
        return 'text-[#CA3500] bg-[#FFEDD4]';
      case 'critical':
        return 'text-[#C10007] bg-[#FFE2E2]';
      default:
        return 'text-[#364153] bg-[#F3F4F6]';
    }
  };

  const getStockStatusText = (status) => {
    switch (status?.toLowerCase()) {
      case 'in_stock':
        return 'In Stock';
      case 'low_stock':
        return 'Low Stock';
      case 'critical':
        return 'Critical';
      default:
        return status;
    }
  };

  const getStockDisplay = (stock, unit, status) => {
    let colorClass = 'text-dark';
    if (status === 'critical') {
      colorClass = 'text-[#E7000B]';
    } else if (status === 'low_stock') {
      colorClass = 'text-[#F54900]';
    }
    return { colorClass };
  };

  const getUnitDisplay = (unit) => {
    switch (unit?.toLowerCase()) {
      case 'kg':
        return 'kg';
      case 'bags':
        return 'bags';
      case 'liters':
        return 'liters';
      case 'dozen':
        return 'dozen';
      case 'units':
        return 'units';
      default:
        return unit;
    }
  };

  function formatIndianNumber(num) {
    if (!num && num !== 0) return '';
    const numStr = Math.round(num).toString();
    const lastThree = numStr.slice(-3);
    const otherNumbers = numStr.slice(0, -3);

    if (otherNumbers !== '') {
      return otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree;
    }
    return lastThree;
  }

  // Filter inventory based on search and filters
  const filteredInventory = inventoryData.filter(item => {
    const matchesSearch = searchTerm === '' ||
      item.store?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.storeId?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All Status' ||
      getStockStatusText(item.status) === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const calculatedTotalPages = Math.max(Math.ceil(filteredInventory.length / 10), 1);

  // Safe clamping for currentPage
  useEffect(() => {
    if (filteredInventory.length > 0 && calculatedTotalPages > 0 && currentPage > calculatedTotalPages) {
      setCurrentPage(calculatedTotalPages);
    }
  }, [filteredInventory.length, calculatedTotalPages, currentPage]);

  // Synchronize state with URL search params and sessionStorage across refreshes
  useEffect(() => {
    try {
      sessionStorage.setItem('superadmin_inventory_page', String(currentPage));
      sessionStorage.setItem('superadmin_inventory_search', searchTerm || '');
      sessionStorage.setItem('superadmin_inventory_status', statusFilter || 'All Status');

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

      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch (e) {
      console.error('Failed to sync inventory state to URL/storage:', e);
    }
  }, [currentPage, searchTerm, statusFilter]);

  const paginatedData = filteredInventory.slice(
    (currentPage - 1) * 10,
    currentPage * 10
  );

  // Columns configuration matching the reference image
  const columns = [
    ...(!isCentralHubAdmin && !embedded ? [{
      id: 'store',
      header: 'CENTRAL HUB NAME',
      accessor: 'store',
      headerClassName: "text-left pl-5",
      minWidth: '250px',
      render: (row) => (
        <div className='py-3 pl-5'>
          <h1 className='font-normal text-[16px] text-dark leading-6'>
            {row.store}
          </h1>
        </div>
      )
    }] : []),
    {
      id: 'total_sku',
      header: 'TOTAL PRODUCTS',
      accessor: 'totalSku',
      headerClassName: "text-center",
      render: (row) => (
        <div className='flex justify-start items-center h-full'>
          <span className='font-normal text-sm leading-6 text-[#155DFC] bg-[#EFF6FF] px-3 py-1 rounded-lg border border-[#DBEAFE]'>
            {row.totalSku}
          </span>
        </div>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      headerClassName: "text-center",
      minWidth: '120px',
      render: (row) => (
        <div className='flex justify-start items-center h-full'>
          <span className={`px-4 py-1.5 rounded-lg flex justify-center items-center ${getStockStatusColor(row?.status)}`}>
            <p className='font-normal text-sm leading-4'>{getStockStatusText(row?.status)}</p>
          </span>
        </div>
      )
    },
    {
      id: 'current_stock',
      header: 'CURRENT STOCK',
      accessor: 'currentStock',
      headerClassName: "text-center",
      render: (row) => {
        const { colorClass } = getStockDisplay(row.currentStock, row.unit, row.status);
        return (
          <div className='flex justify-start items-center h-full'>
            <p className={`font-normal text-[16px] leading-6 ${colorClass}`}>
              {row.currentStock} {row.unit}
            </p>
          </div>
        );
      }
    },
    {
      id: 'inventory_value',
      header: 'INVENTORY VALUE',
      accessor: 'inventoryValue',
      headerClassName: "text-left",
      render: (row) => (
        <div className='flex justify-start items-center h-full'>
          <p className='font-normal text-[16px] leading-6 text-dark'>
            ₹{formatIndianNumber(row.inventoryValue)}
          </p>
        </div>
      )
    },
    {
      id: 'last_updated',
      header: 'LAST UPDATED',
      accessor: 'lastUpdated',
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-normal text-sm text-[#4A5565]] leading-5'>{row.lastUpdated}</p>
        </div>
      )
    },
    {
      id: 'action',
      header: 'ACTION',
      headerClassName: "flex justify-center",

      accessor: 'action',
      render: (row) => {
        return (
          <div className='flex justify-center items-center h-full'>
            <button
              className="text-dark px-4 py-1.5 flex items-center gap-2 rounded-lg border border-bordrColor hover:bg-gray-100  transition-colors"
              onClick={() => handleViewStore(row)}
            >
              <Eye width={16} height={16} />
              <p className='font-medium text-sm'>View</p>
            </button>
          </div>
        );
      }
    }
  ];

  return (
    <div className={`w-full ${embedded ? 'px-0 py-0' : 'h-full px-6 py-3 overflow-y-auto hide-scrollbar bg-gray-100'}`}>
      {/* Header */}
      {!embedded && (
        <div className='flex items-center justify-between'>
          <Title title={'Inventory Management'} des={'Track and manage product stock levels'} />
        </div>
      )}

      {/* Status Cards */}
      {!embedded && (
        <div className='grid grid-cols-4 gap-4 mt-4'>
          {badge.map((item, index) => (
            <div key={index} className='bg-light flex flex-col justify-between px-6 py-4 w-full border rounded-2xl border-bordrColor gap-2'>
              <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
              <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
                {item.title === "Total Inventory Value" ? '₹' : ''}{formatIndianNumber(item.value)}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Search Bar and Filter */}
      <div className='relative z-20 bg-light flex items-center gap-3 border-bordrColor border rounded-2xl mt-4 p-3'>
        <div className='px-4 py-2 flex gap-3 w-full items-center border rounded-xl border-bordrColor'>
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type='text'
            placeholder={embedded ? 'Search Inventory...' : 'Search Central Hub...'}
            className='w-full outline-none bg-transparent'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {/* Status Filter */}
        <div className='flex justify-end'>
          <div className='relative status-filter-container'>
            <div
              className='flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white select-none'
              onClick={() => setIsStatusOpen(prev => !prev)}
            >
              <h1 className='text-sm font-medium'>{statusFilter}</h1>
              <ChevronDown width={16} height={16} stroke={'#000'} className={`transition-transform duration-200 ${isStatusOpen ? 'rotate-180' : ''}`} />
            </div>
            {isStatusOpen && (
              <div className='absolute right-0 w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-50'>
                {['All Status', 'In Stock', 'Low Stock', 'Critical'].map((status, index) => (
                  <div
                    key={index}
                    className='px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl text-sm'
                    onClick={() => {
                      setStatusFilter(status);
                      setIsStatusOpen(false);
                    }}
                  >
                    {status}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className='mt-4'>
        <DataTable
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={Math.ceil(filteredInventory.length / 10)}
          totalResults={filteredInventory.length}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No inventory found"
          rowsPerPage={10}
          rowsPerPageOptions={[10]}
        />
      </div>
    </div>
  );
};

export default Inventory;
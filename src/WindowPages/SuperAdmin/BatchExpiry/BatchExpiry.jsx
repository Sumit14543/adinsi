import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
// BatchExpiry/index.jsx
import React, { useState, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { SearchIcon, PlusIcon, IIcon, AlertIcon, CheckCircleIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Filter, Eye } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../../../hooks/useAuth';
// Remove this import if you're not using dialog
// import BatchDetails from './BatchDetails';

const BatchExpiry = ({ embedded = false }) => {
  const { user } = useAuth();
  const normalizedRole = String(user?.user_type || '').toUpperCase();
  const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(normalizedRole);
  const isInventoryManager = ['INVENTORY_MANAGER', 'IM', 'HUB_INVENTORY_MANAGER', 'CENTRAL_HUB_INVENTORY_MANAGER'].includes(normalizedRole) || normalizedRole.includes('INVENTORY');
  const shouldHideHubColumn = isCentralHubAdmin || isInventoryManager;

  // State management
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [batchData, setBatchData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [supplierFilter, setSupplierFilter] = useState('All Suppliers');

  // Remove dialog state
  // const [isBatchDialogOpen, setIsBatchDialogOpen] = useState(false);
  // const [selectedBatch, setSelectedBatch] = useState(null);

  const navigate = useNavigate();

  // Calculate days to expiry
  const calculateDaysToExpiry = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Get status based on days to expiry
  const getExpiryStatus = (days) => {
    if (days < 0) return { label: 'Expired', color: 'text-[#B91C1C] bg-[#FEE2E2] border-[#FCA5A5]', icon: <IIcon width={14} height={14} stroke={'#C10007'} /> };
    if (days === 0) return { label: 'Expires Today', color: 'text-[#B91C1C] bg-[#FEE2E2] border-[#FCA5A5]', icon: <IIcon width={14} height={14} stroke={'#C10007'} /> };
    if (days <= 3) return { label: 'Critical', color: 'text-[#CA3500] bg-[#FFEDD5] border-[#FED7AA]', icon: <AlertIcon width={14} height={14} stroke={'#CA3500'} /> };
    if (days <= 7) return { label: 'Warning', color: 'text-[#A65F00] bg-[#FEF9C3] border-[#FDE047]', icon: <AlertIcon width={14} height={14} stroke={'#A65F00'} /> };
    return { label: 'Fresh', color: 'text-[#008236] bg-[#DCFCE7] border-[#BBF7D0]', icon: <CheckCircleIcon width={14} height={14} stroke={'#008236'} /> };
  };

  // Format expiry display text
  const getExpiryDisplay = (days) => {
    if (days < 0) return `Expired ${Math.abs(days)} day${Math.abs(days) !== 1 ? 's' : ''} ago`;
    if (days === 0) return 'Expires today';
    if (days === 1) return '1 day remaining';
    return `${days} days remaining`;
  };

  // Summary statistics
  const summaryData = [
    {
      title: "Total Batches",
      value: 0,
      color: "text-dark"
    },
    {
      title: "Expired",
      value: 0,
      color: "text-[#B91C1C]"
    },
    {
      title: "Critical (≤3 days)",
      value: 0,
      color: "text-[#F97316]"
    },
    {
      title: "Warning (≤7 days)",
      value: 0,
      color: "text-[#EAB308]"
    },
  ];

  // Helper for realistic relative dates so all status categories are represented
  const getRelativeDate = (offsetDays) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().split('T')[0];
  };

  // Mock data for batch expiry (20 realistic entries)
  const mockBatchData = [
    {
      id: 1,
      store: 'Mumbai Central Store',
      product: 'Whole Milk (1L)',
      sku: 'SKU-MILK-001',
      category: 'Dairy',
      batchNumber: 'MILK-2026-0210',
      quantity: 15,
      unit: 'units',
      expiryDate: getRelativeDate(2),
      supplier: 'Amul Dairy',
      supplierLocation: 'Gujarat',
      manufacturedDate: getRelativeDate(-10),
      notes: 'Store at 4°C'
    },
    {
      id: 2,
      store: 'Delhi South Store',
      product: 'White Bread Loaf',
      sku: 'SKU-BREAD-001',
      category: 'Bakery',
      batchNumber: 'BREAD-2026-0213',
      quantity: 8,
      unit: 'units',
      expiryDate: getRelativeDate(0),
      supplier: 'Modern Bakery',
      supplierLocation: 'Mumbai',
      manufacturedDate: getRelativeDate(-4),
      notes: 'Ambient storage'
    },
    {
      id: 3,
      store: 'Bangalore East Store',
      product: 'Fresh Apples',
      sku: 'SKU-APPLE-001',
      category: 'Fruits',
      batchNumber: 'APPLE-2026-0201',
      quantity: 20,
      unit: 'kg',
      expiryDate: getRelativeDate(5),
      supplier: 'Kashmir Fruits Ltd',
      supplierLocation: 'Kashmir',
      manufacturedDate: getRelativeDate(-15),
      notes: 'Cold storage required'
    },
    {
      id: 4,
      store: 'Pune City Store',
      product: 'Organic Tomatoes',
      sku: 'SKU-TOMATO-001',
      category: 'Vegetables',
      batchNumber: 'TOMATO-2026-0214',
      quantity: 30,
      unit: 'kg',
      expiryDate: getRelativeDate(-2),
      supplier: 'Green Valley Farms',
      supplierLocation: 'Pune',
      manufacturedDate: getRelativeDate(-8),
      notes: 'Farm fresh'
    },
    {
      id: 5,
      store: 'Mumbai Central Store',
      product: 'Greek Yogurt (500g)',
      sku: 'SKU-YOGURT-001',
      category: 'Dairy',
      batchNumber: 'YOGURT-2026-0209',
      quantity: 12,
      unit: 'units',
      expiryDate: getRelativeDate(1),
      supplier: 'Amul Dairy',
      supplierLocation: 'Gujarat',
      manufacturedDate: getRelativeDate(-12),
      notes: 'Refrigerated section'
    },
    {
      id: 6,
      store: 'Bangalore East Store',
      product: 'Cheddar Cheese',
      sku: 'SKU-CHEESE-001',
      category: 'Dairy',
      batchNumber: 'CHEESE-2026-0205',
      quantity: 5,
      unit: 'kg',
      expiryDate: getRelativeDate(25),
      supplier: 'Britannia Foods',
      supplierLocation: 'Bangalore',
      manufacturedDate: getRelativeDate(-20),
      notes: 'Aged cheese'
    },
    {
      id: 7,
      store: 'Chennai North Store',
      product: 'Ripe Bananas',
      sku: 'SKU-BANANA-001',
      category: 'Fruits',
      batchNumber: 'BANANA-2026-0212',
      quantity: 18,
      unit: 'dozen',
      expiryDate: getRelativeDate(3),
      supplier: 'Tropical Imports',
      supplierLocation: 'Kerala',
      manufacturedDate: getRelativeDate(-3),
      notes: 'Ripening chamber'
    },
    {
      id: 8,
      store: 'Delhi South Store',
      product: 'Basmati Rice (5kg)',
      sku: 'SKU-RICE-001',
      category: 'Grains',
      batchNumber: 'RICE-2025-1120',
      quantity: 45,
      unit: 'bags',
      expiryDate: getRelativeDate(180),
      supplier: 'India Gate Foods',
      supplierLocation: 'Delhi',
      manufacturedDate: getRelativeDate(-90),
      notes: 'Long shelf life'
    },
    {
      id: 9,
      store: 'Kolkata West Store',
      product: 'Chicken Breast',
      sku: 'SKU-CHICKEN-001',
      category: 'Meat',
      batchNumber: 'CHKN-2026-0210',
      quantity: 10,
      unit: 'kg',
      expiryDate: getRelativeDate(-1),
      supplier: 'Fresh Poultry',
      supplierLocation: 'Mumbai',
      manufacturedDate: getRelativeDate(-6),
      notes: 'Keep frozen'
    },
    {
      id: 10,
      store: 'Nagpur Central Store',
      product: 'Orange Juice (1L)',
      sku: 'SKU-JUICE-001',
      category: 'Beverages',
      batchNumber: 'OJ-2026-0208',
      quantity: 24,
      unit: 'units',
      expiryDate: getRelativeDate(6),
      supplier: 'Fresh Press',
      supplierLocation: 'Nagpur',
      manufacturedDate: getRelativeDate(-5),
      notes: 'Shake well'
    },
    {
      id: 11,
      store: 'Mumbai Central Store',
      product: 'Pasteurized Butter 500g',
      sku: 'SKU-BUTTER-001',
      category: 'Dairy',
      batchNumber: 'BTR-2026-0301',
      quantity: 20,
      unit: 'units',
      expiryDate: getRelativeDate(45),
      supplier: 'Amul Dairy',
      supplierLocation: 'Gujarat',
      manufacturedDate: getRelativeDate(-15),
      notes: 'Refrigerate below 4°C'
    },
    {
      id: 12,
      store: 'Jayanagar 4th Block',
      product: 'Organic Eggs (Pack of 6)',
      sku: 'SKU-EGGS-001',
      category: 'Dairy & Eggs',
      batchNumber: 'EGG-2026-0304',
      quantity: 35,
      unit: 'packs',
      expiryDate: getRelativeDate(2),
      supplier: 'Happy Hen Farm',
      supplierLocation: 'Bangalore',
      manufacturedDate: getRelativeDate(-8),
      notes: 'Handle with care'
    },
    {
      id: 13,
      store: 'Whitefield Store',
      product: 'Soy Milk Vanilla 1L',
      sku: 'SKU-SOYMILK-001',
      category: 'Beverages',
      batchNumber: 'SOY-2026-0115',
      quantity: 16,
      unit: 'units',
      expiryDate: getRelativeDate(60),
      supplier: 'NutriPlant Foods LLP',
      supplierLocation: 'Bangalore',
      manufacturedDate: getRelativeDate(-20),
      notes: 'Vegan product'
    },
    {
      id: 14,
      store: 'Pune City Store',
      product: 'Brown Bread',
      sku: 'SKU-BBREAD-001',
      category: 'Bakery',
      batchNumber: 'BRN-2026-0312',
      quantity: 14,
      unit: 'units',
      expiryDate: getRelativeDate(0),
      supplier: 'Modern Bakery',
      supplierLocation: 'Mumbai',
      manufacturedDate: getRelativeDate(-3),
      notes: 'Daily baked'
    },
    {
      id: 15,
      store: 'Delhi South Store',
      product: 'Paneer Fresh 200g',
      sku: 'SKU-PANEER-001',
      category: 'Dairy',
      batchNumber: 'PNR-2026-0310',
      quantity: 22,
      unit: 'packs',
      expiryDate: getRelativeDate(1),
      supplier: 'Amul Dairy',
      supplierLocation: 'Gujarat',
      manufacturedDate: getRelativeDate(-4),
      notes: 'Keep chilled'
    },
    {
      id: 16,
      store: 'Kolkata West Store',
      product: 'Green Grapes 500g',
      sku: 'SKU-GRAPES-001',
      category: 'Fruits',
      batchNumber: 'GRP-2026-0228',
      quantity: 18,
      unit: 'boxes',
      expiryDate: getRelativeDate(-3),
      supplier: 'Fresh Farms Ltd',
      supplierLocation: 'Nashik',
      manufacturedDate: getRelativeDate(-10),
      notes: 'Perishable'
    },
    {
      id: 17,
      store: 'Chennai North Store',
      product: 'Coconut Water 200ml',
      sku: 'SKU-COCONUT-001',
      category: 'Beverages',
      batchNumber: 'COC-2026-0215',
      quantity: 40,
      unit: 'tetra',
      expiryDate: getRelativeDate(4),
      supplier: 'Raw Pressery',
      supplierLocation: 'Kerala',
      manufacturedDate: getRelativeDate(-30),
      notes: 'No added sugar'
    },
    {
      id: 18,
      store: 'Hyderabad Hub',
      product: 'Alphonso Mango Pulp 850g',
      sku: 'SKU-MANGO-001',
      category: 'Canned Goods',
      batchNumber: 'MNG-2025-1010',
      quantity: 50,
      unit: 'cans',
      expiryDate: getRelativeDate(120),
      supplier: 'Ratnagiri Agro',
      supplierLocation: 'Maharashtra',
      manufacturedDate: getRelativeDate(-90),
      notes: 'Cool dry place'
    },
    {
      id: 19,
      store: 'Nagpur Central Store',
      product: 'Fresh Spinach 250g',
      sku: 'SKU-SPINACH-001',
      category: 'Vegetables',
      batchNumber: 'SPN-2026-0314',
      quantity: 15,
      unit: 'bunches',
      expiryDate: getRelativeDate(2),
      supplier: 'Green Valley Farms',
      supplierLocation: 'Pune',
      manufacturedDate: getRelativeDate(-1),
      notes: 'Use immediately'
    },
    {
      id: 20,
      store: 'Mumbai Central Store',
      product: 'Rolled Oats 1kg',
      sku: 'SKU-OATS-001',
      category: 'Grains',
      batchNumber: 'OAT-2026-0105',
      quantity: 28,
      unit: 'packs',
      expiryDate: getRelativeDate(95),
      supplier: 'Heritage Organic Mills',
      supplierLocation: 'Bangalore',
      manufacturedDate: getRelativeDate(-45),
      notes: 'Airtight container'
    }
  ];
  const fetchBatchData = async () => {
    setLoading(true);
    try {
      setTimeout(() => {
        // Add calculated fields to each batch, only show at-risk batches (<= 7 days)
        const enhancedData = mockBatchData
          .map(batch => {
            const daysToExpiry = calculateDaysToExpiry(batch.expiryDate);
            const status = getExpiryStatus(daysToExpiry);
            return {
              ...batch,
              daysToExpiry,
              statusLabel: status?.label || '',
              statusColor: status?.color || '',
              // Don't store the icon in the data
              // statusIcon: status.icon,
              expiryDisplay: getExpiryDisplay(daysToExpiry)
            };
          })
          .filter(batch => batch.daysToExpiry <= 7);
        setBatchData(enhancedData);
        setTotalResults(enhancedData.length);
        setTotalPages(Math.ceil(enhancedData.length / 10));
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching batch data:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBatchData();
  }, []);

  // Calculate summary statistics
  const getSummaryStats = () => {
    const total = batchData.length;
    const expired = batchData.filter(b => b.daysToExpiry < 0).length;
    const critical = batchData.filter(b => b.daysToExpiry >= 0 && b.daysToExpiry <= 3).length;
    const warning = batchData.filter(b => b.daysToExpiry > 3 && b.daysToExpiry <= 7).length;

    return {
      total,
      expired,
      critical,
      warning
    };
  };

  const stats = getSummaryStats();

  // BatchExpiry/index.jsx - Updated handleViewDetails and data processing

  const handleViewDetails = (row) => {
    console.log("row:", row);

    // Create a clean copy without React elements
    const cleanBatch = {
      id: row.id,
      store: row.store,
      product: row.product,
      sku: row.sku || '',
      category: row.category,
      batchNumber: row.batchNumber,
      quantity: row.quantity,
      unit: row.unit,
      expiryDate: row.expiryDate,
      supplier: row.supplier,
      supplierLocation: row.supplierLocation,
      manufacturedDate: row.manufacturedDate,
      notes: row.notes,
      daysToExpiry: row.daysToExpiry,
      statusLabel: row.statusLabel,
      expiryDisplay: row.expiryDisplay
    };

    navigate('/dashboard/batch-expiry-details', { state: { batch: cleanBatch } });
  };

  const handleFilter = () => {
    toast.info('Opening filter options');
  };

  // Filter batch data based on search and filters
  const filteredBatchData = batchData.filter(item => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = searchTerm === '' ||
      item.product?.toLowerCase().includes(term) ||
      item.sku?.toLowerCase().includes(term) ||
      item.batchNumber?.toLowerCase().includes(term) ||
      item.supplier?.toLowerCase().includes(term) ||
      item.store?.toLowerCase().includes(term) ||
      item.category?.toLowerCase().includes(term);

    const matchesStatus = statusFilter === 'All Status' ||
      item.statusLabel === statusFilter;

    const matchesCategory = categoryFilter === 'All Categories' ||
      item.category === categoryFilter;

    const matchesSupplier = supplierFilter === 'All Suppliers' ||
      item.supplier === supplierFilter;

    return matchesSearch && matchesStatus && matchesCategory && matchesSupplier;
  });

  // Get unique options for filters
  const uniqueCategories = ['All Categories', ...new Set(batchData.map(item => item.category).filter(Boolean))];
  const uniqueSuppliers = ['All Suppliers', ...new Set(batchData.map(item => item.supplier))];
  const statusFilters = ['All Status', 'Expired', 'Critical', 'Warning', 'Expires Today'];

  const columns = [
    ...(!shouldHideHubColumn && !embedded ? [{
      id: 'store',
      header: 'CENTRAL HUB NAME',
      accessor: 'store',
      headerClassName: "text-left pl-5 whitespace-nowrap",
      cellClassName: 'text-left pl-5 whitespace-nowrap',
      minWidth: '200px',
      render: (row) => (
        <span className="font-inter font-normal text-sm text-dark">{row.store}</span>
      )
    }] : []),
    {
      id: 'product',
      header: 'PRODUCT',
      accessor: 'product',
      headerClassName: `text-left ${shouldHideHubColumn || embedded ? 'pl-5' : ''} whitespace-nowrap`,
      cellClassName: `text-left ${shouldHideHubColumn || embedded ? 'pl-5' : ''} whitespace-nowrap`,
      minWidth: '220px',
      render: (row) => (
        <div className="flex flex-col py-1">
          <span className="font-inter font-medium text-sm text-dark leading-5">{row.product}</span>
          <span className="font-inter font-normal text-xs text-[#7E6F67] leading-4 mt-0.5">
            {row.sku || (row.product ? 'SKU-' + row.product.replace(/[^A-Za-z0-9]/g, '').substring(0, 3).toUpperCase() + '-001' : 'SKU-N/A')}
          </span>
        </div>
      )
    },
    {
      id: 'batchNumber',
      header: 'BATCH NUMBER',
      accessor: 'batchNumber',
      headerClassName: "text-left whitespace-nowrap",
      cellClassName: 'text-left whitespace-nowrap',
      minWidth: '160px',
      render: (row) => (
        <span className="font-mono text-xs font-semibold text-dark bg-gray-50 border border-gray-200 px-2 py-1 rounded-md">
          {row.batchNumber}
        </span>
      )
    },
    {
      id: 'quantity',
      header: 'QUANTITY',
      accessor: 'quantity',
      headerClassName: "text-left whitespace-nowrap",
      cellClassName: 'text-left whitespace-nowrap',
      minWidth: '120px',
      render: (row) => (
        <span className="font-inter text-sm text-dark font-medium">
          {row.quantity} <span className="font-normal text-xs text-[#7E6F67]">{row.unit}</span>
        </span>
      )
    },
    {
      id: 'expiryDate',
      header: 'EXPIRY DATE',
      accessor: 'expiryDate',
      headerClassName: "text-left whitespace-nowrap",
      cellClassName: 'text-left whitespace-nowrap',
      minWidth: '130px',
      render: (row) => {
        if (!row.expiryDate) return <span className="text-gray-400 font-inter text-sm">-</span>;
        const date = new Date(row.expiryDate);
        const formattedDate = !isNaN(date) ? date.toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        }) : row.expiryDate;
        return <span className="font-inter text-sm text-[#4A5565]">{formattedDate}</span>;
      }
    },
    {
      id: 'daysToExpiry',
      header: 'DAYS TO EXPIRY',
      accessor: 'daysToExpiry',
      headerClassName: "text-left whitespace-nowrap",
      cellClassName: 'text-left whitespace-nowrap',
      minWidth: '150px',
      render: (row) => {
        let colorClass = 'text-dark';
        if (row.daysToExpiry < 0) colorClass = 'text-[#B91C1C] font-semibold';
        else if (row.daysToExpiry === 0) colorClass = 'text-[#B91C1C] font-semibold';
        else if (row.daysToExpiry <= 3) colorClass = 'text-[#CA3500] font-semibold';
        else if (row.daysToExpiry <= 7) colorClass = 'text-[#A65F00] font-semibold';
        else colorClass = 'text-[#008236] font-medium';

        return (
          <span className={`font-inter text-sm ${colorClass}`}>
            {row.expiryDisplay}
          </span>
        );
      }
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'statusLabel',
      headerClassName: "text-center whitespace-nowrap",
      cellClassName: 'flex justify-center whitespace-nowrap',
      minWidth: '140px',
      render: (row) => {
        const status = getExpiryStatus(row.daysToExpiry);
        if (!status || status.label === 'Fresh') {
          return null;
        }
        return (
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5 leading-4 whitespace-nowrap border ${status.color}`}>
            {status.icon}
            <span>{status.label}</span>
          </span>
        );
      }
    },
    {
      id: 'supplier',
      header: 'SUPPLIER',
      accessor: 'supplier',
      headerClassName: "text-left whitespace-nowrap",
      cellClassName: 'text-left whitespace-nowrap',
      minWidth: '170px',
      render: (row) => (
        <div className="flex flex-col py-1">
          <span className="font-inter font-normal text-sm text-dark">{row.supplier}</span>
          {row.supplierLocation && (
            <span className="font-inter font-normal text-xs text-[#7E6F67]">{row.supplierLocation}</span>
          )}
        </div>
      )
    },
    {
      id: 'action',
      header: 'ACTION',
      headerClassName: "text-center whitespace-nowrap",
      cellClassName: "flex justify-center items-center whitespace-nowrap",
      accessor: 'action',
      minWidth: '100px',
      render: (row) => {
        return (
          <div className='flex justify-center items-center h-full'>
            <button
              type="button"
              className="text-dark px-3 py-1.5 flex items-center gap-1.5 rounded-lg border border-bordrColor hover:bg-gray-100 transition-colors cursor-pointer font-inter text-xs font-medium"
              onClick={(e) => {
                e.stopPropagation();
                handleViewDetails(row);
              }}
              title="View Batch Details"
            >
              <Eye className="w-3.5 h-3.5 text-gray-600" />
              <span>View</span>
            </button>
          </div>
        );
      }
    }
  ];

  const itemsPerPage = 10;
  const paginatedData = filteredBatchData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setTotalPages(Math.ceil(filteredBatchData.length / itemsPerPage));
    setTotalResults(filteredBatchData.length);
  }, [filteredBatchData]);

  return (
    <div className={`w-full ${embedded ? 'px-0 py-0 pb-6' : 'h-full px-5 py-3 overflow-y-auto hide-scrollbar bg-gray-50'}`}>
      {/* Header */}
      {!embedded && (
        <div className='flex items-center justify-between px-4'>
          <div>
            <Title
              title={'Batch & Expiry Management'}
              des={'Track product batches and manage expiry dates'}
              titleClassName={'font-bold text-2xl text-dark'}
            />
          </div>
        </div>
      )}

      {/* Summary Cards */}
      {!embedded && (
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mt-4'>
          {summaryData.map((item, index) => {
            let value = item.value;
            if (item.title === "Total Batches") value = stats.total;
            if (item.title === "Expired") value = stats.expired;
            if (item.title === "Critical (≤3 days)") value = stats.critical;
            if (item.title === "Warning (≤7 days)") value = stats.warning;

            return (
              <div key={index} className='bg-white flex flex-col justify-between px-5 py-4 gap-2 w-full border-2 rounded-2xl border-gray-100'>
                <h1 className='font-normal text-[#4A5565] text-sm leading-5 font-inter'>{item?.title}</h1>
                <p className={`font-bold text-2xl leading-8 ${item.color}`}>
                  {value}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Search and Filters */}
      <div className='bg-white border border-gray-200 rounded-2xl mt-4 p-4 flex flex-wrap lg:flex-nowrap items-center gap-3'>
        <div className='flex-1 min-w-[240px] px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white'>
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type='text'
            placeholder='Search by product, batch number, or supplier...'
            className='w-full outline-none bg-transparent text-sm'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <CustomDropdown
          value={categoryFilter}
          onChange={(val) => setCategoryFilter(val)}
          options={uniqueCategories}
          className="min-w-44"
        />

        <CustomDropdown
          value={statusFilter}
          onChange={(val) => setStatusFilter(val)}
          options={statusFilters}
          className="min-w-36"
        />

        <CustomDropdown
          value={supplierFilter}
          onChange={(val) => setSupplierFilter(val)}
          options={uniqueSuppliers}
          className="min-w-48"
          align="right"
        />
      </div>

      {/* Table */}
      <div className='mt-4 w-full'>
        <DataTable
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No batch records found"
          rowsPerPage={itemsPerPage}
          maxHeight="none"
          hideScrollBar={false}
        />
      </div>

      
    </div>
  );
};

export default BatchExpiry;
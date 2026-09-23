// BatchExpiry/index.jsx
import React, { useState, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { SearchIcon, PlusIcon, IIcon, AlertIcon, CheckCircleIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Filter } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
// Remove this import if you're not using dialog
// import BatchDetails from './BatchDetails';

const BatchExpiry = () => {
  // State management
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [batchData, setBatchData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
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
    if (days < 0) return { label: 'Expired', color: 'text-[#B91C1C] bg-[#FEE2E2] ', icon: <IIcon width={16} height={16} stroke={'#C10007'} /> };
    if (days === 0) return { label: 'Expires Today', color: 'text-[#B91C1C] bg-[#FEE2E2]', icon: <IIcon width={16} height={16} stroke={'#C10007'} /> };
    if (days <= 3) return { label: 'Critical', color: 'text-[#F97316] bg-[#FFEDD5]', icon: <AlertIcon width={16} height={16} stroke={'#CA3500'} /> };
    if (days <= 7) return { label: 'Warning', color: 'text-[#EAB308] bg-[#FEF9C3]', icon: <AlertIcon width={16} height={16} stroke={'#A65F00'} /> };
    return { label: 'Fresh', color: 'text-[#008236] bg-[#DCFCE7]', icon: <CheckCircleIcon width={16} height={16} stroke={'#008236'} /> };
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
    {
      title: "Fresh",
      value: 0,
      color: "text-[#00A63E]"
    },
  ];

  // Mock data for batch expiry based on the image
const mockBatchData = [
    {
        id: 1,
        store: 'Mumbai Central Store',
        product: 'Whole Milk (1L)',
        category: 'Dairy',
        batchNumber: 'MILK-2026-0210',
        quantity: 15,
        unit: 'units',
        expiryDate: '2026-03-18',
        supplier: 'Amul Dairy',
        supplierLocation: 'Gujarat',
        manufacturedDate: '2026-02-01',
        notes: 'Store at 4°C'
    },
    {
        id: 2,
        store: 'Delhi South Store',
        product: 'White Bread Loaf',
        category: 'Bakery',
        batchNumber: 'BREAD-2026-0213',
        quantity: 8,
        unit: 'units',
        expiryDate: '2026-03-10',
        supplier: 'Modern Bakery',
        supplierLocation: 'Mumbai',
        manufacturedDate: '2026-02-10',
        notes: 'Ambient storage'
    },
    {
        id: 3,
        store: 'Bangalore East Store',
        product: 'Fresh Apples',
        category: 'Fruits',
        batchNumber: 'APPLE-2026-0201',
        quantity: 20,
        unit: 'kg',
        expiryDate: '2026-03-08',
        supplier: 'Kashmir Fruits Ltd',
        supplierLocation: 'Kashmir',
        manufacturedDate: '2026-02-01',
        notes: 'Cold storage required'
    },
    {
        id: 4,
        store: 'Pune City Store',
        product: 'Organic Tomatoes',
        category: 'Vegetables',
        batchNumber: 'TOMATO-2026-0214',
        quantity: 30,
        unit: 'kg',
        expiryDate: '2026-02-28',
        supplier: 'Green Valley Farms',
        supplierLocation: 'Pune',
        manufacturedDate: '2026-02-14',
        notes: 'Farm fresh'
    },
    {
        id: 5,
        store: 'Mumbai Central Store',
        product: 'Greek Yogurt (500g)',
        category: 'Dairy',
        batchNumber: 'YOGURT-2026-0209',
        quantity: 12,
        unit: 'units',
        expiryDate: '2026-02-16',
        supplier: 'Amul Dairy',
        supplierLocation: 'Gujarat',
        manufacturedDate: '2026-02-09',
        notes: 'Refrigerated section'
    },
    {
        id: 6,
        store: 'Bangalore East Store',
        product: 'Cheddar Cheese',
        category: 'Dairy',
        batchNumber: 'CHEESE-2026-0205',
        quantity: 5,
        unit: 'kg',
        expiryDate: '2026-02-19',
        supplier: 'Britannia Foods',
        supplierLocation: 'Bangalore',
        manufacturedDate: '2026-02-05',
        notes: 'Aged cheese'
    },
    {
        id: 7,
        store: 'Chennai North Store',
        product: 'Ripe Bananas',
        category: 'Fruits',
        batchNumber: 'BANANA-2026-0212',
        quantity: 18,
        unit: 'dozen',
        expiryDate: '2026-02-24',
        supplier: 'Tropical Imports',
        supplierLocation: 'Kerala',
        manufacturedDate: '2026-02-12',
        notes: 'Ripening chamber'
    },
    {
        id: 8,
        store: 'Delhi South Store',
        product: 'Basmati Rice (5kg)',
        category: 'Grains',
        batchNumber: 'RICE-2025-1120',
        quantity: 45,
        unit: 'bags',
        expiryDate: '2026-11-20',
        supplier: 'India Gate Foods',
        supplierLocation: 'Delhi',
        manufacturedDate: '2025-11-20',
        notes: 'Long shelf life'
    },
    {
        id: 9,
        store: 'Kolkata West Store',
        product: 'Chicken Breast',
        category: 'Meat',
        batchNumber: 'CHKN-2026-0210',
        quantity: 10,
        unit: 'kg',
        expiryDate: '2026-02-17',
        supplier: 'Fresh Poultry',
        supplierLocation: 'Mumbai',
        manufacturedDate: '2026-02-10',
        notes: 'Keep frozen'
    },
    {
        id: 10,
        store: 'Nagpur Central Store',
        product: 'Orange Juice',
        category: 'Beverages',
        batchNumber: 'OJ-2026-0208',
        quantity: 24,
        unit: 'units',
        expiryDate: '2026-02-20',
        supplier: 'Fresh Press',
        supplierLocation: 'Nagpur',
        manufacturedDate: '2026-02-08',
        notes: 'Shake well'
    },
];
  const fetchBatchData = async () => {
    setLoading(true);
    try {
      setTimeout(() => {
        // Add calculated fields to each batch
        const enhancedData = mockBatchData.map(batch => {
          const daysToExpiry = calculateDaysToExpiry(batch.expiryDate);
          const status = getExpiryStatus(daysToExpiry);
          return {
            ...batch,
            daysToExpiry,
            statusLabel: status.label,
            statusColor: status.color,
            // Don't store the icon in the data
            // statusIcon: status.icon,
            expiryDisplay: getExpiryDisplay(daysToExpiry)
          };
        });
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
    const fresh = batchData.filter(b => b.daysToExpiry > 7).length;

    return {
      total,
      expired,
      critical,
      warning,
      fresh
    };
  };

  const stats = getSummaryStats();

  // BatchExpiry/index.jsx - Updated handleViewDetails and data processing

  const handleViewDetails = (row) => {
    console.log("row:", row);

    // Create a clean copy without React elements
    const cleanBatch = {
      id: row.id,
      product: row.product,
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
      // Don't include statusIcon (React element)
    };

    navigate('/dashboard/batch-expiry-details', { state: { batch: cleanBatch } });
  };





  const handleFilter = () => {
    toast.info('Opening filter options');
  };

  // Filter batch data based on search and filters
  const filteredBatchData = batchData.filter(item => {
    const matchesSearch = searchTerm === '' ||
      item.product?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.batchNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.supplier?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All Status' ||
      item.statusLabel === statusFilter;

    const matchesSupplier = supplierFilter === 'All Suppliers' ||
      item.supplier === supplierFilter;

    return matchesSearch && matchesStatus && matchesSupplier;
  });

  // Get unique suppliers for filter
  const uniqueSuppliers = ['All Suppliers', ...new Set(batchData.map(item => item.supplier))];
  const statusFilters = ['All Status', 'Expired', 'Critical', 'Warning', 'Fresh', 'Expires Today'];

  const columns = [
     {
      id: 'store',
      header: 'CENTRAL HUB NAME',
      accessor: 'store',
      headerClassName: "text-left pl-4",
      cellClassName: 'text-sm pl-4',
      minWidth: '100px',
      render: (row) => (
        <div>
          <div className="font-medium text-dark text-[16px]">{row.store}</div>
        </div>
      )
    },
    {
      id: 'product',
      header: 'PRODUCT',
      accessor: 'product',
      headerClassName: "text-left pl-4",
      cellClassName: 'text-sm pl-4',
      minWidth: '100px',
      render: (row) => (
        <div>
          <div className="font-medium text-dark text-[16px]">{row.product}</div>
          <div className="text-xs text-gray-500 mt-1">{row.category}</div>
        </div>
      )
    },
    {
      id: 'batchNumber',
      header: 'BATCH NUMBER',
      accessor: 'batchNumber',
      headerClassName: "text-left",
      cellClassName: 'text-sm font-medium text-dark',
      minWidth: '150px',
      render: (row) => (
        <span className='truncate'>{row.batchNumber}</span>
      )
    },
    {
      id: 'quantity',
      header: 'QUANTITY',
      accessor: 'quantity',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '100px',
      render: (row) => (
        <span>{row.quantity} {row.unit}</span>
      )
    },
    {
      id: 'expiryDate',
      header: 'EXPIRY DATE',
      accessor: 'expiryDate',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '100px',
      render: (row) => {
        const date = new Date(row.expiryDate);
        const formattedDate = date.toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        });
        return <span>{formattedDate}</span>;
      }
    },
    {
      id: 'daysToExpiry',
      header: 'DAYS TO EXPIRY',
      accessor: 'daysToExpiry',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '140px',
      render: (row) => (
        <span className={row.daysToExpiry < 0 ? 'text-red-600' : ''}>
          {row.expiryDisplay}
        </span>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'statusLabel',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '100px',
      render: (row) => {
        const status = getExpiryStatus(row.daysToExpiry);
        return (
          <span className={`px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1 ${status.color}`}>
            {status.icon} {/* Get icon dynamically, not from row data */}
            {status.label}
          </span>
        );
      }
    },
    {
      id: 'supplier',
      header: 'SUPPLIER',
      accessor: 'supplier',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '100px',
      render: (row) => (
        <span>{row.supplier}</span>
      )
    },
    {
      id: 'action',
      header: 'ACTION',
      headerClassName: "text-center flex items-center justify-center",
      cellClassName: "flex items-center justify-center",
      accessor: 'action',
      minWidth: '100px',
      render: (row) => {
        return (
          <button
            className="text-dark border border-gray-200 px-4 py-1.5 rounded-lg font-inter font-normal text-sm hover:bg-blue-50 hover:border-blue-200 transition-colors"
            onClick={() => handleViewDetails(row)}
          >
            View Details
          </button>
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
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar bg-gray-50'>
      {/* Header */}
      <div className='flex items-center justify-between px-4'>
        <div>
          <Title
            title={'Batch & Expiry Management'}
            des={'Track product batches and manage expiry dates'}
            titleClassName={'font-bold text-2xl text-dark'}
          />
        </div>
       
      </div>

      {/* Summary Cards */}
      <div className='grid grid-cols-5 gap-4 mt-4'>
        {summaryData.map((item, index) => {
          let value = item.value;
          if (item.title === "Total Batches") value = stats.total;
          if (item.title === "Expired") value = stats.expired;
          if (item.title === "Critical (≤3 days)") value = stats.critical;
          if (item.title === "Warning (≤7 days)") value = stats.warning;
          if (item.title === "Fresh") value = stats.fresh;

          return (
            <div key={index} className='bg-white flex flex-col justify-between px-5 py-4 gap-2 w-full border-2 rounded-2xl border-gray-100'>
              <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
              <p className={`font-bold text-2xl leading-8 ${item.color}`}>
                {value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <div className='bg-white border border-gray-200 rounded-2xl mt-4 p-4 flex items-center gap-3'>
        <div className='flex-1 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white'>
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type='text'
            placeholder='Search by product, batch number, or supplier...'
            className='w-full outline-none bg-transparent text-sm'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button
          onClick={handleFilter}
          className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl bg-white hover:bg-gray-50 transition-colors"
        >
          <Filter width={16} height={16} stroke={'#4A5565'} />
          <span className="text-sm font-medium text-gray-700">Filter</span>
        </button>

        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer min-w-40"
          >
            {statusFilters.map((status, index) => (
              <option key={index} value={status}>{status}</option>
            ))}
          </select>
          <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={supplierFilter}
            onChange={(e) => setSupplierFilter(e.target.value)}
            className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer min-w-40"
          >
            {uniqueSuppliers.map((supplier, index) => (
              <option key={index} value={supplier}>{supplier}</option>
            ))}
          </select>
          <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Table */}
      <div className='mt-4 w-full overflow-x-auto'>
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
          maxHeight="600px"
          hideScrollBar={true}
        />
      </div>

      
    </div>
  );
};

export default BatchExpiry;
import React, { useState, useEffect } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import { CheckCircleIcon, DeliveredIcon, FileIcon, PlusIcon, RupeeIcon, SuppliersIcon, TruckIcon } from '../../../assets/SvgIcons/SvgIcons'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { toast } from 'sonner'
import Card from '../DeliveryPartners/components/Card'
import { Clock, Eye, ChevronDown } from 'lucide-react'
import FilterWithDropDown from '../../../components/DeshBoardComponents/common/FilterWithDropDown'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../hooks/useAuth'
import PODetails from './PODetails'
import CreatePOModal from './CreatePO'

// Updated dummy data with 20 entries matching the reference image structure
const dummyPOData = [
  {
    id: 1,
    store: 'Koramangala Warehouse',
    poNumber: 'PO-2024-001',
    supplier: 'Amul Distributors',
    items: ['Milk', 'Cheese', 'Butter', 'Paneer'],
    itemsCount: 4,
    totalAmount: 17450,
    status: 'delivered',
    createdDate: '2024-03-01',
    expectedDelivery: '2024-03-05'
  },
  {
    id: 2,
    store: 'Koramangala Warehouse',
    poNumber: 'PO-2024-002',
    supplier: 'Fresh Farms Pvt Ltd',
    items: ['Vegetables', 'Fruits', 'Herbs'],
    itemsCount: 3,
    totalAmount: 6440,
    status: 'shipped',
    createdDate: '2024-03-02',
    expectedDelivery: '2024-03-06'
  },
  {
    id: 3,
    store: 'Koramangala Warehouse',
    poNumber: 'PO-2024-003',
    supplier: 'FMCG Wholesale',
    items: ['Snacks', 'Beverages'],
    itemsCount: 2,
    totalAmount: 6440,
    status: 'confirmed',
    createdDate: '2024-03-03',
    expectedDelivery: '2024-03-07'
  },
  {
    id: 4,
    store: 'Koramangala Warehouse',
    poNumber: 'PO-2024-004',
    supplier: 'CleanHome Supplies',
    items: ['Detergents', 'Cleaners'],
    itemsCount: 2,
    totalAmount: 6440,
    status: 'pending',
    createdDate: '2024-03-04',
    expectedDelivery: '2024-03-08'
  },
  {
    id: 5,
    store: 'Koramangala Warehouse',
    poNumber: 'PO-2024-005',
    supplier: 'Amul Distributors',
    items: ['Yogurt', 'Cream'],
    itemsCount: 2,
    totalAmount: 6440,
    status: 'draft',
    createdDate: '2024-03-05',
    expectedDelivery: '2024-03-09'
  },
  {
    id: 6,
    store: 'Koramangala Warehouse',
    poNumber: 'PO-2024-006',
    supplier: 'Amul Distributors',
    items: ['Ice Cream', 'Milk'],
    itemsCount: 2,
    totalAmount: 6440,
    status: 'pending',
    createdDate: '2024-03-06',
    expectedDelivery: '2024-03-10'
  },
  {
    id: 7,
    store: 'Koramangala Warehouse',
    poNumber: 'PO-2024-007',
    supplier: 'Amul Distributors',
    items: ['Cheese', 'Butter'],
    itemsCount: 2,
    totalAmount: 6440,
    status: 'confirmed',
    createdDate: '2024-03-07',
    expectedDelivery: '2024-03-11'
  },
  {
    id: 8,
    store: 'Koramangala Warehouse',
    poNumber: 'PO-2024-008',
    supplier: 'Amul Distributors',
    items: ['Milk', 'Paneer'],
    itemsCount: 2,
    totalAmount: 6440,
    status: 'shipped',
    createdDate: '2024-03-08',
    expectedDelivery: '2024-03-12'
  },
  {
    id: 9,
    store: 'Indiranagar Warehouse',
    poNumber: 'PO-2024-009',
    supplier: 'Fresh Farms Pvt Ltd',
    items: ['Vegetables', 'Fruits'],
    itemsCount: 2,
    totalAmount: 8750,
    status: 'delivered',
    createdDate: '2024-03-01',
    expectedDelivery: '2024-03-05'
  },
  {
    id: 10,
    store: 'Indiranagar Warehouse',
    poNumber: 'PO-2024-010',
    supplier: 'Amul Distributors',
    items: ['Milk', 'Cheese', 'Butter'],
    itemsCount: 3,
    totalAmount: 12800,
    status: 'shipped',
    createdDate: '2024-03-02',
    expectedDelivery: '2024-03-06'
  },
  {
    id: 11,
    store: 'HSR Layout Warehouse',
    poNumber: 'PO-2024-011',
    supplier: 'FMCG Wholesale',
    items: ['Snacks', 'Beverages', 'Biscuits'],
    itemsCount: 3,
    totalAmount: 9620,
    status: 'confirmed',
    createdDate: '2024-03-03',
    expectedDelivery: '2024-03-07'
  },
  {
    id: 12,
    store: 'HSR Layout Warehouse',
    poNumber: 'PO-2024-012',
    supplier: 'CleanHome Supplies',
    items: ['Detergents'],
    itemsCount: 1,
    totalAmount: 3250,
    status: 'pending',
    createdDate: '2024-03-04',
    expectedDelivery: '2024-03-08'
  },
  {
    id: 13,
    store: 'Whitefield Warehouse',
    poNumber: 'PO-2024-013',
    supplier: 'Amul Distributors',
    items: ['Milk', 'Curd'],
    itemsCount: 2,
    totalAmount: 5460,
    status: 'draft',
    createdDate: '2024-03-05',
    expectedDelivery: '2024-03-09'
  },
  {
    id: 14,
    store: 'Whitefield Warehouse',
    poNumber: 'PO-2024-014',
    supplier: 'Fresh Farms Pvt Ltd',
    items: ['Vegetables', 'Fruits', 'Herbs', 'Exotics'],
    itemsCount: 4,
    totalAmount: 15680,
    status: 'pending',
    createdDate: '2024-03-06',
    expectedDelivery: '2024-03-10'
  },
  {
    id: 15,
    store: 'Electronic City Warehouse',
    poNumber: 'PO-2024-015',
    supplier: 'FMCG Wholesale',
    items: ['Snacks', 'Beverages'],
    itemsCount: 2,
    totalAmount: 7280,
    status: 'confirmed',
    createdDate: '2024-03-07',
    expectedDelivery: '2024-03-11'
  },
  {
    id: 16,
    store: 'Electronic City Warehouse',
    poNumber: 'PO-2024-016',
    supplier: 'Amul Distributors',
    items: ['Milk', 'Cheese'],
    itemsCount: 2,
    totalAmount: 5890,
    status: 'shipped',
    createdDate: '2024-03-08',
    expectedDelivery: '2024-03-12'
  },
  {
    id: 17,
    store: 'Marathahalli Warehouse',
    poNumber: 'PO-2024-017',
    supplier: 'CleanHome Supplies',
    items: ['Cleaners', 'Detergents', 'Soaps'],
    itemsCount: 3,
    totalAmount: 8930,
    status: 'delivered',
    createdDate: '2024-03-01',
    expectedDelivery: '2024-03-05'
  },
  {
    id: 18,
    store: 'Marathahalli Warehouse',
    poNumber: 'PO-2024-018',
    supplier: 'Fresh Farms Pvt Ltd',
    items: ['Fruits'],
    itemsCount: 1,
    totalAmount: 4250,
    status: 'pending',
    createdDate: '2024-03-02',
    expectedDelivery: '2024-03-06'
  },
  {
    id: 19,
    store: 'Jayanagar Warehouse',
    poNumber: 'PO-2024-019',
    supplier: 'Amul Distributors',
    items: ['Butter', 'Paneer', 'Cream'],
    itemsCount: 3,
    totalAmount: 11280,
    status: 'confirmed',
    createdDate: '2024-03-03',
    expectedDelivery: '2024-03-07'
  },
  {
    id: 20,
    store: 'Jayanagar Warehouse',
    poNumber: 'PO-2024-020',
    supplier: 'FMCG Wholesale',
    items: ['Beverages', 'Snacks'],
    itemsCount: 2,
    totalAmount: 6780,
    status: 'shipped',
    createdDate: '2024-03-04',
    expectedDelivery: '2024-03-08'
  }
];

const PurchaseOrders = () => {
  const { user } = useAuth();
  const normalizedRole = String(user?.user_type || '').toUpperCase();
  const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(normalizedRole);

  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [ordersData, setOrdersData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState({ value: 'all', label: 'All Status' });
  const [activeActionDropdown, setActiveActionDropdown] = useState(null);
  const [activeStatusDropdown, setActiveStatusDropdown] = useState(null);
  const [isPODetailsOpen, setIsPODetailsOpen] = useState(false);
  const [selectedPOData, setSelectedPOData] = useState(null);
  const [isCreatePOModalOpen, setIsCreatePOModalOpen] = useState(false);

  const navigate = useNavigate();

  // Status options for dropdown
  const statusOptions = [
    {
      value: 'pending',
      label: 'Pending',
      icon: <Clock size={16} stroke={'#CA8A04'} />,
      bgColor: 'bg-[#FEF9C3]',
      textColor: 'text-[#854D0E]',
      color: 'bg-[#FEF9C3] text-[#854D0E]'
    },
    {
      value: 'shipped',
      label: 'Shipped',
      icon: <TruckIcon width={16} height={16} stroke={'#9333EA'} />,
      bgColor: 'bg-[#F3E8FF]',
      textColor: 'text-[#8200DB]',
      color: 'bg-[#F3E8FF] text-[#8200DB]'
    },
    {
      value: 'confirmed',
      label: 'Confirmed',
      icon: <CheckCircleIcon width={16} height={16} stroke={'#2563EB'} />,
      bgColor: 'bg-[#DBEAFE]',
      textColor: 'text-[#1447E6]',
      color: 'bg-[#DBEAFE] text-[#1447E6]'
    },
    {
      value: 'delivered',
      label: 'Delivered',
      icon: <DeliveredIcon width={16} height={16} stroke={'#16A34A'} />,
      bgColor: 'bg-[#DCFCE7]',
      textColor: 'text-[#008236]',
      color: 'bg-[#DCFCE7] text-[#008236]'
    },
    {
      value: 'draft',
      label: 'Draft',
      icon: <FileIcon width={16} height={16} stroke={'#6B7280'} />,
      bgColor: 'bg-[#F3F4F6]',
      textColor: 'text-[#374151]',
      color: 'bg-[#F3F4F6] text-[#374151]'
    }
  ];

  // Fetch orders data
  useEffect(() => {
    fetchOrders();
  }, [currentPage, searchQuery, activeFilter]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      setTimeout(() => {
        let filteredData = [...dummyPOData];

        if (activeFilter.value !== 'all') {
          filteredData = filteredData.filter(po => po.status === activeFilter.value);
        }

        if (searchQuery) {
          filteredData = filteredData.filter(po =>
            po.poNumber.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }

        setOrdersData(filteredData);
        setTotalResults(filteredData.length);
        setTotalPages(Math.ceil(filteredData.length / 10));
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrdersData(dummyPOData);
      setTotalResults(dummyPOData.length);
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  const handleViewStore = (row) => {
    navigate('/dashboard/purchase-order-details', {
      state: { store: row }
    });
  };

  // View-only: Create PO removed for Super Admin (POs created elsewhere), Status change not required — view-only badge

  const handleStatusChange = (row, newStatus) => {
    // Status change disabled for Super Admin view-only — do nothing
    toast.info('Status change not allowed in Super Admin view-only mode');
  };

  // Calculate counts for each status
  const getStatusCount = (status) => {
    if (status === 'all') return dummyPOData.length;
    return dummyPOData.filter(o => o.status === status).length;
  };

  // Calculate total order value
  const getTotalOrderValue = () => {
    return dummyPOData.reduce((sum, po) => sum + po.totalAmount, 0);
  };

  // Filter options with counts matching reference image
  const filterOptions = [
    {
      value: 'all',
      label: 'All Status',
      count: getStatusCount('all'),
      icon: <FileIcon width={16} height={16} stroke={'#6B7280'} />
    },
    {
      value: 'pending',
      label: 'Pending',
      count: getStatusCount('pending'),
      icon: <Clock width={16} height={16} stroke={'#CA8A04'} />
    },
    {
      value: 'shipped',
      label: 'Shipped',
      count: getStatusCount('shipped'),
      icon: <TruckIcon width={16} height={16} stroke={'#9333EA'} />
    },
    {
      value: 'confirmed',
      label: 'Confirmed',
      count: getStatusCount('confirmed'),
      icon: <CheckCircleIcon width={16} height={16} stroke={'#2563EB'} />
    },
    {
      value: 'delivered',
      label: 'Delivered',
      count: getStatusCount('delivered'),
      icon: <DeliveredIcon width={16} height={16} stroke={'#16A34A'} />
    }
  ];

  // Badge data matching reference image
  const badge = [
    {
      title: 'Total Orders',
      value: dummyPOData.length,
      icon: <FileIcon width={24} height={24} stroke={'#2563EB'} />
    },
    {
      title: 'Pending',
      value: getStatusCount('pending'),
      icon: <Clock width={24} height={24} stroke={'#CA8A04'} />
    },
    {
      title: 'Shipped',
      value: getStatusCount('shipped'),
      icon: <TruckIcon width={24} height={24} stroke={'#9333EA'} />
    },
    {
      title: 'Confirmed',
      value: getStatusCount('confirmed'),
      icon: <CheckCircleIcon width={24} height={24} stroke={'#2563EB'} />
    },
    {
      title: 'Delivered',
      value: getStatusCount('delivered'),
      icon: <DeliveredIcon width={24} height={24} stroke={'#16A34A'} />
    },
    {
      title: 'Total Value',
      value: getTotalOrderValue(),
      icon: <RupeeIcon width={24} height={24} stroke={'#B84F0A'} />
    }
  ];

  const getValueColor = (title) => {
    switch (title) {
      case 'Total Orders':
      case 'Total POs':
        return 'text-[#2563EB]';
      case 'Pending':
        return 'text-[#CA8A04]';
      case 'Shipped':
      case 'In Transit':
        return 'text-[#9333EA]';
      case 'Confirmed':
        return 'text-[#2563EB]';
      case 'Delivered':
        return 'text-[#16A34A]';
      case 'Total Value':
      case 'Order Value':
        return 'text-[#B84F0A]';
      default:
        return 'text-dark';
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-[#DCFCE7] text-[#008236]';
      case 'shipped':
        return 'bg-[#F3E8FF] text-[#8200DB]';
      case 'confirmed':
        return 'bg-[#DBEAFE] text-[#1447E6]';
      case 'pending':
        return 'bg-[#FEF9C3] text-[#854D0E]';
      case 'draft':
        return 'bg-[#F3F4F6] text-[#374151]';
      default:
        return 'bg-[#F3F4F6] text-[#364153]';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'delivered':
        return 'Delivered';
      case 'shipped':
        return 'Shipped';
      case 'confirmed':
        return 'Confirmed';
      case 'pending':
        return 'Pending';
      case 'draft':
        return 'Draft';
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount).replace('₹', '₹');
  };

  const formatIndianNumber = (num) => {
    if (!num) return '0';
    const numStr = Math.round(num).toString();
    const lastThree = numStr.slice(-3);
    const otherNumbers = numStr.slice(0, -3);

    if (otherNumbers !== '') {
      return otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree;
    }
    return lastThree;
  };

  // Format date as DD MMM YYYY
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  // Define columns for DataTable matching reference image
  const columns = [
    ...(!isCentralHubAdmin ? [{
      id: 'store',
      header: 'CENTRAL HUB NAME',
      accessor: 'store',
      headerClassName: "flex justify-start pl-5",

      minWidth: '180px',
      render: (row) => (
        <div className='py-2 pl-5'>
          <p className='font-normal text-[16px] text-dark leading-6'>{row.store}</p>
        </div>
      )
    }] : []),
    {
      id: 'poNumber',
      header: 'PO NUMBER',
      accessor: 'poNumber',
      headerClassName: "flex justify-start",

      minWidth: '140px',
      render: (row) => (
        <div className='py-2'>
          <p className='font-normal text-[16px] text-dark leading-6'>{row.poNumber}</p>
        </div>
      )
    },
    // Supplier column removed per requirement (view-only, nested under Store)
    {
      id: 'items',
      header: 'ITEMS',
      accessor: 'items',
      headerClassName: "flex justify-start",

      minWidth: '100px',
      render: (row) => (
        <div className='py-1 px-4 rounded-xl border border-bordrColor inline-flex'>
          <p className='font-normal text-[16px] text-dark leading-6'>{row.itemsCount} items</p>
        </div>
      )
    },
    {
      id: 'totalAmount',
      header: 'AMOUNT',
      accessor: 'totalAmount',
      headerClassName: "flex justify-start",

      minWidth: '120px',
      render: (row) => (
        <div className='py-2'>
          <p className='font-normal text-[16px] text-dark leading-6'>{formatCurrency(row.totalAmount)}</p>
        </div>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      headerClassName: "flex justify-start",
      minWidth: '140px',
      render: (row) => (
        <div className='py-2'>
          <span className={`px-3 py-1.5 rounded-full text-xs font-medium inline-block ${getStatusStyle(row.status)}`}>
            {getStatusText(row.status)}
          </span>
        </div>
      )
    },
    {
      id: 'action',
      header: 'ACTION',
      headerClassName: "flex justify-center",
      accessor: 'action',
      minWidth: '100px',
      render: (row) => {
        return (
          <div className='py-2 flex justify-center'>
            <button
              className="text-dark px-3 py-1.5 flex items-center gap-1 rounded-lg border border-bordrColor transition-colors hover:bg-gray-50 cursor-pointer"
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

  const paginatedData = ordersData.slice(
    (currentPage - 1) * 10,
    currentPage * 10
  );

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      {/* Header — view-only for Super Admin (nested under Store), no Create PO */}
      <div className='flex justify-between items-center'>
        <Title title={'Purchase Orders'} des={'Track supplier orders for restocking'} />
      </div>

      {/* Status Cards - Updated to match reference image */}
      <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4'>
        {badge.map((item, index) => (
          <Card key={index} className='flex flex-col p-4'>
            <div className='flex items-center justify-between mb-2'>
              <span className='font-inter text-sm text-[#7E6F67] leading-5'>{item.title}</span>
              {item.icon}
            </div>
            <span className={`font-inter font-bold text-2xl leading-8 ${getValueColor(item.title)}`}>
              {item.title === "Total Value" || item.title === "Order Value" ? `₹${formatIndianNumber(item.value)}` : item.value}
            </span>
          </Card>
        ))}
      </div>

      {/* Filter with Search - Supplier removed */}
      <FilterWithDropDown
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        filters={filterOptions}
        searchPlaceholder="Search by PO number..."
        showSearch={true}
        showFilterCount={true}
      />

      {/* Data Table */}
      <div className='mt-2'>
        <DataTable
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No purchase orders found"
          rowsPerPage={10}
        />


      </div>




    </div>
  );
};

export default PurchaseOrders;
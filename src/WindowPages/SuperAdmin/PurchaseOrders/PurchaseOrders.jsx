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
// Master dummy data aligned with GRN and Store records for cohesive cross-navigation
const dummyPOData = [
  {
    id: 1,
    store: 'Koramangala Store',
    poNumber: 'PO001',
    grnNumber: 'GRN008',
    supplier: 'Fresh Farms Pvt Ltd',
    items: ['Organic Tomatoes', 'Fresh Potatoes', 'Green Lettuce', 'Carrots'],
    itemsCount: 4,
    totalAmount: 4500,
    status: 'delivered',
    createdDate: '2026-02-08',
    expectedDelivery: '2026-02-12',
    itemsList: [
      { name: 'Organic Tomatoes', sku: 'TOM01', orderedQty: 50, receivedQty: 48, unit: 'kg', price: 30 },
      { name: 'Fresh Potatoes', sku: 'POT02', orderedQty: 45, receivedQty: 45, unit: 'kg', price: 25 },
      { name: 'Green Lettuce', sku: 'LET03', orderedQty: 20, receivedQty: 20, unit: 'kg', price: 40 },
      { name: 'Carrots', sku: 'CAR04', orderedQty: 75, receivedQty: 74, unit: 'kg', price: 35 }
    ]
  },
  {
    id: 2,
    store: 'Indiranagar Store',
    poNumber: 'PO002',
    grnNumber: 'GRN008',
    supplier: 'Dairy Valley Suppliers',
    items: ['Pure Milk 1L', 'Salted Butter 500g', 'Cheddar Cheese'],
    itemsCount: 3,
    totalAmount: 5200,
    status: 'shipped',
    createdDate: '2026-02-07',
    expectedDelivery: '2026-02-11',
    itemsList: [
      { name: 'Pure Milk 1L', sku: 'MLK01', orderedQty: 40, receivedQty: 38, unit: 'L', price: 60 },
      { name: 'Salted Butter 500g', sku: 'BUT02', orderedQty: 30, receivedQty: 30, unit: 'pcs', price: 260 },
      { name: 'Cheddar Cheese', sku: 'CHS03', orderedQty: 30, receivedQty: 30, unit: 'pcs', price: 200 }
    ]
  },
  {
    id: 3,
    store: 'Whitefield Store',
    poNumber: 'PO003',
    grnNumber: 'GRN008',
    supplier: 'Golden Grains Co',
    items: ['Sharbati Atta 5kg', 'Basmati Rice 10kg'],
    itemsCount: 2,
    totalAmount: 8900,
    status: 'confirmed',
    createdDate: '2026-02-06',
    expectedDelivery: '2026-02-10',
    itemsList: [
      { name: 'Sharbati Atta 5kg', sku: 'ATT01', orderedQty: 100, receivedQty: 100, unit: 'bags', price: 265 },
      { name: 'Basmati Rice 10kg', sku: 'RIC02', orderedQty: 100, receivedQty: 100, unit: 'bags', price: 625 }
    ]
  },
  {
    id: 4,
    store: 'JP Nagar Store',
    poNumber: 'PO004',
    grnNumber: 'GRN008',
    supplier: 'Fruit Paradise',
    items: ['Shimla Apples', 'Nagpur Oranges'],
    itemsCount: 2,
    totalAmount: 7200,
    status: 'delivered',
    createdDate: '2026-02-05',
    expectedDelivery: '2026-02-09',
    itemsList: [
      { name: 'Shimla Apples', sku: 'APP01', orderedQty: 90, receivedQty: 88, unit: 'kg', price: 120 },
      { name: 'Nagpur Oranges', sku: 'ORG02', orderedQty: 90, receivedQty: 87, unit: 'kg', price: 60 }
    ]
  },
  {
    id: 5,
    store: 'HSR Layout Store',
    poNumber: 'PO005',
    grnNumber: 'GRN008',
    supplier: 'Fresh Farms Pvt Ltd',
    items: ['Fresh Spinach', 'Coriander Bunch'],
    itemsCount: 2,
    totalAmount: 3800,
    status: 'draft',
    createdDate: '2026-02-04',
    expectedDelivery: '2026-02-08',
    itemsList: [
      { name: 'Fresh Spinach', sku: 'SPN01', orderedQty: 60, receivedQty: 0, unit: 'kg', price: 25 },
      { name: 'Coriander Bunch', sku: 'COR02', orderedQty: 60, receivedQty: 0, unit: 'bunches', price: 15 }
    ]
  },
  {
    id: 6,
    store: 'Marathahalli Store',
    poNumber: 'PO006',
    grnNumber: 'GRN009',
    supplier: 'Organic Harvest Farms',
    items: ['Organic Pulses', 'Cold Pressed Oil'],
    itemsCount: 2,
    totalAmount: 12500,
    status: 'delivered',
    createdDate: '2026-02-03',
    expectedDelivery: '2026-02-07',
    itemsList: [
      { name: 'Organic Pulses', sku: 'PLS01', orderedQty: 125, receivedQty: 125, unit: 'kg', price: 95 },
      { name: 'Cold Pressed Oil', sku: 'OIL02', orderedQty: 125, receivedQty: 120, unit: 'L', price: 180 }
    ]
  },
  {
    id: 7,
    store: 'Bellandur Store',
    poNumber: 'PO007',
    grnNumber: 'GRN010',
    supplier: 'Fresh Catch Seafood',
    items: ['Salmon Fillet', 'Prawns'],
    itemsCount: 2,
    totalAmount: 9800,
    status: 'confirmed',
    createdDate: '2026-02-02',
    expectedDelivery: '2026-02-06',
    itemsList: [
      { name: 'Salmon Fillet', sku: 'SLM01', orderedQty: 40, receivedQty: 36, unit: 'kg', price: 450 },
      { name: 'Prawns', sku: 'PRW02', orderedQty: 40, receivedQty: 36, unit: 'kg', price: 380 }
    ]
  },
  {
    id: 8,
    store: 'Sarjapur Store',
    poNumber: 'PO008',
    grnNumber: 'GRN011',
    supplier: 'Pure Dairy Products',
    items: ['Paneer 200g', 'Ghee 1L'],
    itemsCount: 2,
    totalAmount: 6700,
    status: 'delivered',
    createdDate: '2026-02-01',
    expectedDelivery: '2026-02-05',
    itemsList: [
      { name: 'Paneer 200g', sku: 'PAN01', orderedQty: 75, receivedQty: 75, unit: 'pcs', price: 95 },
      { name: 'Ghee 1L', sku: 'GHE02', orderedQty: 75, receivedQty: 75, unit: 'jars', price: 580 }
    ]
  },
  {
    id: 9,
    store: 'Hebbal Store',
    poNumber: 'PO009',
    grnNumber: 'GRN012',
    supplier: 'Spice World',
    items: ['Turmeric Powder', 'Red Chilli Powder'],
    itemsCount: 2,
    totalAmount: 15200,
    status: 'pending',
    createdDate: '2026-01-31',
    expectedDelivery: '2026-02-04',
    itemsList: [
      { name: 'Turmeric Powder', sku: 'TUR01', orderedQty: 150, receivedQty: 0, unit: 'kg', price: 120 },
      { name: 'Red Chilli Powder', sku: 'CHL02', orderedQty: 150, receivedQty: 0, unit: 'kg', price: 180 }
    ]
  },
  {
    id: 10,
    store: 'Yeshwanthpur Store',
    poNumber: 'PO010',
    grnNumber: 'GRN013',
    supplier: 'Bakery Essentials Co',
    items: ['Baking Yeast', 'All Purpose Flour'],
    itemsCount: 2,
    totalAmount: 5900,
    status: 'shipped',
    createdDate: '2026-01-30',
    expectedDelivery: '2026-02-03',
    itemsList: [
      { name: 'Baking Yeast', sku: 'YST01', orderedQty: 90, receivedQty: 82, unit: 'kg', price: 80 },
      { name: 'All Purpose Flour', sku: 'FLR02', orderedQty: 90, receivedQty: 83, unit: 'kg', price: 45 }
    ]
  },
  {
    id: 11,
    store: 'Rajajinagar Store',
    poNumber: 'PO011',
    grnNumber: 'GRN014',
    supplier: 'Premium Meats',
    items: ['Chicken Breast', 'Mutton Curry Cut'],
    itemsCount: 2,
    totalAmount: 14300,
    status: 'delivered',
    createdDate: '2026-01-29',
    expectedDelivery: '2026-02-02',
    itemsList: [
      { name: 'Chicken Breast', sku: 'CHK01', orderedQty: 70, receivedQty: 70, unit: 'kg', price: 260 },
      { name: 'Mutton Curry Cut', sku: 'MUT02', orderedQty: 70, receivedQty: 70, unit: 'kg', price: 680 }
    ]
  },
  {
    id: 12,
    store: 'Malleshwaram Store',
    poNumber: 'PO012',
    grnNumber: 'GRN015',
    supplier: 'Green Valley Produce',
    items: ['Capsicum', 'Broccoli', 'Mushrooms'],
    itemsCount: 3,
    totalAmount: 8400,
    status: 'pending',
    createdDate: '2026-01-28',
    expectedDelivery: '2026-02-01',
    itemsList: [
      { name: 'Capsicum', sku: 'CAP01', orderedQty: 70, receivedQty: 0, unit: 'kg', price: 60 },
      { name: 'Broccoli', sku: 'BRO02', orderedQty: 75, receivedQty: 0, unit: 'kg', price: 90 },
      { name: 'Mushrooms', sku: 'MSH03', orderedQty: 75, receivedQty: 0, unit: 'packs', price: 55 }
    ]
  },
  {
    id: 13,
    store: 'Jayanagar Store',
    poNumber: 'PO013',
    grnNumber: 'GRN016',
    supplier: 'Herbal Life Supplements',
    items: ['Whey Protein', 'Multivitamins'],
    itemsCount: 2,
    totalAmount: 11200,
    status: 'delivered',
    createdDate: '2026-01-27',
    expectedDelivery: '2026-01-31',
    itemsList: [
      { name: 'Whey Protein', sku: 'WHY01', orderedQty: 80, receivedQty: 78, unit: 'jars', price: 1800 },
      { name: 'Multivitamins', sku: 'MLT02', orderedQty: 80, receivedQty: 77, unit: 'bottles', price: 450 }
    ]
  },
  {
    id: 14,
    store: 'Basavanagudi Store',
    poNumber: 'PO014',
    grnNumber: 'GRN017',
    supplier: 'Frozen Foods Ltd',
    items: ['Green Peas Frozen', 'Sweet Corn'],
    itemsCount: 2,
    totalAmount: 16800,
    status: 'pending',
    createdDate: '2026-01-26',
    expectedDelivery: '2026-01-30',
    itemsList: [
      { name: 'Green Peas Frozen', sku: 'PEA01', orderedQty: 140, receivedQty: 0, unit: 'kg', price: 110 },
      { name: 'Sweet Corn', sku: 'CRN02', orderedQty: 140, receivedQty: 0, unit: 'kg', price: 90 }
    ]
  },
  {
    id: 15,
    store: 'Vijayanagar Store',
    poNumber: 'PO015',
    grnNumber: 'GRN018',
    supplier: 'Daily Bread Bakery',
    items: ['Brown Bread', 'Pav Packets'],
    itemsCount: 2,
    totalAmount: 3600,
    status: 'shipped',
    createdDate: '2026-01-25',
    expectedDelivery: '2026-01-29',
    itemsList: [
      { name: 'Brown Bread', sku: 'BRD01', orderedQty: 45, receivedQty: 42, unit: 'loaves', price: 45 },
      { name: 'Pav Packets', sku: 'PAV02', orderedQty: 45, receivedQty: 43, unit: 'packs', price: 30 }
    ]
  },
  {
    id: 16,
    store: 'R T Nagar Store',
    poNumber: 'PO016',
    grnNumber: 'GRN019',
    supplier: 'Tropical Fruits Inc',
    items: ['Pineapples', 'Pomegranates'],
    itemsCount: 2,
    totalAmount: 9500,
    status: 'delivered',
    createdDate: '2026-01-24',
    expectedDelivery: '2026-01-28',
    itemsList: [
      { name: 'Pineapples', sku: 'PIN01', orderedQty: 100, receivedQty: 100, unit: 'pcs', price: 65 },
      { name: 'Pomegranates', sku: 'POM02', orderedQty: 100, receivedQty: 100, unit: 'kg', price: 140 }
    ]
  },
  {
    id: 17,
    store: 'Kammanahalli Store',
    poNumber: 'PO017',
    grnNumber: 'GRN020',
    supplier: 'Organic Grains Co',
    items: ['Quinoa', 'Chia Seeds', 'Oats'],
    itemsCount: 3,
    totalAmount: 18200,
    status: 'pending',
    createdDate: '2026-01-23',
    expectedDelivery: '2026-01-27',
    itemsList: [
      { name: 'Quinoa', sku: 'QUI01', orderedQty: 110, receivedQty: 0, unit: 'kg', price: 220 },
      { name: 'Chia Seeds', sku: 'CHI02', orderedQty: 120, receivedQty: 0, unit: 'kg', price: 350 },
      { name: 'Oats', sku: 'OAT03', orderedQty: 120, receivedQty: 0, unit: 'kg', price: 120 }
    ]
  },
  {
    id: 18,
    store: 'Frazer Town Store',
    poNumber: 'PO018',
    grnNumber: 'GRN021',
    supplier: 'Fresh Dairy Products',
    items: ['Buffalo Milk', 'Fresh Curd'],
    itemsCount: 2,
    totalAmount: 5800,
    status: 'delivered',
    createdDate: '2026-01-22',
    expectedDelivery: '2026-01-26',
    itemsList: [
      { name: 'Buffalo Milk', sku: 'BFM01', orderedQty: 60, receivedQty: 58, unit: 'L', price: 65 },
      { name: 'Fresh Curd', sku: 'CRD02', orderedQty: 60, receivedQty: 57, unit: 'kg', price: 70 }
    ]
  },
  {
    id: 19,
    store: 'Cox Town Store',
    poNumber: 'PO019',
    grnNumber: 'GRN022',
    supplier: 'Spice Garden',
    items: ['Cardamom Whole', 'Black Pepper'],
    itemsCount: 2,
    totalAmount: 13400,
    status: 'shipped',
    createdDate: '2026-01-21',
    expectedDelivery: '2026-01-25',
    itemsList: [
      { name: 'Cardamom Whole', sku: 'CRD01', orderedQty: 120, receivedQty: 115, unit: 'kg', price: 1800 },
      { name: 'Black Pepper', sku: 'PEP02', orderedQty: 120, receivedQty: 115, unit: 'kg', price: 650 }
    ]
  },
  {
    id: 20,
    store: 'Richmond Town Store',
    poNumber: 'PO020',
    grnNumber: 'GRN023',
    supplier: 'Premium Beverages',
    items: ['Green Tea', 'Instant Coffee'],
    itemsCount: 2,
    totalAmount: 10200,
    status: 'delivered',
    createdDate: '2026-01-20',
    expectedDelivery: '2026-01-24',
    itemsList: [
      { name: 'Green Tea', sku: 'TEA01', orderedQty: 90, receivedQty: 88, unit: 'boxes', price: 220 },
      { name: 'Instant Coffee', sku: 'COF02', orderedQty: 90, receivedQty: 87, unit: 'jars', price: 340 }
    ]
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
        let generatedPOs = [];
        try {
          generatedPOs = JSON.parse(localStorage.getItem('generated_purchase_orders') || '[]');
        } catch (e) {}

        let filteredData = [...generatedPOs, ...dummyPOData];

        if (activeFilter.value !== 'all') {
          filteredData = filteredData.filter(po => po.status === activeFilter.value);
        }

        if (searchQuery) {
          filteredData = filteredData.filter(po =>
            po.poNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
            po.supplier?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            po.store?.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }

        setOrdersData(filteredData);
        setTotalResults(filteredData.length);
        setTotalPages(Math.ceil(filteredData.length / 10));
        setLoading(false);
      }, 300);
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
      case 'partially_received':
      case 'partial':
        return 'bg-[#FEF3C7] text-[#D97706]';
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
      case 'partially_received':
      case 'partial':
        return 'Partially Received';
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
    {
      id: 'supplier',
      header: 'SUPPLIER',
      accessor: 'supplier',
      headerClassName: "flex justify-start",
      minWidth: '160px',
      render: (row) => (
        <div className='py-2'>
          <p className='font-normal text-[16px] text-dark leading-6'>{row.supplier}</p>
        </div>
      )
    },
    {
      id: 'grnNumber',
      header: 'LINKED GRN',
      accessor: 'grnNumber',
      headerClassName: "flex justify-start",
      minWidth: '150px',
      render: (row) => {
        const grnId = row.grnNumber || 'GRN008';
        return (
          <div className='py-2 flex items-center'>
            {grnId ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('/dashboard/grn-details', {
                    state: {
                      grnData: {
                        id: row.id,
                        grnNumber: grnId,
                        poNumber: row.poNumber,
                        store: row.store,
                        supplier: row.supplier,
                        date: row.createdDate || '12 Feb 2026',
                        items: row.itemsCount || 4,
                        amount: formatCurrency(row.totalAmount),
                        status: row.status === 'delivered' ? 'Completed' : row.status === 'shipped' || row.status === 'confirmed' ? 'Partial' : 'Pending',
                        itemsList: row.itemsList
                      },
                      storeName: row.store
                    }
                  });
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F0FDF4] text-[#008236] border border-[#BBF7D0] hover:bg-[#DCFCE7] transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
                title="View in GRN Details"
              >
                <FileIcon width={13} height={13} stroke="#008236" />
                <span>{grnId}</span>
              </button>
            ) : (
              <span className="text-[#9CA3AF] text-sm">-</span>
            )}
          </div>
        );
      }
    },
    {
      id: 'items',
      header: 'ITEMS',
      accessor: 'items',
      headerClassName: "flex justify-start",
      minWidth: '120px',
      render: (row) => (
        <div className='py-2 flex items-center'>
          <span className='px-3 py-1.5 rounded-lg border border-bordrColor text-xs font-medium text-dark bg-white inline-flex items-center whitespace-nowrap'>
            {row.itemsCount} items
          </span>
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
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
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown'

// Sample inventory data with units
const sampleInventoryData = [
  {
    id: 'PRD-001',
    name: 'Wireless Headphones',
    category: 'Electronics',
    sku: 'WH-1000XM4',
    price: 299.99,
    stock: 45,
    unit: 'units',
    reorderLevel: 10,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-15'
  },
  {
    id: 'PRD-002',
    name: 'Cotton T-Shirt',
    category: 'Apparel',
    sku: 'CT-2024-01',
    price: 24.99,
    stock: 8,
    unit: 'pieces',
    reorderLevel: 15,
    status: 'low_stock',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-14'
  },
  {
    id: 'PRD-003',
    name: 'Smart Watch',
    category: 'Electronics',
    sku: 'SW-GW4',
    price: 249.99,
    stock: 3,
    unit: 'units',
    reorderLevel: 5,
    status: 'critical',
    images: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-13'
  },
  {
    id: 'PRD-004',
    name: 'Leather Wallet',
    category: 'Accessories',
    sku: 'LW-BLK-001',
    price: 49.99,
    stock: 25,
    unit: 'pieces',
    reorderLevel: 10,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1606503825008-909a67e63c3d?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1563013544-824ae1b704d2?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-12'
  },
  {
    id: 'PRD-005',
    name: 'Yoga Mat',
    category: 'Fitness',
    sku: 'YM-PRO-6mm',
    price: 39.99,
    stock: 0,
    unit: 'pieces',
    reorderLevel: 8,
    status: 'out_of_stock',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-11'
  },
  {
    id: 'PRD-006',
    name: 'Basmati Rice',
    category: 'Groceries',
    sku: 'BR-5kg',
    price: 65.99,
    stock: 125,
    unit: 'kg',
    reorderLevel: 50,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1598030351491-5c8f86ddc2c8?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1616587894289-86480e533129?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-16'
  },
  {
    id: 'PRD-007',
    name: 'Cement',
    category: 'Construction',
    sku: 'CEM-50kg',
    price: 12.99,
    stock: 42,
    unit: 'bags',
    reorderLevel: 30,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1545243424-0ce743321e11?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1565619624-c6f5d4e5f8a9?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1545243424-0ce743321e11?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-16'
  },
  {
    id: 'PRD-008',
    name: 'Motor Oil',
    category: 'Automotive',
    sku: 'MO-1L',
    price: 8.99,
    stock: 18,
    unit: 'liters',
    reorderLevel: 25,
    status: 'low_stock',
    images: [
      'https://images.unsplash.com/photo-1627462163266-bd3ef9f0c9e6?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1627462163266-bd3ef9f0c9e6?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-15'
  },
  {
    id: 'PRD-009',
    name: 'Disinfectant Liquid',
    category: 'Cleaning',
    sku: 'DZ-500ml',
    price: 5.99,
    stock: 7,
    unit: 'dozen',
    reorderLevel: 10,
    status: 'critical',
    images: [
      'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-14'
  },
  {
    id: 'PRD-010',
    name: 'Office Chair',
    category: 'Furniture',
    sku: 'OC-ERGO-01',
    price: 199.99,
    stock: 15,
    unit: 'units',
    reorderLevel: 5,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1505843490701-5c8b9c2c0f3e?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1580480055275-3c5a7f3b8f3b?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1596079890744-c1a0462d0970?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1505843490701-5c8b9c2c0f3e?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-17'
  },
  {
    id: 'PRD-011',
    name: 'Stainless Steel Water Bottle',
    category: 'Kitchenware',
    sku: 'SSB-1L',
    price: 19.99,
    stock: 32,
    unit: 'units',
    reorderLevel: 10,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1559302995-f2d7a9c2c3e0?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-17'
  },
  {
    id: 'PRD-012',
    name: 'Protein Powder',
    category: 'Health',
    sku: 'PP-2kg',
    price: 49.99,
    stock: 12,
    unit: 'kg',
    reorderLevel: 8,
    status: 'low_stock',
    images: [
      'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1593095948071-474c5cc4f1f2?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-16'
  },
  {
    id: 'PRD-013',
    name: 'LED Desk Lamp',
    category: 'Electronics',
    sku: 'LAMP-LED-01',
    price: 34.99,
    stock: 22,
    unit: 'units',
    reorderLevel: 10,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-15'
  },
  {
    id: 'PRD-014',
    name: 'Gardening Tool Set',
    category: 'Garden',
    sku: 'GTS-5PC',
    price: 44.99,
    stock: 9,
    unit: 'sets',
    reorderLevel: 5,
    status: 'low_stock',
    images: [
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1599687267409-dfa3676b17e2?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-14'
  },
  {
    id: 'PRD-015',
    name: 'Pet Food - Dog',
    category: 'Pet Supplies',
    sku: 'PF-DOG-10kg',
    price: 38.99,
    stock: 28,
    unit: 'bags',
    reorderLevel: 15,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1589924691995-40014ac1cfdc?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-18'
  },
  {
    id: 'PRD-016',
    name: 'Paint Brushes Set',
    category: 'Art Supplies',
    sku: 'PBS-12PC',
    price: 14.99,
    stock: 45,
    unit: 'sets',
    reorderLevel: 20,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1582641763082-4f907fba98f6?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1544928147-79a2dbc1f389?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1582641763082-4f907fba98f6?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-18'
  },
  {
    id: 'PRD-017',
    name: 'Extension Cord',
    category: 'Electrical',
    sku: 'EC-5M',
    price: 12.99,
    stock: 4,
    unit: 'units',
    reorderLevel: 10,
    status: 'critical',
    images: [
      'https://images.unsplash.com/photo-1558433828-6f0d6a2f7e5f?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1558433828-6f0d6a2f7e5f?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-17'
  },
  {
    id: 'PRD-018',
    name: 'Screwdriver Set',
    category: 'Tools',
    sku: 'SDS-8PC',
    price: 27.99,
    stock: 0,
    unit: 'sets',
    reorderLevel: 8,
    status: 'out_of_stock',
    images: [
      'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-16'
  },
  {
    id: 'PRD-019',
    name: 'Olive Oil',
    category: 'Groceries',
    sku: 'OO-1L',
    price: 15.99,
    stock: 52,
    unit: 'liters',
    reorderLevel: 20,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-19'
  },
  {
    id: 'PRD-020',
    name: 'Bath Towel Set',
    category: 'Home Textile',
    sku: 'BTS-4PC',
    price: 42.99,
    stock: 17,
    unit: 'sets',
    reorderLevel: 8,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1583845112239-97ef1341b271?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1563453390-4d9b3b4d7f3a?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1583845112239-97ef1341b271?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-19'
  }
];
const Inventery = () => {
  // State management with persistence
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get('page'), 10);
      if (!isNaN(p) && p > 0) return p;
      const saved = sessionStorage.getItem('storeadmin_inventory_page');
      if (saved && Number(saved) > 0) return Number(saved);
    } catch {}
    return 1;
  });
  const [loading, setLoading] = useState(false);
  const [inventoryData, setInventoryData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [searchTerm, setSearchTerm] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get('search') || '';
    } catch { return ''; }
  });
  const [categoryFilter, setCategoryFilter] = useState(() => {
    try {
      const p = new URLSearchParams(window.location.search).get('category');
      if (p) return p;
      const saved = sessionStorage.getItem('storeadmin_inventory_category');
      if (saved) return saved;
    } catch {}
    return 'All Categories';
  });
  const [statusFilter, setStatusFilter] = useState(() => {
    try {
      const p = new URLSearchParams(window.location.search).get('status');
      if (p) return p;
      const saved = sessionStorage.getItem('storeadmin_inventory_status');
      if (saved) return saved;
    } catch {}
    return 'All Status';
  });
  const [selectedProduct, setSelectedProduct] = useState(() => {
    try {
      const saved = sessionStorage.getItem('storeadmin_inventory_selected_product');
      if (saved) return JSON.parse(saved);
    } catch {}
    return null;
  });
  const [isAddProductOpen, setIsAddProductOpen] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('modal') === 'product_details') return true;
      return Boolean(sessionStorage.getItem('storeadmin_inventory_selected_product'));
    } catch {}
    return false;
  });
  const [dialogMode, setDialogMode] = useState('view'); // 'view' in Store Admin

  // Add ImageModal state at the top with other states
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImageData, setSelectedImageData] = useState({ images: [], index: 0, name: '' });


  const navigate = useNavigate();
  const { user } = useAuth();

  let storedUserType = '';
  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    storedUserType = u?.user_type || u?.role || '';
  } catch (e) {}

  const rawRole = String(user?.user_type || user?.role || storedUserType || localStorage.getItem('role') || localStorage.getItem('userRole') || '').toUpperCase();
  const isStoreInventoryManager = rawRole === 'STORE_INVENTORY_MANAGER' || rawRole === 'SIM' || (rawRole.includes('INVENTORY') && !rawRole.includes('CENTRAL') && !rawRole.includes('HUB'));

  // Add these handler functions
  const handleAddClick = () => {
    setSelectedProduct(null);
    setDialogMode('add');
    setIsAddProductOpen(true);
  };

  const handleEditProduct = (row) => {
    setSelectedProduct(row);
    setDialogMode('edit');
    setIsAddProductOpen(true);
  };

  const handleViewProduct = (row) => {
    setSelectedProduct(row);
    setDialogMode('view');
    setIsAddProductOpen(true);
  };

  const handleCloseDialog = () => {
    setIsAddProductOpen(false);
    setSelectedProduct(null);
    try {
      sessionStorage.removeItem('storeadmin_inventory_selected_product');
      const url = new URL(window.location.href);
      url.searchParams.delete('modal');
      url.searchParams.delete('product_id');
      window.history.replaceState({ ...window.history.state }, '', url.pathname + url.search);
    } catch {}
  };

  // Synchronize filters, pagination, and modal state
  useEffect(() => {
    try {
      sessionStorage.setItem('storeadmin_inventory_page', String(currentPage));
      sessionStorage.setItem('storeadmin_inventory_category', categoryFilter);
      sessionStorage.setItem('storeadmin_inventory_status', statusFilter);
      const url = new URL(window.location.href);
      if (currentPage > 1) {
        url.searchParams.set('page', String(currentPage));
      } else {
        url.searchParams.delete('page');
      }
      if (categoryFilter && categoryFilter !== 'All Categories') {
        url.searchParams.set('category', categoryFilter);
      } else {
        url.searchParams.delete('category');
      }
      if (statusFilter && statusFilter !== 'All Status') {
        url.searchParams.set('status', statusFilter);
      } else {
        url.searchParams.delete('status');
      }
      if (searchTerm) {
        url.searchParams.set('search', searchTerm);
      } else {
        url.searchParams.delete('search');
      }
      if (isAddProductOpen && selectedProduct) {
        sessionStorage.setItem('storeadmin_inventory_selected_product', JSON.stringify(selectedProduct));
        url.searchParams.set('modal', 'product_details');
        if (selectedProduct.id || selectedProduct.sku) {
          url.searchParams.set('product_id', String(selectedProduct.id || selectedProduct.sku));
        }
      } else {
        sessionStorage.removeItem('storeadmin_inventory_selected_product');
        url.searchParams.delete('modal');
        url.searchParams.delete('product_id');
      }
      window.history.replaceState({ ...window.history.state }, '', url.pathname + url.search);
    } catch (e) {}
  }, [currentPage, categoryFilter, statusFilter, searchTerm, isAddProductOpen, selectedProduct]);

  // Add handler function
  const handleImageClick = (images, index, name) => {
    setSelectedImageData({ images, index, name });
    setIsImageModalOpen(true);
  };

  const handleProductSuccess = (newProduct) => {
    if (newProduct) {
      setInventoryData(prev => prev.map(p => (p.id === newProduct.id ? { ...p, ...newProduct } : p)));
    }
    fetchInventory();
    // 2. Or update local state (if using local data)
    // if (dialogMode === 'add') {
    //   setInventoryData(prev => [...prev, newProduct]);
    // } else {
    //   setInventoryData(prev => prev.map(p => 
    //     p.id === newProduct.id ? newProduct : p
    //   ));
    // }
  };

  // Badge data with updated values
  const badge = [
    {
      title: "Total Products",
      value: sampleInventoryData.length,
    },
    {
      title: "Critical Stock",
      value: sampleInventoryData.filter(item => item.status === 'critical').length,
    },
    {
      title: "Low Stock Warning",
      value: sampleInventoryData.filter(item => item.status === 'low_stock').length,
    },
    {
      title: "Total Inventory Value",
      value: sampleInventoryData.reduce((total, item) => total + (item.price * item.stock), 0),
    },
  ];

  // Fetch inventory data
  const fetchInventory = async () => {
    setLoading(true);
    try {
      // Simulate API call
      setTimeout(() => {
        try {
          setInventoryData(sampleInventoryData);
          setTotalResults(sampleInventoryData.length);
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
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



  const handlePO = () => {
    toast.success("Create PO button clicked");
    // Navigate to create PO page or open modal
  };





  const getvalueColor = (title) => {
    switch (title) {
      case "Total Products":
        return "text-dark";
      case "Critical Stock":
        return "text-[#E7000B]";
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
        return 'text-[#F54900] bg-[#FEF3C7]';
      case 'critical':
        return 'text-[#E7000B] bg-[#FEE2E2]';
      case 'out_of_stock':
        return 'text-[#6B7280] bg-[#F3F4F6]';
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
      case 'out_of_stock':
        return 'Out of Stock';
      default:
        return status;
    }
  };

  // Get stock display with color based on stock level
  const getStockDisplay = (stock, reorderLevel, status) => {
    let colorClass = 'text-dark';
    let icon = null;

    if (status === 'critical' || stock === 0) {
      colorClass = 'text-[#E7000B]';
      icon = <LowStockIcon className="w-4 h-4 text-[#F54900] mr-1" />;
    } else if (status === 'low_stock') {
      colorClass = 'text-[#F54900]';
      icon = <ErrorIcon className="w-4 h-4 text-[#F54900] mr-1" />;
    } else {
      colorClass = 'text-dark';
      // icon = <Package className="w-4 h-4 text-gray-600 mr-1" />;
    }

    return { colorClass, icon };
  };

  // Get unit icon
  const getUnitIcon = (unit) => {
    switch (unit?.toLowerCase()) {
      case 'kg':
        return <Scale className="w-4 h-4 text-gray-500 mr-1" />;
      case 'bags':
        return <Box className="w-4 h-4 text-gray-500 mr-1" />;
      case 'liters':
        return <Droplet className="w-4 h-4 text-gray-500 mr-1" />;
      case 'dozen':
        return <Package className="w-4 h-4 text-gray-500 mr-1" />;
      default:
        return <Package className="w-4 h-4 text-gray-500 mr-1" />;
    }
  };

  // Get unit display text
  const getUnitDisplay = (unit) => {
    switch (unit?.toLowerCase()) {
      case 'kg':
        return 'kg';
      case 'bags':
        return 'bags';
      case 'liters':
        return 'L';
      case 'dozen':
        return 'doz';
      case 'pieces':
        return 'pcs';
      default:
        return 'units';
    }
  };

  function formatIndianNumber(num) {
    if (num === null || num === undefined || isNaN(Number(num))) return '0';
    const [integerPart, decimalPart] = num.toString().split('.');
    const isNegative = integerPart.startsWith('-');
    const absIntegerPart = isNegative ? integerPart.slice(1) : integerPart;

    const lastThree = absIntegerPart.slice(-3);
    const otherNumbers = absIntegerPart.slice(0, -3);

    const formattedInteger = otherNumbers
      ? otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree
      : lastThree;

    const finalInteger = isNegative ? '-' + formattedInteger : formattedInteger;

    if (decimalPart) {
      // Limit to 2 decimal places
      const limitedDecimal = decimalPart.slice(0, 2);
      return `${finalInteger}.${limitedDecimal}`;
    }
    return finalInteger;
  }

  const getInitials = (name) => {
    if (!name) return '';
    const nameParts = name.split(' ');
    if (nameParts.length === 1) return nameParts[0].charAt(0).toUpperCase();
    return (nameParts[0].charAt(0) + nameParts[nameParts.length - 1].charAt(0)).toUpperCase();
  };

  // Filter inventory based on search and filters
  const filteredInventory = inventoryData.filter(item => {
    const matchesSearch = searchTerm === '' ||
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = categoryFilter === 'All Categories' ||
      item.category === categoryFilter;

    const matchesStatus = statusFilter === 'All Status' ||
      getStockStatusText(item.status) === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalPages = Math.max(Math.ceil(filteredInventory.length / 10), 1);

  // Adjust page only when data is loaded and currentPage is out of bounds
  useEffect(() => {
    if (filteredInventory.length > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages, filteredInventory.length]);

  const paginatedData = filteredInventory.slice(
    (currentPage - 1) * 10,
    currentPage * 10
  );

  // Get unique categories for filter
  const categories = ['All Categories', ...new Set(inventoryData.map(item => item.category))];

  // Columns configuration
  const columns = [
    {
      id: 'product',
      header: 'PRODUCT',
      accessor: 'name',
      headerClassName: "flex justify-center",
      minWidth: '250px',
      render: (row) => (
        <div className='flex items-center gap-3 ml-3'>
          <div
            className='cursor-pointer hover:opacity-80 transition-opacity'
            onClick={() => handleImageClick(
              row.images || [row.image],
              0,
              row.name
            )}
          >
            {row.image ? (
              <img
                src={row.image}
                alt={row.name}
                className='w-12 h-12 rounded-xl object-cover'
              />
            ) : (
              <div className='bg-[#DCFCE7] w-12 h-12 rounded-xl flex justify-center items-center'>
                <CubeIcon width={24} height={24} stroke={'#00A63E'} />
              </div>
            )}
          </div>

          <div>
            <h1 className='font-normal text-[16px] text-dark leading-6'>
              {row.name.length > 25 ? `${row.name.slice(0, 25)}...` : row.name}
            </h1>
            <h1 className='font-normal text-sm text-[#6A7282] leading-5'>SKU: {row.sku || row.id}</h1>
          </div>
        </div>
      )
    },
    {
      id: 'category',
      header: 'CATEGORY',
      accessor: 'category',
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <span className='flex border border-bordrColor rounded-2xl px-3 py-2 bg-[#eef5fe] justify-center items-center w-fit'>
            <p className='font-normal text-[12px] leading-4 text-[#1447E6]'>{row?.category}</p>
          </span>
        </div>
      )
    },

    {
      id: 'current_stock',
      header: 'CURRENT STOCK',
      accessor: 'stock',
      headerClassName: "flex justify-center",
      render: (row) => {
        const { colorClass, icon } = getStockDisplay(row.stock, row.reorderLevel, row.status);
        return (
          <div className='flex justify-center items-center h-full'>
            <div className='flex items-center'>
              {icon}
              <p className={`font-normal text-[16px] leading-6 ${colorClass}`}>
                {row?.stock} {getUnitDisplay(row.unit)}
              </p>
            </div>
          </div>
        );
      }
    },

    {
      id: 'reorder_level',
      header: 'REORDER LEVEL',
      accessor: 'reorderLevel',
      headerClassName: "flex justify-center",
      minWidth: '10px',
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-normal text-[16px] leading-6 text-dark'>
            {row?.reorderLevel} {getUnitDisplay(row.unit)}
          </p>
        </div>
      )
    },
    {
      id: 'price',
      header: 'PRICE',
      accessor: 'price',
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-normal text-[16px] leading-6 text-dark'>₹{formatIndianNumber(row?.price)}/{getUnitDisplay(row.unit)}</p>
        </div>
      )
    },
    {
      id: 'status',
      header: 'STOCK STATUS',
      accessor: 'status',
      headerClassName: "flex justify-center",
      minWidth: '120px',
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <span className={`px-4 py-2 rounded-full flex justify-center items-center ${getStockStatusColor(row?.status)}`}>
            <p className='font-normal text-sm leading-4'>{getStockStatusText(row?.status)}</p>
          </span>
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
          <p className='font-normal text-sm text-[#6A7282] leading-5'>{row.lastUpdated}</p>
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
          <div className='flex justify-center items-center h-full gap-2'>
            <button
              className="text-dark px-3 py-1.5 flex items-center gap-1.5 rounded-xl border border-bordrColor hover:bg-gray-50 cursor-pointer text-sm"
              onClick={() => handleEditProduct(row)}
              title="Edit"
            >
              <EditIcon width={16} height={16} />
              <p>Edit</p>
            </button>
          </div>
        );
      }
    }
  ];

  return (
    <div className='px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100'>
      {/* Header  */}
      <div className='flex items-center justify-between'>
        <Title title={'Inventory Management'} des={'Track and manage product stock levels'} />
      </div>

      {/* Status Cards */}
      <div className='flex gap-4 mt-4'>
        {badge.map((item, index) => (
          <div key={index} className='bg-light flex flex-col justify-between px-6 py-4 w-full border-2 rounded-2xl border-bordrColor gap-2'>
            <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
              {item.title === "Total Inventory Value" ? '₹' : ''}{formatIndianNumber(item.value)}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className='relative z-20 bg-light border-bordrColor border rounded-2xl mt-4 p-3 flex items-center gap-3'>
        <div className='px-4 py-2 flex gap-3 w-full items-center border rounded-xl border-bordrColor'>
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type='text'
            placeholder='Search by product name, SKU or ID...'
            className='w-full outline-none bg-transparent'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <CustomDropdown
          value={categoryFilter}
          onChange={(val) => setCategoryFilter(val)}
          options={categories}
          className="min-w-44"
        />

        <CustomDropdown
          value={statusFilter}
          onChange={(val) => setStatusFilter(val)}
          options={['All Status', 'In Stock', 'Low Stock', 'Critical', 'Out of Stock']}
          className="min-w-40"
        />
      </div>

      {/* Data Table */}
      <div className='mt-4'>
        <DataTable
          title="Products Inventory"
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredInventory.length}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No products found"
          rowsPerPage={10}
        />
      </div>
      {/* Add/Edit Product Dialog */}
      <AddProduct
        isOpen={isAddProductOpen}
        onClose={handleCloseDialog}
        product={selectedProduct}
        mode={dialogMode}
        onSwitchToEdit={() => setDialogMode('edit')}
        onSuccess={handleProductSuccess}
      />
      {/* Image Modal */}
      <ImageModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        images={selectedImageData.images}
        initialIndex={selectedImageData.index}
        productName={selectedImageData.name}
      />
    </div>
  );
};

export default Inventery;
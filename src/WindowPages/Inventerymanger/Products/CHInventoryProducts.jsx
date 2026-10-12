import React, { useState, useEffect, useMemo } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { CubeIcon, PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import { ChevronDown, Package, Scale, Box, Droplet } from 'lucide-react'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { useNavigate } from 'react-router-dom'
import CHAddProductModal from './CHAddProductModal'
import CHImageModal from './CHImageModal'

// Sample inventory products data
const initialInventoryData = [
  {
    id: 'PRD-001',
    name: 'Wireless Headphones',
    category: 'Electronics',
    subCategory: 'Audio & Sound',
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
    subCategory: "Men's Wear",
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
    subCategory: 'Wearables',
    sku: 'SW-GW4',
    price: 249.99,
    stock: 3,
    unit: 'units',
    reorderLevel: 5,
    status: 'critical',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-16'
  },
  {
    id: 'PRD-004',
    name: 'Running Shoes',
    category: 'Footwear',
    subCategory: "Sports",
    sku: 'RS-PEG38',
    price: 129.99,
    stock: 0,
    unit: 'pairs',
    reorderLevel: 8,
    status: 'out_of_stock',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-13'
  },
  {
    id: 'PRD-005',
    name: 'Coffee Beans - Arabica',
    category: 'Groceries',
    subCategory: 'Beverages',
    sku: 'CB-ARA-1KG',
    price: 18.50,
    stock: 120,
    unit: 'bags',
    reorderLevel: 25,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-16'
  },
  {
    id: 'PRD-006',
    name: 'Stainless Steel Water Bottle',
    category: 'Kitchenware',
    subCategory: 'Drinkware',
    sku: 'WB-SS-750',
    price: 19.99,
    stock: 58,
    unit: 'pieces',
    reorderLevel: 15,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-15'
  },
  {
    id: 'PRD-007',
    name: 'Organic Basmati Rice',
    category: 'Groceries',
    subCategory: 'Grains & Pulses',
    sku: 'RICE-BAS-5KG',
    price: 12.99,
    stock: 75,
    unit: 'bags',
    reorderLevel: 20,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-16'
  },
  {
    id: 'PRD-008',
    name: 'Yoga Mat Non-Slip',
    category: 'Fitness',
    subCategory: 'Yoga Accessories',
    sku: 'YM-NS-6MM',
    price: 29.99,
    stock: 14,
    unit: 'pieces',
    reorderLevel: 10,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-14'
  },
  {
    id: 'PRD-009',
    name: 'Wireless Mouse',
    category: 'Electronics',
    subCategory: 'Computer Accessories',
    sku: 'WM-LOGI-M1',
    price: 39.99,
    stock: 6,
    unit: 'units',
    reorderLevel: 12,
    status: 'low_stock',
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-16'
  },
  {
    id: 'PRD-010',
    name: 'Whole Wheat Flour',
    category: 'Groceries',
    subCategory: 'Flours',
    sku: 'FLOUR-WW-10KG',
    price: 8.50,
    stock: 2,
    unit: 'bags',
    reorderLevel: 15,
    status: 'critical',
    images: [
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-16'
  },
  {
    id: 'PRD-011',
    name: 'Almonds Raw California',
    category: 'Groceries',
    subCategory: 'Dry Fruits & Nuts',
    sku: 'ALM-RAW-500G',
    price: 9.99,
    stock: 82,
    unit: 'bags',
    reorderLevel: 20,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-15'
  },
  {
    id: 'PRD-012',
    name: 'Green Tea Bags 100s',
    category: 'Groceries',
    subCategory: 'Tea & Coffee',
    sku: 'GT-BAGS-100',
    price: 7.99,
    stock: 12,
    unit: 'boxes',
    reorderLevel: 8,
    status: 'low_stock',
    images: [
      'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=200&h=200&fit=crop'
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
      'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=200&h=200&fit=crop'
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
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-13'
  },
  {
    id: 'PRD-015',
    name: 'Cooking Oil Sunflower',
    category: 'Groceries',
    sku: 'OIL-SUN-5L',
    price: 14.50,
    stock: 40,
    unit: 'liters',
    reorderLevel: 15,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-16'
  },
  {
    id: 'PRD-016',
    name: 'Bath Towel Set',
    category: 'Home Textile',
    sku: 'BTS-4PC',
    price: 42.99,
    stock: 17,
    unit: 'sets',
    reorderLevel: 8,
    status: 'in_stock',
    images: [
      'https://images.unsplash.com/photo-1583845112239-97ef1341b271?w=200&h=200&fit=crop'
    ],
    image: 'https://images.unsplash.com/photo-1583845112239-97ef1341b271?w=200&h=200&fit=crop',
    lastUpdated: '2024-01-19'
  }
];

const CHInventoryProducts = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [inventoryData, setInventoryData] = useState(() => {
    try {
      const hubStock = JSON.parse(localStorage.getItem('central_hub_inventory_stock') || '{}');
      return initialInventoryData.map(item => {
        const extra = (hubStock[item.sku] !== undefined ? hubStock[item.sku] : hubStock[item.name]) || 0;
        if (extra > 0) {
          const updatedStock = item.stock + extra;
          return {
            ...item,
            stock: updatedStock,
            status: updatedStock > item.reorderLevel ? 'in_stock' : updatedStock > 0 ? 'low_stock' : 'out_of_stock'
          };
        }
        return item;
      });
    } catch (e) {
      return initialInventoryData;
    }
  });

  useEffect(() => {
    try {
      const hubStock = JSON.parse(localStorage.getItem('central_hub_inventory_stock') || '{}');
      setInventoryData(prev => prev.map(item => {
        const extra = (hubStock[item.sku] !== undefined ? hubStock[item.sku] : hubStock[item.name]) || 0;
        if (extra > 0) {
          const updatedStock = (initialInventoryData.find(i => i.id === item.id)?.stock || item.stock) + extra;
          return {
            ...item,
            stock: updatedStock,
            status: updatedStock > item.reorderLevel ? 'in_stock' : updatedStock > 0 ? 'low_stock' : 'out_of_stock'
          };
        }
        return item;
      }));
    } catch (e) {}
  }, []);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [unitFilter, setUnitFilter] = useState('All Units');

  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [dialogMode, setDialogMode] = useState('add');

  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImageData, setSelectedImageData] = useState({ images: [], index: 0, name: '' });

  const rowsPerPage = 10;

  const categories = useMemo(() => {
    const cats = Array.from(new Set(inventoryData.map(item => item.category).filter(Boolean)));
    return ['All Categories', ...cats];
  }, [inventoryData]);

  const units = useMemo(() => {
    const uList = Array.from(new Set(inventoryData.map(item => item.unit).filter(Boolean)));
    return ['All Units', ...uList];
  }, [inventoryData]);

  const formatIndianNumber = (num) => {
    if (!num && num !== 0) return '0';
    return Number(num).toLocaleString('en-IN');
  };

  const getUnitDisplay = (unit) => {
    switch (unit?.toLowerCase()) {
      case 'units': return 'units';
      case 'pieces': return 'pcs';
      case 'kg': return 'kg';
      case 'bags': return 'bags';
      case 'liters': return 'L';
      case 'dozen': return 'doz';
      case 'pairs': return 'pairs';
      case 'sets': return 'sets';
      case 'boxes': return 'boxes';
      default: return unit || '';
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
      case 'in_stock': return 'In Stock';
      case 'low_stock': return 'Low Stock';
      case 'critical': return 'Critical';
      case 'out_of_stock': return 'Out of Stock';
      default: return status || 'Unknown';
    }
  };

  const getvalueColor = (title) => {
    switch (title) {
      case "Total Products": return "text-dark";
      case "Critical Stock": return "text-[#E7000B]";
      case "Low Stock Warning": return "text-[#F54900]";
      case "Total Inventory Value": return "text-[#00A63E]";
      default: return 'text-dark';
    }
  };

  const badge = [
    {
      title: "Total Products",
      value: inventoryData.length,
    },
    {
      title: "Critical Stock",
      value: inventoryData.filter(item => item.status === 'critical').length,
    },
    {
      title: "Low Stock Warning",
      value: inventoryData.filter(item => item.status === 'low_stock').length,
    },
    {
      title: "Total Inventory Value",
      value: inventoryData.reduce((total, item) => total + (item.price * item.stock), 0),
    },
  ];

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

  const handleCloseDialog = () => {
    setIsAddProductOpen(false);
    setSelectedProduct(null);
  };

  const handleImageClick = (images, index, name) => {
    setSelectedImageData({ images, index, name });
    setIsImageModalOpen(true);
  };

  const handleProductSuccess = (savedProduct) => {
    if (dialogMode === 'add') {
      setInventoryData(prev => [savedProduct, ...prev]);
    } else {
      setInventoryData(prev => prev.map(p => p.id === savedProduct.id ? savedProduct : p));
    }
  };

  // Filtered inventory
  const filteredInventory = useMemo(() => {
    return inventoryData.filter(item => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        categoryFilter === 'All Categories' || item.category === categoryFilter;

      const matchesStatus =
        statusFilter === 'All Status' ||
        getStockStatusText(item.status).toLowerCase() === statusFilter.toLowerCase();

      const matchesUnit =
        unitFilter === 'All Units' || item.unit === unitFilter;

      return matchesSearch && matchesCategory && matchesStatus && matchesUnit;
    });
  }, [inventoryData, searchTerm, categoryFilter, statusFilter, unitFilter]);

  const totalPages = Math.ceil(filteredInventory.length / rowsPerPage) || 1;

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredInventory.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredInventory, currentPage]);

  const columns = [
    {
      id: 'product',
      header: 'Product',
      accessor: 'name',
      headerClassName: "flex justify-center",
      minWidth: '250px',
      render: (row) => (
        <div className='flex items-center gap-3 ml-3'>
          <div
            className='cursor-pointer hover:opacity-80 transition-opacity'
            onClick={() => handleImageClick(
              row.images || (row.image ? [row.image] : []),
              0,
              row.name
            )}
          >
            {row.image || (row.images && row.images[0]) ? (
              <img
                src={row.image || row.images[0]}
                alt={row.name}
                className='w-12 h-12 rounded-xl object-cover border border-gray-200'
              />
            ) : (
              <div className='bg-[#DCFCE7] w-12 h-12 rounded-xl flex justify-center items-center'>
                <CubeIcon width={24} height={24} stroke={'#00A63E'} />
              </div>
            )}
          </div>

          <div>
            <h1 className='font-medium text-[15px] text-gray-900 leading-6'>
              {row.name.length > 25 ? `${row.name.slice(0, 25)}...` : row.name}
            </h1>
            <h1 className='font-normal text-xs text-[#6A7282] leading-5'>SKU: {row.sku || row.id}</h1>
          </div>
        </div>
      )
    },
    {
      id: 'category',
      header: 'Category',
      accessor: 'category',
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-normal text-sm leading-6 text-dark'>{row.category}</p>
        </div>
      )
    },
    {
      id: 'current_stock',
      header: 'Current Stock',
      accessor: 'stock',
      headerClassName: "flex justify-center",
      minWidth: '10px',
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-semibold text-sm leading-6 text-dark'>
            {formatIndianNumber(row.stock)} {getUnitDisplay(row.unit)}
          </p>
        </div>
      )
    },
    {
      id: 'reorder_level',
      header: 'Reorder Level',
      accessor: 'reorderLevel',
      headerClassName: "flex justify-center",
      minWidth: '10px',
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-normal text-sm leading-6 text-dark'>
            {row?.reorderLevel} {getUnitDisplay(row.unit)}
          </p>
        </div>
      )
    },
    {
      id: 'price',
      header: 'Price',
      accessor: 'price',
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-medium text-sm leading-6 text-dark'>₹{formatIndianNumber(row?.price)}/{getUnitDisplay(row.unit)}</p>
        </div>
      )
    },
    {
      id: 'status',
      header: 'Stock Status',
      accessor: 'status',
      headerClassName: "flex justify-center",
      minWidth: '120px',
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <span className={`px-3 py-1 rounded-full flex justify-center items-center ${getStockStatusColor(row?.status)}`}>
            <p className='font-medium text-xs leading-4'>{getStockStatusText(row?.status)}</p>
          </span>
        </div>
      )
    },
    {
      id: 'last_updated',
      header: 'Last Updated',
      accessor: 'lastUpdated',
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-normal text-xs text-[#6A7282] leading-5'>{row.lastUpdated}</p>
        </div>
      )
    },
    {
      id: 'action',
      header: 'Action',
      headerClassName: "flex justify-center",
      accessor: 'action',
      render: (row) => {
        return (
          <div className='flex justify-center items-center h-full gap-2'>
            <button
              className="text-dark px-3 py-1.5 flex items-center gap-2 rounded-lg border border-bordrColor hover:bg-gray-50 text-sm transition"
              onClick={() => handleEditProduct(row)}
              title="Edit Product"
            >
              <EditIcon width={14} height={14} />
              <p>Edit</p>
            </button>
          </div>
        );
      }
    }
  ];

  return (
    <div className='px-6 py-4 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100'>
      {/* Header  */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <Title title={'Products'} des={'Track and manage product stock levels & inventory'} />
        </div>
        <HeaderButton
          title='Add Product'
          icon={<PlusIcon width={16} height={16} stroke={'#fff'} />}
          onClick={handleAddClick}
        />
      </div>

      {/* Status Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4'>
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
      <div className='relative z-20 bg-light border-bordrColor border rounded-2xl mt-4 p-3 flex flex-wrap items-center gap-3'>
        <div className='px-4 py-2 flex gap-3 flex-1 min-w-[240px] items-center border rounded-xl border-bordrColor bg-white'>
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type='text'
            placeholder='Search by product name, SKU or ID...'
            className='w-full outline-none bg-transparent text-sm'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <div className='relative group'>
          <div className='flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white text-sm'>
            <span>{categoryFilter}</span>
            <ChevronDown width={16} height={16} stroke={'#000'} />
          </div>
          <div className='absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto'>
            {categories.map((category, index) => (
              <div
                key={index}
                className='px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl'
                onClick={() => setCategoryFilter(category)}
              >
                {category}
              </div>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div className='relative group'>
          <div className='flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white text-sm'>
            <span>{statusFilter}</span>
            <ChevronDown width={16} height={16} stroke={'#000'} />
          </div>
          <div className='absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-50'>
            {['All Status', 'In Stock', 'Low Stock', 'Critical', 'Out of Stock'].map((status, index) => (
              <div
                key={index}
                className='px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl'
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </div>
            ))}
          </div>
        </div>

        {/* Unit Filter */}
        <div className='relative group'>
          <div className='flex items-center border min-w-36 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white text-sm'>
            <span>{unitFilter}</span>
            <ChevronDown width={16} height={16} stroke={'#000'} />
          </div>
          <div className='absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto'>
            {units.map((unit, index) => (
              <div
                key={index}
                className='px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl'
                onClick={() => setUnitFilter(unit)}
              >
                {unit}
              </div>
            ))}
          </div>
        </div>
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
          rowsPerPage={rowsPerPage}
        />
      </div>

      {/* Add/Edit Product Dialog */}
      <CHAddProductModal
        isOpen={isAddProductOpen}
        onClose={handleCloseDialog}
        product={selectedProduct}
        mode={dialogMode}
        onSuccess={handleProductSuccess}
      />

      {/* Image Modal */}
      <CHImageModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        images={selectedImageData.images}
        initialIndex={selectedImageData.index}
        productName={selectedImageData.name}
      />
    </div>
  );
};

export default CHInventoryProducts;

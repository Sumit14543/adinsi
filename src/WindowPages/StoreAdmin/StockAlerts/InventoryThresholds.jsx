// InventoryThresholds.jsx
import React, { useState, useEffect, useMemo, useCallback } from 'react'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { EditIcon } from '../../../assets/SvgIcons/SvgIcons'
import { Search } from 'lucide-react'
import { toast } from 'sonner'
import Alertseeting from './Alertseeting'

// Exactly 20 low stock items matching the reference Notion mockup (10 Critical, 10 Low Stock)
export const initialInventoryData = [
  {
    id: 1,
    product: 'Amul Taza Milk 1L',
    sku: 'AMU-MLK-001',
    supplier: 'Amul Dairy',
    currentStock: 4,
    stockLevel: 4,
    unit: 'Litre',
    stockUnit: 'Litre',
    minStock: 20,
    maxStock: 100,
    status: 'Critical',
    daysOfStock: '0.4 days',
    orderQty: 50,
    alerts: true
  },
  {
    id: 2,
    product: 'Aashirvaad Select Sharbati Atta 5kg',
    sku: 'SKU-ATT-5082',
    supplier: 'ITC Limited',
    currentStock: 12,
    stockLevel: 12,
    unit: 'kg',
    stockUnit: 'kg',
    minStock: 25,
    maxStock: 120,
    status: 'Low Stock',
    daysOfStock: '1.5 days',
    orderQty: 60,
    alerts: true
  },
  {
    id: 3,
    product: 'Fortune Sunlite Refined Sunflower Oil 1L',
    sku: 'SKU-OIL-1024',
    supplier: 'Adani Wilmar Ltd',
    currentStock: 0,
    stockLevel: 0,
    unit: 'Litre',
    stockUnit: 'Litre',
    minStock: 20,
    maxStock: 80,
    status: 'Critical',
    daysOfStock: '0.0 days',
    orderQty: 50,
    alerts: true
  },
  {
    id: 4,
    product: 'India Gate Feast Rozzana Basmati Rice 5kg',
    sku: 'SKU-RCE-8812',
    supplier: 'KRBL Limited',
    currentStock: 14,
    stockLevel: 14,
    unit: 'kg',
    stockUnit: 'kg',
    minStock: 25,
    maxStock: 100,
    status: 'Low Stock',
    daysOfStock: '1.8 days',
    orderQty: 50,
    alerts: true
  },
  {
    id: 5,
    product: 'Tata Tea Gold 500g',
    sku: 'TAT-TEA-003',
    supplier: 'Tata Consumer',
    currentStock: 8,
    stockLevel: 8,
    unit: 'Gram',
    stockUnit: 'Gram',
    minStock: 20,
    maxStock: 80,
    status: 'Low Stock',
    daysOfStock: '1.2 days',
    orderQty: 40,
    alerts: true
  },
  {
    id: 6,
    product: 'Britannia Good Day 1kg',
    sku: 'BRT-BSC-004',
    supplier: 'Britannia',
    currentStock: 5,
    stockLevel: 5,
    unit: 'Kilogram',
    stockUnit: 'Kilogram',
    minStock: 20,
    maxStock: 90,
    status: 'Critical',
    daysOfStock: '0.6 days',
    orderQty: 40,
    alerts: true
  },
  {
    id: 7,
    product: 'Nestle Maggi Noodles 70g',
    sku: 'NES-MGG-005',
    supplier: 'Nestle India',
    currentStock: 0,
    stockLevel: 0,
    unit: 'Piece',
    stockUnit: 'Piece',
    minStock: 40,
    maxStock: 200,
    status: 'Critical',
    daysOfStock: '0.0 days',
    orderQty: 100,
    alerts: true
  },
  {
    id: 8,
    product: 'Cadbury Celebrations Rich Dry Fruit Box',
    sku: 'SKU-BOX-4410',
    supplier: 'Mondelez India',
    currentStock: 6,
    stockLevel: 6,
    unit: 'Pack',
    stockUnit: 'Pack',
    minStock: 15,
    maxStock: 60,
    status: 'Critical',
    daysOfStock: '0.9 days',
    orderQty: 30,
    alerts: true
  },
  {
    id: 9,
    product: 'Everest Garam Masala 100g',
    sku: 'EVR-MAS-007',
    supplier: 'Everest Spices',
    currentStock: 7,
    stockLevel: 7,
    unit: 'Box',
    stockUnit: 'Box',
    minStock: 25,
    maxStock: 100,
    status: 'Low Stock',
    daysOfStock: '1.1 days',
    orderQty: 50,
    alerts: true
  },
  {
    id: 10,
    product: 'Dabur Honey 500g',
    sku: 'DAB-HNY-008',
    supplier: 'Dabur India',
    currentStock: 2,
    stockLevel: 2,
    unit: 'Jar',
    stockUnit: 'Jar',
    minStock: 15,
    maxStock: 60,
    status: 'Critical',
    daysOfStock: '0.3 days',
    orderQty: 30,
    alerts: true
  },
  {
    id: 11,
    product: 'Saffola Gold Pro Healthy Lifestyle Edible Oil 1L',
    sku: 'SAF-OIL-009',
    supplier: 'Marico',
    currentStock: 11,
    stockLevel: 11,
    unit: 'Litre',
    stockUnit: 'Litre',
    minStock: 30,
    maxStock: 120,
    status: 'Low Stock',
    daysOfStock: '1.4 days',
    orderQty: 60,
    alerts: true
  },
  {
    id: 12,
    product: 'Surf Excel Matic Front Load Liquid 1L',
    sku: 'SRF-DET-010',
    supplier: 'Hindustan Unilever',
    currentStock: 4,
    stockLevel: 4,
    unit: 'Bottle',
    stockUnit: 'Bottle',
    minStock: 20,
    maxStock: 80,
    status: 'Critical',
    daysOfStock: '0.5 days',
    orderQty: 40,
    alerts: true
  },
  {
    id: 13,
    product: 'Colgate Strong Teeth Dental Cream 500g',
    sku: 'COL-PST-011',
    supplier: 'Colgate-Palmolive',
    currentStock: 15,
    stockLevel: 15,
    unit: 'Tube',
    stockUnit: 'Tube',
    minStock: 35,
    maxStock: 120,
    status: 'Low Stock',
    daysOfStock: '1.7 days',
    orderQty: 70,
    alerts: true
  },
  {
    id: 14,
    product: "Lay's Classic Salted Potato Chips 50g",
    sku: 'LAY-CHP-012',
    supplier: 'PepsiCo India',
    currentStock: 18,
    stockLevel: 18,
    unit: 'Packet',
    stockUnit: 'Packet',
    minStock: 40,
    maxStock: 150,
    status: 'Low Stock',
    daysOfStock: '1.9 days',
    orderQty: 80,
    alerts: true
  },
  {
    id: 15,
    product: "Haldiram's Nagpur Bhujia Sev 400g",
    sku: 'HLD-SNK-013',
    supplier: 'Haldiram',
    currentStock: 3,
    stockLevel: 3,
    unit: 'Packet',
    stockUnit: 'Packet',
    minStock: 25,
    maxStock: 100,
    status: 'Critical',
    daysOfStock: '0.4 days',
    orderQty: 50,
    alerts: true
  },
  {
    id: 16,
    product: 'Mother Dairy Classic Curd 400g',
    sku: 'MOT-CRD-014',
    supplier: 'Mother Dairy',
    currentStock: 0,
    stockLevel: 0,
    unit: 'Cup',
    stockUnit: 'Cup',
    minStock: 30,
    maxStock: 100,
    status: 'Critical',
    daysOfStock: '0.0 days',
    orderQty: 60,
    alerts: true
  },
  {
    id: 17,
    product: 'Parle Hide & Seek Chocolate Chip Cookies 120g',
    sku: 'PRL-BSC-015',
    supplier: 'Parle Products',
    currentStock: 9,
    stockLevel: 9,
    unit: 'Packet',
    stockUnit: 'Packet',
    minStock: 30,
    maxStock: 120,
    status: 'Low Stock',
    daysOfStock: '1.3 days',
    orderQty: 60,
    alerts: true
  },
  {
    id: 18,
    product: "Kellogg's Corn Flakes Original 875g",
    sku: 'KEL-CRL-016',
    supplier: "Kellogg's",
    currentStock: 13,
    stockLevel: 13,
    unit: 'Box',
    stockUnit: 'Box',
    minStock: 30,
    maxStock: 100,
    status: 'Low Stock',
    daysOfStock: '1.6 days',
    orderQty: 50,
    alerts: true
  },
  {
    id: 19,
    product: 'Tata Salt Iodized Crystal Salt 1kg',
    sku: 'TAT-SLT-017',
    supplier: 'Tata Consumer',
    currentStock: 5,
    stockLevel: 5,
    unit: 'Packet',
    stockUnit: 'Packet',
    minStock: 50,
    maxStock: 200,
    status: 'Critical',
    daysOfStock: '0.2 days',
    orderQty: 100,
    alerts: true
  },
  {
    id: 20,
    product: 'Amul Salted Butter 500g',
    sku: 'AMU-BTR-018',
    supplier: 'Amul Dairy',
    currentStock: 10,
    stockLevel: 10,
    unit: 'Pack',
    stockUnit: 'Pack',
    minStock: 25,
    maxStock: 100,
    status: 'Low Stock',
    daysOfStock: '1.5 days',
    orderQty: 50,
    alerts: true
  }
];

const InventoryThresholds = ({ 
  activeFilter = 'All Low Stock', 
  setActiveFilter,
  selectedRows: externalSelectedRows,
  setSelectedRows: externalSetSelectedRows
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [inventoryData, setInventoryData] = useState(initialInventoryData);
  const [isAlertDialogOpen, setIsAlertDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [localSelectedRows, setLocalSelectedRows] = useState([1, 2, 3]); // default 3 items selected matching reference image
  const rowsPerPage = 10;

  const selectedRows = externalSelectedRows !== undefined ? externalSelectedRows : localSelectedRows;
  const setSelectedRows = externalSetSelectedRows !== undefined ? externalSetSelectedRows : setLocalSelectedRows;

  // Filter logic
  const filteredData = useMemo(() => {
    return inventoryData.filter(item => {
      const term = searchTerm.toLowerCase();
      const matchesSearch = 
        !term || 
        item.product.toLowerCase().includes(term) ||
        item.sku.toLowerCase().includes(term);

      let matchesFilter = true;
      if (activeFilter === 'Critical') {
        matchesFilter = item.status === 'Critical';
      } else if (activeFilter === 'Low Stock') {
        matchesFilter = item.status === 'Low Stock';
      }

      return matchesSearch && matchesFilter;
    });
  }, [inventoryData, searchTerm, activeFilter]);

  // Current page data calculated BEFORE columns and handlers!
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentPageData = useMemo(() => {
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, startIndex, endIndex]);

  // Counts for filter pills
  const totalCount = inventoryData.length;
  const criticalCount = inventoryData.filter(i => i.status === 'Critical').length;
  const lowStockCount = inventoryData.filter(i => i.status === 'Low Stock').length;

  const isAllSelected = useMemo(() => {
    return (
      currentPageData.length > 0 &&
      currentPageData.every(i => selectedRows.includes(i.id))
    );
  }, [currentPageData, selectedRows]);

  // Toggle selection
  const handleSelectRow = (id) => {
    setSelectedRows(prev => 
      prev.includes(id) ? prev.filter(rId => rId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    const currentPageIds = currentPageData.map(i => i.id);
    if (isAllSelected) {
      setSelectedRows(prev => prev.filter(id => !currentPageIds.includes(id)));
    } else {
      setSelectedRows(prev => [...new Set([...prev, ...currentPageIds])]);
    }
  };

  // Open alert settings dialog
  const openAlertSettings = useCallback((product) => {
    setSelectedProduct({
      ...product,
      stockUnit: product.unit
    });
    setIsAlertDialogOpen(true);
  }, []);

  const closeAlertSettings = () => {
    setIsAlertDialogOpen(false);
    setSelectedProduct(null);
  };

  const handleSaveAlertSettings = (updatedProduct) => {
    setInventoryData(prevData =>
      prevData.map(item =>
        item.id === updatedProduct.id
          ? {
              ...item,
              minStock: Number(updatedProduct.minThreshold) || 0,
              maxStock: Number(updatedProduct.maxThreshold) || 0,
              orderQty: Number(updatedProduct.reorderQty) || item.orderQty,
              alerts: updatedProduct.alerts
            }
          : item
      )
    );
    toast.success(`Alert settings saved for ${updatedProduct.product || 'item'}`);
    closeAlertSettings();
  };

  // Table columns matching reference screenshot
  // Note: STORE, SUPPLIER, and RESTOCK columns have been removed per requirements
  const columns = useMemo(() => [
    {
      header: (
        <input
          type="checkbox"
          checked={isAllSelected}
          onChange={handleSelectAll}
          className="rounded border-gray-300 text-green-600 focus:ring-green-500 w-4 h-4 cursor-pointer"
        />
      ),
      accessor: 'checkbox',
      minWidth: '40px',
      headerClassName: 'justify-center flex pl-2',
      cellClassName: 'justify-center flex pl-2 items-center',
      render: (row) => (
        <input
          type="checkbox"
          checked={selectedRows.includes(row.id)}
          onChange={() => handleSelectRow(row.id)}
          className="rounded border-gray-300 text-green-600 focus:ring-green-500 w-4 h-4 cursor-pointer"
        />
      )
    },
    {
      header: 'PRODUCT DETAILS',
      accessor: 'product',
      minWidth: '280px',
      headerClassName: 'pl-4',
      cellClassName: 'pl-4',
      render: (row) => (
        <span className="text-sm font-semibold font-inter text-gray-900">
          {row.product}
        </span>
      )
    },
    {
      header: 'SKU',
      accessor: 'sku',
      minWidth: '160px',
      render: (row) => (
        <span className="text-sm font-inter text-gray-600">
          {row.sku}
        </span>
      )
    },
    {
      header: 'CURRENT STOCK',
      accessor: 'currentStock',
      minWidth: '180px',
      render: (row) => (
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold font-inter text-gray-900">
            {row.currentStock} {row.unit}
          </span>
          <span className="text-xs font-inter text-gray-400">
            min: {row.minStock}
          </span>
        </div>
      )
    },
    {
      header: 'STATUS',
      accessor: 'status',
      minWidth: '140px',
      render: (row) => (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium font-inter ${
            row.status === 'Critical'
              ? 'bg-[#FEE2E2] text-[#DC2626] border border-[#FCA5A5]'
              : 'bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A]'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              row.status === 'Critical' ? 'bg-[#DC2626]' : 'bg-[#D97706]'
            }`}
          ></span>
          {row.status}
        </span>
      )
    },
    {
      header: 'DAYS OF STOCK',
      accessor: 'daysOfStock',
      minWidth: '140px',
      render: (row) => (
        <span
          className={`text-sm font-semibold font-inter ${
            row.status === 'Critical' ? 'text-red-600' : 'text-amber-600'
          }`}
        >
          {row.daysOfStock}
        </span>
      )
    },
    {
      header: 'ACTIONS',
      accessor: 'actions',
      minWidth: '90px',
      headerClassName: 'justify-center flex',
      cellClassName: 'justify-center flex items-center',
      render: (row) => (
        <button
          onClick={() => openAlertSettings(row)}
          className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-900 transition-colors"
          title="Edit Alert Threshold"
        >
          <EditIcon width={16} height={16} fill="currentColor" />
        </button>
      )
    }
  ], [isAllSelected, selectedRows, openAlertSettings]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="mt-2">
      {/* Filter Pills and Search Bar matching reference with border */}
      <div className="bg-white p-3.5 rounded-2xl border border-gray-200 mb-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-2xs">
        {/* Left Pills: All Low Stock 20, Critical 10, Low Stock 10 */}
        <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar">
          <button
            onClick={() => {
              setActiveFilter?.('All Low Stock');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-inter transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeFilter === 'All Low Stock'
                ? 'bg-[#0F172A] text-white shadow-sm'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            All Low Stock
            <span
              className={`px-1.5 py-0.2 rounded text-[10px] ${
                activeFilter === 'All Low Stock'
                  ? 'bg-gray-700 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {totalCount}
            </span>
          </button>

          <button
            onClick={() => {
              setActiveFilter?.('Critical');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-inter transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeFilter === 'Critical'
                ? 'bg-red-700 text-white shadow-sm'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
            Critical
            <span
              className={`px-1.5 py-0.2 rounded text-[10px] ${
                activeFilter === 'Critical'
                  ? 'bg-red-800 text-white'
                  : 'bg-red-50 text-red-600'
              }`}
            >
              {criticalCount}
            </span>
          </button>

          <button
            onClick={() => {
              setActiveFilter?.('Low Stock');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-inter transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeFilter === 'Low Stock'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Low Stock
            <span
              className={`px-1.5 py-0.2 rounded text-[10px] ${
                activeFilter === 'Low Stock'
                  ? 'bg-amber-700 text-white'
                  : 'bg-amber-50 text-amber-700'
              }`}
            >
              {lowStockCount}
            </span>
          </button>
        </div>

        {/* Right Search Input (Store & PO buttons removed) */}
        <div className="relative min-w-[260px] max-w-sm">
          <input
            type="text"
            placeholder="Search product, SKU..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-3 pr-9 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 font-inter bg-white"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
        </div>
      </div>

      {/* Table */}
      <DataTable
        data={currentPageData}
        columns={columns}
        showPagination={true}
        currentPage={currentPage}
        totalPages={Math.ceil(filteredData.length / rowsPerPage) || 1}
        totalResults={filteredData.length}
        rowsPerPage={rowsPerPage}
        maxHeight="540px"
        onPageChange={handlePageChange}
      />

      {/* Edit Alert Threshold Dialog */}
      <Alertseeting
        isOpen={isAlertDialogOpen}
        onClose={closeAlertSettings}
        productData={selectedProduct}
        onSave={handleSaveAlertSettings}
        thresholdsReadOnly={false}
        readOnly={false}
      />
    </div>
  );
};

export default InventoryThresholds;

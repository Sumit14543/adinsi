// StoreInventoryStockAlerts.jsx
// Dedicated Stock Alerts view for Store Inventory Manager with direct Store Admin notification flow
import React, { useState, useMemo, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import Alertseeting from './Alertseeting';
import Notifications from './Notifications';
import { 
  AlertTriangle, 
  TrendingDown, 
  ArrowUpRight, 
  Bell, 
  Send, 
  FileText, 
  Check, 
  CheckCircle2, 
  Clock, 
  Search,
  MessageSquare,
  PackageCheck
} from 'lucide-react';
import { EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';

// Initial 20 items matching the design mockup exactly (10 Critical, 10 Low Stock)
const initialStockAlertData = [
  {
    id: 1,
    product: 'Amul Taza Milk 1L',
    sku: 'AMU-MLK-001',
    supplier: 'Amul Dairy',
    currentStock: 4,
    unit: 'Litre',
    minStock: 20,
    maxStock: 100,
    status: 'Critical',
    daysOfStock: '0.4 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 2,
    product: 'Aashirvaad Select Sharbati Atta 5kg',
    sku: 'SKU-ATT-5082',
    supplier: 'ITC Limited',
    currentStock: 12,
    unit: 'kg',
    minStock: 25,
    maxStock: 120,
    status: 'Low Stock',
    daysOfStock: '1.5 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 3,
    product: 'Fortune Sunlite Refined Sunflower Oil 1L',
    sku: 'SKU-OIL-1024',
    supplier: 'Adani Wilmar Ltd',
    currentStock: 0,
    unit: 'Litre',
    minStock: 20,
    maxStock: 80,
    status: 'Critical',
    daysOfStock: '0.0 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 4,
    product: 'India Gate Feast Rozzana Basmati Rice 5kg',
    sku: 'SKU-RCE-8812',
    supplier: 'KRBL Limited',
    currentStock: 14,
    unit: 'kg',
    minStock: 25,
    maxStock: 100,
    status: 'Low Stock',
    daysOfStock: '1.8 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 5,
    product: 'Tata Tea Gold 500g',
    sku: 'TAT-TEA-003',
    supplier: 'Tata Consumer',
    currentStock: 8,
    unit: 'Gram',
    minStock: 20,
    maxStock: 80,
    status: 'Low Stock',
    daysOfStock: '1.2 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 6,
    product: 'Britannia Good Day 1kg',
    sku: 'BRT-BSC-004',
    supplier: 'Britannia',
    currentStock: 5,
    unit: 'Kilogram',
    minStock: 20,
    maxStock: 90,
    status: 'Critical',
    daysOfStock: '0.6 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 7,
    product: 'Nestle Maggi Noodles 70g',
    sku: 'NES-MGG-005',
    supplier: 'Nestle India',
    currentStock: 0,
    unit: 'Piece',
    minStock: 40,
    maxStock: 200,
    status: 'Critical',
    daysOfStock: '0.0 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 8,
    product: 'Cadbury Celebrations Rich Dry Fruit Box 177g',
    sku: 'SKU-BOX-4410',
    supplier: 'Mondelez India',
    currentStock: 6,
    unit: 'Pack',
    minStock: 15,
    maxStock: 60,
    status: 'Critical',
    daysOfStock: '0.9 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 9,
    product: 'Everest Red Chilli Powder 200g',
    sku: 'EVR-CHL-009',
    supplier: 'Everest Spices',
    currentStock: 10,
    unit: 'Pack',
    minStock: 30,
    maxStock: 100,
    status: 'Low Stock',
    daysOfStock: '1.4 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 10,
    product: 'Dabur Honey 500g',
    sku: 'DAB-HNY-010',
    supplier: 'Dabur India',
    currentStock: 2,
    unit: 'Jar',
    minStock: 15,
    maxStock: 50,
    status: 'Critical',
    daysOfStock: '0.3 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 11,
    product: 'Saffola Gold Edible Oil 1L',
    sku: 'SAF-OIL-011',
    supplier: 'Marico',
    currentStock: 8,
    unit: 'Litre',
    minStock: 20,
    maxStock: 80,
    status: 'Low Stock',
    daysOfStock: '1.6 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 12,
    product: 'Surf Excel Matic Liquid Detergent 1L',
    sku: 'HUL-SRF-012',
    supplier: 'Hindustan Unilever',
    currentStock: 3,
    unit: 'Bottle',
    minStock: 18,
    maxStock: 60,
    status: 'Critical',
    daysOfStock: '0.5 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 13,
    product: 'Colgate MaxFresh Toothpaste 150g',
    sku: 'COL-TPS-013',
    supplier: 'Colgate-Palmolive',
    currentStock: 12,
    unit: 'Tube',
    minStock: 25,
    maxStock: 80,
    status: 'Low Stock',
    daysOfStock: '1.9 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 14,
    product: "Lays India's Magic Masala 50g",
    sku: 'PEP-LAY-014',
    supplier: 'PepsiCo India',
    currentStock: 0,
    unit: 'Pack',
    minStock: 50,
    maxStock: 200,
    status: 'Critical',
    daysOfStock: '0.0 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 15,
    product: "Haldiram's Bhujia Sev 400g",
    sku: 'HAL-BHJ-015',
    supplier: 'Haldiram',
    currentStock: 14,
    unit: 'Pack',
    minStock: 30,
    maxStock: 120,
    status: 'Low Stock',
    daysOfStock: '1.7 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 16,
    product: 'Mother Dairy Pure Ghee 1L',
    sku: 'MOT-GHE-016',
    supplier: 'Mother Dairy',
    currentStock: 2,
    unit: 'Litre',
    minStock: 15,
    maxStock: 60,
    status: 'Critical',
    daysOfStock: '0.4 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 17,
    product: 'Parle Hide & Seek 120g',
    sku: 'PRL-HNS-017',
    supplier: 'Parle Products',
    currentStock: 18,
    unit: 'Pack',
    minStock: 35,
    maxStock: 140,
    status: 'Low Stock',
    daysOfStock: '1.8 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 18,
    product: "Kellogg's Corn Flakes 475g",
    sku: 'KEL-CRN-018',
    supplier: "Kellogg's",
    currentStock: 4,
    unit: 'Box',
    minStock: 20,
    maxStock: 80,
    status: 'Critical',
    daysOfStock: '0.6 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 19,
    product: 'Tata Sampann Chana Dal 1kg',
    sku: 'TAT-DAL-019',
    supplier: 'Tata Consumer',
    currentStock: 11,
    unit: 'kg',
    minStock: 22,
    maxStock: 90,
    status: 'Low Stock',
    daysOfStock: '1.5 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 20,
    product: 'Amul Salted Butter 500g',
    sku: 'AMU-BTR-020',
    supplier: 'Amul Dairy',
    currentStock: 0,
    unit: 'Pack',
    minStock: 25,
    maxStock: 100,
    status: 'Critical',
    daysOfStock: '0.0 days',
    store: 'All Stores / Hubs'
  }
];

const StoreInventoryStockAlerts = () => {
  const [selectedMainTab, setSelectedMainTab] = useState('Inventory Thresholds');
  const [statusFilter, setStatusFilter] = useState('All Low Stock');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProductIds, setSelectedProductIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Edit Alert Thresholds modal state
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [selectedProductForEdit, setSelectedProductForEdit] = useState(null);

  // Send Notification to Store Admin modal state
  const [isNotifyModalOpen, setIsNotifyModalOpen] = useState(false);
  const [notificationNote, setNotificationNote] = useState('');
  const [notificationPriority, setNotificationPriority] = useState('Urgent');
  const [isSendingNotification, setIsSendingNotification] = useState(false);

  // Data persistence in local storage
  const [stockData, setStockData] = useState(() => {
    try {
      const stored = localStorage.getItem('store_inventory_stock_alerts');
      return stored ? JSON.parse(stored) : initialStockAlertData;
    } catch (e) {
      return initialStockAlertData;
    }
  });

  const saveStockData = (newData) => {
    setStockData(newData);
    try {
      localStorage.setItem('store_inventory_stock_alerts', JSON.stringify(newData));
    } catch (e) {
      console.error('Failed to save stock alerts data', e);
    }
  };

  // Metrics calculation
  const totalLowStock = stockData.length;
  const criticalCount = stockData.filter(i => i.status === 'Critical').length;
  const lowStockCount = stockData.filter(i => i.status === 'Low Stock').length;
  const unreadAlertsCount = 20;

  // Filtering
  const filteredData = useMemo(() => {
    return stockData.filter(item => {
      // Status filter
      if (statusFilter === 'Critical' && item.status !== 'Critical') return false;
      if (statusFilter === 'Low Stock' && item.status !== 'Low Stock') return false;

      // Search term
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        const matchProduct = item.product?.toLowerCase().includes(term);
        const matchSku = item.sku?.toLowerCase().includes(term);
        const matchSupplier = item.supplier?.toLowerCase().includes(term);
        if (!matchProduct && !matchSku && !matchSupplier) return false;
      }

      return true;
    });
  }, [stockData, statusFilter, searchTerm]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage]);

  // Checkbox Selection
  const allCurrentPageSelected = paginatedData.length > 0 && paginatedData.every(item => selectedProductIds.includes(item.id));
  
  const handleToggleSelectAll = () => {
    if (allCurrentPageSelected) {
      const pageIds = paginatedData.map(i => i.id);
      setSelectedProductIds(prev => prev.filter(id => !pageIds.includes(id)));
    } else {
      const pageIds = paginatedData.map(i => i.id);
      setSelectedProductIds(prev => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const handleToggleSelectRow = (id) => {
    setSelectedProductIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // Send Notification directly to Store Admin
  const handleOpenNotifyModal = () => {
    setNotificationNote('');
    setNotificationPriority('Urgent');
    setIsNotifyModalOpen(true);
  };

  const handleSubmitNotification = () => {
    const itemsToNotify = selectedProductIds.length > 0 
      ? stockData.filter(i => selectedProductIds.includes(i.id))
      : stockData.filter(i => i.status === 'Critical');

    setIsSendingNotification(true);

    setTimeout(() => {
      const notificationPayload = {
        id: `NOTIF-${Date.now()}`,
        sender: 'Store Inventory Manager',
        senderRole: 'STORE_INVENTORY_MANAGER',
        recipient: 'Store Admin',
        title: `Low Stock Alert (${itemsToNotify.length} Products)`,
        priority: notificationPriority,
        note: notificationNote.trim() || 'Urgent replenishment requested for low stock items.',
        itemsCount: itemsToNotify.length,
        items: itemsToNotify.map(i => ({
          product: i.product,
          sku: i.sku,
          currentStock: `${i.currentStock} ${i.unit}`,
          minStock: `${i.minStock} ${i.unit}`,
          status: i.status,
          daysOfStock: i.daysOfStock
        })),
        timestamp: new Date().toISOString(),
        read: false
      };

      try {
        // Save to store admin notifications
        const existingAdminNotifs = JSON.parse(localStorage.getItem('store_admin_notifications') || '[]');
        localStorage.setItem('store_admin_notifications', JSON.stringify([notificationPayload, ...existingAdminNotifs]));

        // Also save to general notifications log
        const existingStockNotifs = JSON.parse(localStorage.getItem('stock_alerts_notifications') || '[]');
        localStorage.setItem('stock_alerts_notifications', JSON.stringify([notificationPayload, ...existingStockNotifs]));
      } catch (e) {
        console.error('Failed to save notification', e);
      }

      setIsSendingNotification(false);
      setIsNotifyModalOpen(false);
      setSelectedProductIds([]);
      toast.success(`Stock Alert notification sent directly to Store Admin for ${itemsToNotify.length} products!`);
    }, 600);
  };

  // Edit Thresholds
  const handleEditThreshold = (product) => {
    setSelectedProductForEdit({
      id: product.id,
      product: product.product,
      sku: product.sku,
      minStock: product.minStock,
      maxStock: product.maxStock,
      reorderQty: `${product.minStock * 2} ${product.unit}`,
      stockUnit: product.unit,
      alerts: true
    });
    setIsAlertModalOpen(true);
  };

  const handleSaveThreshold = (updatedValues) => {
    const updated = stockData.map(item => {
      if (item.id === updatedValues.id) {
        return {
          ...item,
          minStock: updatedValues.minThreshold,
          maxStock: updatedValues.maxThreshold
        };
      }
      return item;
    });
    saveStockData(updated);
    setIsAlertModalOpen(false);
    toast.success(`Threshold updated for ${updatedValues.product}`);
  };

  // Table Columns
  const columns = [
    {
      id: 'select',
      header: (
        <input 
          type="checkbox"
          className="w-4 h-4 rounded text-green-600 focus:ring-green-500 cursor-pointer accent-green-600"
          checked={allCurrentPageSelected}
          onChange={handleToggleSelectAll}
          aria-label="Select all"
        />
      ),
      minWidth: '50px',
      headerClassName: 'pl-4 text-center',
      cellClassName: 'pl-4 text-center',
      render: (row) => (
        <input 
          type="checkbox"
          className="w-4 h-4 rounded text-green-600 focus:ring-green-500 cursor-pointer accent-green-600"
          checked={selectedProductIds.includes(row.id)}
          onChange={() => handleToggleSelectRow(row.id)}
          aria-label={`Select ${row.product}`}
        />
      )
    },
    {
      id: 'productDetails',
      header: 'PRODUCT DETAILS',
      minWidth: '260px',
      render: (row) => (
        <div className="font-semibold text-gray-900 text-sm">
          {row.product}
        </div>
      )
    },
    {
      id: 'sku',
      header: 'SKU',
      minWidth: '150px',
      render: (row) => (
        <span className="text-xs font-mono text-gray-500">
          {row.sku}
        </span>
      )
    },
    {
      id: 'supplier',
      header: 'SUPPLIER',
      minWidth: '170px',
      render: (row) => (
        <span className="text-sm text-gray-800">
          {row.supplier}
        </span>
      )
    },
    {
      id: 'currentStock',
      header: 'CURRENT STOCK',
      minWidth: '180px',
      render: (row) => {
        const isCritical = row.status === 'Critical';
        return (
          <div className="flex items-center justify-between gap-3 pr-2">
            <div>
              <div className="text-sm font-semibold text-gray-900">
                {row.currentStock} {row.unit}
              </div>
              <div className="w-16 h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                <div 
                  className={`h-full rounded-full ${isCritical ? 'bg-red-500' : 'bg-amber-500'}`} 
                  style={{ width: `${Math.min(100, Math.max(5, (row.currentStock / row.minStock) * 100))}%` }}
                />
              </div>
            </div>
            <span className="text-xs text-gray-400 font-medium">
              min: {row.minStock}
            </span>
          </div>
        );
      }
    },
    {
      id: 'status',
      header: 'STATUS',
      minWidth: '130px',
      render: (row) => {
        const isCritical = row.status === 'Critical';
        return (
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
            isCritical ? 'bg-rose-50 text-rose-600 border border-rose-200' : 'bg-amber-50 text-amber-600 border border-amber-200'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${isCritical ? 'bg-rose-600' : 'bg-amber-600'}`}></span>
            {row.status}
          </span>
        );
      }
    },
    {
      id: 'daysOfStock',
      header: 'DAYS OF STOCK',
      minWidth: '140px',
      render: (row) => {
        const isCritical = row.status === 'Critical';
        return (
          <span className={`text-sm font-semibold ${isCritical ? 'text-red-600' : 'text-amber-600'}`}>
            {row.daysOfStock}
          </span>
        );
      }
    },
    {
      id: 'actions',
      header: 'ACTIONS',
      minWidth: '90px',
      headerClassName: 'text-center flex justify-center',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleEditThreshold(row)}
          className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          title="Edit Thresholds"
        >
          <EditIcon width={16} height={16} />
        </button>
      )
    }
  ];

  return (
    <div className="w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50 gap-4">
      {/* Header */}
      <div>
        <Title
          title="Stock Alerts"
          des="Monitor low stock levels, adjust order quantities, and request replenishment"
          titleClassName="text-2xl font-bold text-gray-900"
        />
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Low Stock */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">Total Low Stock</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-gray-900">{totalLowStock}</div>
            <div className="text-xs text-gray-400 mt-0.5">All items requiring restock</div>
          </div>
        </div>

        {/* Critical Items */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">Critical Items</span>
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-gray-900">{criticalCount}</div>
            <div className="text-xs text-gray-400 mt-0.5">Immediate action needed</div>
          </div>
        </div>

        {/* Low Stock Items */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">Low Stock Items</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-gray-900">{lowStockCount}</div>
            <div className="text-xs text-gray-400 mt-0.5">Below min threshold</div>
          </div>
        </div>

        {/* Unread Alerts */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">Unread Alerts</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-gray-900">{unreadAlertsCount}</div>
            <div className="text-xs text-gray-400 mt-0.5">Pending notifications</div>
          </div>
        </div>
      </div>

      {/* Tabs and Review & Submit Request Button */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {/* Left Tabs */}
        <div className="inline-flex items-center gap-1.5 p-1 bg-gray-100/90 rounded-2xl">
          <button
            type="button"
            onClick={() => setSelectedMainTab('Inventory Thresholds')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedMainTab === 'Inventory Thresholds'
                ? 'bg-white text-gray-900 shadow-xs'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Inventory Thresholds
          </button>
          <button
            type="button"
            onClick={() => setSelectedMainTab('Notifications')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
              selectedMainTab === 'Notifications'
                ? 'bg-white text-gray-900 shadow-xs'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <span>Notifications</span>
            <span className="w-5 h-5 rounded-full bg-[#00A63E] text-white text-[11px] font-bold flex items-center justify-center">
              3
            </span>
          </button>
        </div>

        {/* Right Action: Send Notification to Store Admin */}
        <button
          type="button"
          onClick={handleOpenNotifyModal}
          className="px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded-xl text-xs font-semibold shadow-2xs flex items-center gap-2 cursor-pointer transition-colors"
        >
          <Send className="w-4 h-4 text-green-600" />
          <span>Review & Submit Request</span>
          {selectedProductIds.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-green-100 text-[#008236] text-[10px] font-bold">
              {selectedProductIds.length}
            </span>
          )}
        </button>
      </div>

      {/* Main Tab Content */}
      {selectedMainTab === 'Inventory Thresholds' ? (
        <>
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Status Pills */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('All Low Stock');
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                  statusFilter === 'All Low Stock'
                    ? 'bg-gray-900 text-white'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span>All Low Stock</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${statusFilter === 'All Low Stock' ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-600'}`}>
                  {totalLowStock}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setStatusFilter('Critical');
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                  statusFilter === 'Critical'
                    ? 'bg-rose-50 text-rose-700 border-2 border-rose-500 font-semibold'
                    : 'bg-white text-rose-600 border border-rose-200 hover:bg-rose-50/50'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                <span>Critical</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-rose-100 text-rose-700">
                  {criticalCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setStatusFilter('Low Stock');
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                  statusFilter === 'Low Stock'
                    ? 'bg-amber-50 text-amber-700 border-2 border-amber-500 font-semibold'
                    : 'bg-white text-amber-600 border border-amber-200 hover:bg-amber-50/50'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>Low Stock</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-100 text-amber-700">
                  {lowStockCount}
                </span>
              </button>
            </div>

            {/* Right Controls: Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search product, SKU or supplier..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-72 pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-xl bg-white outline-none focus:border-green-500 transition-colors"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Table */}
          <div className="w-full bg-white rounded-2xl border border-gray-200 overflow-x-auto shadow-2xs">
            <DataTable
              data={paginatedData}
              columns={columns}
              showPagination={true}
              currentPage={currentPage}
              totalPages={totalPages}
              totalResults={filteredData.length}
              onPageChange={(p) => setCurrentPage(p)}
              rowsPerPage={itemsPerPage}
              emptyMessage="No stock alert items matching criteria."
              maxHeight="550px"
              hideScrollBar={true}
            />
          </div>
        </>
      ) : (
        <div className="w-full bg-white rounded-2xl border border-gray-200 p-4 shadow-2xs">
          <Notifications />
        </div>
      )}

      {/* Modal: Send Notification directly to Store Admin */}
      <Dialog
        isOpen={isNotifyModalOpen}
        onClose={() => !isSendingNotification && setIsNotifyModalOpen(false)}
        title="Send Stock Alert to Store Admin"
        size="md"
        footer={
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              disabled={isSendingNotification}
              onClick={() => setIsNotifyModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={isSendingNotification}
              onClick={handleSubmitNotification}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#00A63E] hover:bg-green-700 rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-2 disabled:opacity-50"
            >
              {isSendingNotification ? (
                <>
                  <svg className="animate-spin h-3.5 w-3.5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Sending Notification...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Notify Store Admin</span>
                </>
              )}
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-start gap-2.5">
            <MessageSquare className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Direct Notification to Store Admin</span>
              <p className="text-blue-700 text-[11px] mt-0.5">
                This will send an immediate alert notification to the Store Admin dashboard for replenishing low stock items.
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Priority Level
            </label>
            <div className="flex gap-2">
              {['Urgent', 'High', 'Normal'].map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setNotificationPriority(p)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    notificationPriority === p
                      ? p === 'Urgent' ? 'bg-red-500 text-white border-red-600' : p === 'High' ? 'bg-amber-500 text-white border-amber-600' : 'bg-green-600 text-white border-green-700'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-gray-700">
                Products to Include ({selectedProductIds.length > 0 ? selectedProductIds.length : 'All Critical Items (10)'})
              </label>
              <span className="text-[11px] text-gray-400">
                {selectedProductIds.length > 0 ? 'Selected items from table' : 'Default: All critical items'}
              </span>
            </div>
            <div className="max-h-40 overflow-y-auto border border-gray-200 rounded-xl p-2 bg-gray-50/50 space-y-1.5">
              {(selectedProductIds.length > 0 
                ? stockData.filter(i => selectedProductIds.includes(i.id))
                : stockData.filter(i => i.status === 'Critical')
              ).map(item => (
                <div key={item.id} className="flex items-center justify-between p-1.5 bg-white rounded-lg border border-gray-100 text-xs">
                  <div>
                    <span className="font-medium text-gray-900">{item.product}</span>
                    <span className="text-[10px] text-gray-400 ml-2 font-mono">{item.sku}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600 font-semibold">{item.currentStock} {item.unit}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${item.status === 'Critical' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Add Note / Instructions for Store Admin (Optional)
            </label>
            <textarea
              rows={3}
              placeholder="e.g. Please approve purchase order today, items are running critical for daily orders..."
              value={notificationNote}
              onChange={(e) => setNotificationNote(e.target.value)}
              className="w-full p-2.5 text-xs border border-gray-300 rounded-xl outline-none focus:border-green-500 transition-colors"
            />
          </div>
        </div>
      </Dialog>

      {/* Edit Thresholds Dialog */}
      <Alertseeting
        isOpen={isAlertModalOpen}
        onClose={() => setIsAlertModalOpen(false)}
        productData={selectedProductForEdit}
        onSave={handleSaveThreshold}
      />
    </div>
  );
};

export default StoreInventoryStockAlerts;

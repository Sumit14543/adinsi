// StoreInventoryStockAlerts.jsx
// Dedicated Stock Alerts view for Store Inventory Manager with direct Store Admin notification flow
import React, { useState, useMemo, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import Alertseeting from './Alertseeting';
import Notifications from './Notifications';
import { 
  EditIcon 
} from '../../../assets/SvgIcons/SvgIcons';
import { 
  TrendingUp,
  AlertTriangle,
  TrendingDown,
  Bell,
  Search, 
  X, 
  ShoppingBag, 
  MessageSquare, 
  Send, 
  Clock, 
  CheckCircle2,
  Eye
} from 'lucide-react';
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
    maxStock: 75,
    status: 'Critical',
    daysOfStock: '0.8 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 7,
    product: 'Maggi 2-Minute Noodles 420g',
    sku: 'MAG-NDL-007',
    supplier: 'Nestle India',
    currentStock: 16,
    unit: 'Pack',
    minStock: 30,
    maxStock: 150,
    status: 'Low Stock',
    daysOfStock: '1.6 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 8,
    product: 'Dabur Honey 500g',
    sku: 'DAB-HNY-008',
    supplier: 'Dabur India',
    currentStock: 3,
    unit: 'Bottle',
    minStock: 15,
    maxStock: 60,
    status: 'Critical',
    daysOfStock: '0.5 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 9,
    product: 'Surf Excel Quick Wash Detergent Powder 1kg',
    sku: 'SRF-DET-009',
    supplier: 'Hindustan Unilever',
    currentStock: 15,
    unit: 'kg',
    minStock: 30,
    maxStock: 120,
    status: 'Low Stock',
    daysOfStock: '1.5 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 10,
    product: 'Colgate Strong Teeth Toothpaste 300g',
    sku: 'COL-PST-010',
    supplier: 'Colgate-Palmolive',
    currentStock: 6,
    unit: 'Gram',
    minStock: 20,
    maxStock: 80,
    status: 'Critical',
    daysOfStock: '0.9 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 11,
    product: 'Dettol Original Liquid Handwash Refill 1500ml',
    sku: 'DET-HND-011',
    supplier: 'Reckitt Benckiser',
    currentStock: 10,
    unit: 'ml',
    minStock: 20,
    maxStock: 90,
    status: 'Low Stock',
    daysOfStock: '1.4 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 12,
    product: 'Tata Salt Vaccum Evaporated Iodised Salt 1kg',
    sku: 'TAT-SLT-012',
    supplier: 'Tata Consumer',
    currentStock: 8,
    unit: 'kg',
    minStock: 35,
    maxStock: 140,
    status: 'Critical',
    daysOfStock: '0.6 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 13,
    product: 'Cadbury Dairy Milk Silk Chocolate 150g',
    sku: 'CAD-DRY-013',
    supplier: 'Mondelez India',
    currentStock: 18,
    unit: 'Gram',
    minStock: 30,
    maxStock: 120,
    status: 'Low Stock',
    daysOfStock: '1.8 days',
    store: 'All Stores / Hubs'
  },
  {
    id: 14,
    product: "Lay's India's Magic Masala Potato Chips 50g",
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
  const [selectedMainTab, setSelectedMainTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('tab') || '').toLowerCase().trim();
      if (q === 'notifications' || q === 'notification') return 'Notifications';
      if (q === 'thresholds' || q === 'inventory-thresholds') return 'Inventory Thresholds';
      const saved = sessionStorage.getItem('store_inventory_stock_alerts_tab');
      if (saved && ['Inventory Thresholds', 'Notifications'].includes(saved)) return saved;
    } catch {}
    return 'Inventory Thresholds';
  });

  useEffect(() => {
    try {
      sessionStorage.setItem('store_inventory_stock_alerts_tab', selectedMainTab);
      const url = new URL(window.location.href);
      if (selectedMainTab === 'Notifications') {
        url.searchParams.set('tab', 'notifications');
      } else {
        url.searchParams.delete('tab');
      }
      window.history.replaceState({ ...window.history.state, usr: { ...window.history.state?.usr, tab: selectedMainTab } }, '', url.pathname + url.search);
    } catch {}
  }, [selectedMainTab]);

  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'Critical', 'Low Stock'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProductIds, setSelectedProductIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get('page'), 10);
      if (p > 0) return p;
      const saved = sessionStorage.getItem('store_stock_alerts_page');
      if (saved && Number(saved) > 0) return Number(saved);
    } catch {}
    return 1;
  });
  const itemsPerPage = 10;

  useEffect(() => {
    try {
      sessionStorage.setItem('store_stock_alerts_page', String(currentPage));
    } catch {}
  }, [currentPage]);

  // Edit Alert Thresholds modal state
  const [selectedProductForEdit, setSelectedProductForEdit] = useState(() => {
    try {
      const saved = sessionStorage.getItem('store_alerts_modal_product');
      if (saved) return JSON.parse(saved);
    } catch {}
    return null;
  });
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('modal') === 'edit-threshold' || !!sessionStorage.getItem('store_alerts_modal_product');
    } catch { return false; }
  });

  useEffect(() => {
    try {
      if (isAlertModalOpen && selectedProductForEdit) {
        sessionStorage.setItem('store_alerts_modal_product', JSON.stringify(selectedProductForEdit));
        const url = new URL(window.location.href);
        url.searchParams.set('modal', 'edit-threshold');
        window.history.replaceState(window.history.state, '', url.pathname + url.search);
      } else {
        sessionStorage.removeItem('store_alerts_modal_product');
        const url = new URL(window.location.href);
        if (url.searchParams.get('modal') === 'edit-threshold') {
          url.searchParams.delete('modal');
          window.history.replaceState(window.history.state, '', url.pathname + url.search);
        }
      }
    } catch {}
  }, [isAlertModalOpen, selectedProductForEdit]);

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

  // Badge list with icons exactly matching mockup image
  const badge = [
    {
      title: 'Total Low Stock',
      value: totalLowStock,
      icon: (
        <div className="p-2.5 bg-blue-100 rounded-xl flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-blue-600" />
        </div>
      ),
      des: 'All items requiring restock',
    },
    {
      title: 'Critical Items',
      value: criticalCount,
      icon: (
        <div className="p-2.5 bg-red-100 rounded-xl flex items-center justify-center">
          <AlertTriangle className="w-5 h-5 text-red-500" />
        </div>
      ),
      des: 'Immediate action needed',
    },
    {
      title: 'Low Stock Items',
      value: lowStockCount,
      icon: (
        <div className="p-2.5 bg-yellow-100 rounded-xl flex items-center justify-center">
          <TrendingDown className="w-5 h-5 text-yellow-600" />
        </div>
      ),
      des: 'Below min threshold',
    },
    {
      title: 'Unread Alerts',
      value: unreadAlertsCount,
      icon: (
        <div className="p-2.5 bg-purple-100 rounded-xl flex items-center justify-center">
          <Bell className="w-5 h-5 text-purple-600" />
        </div>
      ),
      des: 'Pending notifications',
    }
  ];

  const tabs = [
    { title: 'Inventory Thresholds', badge: 0 },
    { title: 'Notifications', badge: 3 }
  ];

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
        if (!matchProduct && !matchSku) return false;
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

  // Checkbox Selection for current page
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

  // Edit Alert Thresholds (Thresholds are view-only, reorder qty is editable)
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
          reorderQty: updatedValues.reorderQty
        };
      }
      return item;
    });
    saveStockData(updated);
    setIsAlertModalOpen(false);
    toast.success(`Alert settings updated for ${updatedValues.product}`);
  };

  // Table Columns matching Central Hub styling
  const columns = [
    {
      header: (
        <div className="flex items-center justify-center pl-2">
          <input
            type="checkbox"
            checked={allCurrentPageSelected}
            onChange={handleToggleSelectAll}
            className="w-4 h-4 rounded border-gray-300 text-[#00A63E] focus:ring-[#00A63E] cursor-pointer"
            title={allCurrentPageSelected ? 'Deselect all on this page' : 'Select all on this page'}
          />
        </div>
      ),
      accessor: 'select',
      minWidth: '50px',
      headerClassName: 'text-center pl-2',
      cellClassName: 'text-center pl-2',
      render: (row) => {
        const isSelected = selectedProductIds.includes(row.id);
        return (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => handleToggleSelectRow(row.id)}
            className="w-4 h-4 rounded border-gray-300 text-[#00A63E] focus:ring-[#00A63E] cursor-pointer"
          />
        );
      }
    },
    {
      header: 'Product Details',
      accessor: 'product',
      minWidth: '180px',
      headerClassName: 'pl-2',
      cellClassName: 'pl-2',
      render: (row) => (
        <span className="text-sm font-inter font-semibold text-gray-900 leading-tight">
          {row.product}
        </span>
      )
    },
    {
      header: 'SKU',
      accessor: 'sku',
      minWidth: '110px',
      headerClassName: 'pl-2',
      cellClassName: 'pl-2',
      render: (row) => (
        <span className="text-sm font-inter leading-5 font-medium text-gray-700">
          {row.sku}
        </span>
      )
    },
    {
      header: 'Current Stock',
      accessor: 'currentStock',
      minWidth: '150px',
      render: (row) => {
        const max = row.maxStock || (row.minStock ? row.minStock * 4 : 100);
        const progress = row.currentStock <= 0 ? 0 : Math.min(100, (row.currentStock / max) * 100);
        const progressColor = row.status === 'Critical' || row.currentStock <= 0 ? 'bg-red-500' : 'bg-amber-500';
        return (
          <div className="flex flex-col gap-1 w-full max-w-[130px]">
            <div className="flex items-center justify-between">
              <span className="text-sm font-inter font-bold text-gray-900">
                {row.currentStock} {row.unit}
              </span>
              <span className="text-xs text-gray-500 font-medium">
                min: {row.minStock}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`${progressColor} h-2 rounded-full transition-all duration-300`}
                style={{ width: `${Math.max(progress, 4)}%` }}
              ></div>
            </div>
          </div>
        );
      }
    },
    {
      header: 'Status',
      accessor: 'status',
      minWidth: '110px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => {
        if (row.status === 'Critical') {
          return (
            <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700 border border-red-200">
              <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-red-600 animate-pulse"></span>
              Critical
            </span>
          );
        }
        return (
          <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-100 text-amber-800 border border-amber-200">
            <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-amber-600"></span>
            Low Stock
          </span>
        );
      }
    },
    {
      header: 'Days of Stock',
      accessor: 'daysOfStock',
      minWidth: '110px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <span className={`text-sm font-inter font-medium leading-5 ${row.status === 'Critical' ? 'text-red-600 font-semibold' : 'text-gray-900'}`}>
          {row.daysOfStock}
        </span>
      )
    },
    {
      header: 'Actions',
      accessor: 'actions',
      minWidth: '70px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleEditThreshold(row)}
          className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
          title="View threshold details"
        >
          <Eye className="w-4 h-4 text-gray-600 hover:text-gray-900" />
        </button>
      )
    }
  ];

  return (
    <div className="w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <Title
          title="Stock Alerts"
          des="Monitor low stock levels, adjust order quantities, and request replenishment"
        />
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {badge.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-4 border border-bordrColor shadow-2xs"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-600 font-medium">{item.title}</span>
              {item.icon}
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-gray-900">{item.value}</span>
            </div>
            <span className="text-xs text-gray-500">{item.des}</span>
          </div>
        ))}
      </div>

      {/* Tabs Row with Review & Submit Request on the Right */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex gap-2 bg-[#E1E2E080] px-3 py-2 rounded-2xl">
          {tabs.map((item, index) => (
            <button
              key={index}
              onClick={() => setSelectedMainTab(item.title)}
              className={`px-3 py-2 relative rounded-xl ${selectedMainTab === item.title ? 'text-dark bg-white shadow-xs' : 'text-[#7E6F67]'} transition-all duration-100 text-sm font-medium cursor-pointer`}
            >
              {item.title}
              {item.badge > 0 && (
                <span className="w-5 h-5 justify-center font-medium items-center text-white text-xs flex absolute -top-1 -right-2 bg-[#00A63E] rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {selectedMainTab === 'Inventory Thresholds' && (
          <button
            type="button"
            onClick={() => {
              if (selectedProductIds.length === 0) {
                toast.info('Please select at least one product to review and notify');
                return;
              }
              handleOpenNotifyModal();
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              selectedProductIds.length > 0
                ? 'bg-[#00A63E] hover:bg-[#008236] text-white shadow-xs'
                : 'bg-white border border-gray-300 text-gray-400 hover:text-gray-600 hover:bg-gray-50'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Review & Submit Request</span>
            {selectedProductIds.length > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white text-[#00A63E]">
                {selectedProductIds.length}
              </span>
            )}
          </button>
        )}
      </div>

      {/* Main Tab Content */}
      {selectedMainTab === 'Inventory Thresholds' ? (
        <div className="mt-4 flex flex-col gap-3 pb-6">
          {/* Filter & Search Bar */}
          <div className="bg-white p-3 rounded-xl border border-gray-200 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            {/* Status Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('all');
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-gray-900 text-white shadow-xs'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>All Low Stock</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${statusFilter === 'all' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-800'}`}>
                  {totalLowStock}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setStatusFilter('Critical');
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                  statusFilter === 'Critical'
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'bg-red-50 text-red-700 hover:bg-red-100'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                <span>Critical</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${statusFilter === 'Critical' ? 'bg-white/20 text-white' : 'bg-red-100 text-red-800'}`}>
                  {criticalCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setStatusFilter('Low Stock');
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                  statusFilter === 'Low Stock'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                <span>Low Stock</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${statusFilter === 'Low Stock' ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-900'}`}>
                  {lowStockCount}
                </span>
              </button>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 grow sm:grow-0">
              <div className="relative min-w-[240px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search product or SKU..."
                  className="w-full text-xs pl-8 pr-7 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00A63E]"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      setCurrentPage(1);
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Table */}
          <DataTable
            data={paginatedData}
            columns={columns}
            showPagination={true}
            currentPage={currentPage}
            totalPages={totalPages}
            totalResults={filteredData.length}
            rowsPerPage={itemsPerPage}
            maxHeight="520px"
            emptyMessage="No low stock products match your filter criteria."
            onPageChange={(page) => setCurrentPage(page)}
          />

          {/* View Alert Thresholds Dialog */}
          <Alertseeting
            isOpen={isAlertModalOpen}
            onClose={() => setIsAlertModalOpen(false)}
            productData={selectedProductForEdit}
            onSave={handleSaveThreshold}
            readOnly={true}
            thresholdsReadOnly={true}
          />
        </div>
      ) : (
        <div className="mt-4 w-full bg-white rounded-xl border border-gray-200 p-4 shadow-2xs">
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
    </div>
  );
};

export default StoreInventoryStockAlerts;

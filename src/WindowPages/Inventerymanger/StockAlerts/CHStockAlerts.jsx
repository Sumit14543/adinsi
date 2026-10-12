// CHStockAlerts.jsx
// Dedicated Stock Alert component for Central Hub Manager / Admin
import React, { useState, useEffect, useMemo } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { AlertIcon, BellIcon2, GrowIcon, LowStockIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons'
import { 
  Search, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  CheckCircle, 
  PackageCheck, 
  Building2, 
  AlertCircle,
  Check,
  Send
} from 'lucide-react'
import { toast } from 'sonner'
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2'
import Alertseeting from '../../SuperAdmin/StockAlerts/Alertseeting'
import AutoGeneratePO from '../../SuperAdmin/StockAlerts/AutoGereatePO'
import Notifications from '../../SuperAdmin/StockAlerts/Notifications'
import { stockAlertInitialData } from '../../SuperAdmin/StockAlerts/stockAlertData'
import { useAuth } from '../../../hooks/useAuth'
import { useLocation } from 'react-router-dom'

const CHStockAlerts = ({ embedded = false }) => {
  const { user } = useAuth()
  const location = useLocation()
  const normalizedRole = String(user?.user_type || '').toUpperCase()
  const isCHAdminOrManager = [
    'INVENTORY_MANAGER',
    'IM',
    'HUB_INVENTORY_MANAGER',
    'CENTRAL_HUB_INVENTORY_MANAGER',
    'OPERATIONS_MANAGER',
    'CENTRAL_HUB_ADMIN',
    'CHA',
    'CENTRAL_HUB_MANAGER'
  ].includes(normalizedRole) || normalizedRole.includes('INVENTORY') || normalizedRole.includes('OPERATIONS') || normalizedRole.includes('HUB')

  const [selectedTab, setSelectedTab] = useState('Inventory Thresholds')
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [inventoryData, setInventoryData] = useState([])
  const [isAlertDialogOpen, setIsAlertDialogOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isPODialogOpen, setIsPODialogOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStore, setSelectedStore] = useState('All')
  const [statusFilter, setStatusFilter] = useState('all') // 'all', 'Critical', 'Low Stock', 'alerts'
  const rowsPerPage = 10

  // Restock Cart: Map of { [id]: { ...product, orderQty: number } }
  const [restockCart, setRestockCart] = useState({})
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)
  const [requestNotes, setRequestNotes] = useState('')
  const [requestPriority, setRequestPriority] = useState('High')
  const [submittedRequest, setSubmittedRequest] = useState(null)

  useEffect(() => {
    setInventoryData(stockAlertInitialData)
    const timer = setTimeout(() => {
      setIsLoading(false)
      if (
        location.state?.action === 'raise_restock' || 
        location.state?.openRestock || 
        location.state?.action === 'send_restock_notification' || 
        location.state?.action === 'notify_hub_admin'
      ) {
        // Pre-select critical/low stock items if cart is empty
        const lowItems = stockAlertInitialData.filter(i => i.status === 'Critical' || i.status === 'Low Stock').slice(0, 5)
        const cart = {}
        lowItems.forEach(item => {
          cart[item.id] = { ...item, orderQty: parseInt(item.reorderQty) || 20 }
        })
        setRestockCart(cart)
        setIsReviewModalOpen(true)
      }
    }, 250)
    return () => clearTimeout(timer)
  }, [location.state])

  // Unique stores / hubs
  const storeOptions = useMemo(() => {
    const stores = Array.from(new Set(inventoryData.map(item => item.store).filter(Boolean)))
    return ['All', ...stores]
  }, [inventoryData])

  // Live counts strictly for low in stock items
  const counts = useMemo(() => {
    const lowStockItems = inventoryData.filter(
      item => item.status === 'Critical' || item.status === 'Low Stock' || item.stockLevel <= item.minStock
    )
    const critical = lowStockItems.filter(item => item.status === 'Critical').length
    const lowStock = lowStockItems.filter(item => item.status === 'Low Stock').length
    const alerts = lowStockItems.filter(item => item.alerts).length
    return {
      all: lowStockItems.length,
      critical,
      lowStock,
      alerts
    }
  }, [inventoryData])

  // Filtered dataset: STRICTLY products that are currently low in stock
  const filteredData = useMemo(() => {
    return inventoryData.filter(item => {
      // Must be low in stock
      const isLowStock = item.status === 'Critical' || item.status === 'Low Stock' || item.stockLevel <= item.minStock
      if (!isLowStock) return false

      if (statusFilter === 'Critical' && item.status !== 'Critical') return false
      if (statusFilter === 'Low Stock' && item.status !== 'Low Stock') return false
      if (statusFilter === 'alerts' && !item.alerts) return false

      if (selectedStore !== 'All' && item.store !== selectedStore) return false

      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase()
        const matchProduct = item.product?.toLowerCase().includes(term)
        const matchSku = item.sku?.toLowerCase().includes(term)
        const matchSupplier = item.supplier?.toLowerCase().includes(term)
        const matchStore = item.store?.toLowerCase().includes(term)
        if (!matchProduct && !matchSku && !matchSupplier && !matchStore) return false
      }

      return true
    })
  }, [inventoryData, statusFilter, selectedStore, searchTerm])

  // Cart calculations
  const cartItemsList = useMemo(() => Object.values(restockCart), [restockCart])
  const cartCount = cartItemsList.length
  const totalUnits = useMemo(() => {
    return cartItemsList.reduce((sum, item) => sum + (Number(item.orderQty) || 0), 0)
  }, [cartItemsList])

  const uniqueSuppliers = useMemo(() => {
    const suppliers = Array.from(new Set(cartItemsList.map(item => item.supplier || 'Unassigned Supplier')))
    return suppliers
  }, [cartItemsList])

  // Helpers to add, remove, and adjust order quantities
  const getDefaultReorderQty = (item) => {
    const parsed = parseInt(item.reorderQty)
    if (!isNaN(parsed) && parsed > 0) return parsed
    const diff = (item.minStock || 10) * 2 - (item.stockLevel || 0)
    return Math.max(diff, 10)
  }

  const handleRestockClick = (item) => {
    if (!restockCart[item.id]) {
      const defaultQty = getDefaultReorderQty(item)
      setRestockCart(prev => ({
        ...prev,
        [item.id]: {
          ...item,
          orderQty: defaultQty
        }
      }))
    }
    setIsReviewModalOpen(true)
  }

  const handleAddProductToRestock = (item) => {
    const defaultQty = getDefaultReorderQty(item)
    setRestockCart(prev => ({
      ...prev,
      [item.id]: {
        ...item,
        orderQty: defaultQty
      }
    }))
    toast.success(`Added ${item.product} (${defaultQty} ${item.stockUnit}) to restocking list`, { duration: 2000 })
  }

  const handleRemoveProductFromRestock = (itemId) => {
    const item = restockCart[itemId]
    setRestockCart(prev => {
      const next = { ...prev }
      delete next[itemId]
      return next
    })
    if (item) {
      toast.info(`Removed ${item.product} from restocking list`, { duration: 1500 })
    }
  }

  const handleSetQty = (itemId, val) => {
    const num = Math.max(parseInt(val) || 0, 1)
    setRestockCart(prev => {
      if (!prev[itemId]) return prev
      return {
        ...prev,
        [itemId]: {
          ...prev[itemId],
          orderQty: num
        }
      }
    })
  }

  const handleAdjustQty = (itemId, delta) => {
    setRestockCart(prev => {
      if (!prev[itemId]) return prev
      const current = Number(prev[itemId].orderQty) || 1
      const updated = Math.max(current + delta, 1)
      return {
        ...prev,
        [itemId]: {
          ...prev[itemId],
          orderQty: updated
        }
      }
    })
  }

  // Toggle select all on current page
  const currentPageData = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage
    return filteredData.slice(startIndex, startIndex + rowsPerPage)
  }, [filteredData, currentPage, rowsPerPage])

  const isAllCurrentPageSelected = useMemo(() => {
    if (currentPageData.length === 0) return false
    return currentPageData.every(item => Boolean(restockCart[item.id]))
  }, [currentPageData, restockCart])

  const handleToggleSelectAll = () => {
    if (isAllCurrentPageSelected) {
      // Deselect all on current page
      setRestockCart(prev => {
        const next = { ...prev }
        currentPageData.forEach(item => {
          delete next[item.id]
        })
        return next
      })
      toast.info('Removed page items from restocking list', { duration: 1500 })
    } else {
      // Select all on current page
      setRestockCart(prev => {
        const next = { ...prev }
        currentPageData.forEach(item => {
          if (!next[item.id]) {
            next[item.id] = {
              ...item,
              orderQty: getDefaultReorderQty(item)
            }
          }
        })
        return next
      })
      toast.success(`Selected all ${currentPageData.length} items on this page for restocking`, { duration: 2000 })
    }
  }

  // Submit Restocking Request to Super Admin
  const handleSubmitRestockRequest = () => {
    if (cartCount === 0) {
      toast.error('Please select at least one product to restock')
      return
    }

    const requestId = `RR-${Date.now().toString().slice(-6)}`
    const requestDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    const requestTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

    const newRequest = {
      id: requestId,
      requestedBy: user?.name || 'Central Hub Manager',
      userRole: normalizedRole || 'CENTRAL_HUB_MANAGER',
      hubStore: selectedStore !== 'All' ? selectedStore : 'Central Hub',
      createdAt: new Date().toISOString(),
      displayDate: `${requestDate} at ${requestTime}`,
      items: cartItemsList,
      totalItems: cartCount,
      totalUnits: totalUnits,
      suppliers: uniqueSuppliers,
      priority: requestPriority,
      notes: requestNotes || 'Stock alert triggered replenishment',
      status: 'Pending Super Admin Approval'
    }

    // Automatically segregate products by supplier and generate individual POs
    const supplierGroups = {};
    cartItemsList.forEach(item => {
      const supplierName = item.supplier || 'Fresh Farms Pvt Ltd';
      if (!supplierGroups[supplierName]) supplierGroups[supplierName] = [];
      supplierGroups[supplierName].push(item);
    });

    const newPOs = Object.entries(supplierGroups).map(([sup, items], idx) => {
      const poNum = `PO-${Date.now().toString().slice(-4)}${idx + 1}`;
      const grnNum = `GRN-${Date.now().toString().slice(-4)}${idx + 1}`;
      const total = items.reduce((sum, i) => sum + ((i.orderQty || 10) * (i.unitPrice || 60)), 0);
      return {
        id: Date.now() + idx,
        store: selectedStore !== 'All' ? selectedStore : 'Koramangala Store',
        poNumber: poNum,
        grnNumber: grnNum,
        supplier: sup,
        items: items.map(i => i.product),
        itemsCount: items.length,
        totalAmount: total,
        status: 'pending',
        createdDate: new Date().toISOString().split('T')[0],
        expectedDelivery: new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0],
        sourceRequest: requestId,
        itemsList: items.map((it, iIdx) => ({
          name: it.product,
          sku: it.sku || `SKU-${iIdx + 1}`,
          orderedQty: it.orderQty,
          receivedQty: 0,
          unit: it.stockUnit || 'pcs',
          price: it.unitPrice || 60
        }))
      };
    });

    try {
      const existing = JSON.parse(localStorage.getItem('restocking_requests') || '[]');
      localStorage.setItem('restocking_requests', JSON.stringify([newRequest, ...existing]));

      const existingPOs = JSON.parse(localStorage.getItem('generated_purchase_orders') || '[]');
      localStorage.setItem('generated_purchase_orders', JSON.stringify([...newPOs, ...existingPOs]));
    } catch (e) {
      console.error('Error saving restocking request and generated POs', e);
    }

    setIsReviewModalOpen(false);
    setSubmittedRequest(newRequest);
    setRestockCart({});
    setRequestNotes('');
    toast.success(`Restocking Request ${requestId} submitted! Generated ${newPOs.length} supplier POs.`, { duration: 4500 });
  }

  const toggleAlert = (productId) => {
    setInventoryData(prevData =>
      prevData.map(item => {
        if (item.id === productId) {
          const nextVal = !item.alerts
          toast.success(`Alerts ${nextVal ? 'enabled' : 'disabled'} for ${item.product}`, { duration: 2000 })
          return { ...item, alerts: nextVal }
        }
        return item
      })
    )
  }

  const openAlertSettings = (product) => {
    setSelectedProduct(product)
    setIsAlertDialogOpen(true)
  }

  const closeAlertSettings = () => {
    setIsAlertDialogOpen(false)
    setSelectedProduct(null)
  }

  const handleSaveAlertSettings = (updatedProduct) => {
    setInventoryData(prevData =>
      prevData.map(item =>
        item.id === updatedProduct.id
          ? {
              ...item,
              minStock: updatedProduct.minThreshold,
              maxStock: updatedProduct.maxThreshold,
              reorderQty: `${updatedProduct.reorderQty} ${updatedProduct.unit}`,
              minMax: `${updatedProduct.minThreshold} / ${updatedProduct.maxThreshold} ${updatedProduct.unit}`,
              alerts: updatedProduct.alerts,
              status: updatedProduct.minThreshold > item.stockLevel
                ? (item.stockLevel <= updatedProduct.minThreshold * 0.3 ? 'Critical' : 'Low Stock')
                : 'Optimal'
            }
          : item
      )
    )
    toast.success(`Alert settings updated for ${updatedProduct.product}`)
    closeAlertSettings()
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Critical':
        return (
          <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700 border border-red-200">
            <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-red-600 animate-pulse"></span>
            Critical
          </span>
        )
      case 'Low Stock':
        return (
          <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-100 text-amber-800 border border-amber-200">
            <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-amber-600"></span>
            Low Stock
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
            {status}
          </span>
        )
    }
  }

  const getProgressColor = (current, min, status) => {
    if (status === 'Critical' || current <= 0) return 'bg-red-500'
    return 'bg-amber-500'
  }

  const calculateProgress = (current, max) => {
    if (current <= 0) return 0
    if (current >= max) return 100
    return (current / max) * 100
  }

  // Table columns definition
  const columns = [
    {
      header: (
        <div className="flex items-center justify-center pl-2">
          <input
            type="checkbox"
            checked={isAllCurrentPageSelected}
            onChange={handleToggleSelectAll}
            className="w-4 h-4 rounded border-gray-300 text-[#00A63E] focus:ring-[#00A63E] cursor-pointer"
            title={isAllCurrentPageSelected ? 'Deselect all on this page' : 'Select all on this page'}
          />
        </div>
      ),
      accessor: 'select',
      minWidth: '50px',
      headerClassName: 'text-center pl-2',
      cellClassName: 'text-center pl-2',
      render: (row) => {
        const isSelected = Boolean(restockCart[row.id])
        return (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => {
              if (isSelected) {
                handleRemoveProductFromRestock(row.id)
              } else {
                handleAddProductToRestock(row)
              }
            }}
            className="w-4 h-4 rounded border-gray-300 text-[#00A63E] focus:ring-[#00A63E] cursor-pointer"
          />
        )
      }
    },
    ...(!embedded && !isCHAdminOrManager ? [{
      header: 'Store',
      accessor: 'store',
      minWidth: '150px',
      headerClassName: 'pl-2',
      cellClassName: 'pl-2',
      render: (row) => (
        <span className="text-sm font-inter leading-5 font-medium text-gray-900">{row.store}</span>
      )
    }] : []),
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
      header: 'Supplier',
      accessor: 'supplier',
      minWidth: '170px',
      headerClassName: 'pl-2',
      cellClassName: 'pl-2',
      render: (row) => (
        <span className="text-sm font-inter leading-5 font-medium text-gray-900">
          {row.supplier || 'Unassigned'}
        </span>
      )
    },
    {
      header: 'Current Stock',
      accessor: 'stockLevel',
      minWidth: '150px',
      render: (row) => {
        const progress = calculateProgress(row.stockLevel, row.maxStock)
        const progressColor = getProgressColor(row.stockLevel, row.minStock, row.status)
        return (
          <div className="flex flex-col gap-1 w-full max-w-[130px]">
            <div className="flex items-center justify-between">
              <span className="text-sm font-inter font-bold text-gray-900">
                {row.stockLevel} {row.stockUnit}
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
        )
      }
    },
    {
      header: 'Status',
      accessor: 'status',
      minWidth: '110px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => getStatusBadge(row.status)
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
    ...(!isCHAdminOrManager ? [{
      header: 'Restock',
      accessor: 'restock',
      minWidth: '120px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleRestockClick(row)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white border border-[#00A63E] text-[#00A63E] hover:bg-[#00A63E] hover:text-white transition-all shadow-2xs cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" />
          Restock
        </button>
      )
    }] : []),
    {
      header: 'Actions',
      accessor: 'actions',
      minWidth: '70px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <button
          onClick={() => openAlertSettings(row)}
          className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
          title="Edit threshold settings"
        >
          <EditIcon width={16} height={16} fill="#374151" />
        </button>
      )
    }
  ]

  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1

  const badge = [
    {
      title: 'Total Low Stock',
      value: counts.all,
      icon: (
        <div className="p-2 bg-blue-100 rounded-lg">
          <GrowIcon width={20} height={20} stroke="#2563EB" />
        </div>
      ),
      des: 'All items requiring restock',
    },
    {
      title: 'Critical Items',
      value: counts.critical,
      icon: (
        <div className="p-2 bg-red-100 rounded-lg">
          <AlertIcon width={20} height={20} stroke="#DC2626" />
        </div>
      ),
      des: 'Immediate action needed',
    },
    {
      title: 'Low Stock Items',
      value: counts.lowStock,
      icon: (
        <div className="p-2 bg-yellow-100 rounded-lg">
          <LowStockIcon width={20} height={20} stroke="#CA8A04" />
        </div>
      ),
      des: 'Below min threshold',
    },
    {
      title: 'Unread Alerts',
      value: counts.alerts,
      icon: (
        <div className="p-2 bg-purple-100 rounded-lg">
          <BellIcon2 width={20} height={20} stroke="#9333EA" />
        </div>
      ),
      des: 'Pending notifications',
    }
  ]

  const tabs = [
    { title: 'Inventory Thresholds', badge: 0 },
    { title: 'Notifications', badge: 3 }
  ]

  if (isLoading) {
    return <Skeleton2 />
  }

  return (
    <div className={embedded ? 'w-full max-w-full' : 'w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50'}>
      {/* Header */}
      {!embedded && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
          <Title
            title={'Stock Alerts'}
            des={'Monitor low stock levels, adjust order quantities, and request replenishment'}
          />
        </div>
      )}

      {/* Status Cards */}
      {!embedded && (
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
      )}

      {/* Tabs Row with Review & Request button on the right */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex gap-2 bg-[#E1E2E080] px-3 py-2 rounded-2xl">
          {tabs.map((item, index) => (
            <button
              key={index}
              onClick={() => setSelectedTab(item.title)}
              className={`px-3 py-2 relative rounded-xl ${selectedTab === item.title ? 'text-dark bg-white shadow-xs' : 'text-[#7E6F67]'} transition-all duration-100 text-sm font-medium cursor-pointer`}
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

        <button
          type="button"
          onClick={() => {
            if (cartCount === 0) {
              toast.info('Please select at least one product for restock')
              return
            }
            setIsReviewModalOpen(true)
          }}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            cartCount > 0
              ? 'bg-[#00A63E] hover:bg-[#008236] text-white shadow-xs'
              : 'bg-white border border-gray-300 text-gray-400 hover:text-gray-600 hover:bg-gray-50'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Review & Submit Request</span>
          {cartCount > 0 && (
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white text-[#00A63E]">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {selectedTab === 'Inventory Thresholds' ? (
        <div className="mt-4 flex flex-col gap-3 pb-6">
          {/* Filter & Search Bar */}
          <div className="bg-white p-3 rounded-xl border border-gray-200 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            {/* Status Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('all')
                  setCurrentPage(1)
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-gray-900 text-white shadow-xs'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>All Low Stock</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${statusFilter === 'all' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-800'}`}>
                  {counts.all}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setStatusFilter('Critical')
                  setCurrentPage(1)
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
                  {counts.critical}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setStatusFilter('Low Stock')
                  setCurrentPage(1)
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
                  {counts.lowStock}
                </span>
              </button>
            </div>

            {/* Search & Store Select */}
            <div className="flex items-center gap-2 grow sm:grow-0">
              {!embedded && storeOptions.length > 2 && (
                <select
                  value={selectedStore}
                  onChange={(e) => {
                    setSelectedStore(e.target.value)
                    setCurrentPage(1)
                  }}
                  className="text-xs px-2.5 py-1.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#00A63E] cursor-pointer"
                >
                  {storeOptions.map(st => (
                    <option key={st} value={st}>
                      {st === 'All' ? 'All Stores / Hubs' : st}
                    </option>
                  ))}
                </select>
              )}

              <div className="relative min-w-[240px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value)
                    setCurrentPage(1)
                  }}
                  placeholder="Search product, SKU or supplier..."
                  className="w-full text-xs pl-8 pr-7 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00A63E]"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('')
                      setCurrentPage(1)
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Table */}
          <DataTable
            data={currentPageData}
            columns={columns}
            showPagination={true}
            currentPage={currentPage}
            totalPages={totalPages}
            totalResults={filteredData.length}
            rowsPerPage={rowsPerPage}
            maxHeight="520px"
            emptyMessage="No low stock products match your filter criteria."
            onPageChange={(page) => setCurrentPage(page)}
          />

          <Alertseeting
            isOpen={isAlertDialogOpen}
            onClose={closeAlertSettings}
            productData={selectedProduct}
            onSave={handleSaveAlertSettings}
          />
        </div>
      ) : (
        <Notifications />
      )}


      {/* Review & Submit Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-2xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-gray-100">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-gray-900 font-inter">
                    Review Restocking Request
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-[#00A63E] border border-green-200">
                    {cartCount} Items
                  </span>
                </div>
                <p className="text-xs text-gray-500 font-inter mt-0.5">
                  Confirm order quantities before submitting request to Super Admin
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsReviewModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer p-1.5 bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              {/* Items Table */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                <div className="overflow-x-auto max-h-[300px]">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-[#F8FAFC] border-b border-gray-200 sticky top-0 z-10">
                      <tr>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4A5565] uppercase tracking-wider">#</th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4A5565] uppercase tracking-wider">Product & SKU</th>
                        <th className="px-4 py-3 text-xs font-semibold text-[#4A5565] uppercase tracking-wider">Supplier</th>
                        <th className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] uppercase tracking-wider">Current / Min</th>
                        <th className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] uppercase tracking-wider min-w-[150px]">Order Qty</th>
                        <th className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                      {cartItemsList.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-gray-50/70 transition-colors">
                          <td className="px-4 py-3 text-xs font-semibold text-gray-500 whitespace-nowrap">
                            #{idx + 1}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-col">
                              <span className="font-semibold text-gray-900 text-xs sm:text-sm">{item.product}</span>
                              <span className="text-[11px] font-mono text-gray-500">SKU: {item.sku}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className="text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full inline-block">
                              {item.supplier || 'Unassigned'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center whitespace-nowrap">
                            <span className="text-xs font-bold text-red-600">{item.stockLevel}</span>
                            <span className="text-xs text-gray-400"> / {item.minStock} {item.stockUnit}</span>
                          </td>
                          <td className="px-4 py-3 text-center whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-xl px-2 py-1">
                              <button
                                type="button"
                                onClick={() => handleAdjustQty(item.id, -5)}
                                className="w-5 h-5 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-bold transition cursor-pointer"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                min="1"
                                value={item.orderQty}
                                onChange={(e) => handleSetQty(item.id, e.target.value)}
                                className="w-12 text-center font-bold text-xs text-gray-900 bg-white border border-gray-200 rounded py-0.5 px-1 focus:outline-none focus:ring-1 focus:ring-[#00A63E]"
                              />
                              <span className="text-[11px] text-gray-500 font-medium">{item.stockUnit}</span>
                              <button
                                type="button"
                                onClick={() => handleAdjustQty(item.id, 5)}
                                className="w-5 h-5 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-bold transition cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => handleRemoveProductFromRestock(item.id)}
                              className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-[#F9FAFB] border border-gray-200 rounded-2xl p-4">
                <span className="text-xs font-bold text-gray-900 uppercase tracking-wider block border-b border-gray-200 pb-2 mb-2">
                  Request Summary
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-gray-500 block text-[11px]">Total Products</span>
                    <span className="font-bold text-gray-900 text-sm">{cartCount} items</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-[11px]">Total Restock Units</span>
                    <span className="font-bold text-[#00A63E] text-sm">{totalUnits} units</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-[11px]">Destination</span>
                    <span className="font-semibold text-gray-800 text-sm truncate block">{selectedStore !== 'All' ? selectedStore : 'Central Hub'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 border-t border-gray-100 flex items-center justify-between bg-gray-50">
              <button
                type="button"
                onClick={() => setIsReviewModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Back to Alert List
              </button>

              <button
                type="button"
                onClick={handleSubmitRestockRequest}
                className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#00A63E] hover:bg-[#008236] shadow-md flex items-center gap-2 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Order / Submit Request</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submission Success Confirmation Modal */}
      {submittedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-2xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 text-center animate-in zoom-in-95 duration-200">
            <div className="w-14 h-14 bg-green-100 text-[#00A63E] rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>

            <h3 className="text-lg font-bold text-gray-900 font-inter">
              Restocking Request Submitted!
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Request ID: <span className="font-mono font-bold text-[#00A63E]">{submittedRequest.id}</span>
            </p>

            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 my-4 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Status:</span>
                <span className="font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full text-[11px]">
                  Pending Super Admin Approval
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Items Ordered:</span>
                <span className="font-bold text-gray-900">{submittedRequest.totalItems} products ({submittedRequest.totalUnits} units)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Suppliers Segregated:</span>
                <span className="font-bold text-blue-600">{submittedRequest.suppliers.length} Suppliers</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Requested By:</span>
                <span className="font-medium text-gray-800">{submittedRequest.requestedBy}</span>
              </div>
            </div>

            <p className="text-[11px] text-gray-400 mb-5">
              The request has been saved and forwarded to Super Admin. Respective POs will be generated upon approval.
            </p>

            <button
              type="button"
              onClick={() => setSubmittedRequest(null)}
              className="w-full py-2.5 bg-[#00A63E] hover:bg-[#008236] text-white font-semibold rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer"
            >
              Done / Return to Stock Alerts
            </button>
          </div>
        </div>
      )}

      <AutoGeneratePO
        isOpen={isPODialogOpen}
        onClose={() => setIsPODialogOpen(false)}
      />
    </div>
  )
}

export default CHStockAlerts

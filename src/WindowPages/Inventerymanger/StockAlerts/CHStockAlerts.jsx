// CHStockAlerts.jsx
// Dedicated Stock Alert component for Central Hub Manager / Admin
import React, { useState, useEffect, useMemo } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { AlertIcon, BellIcon2, GrowIcon, LowStockIcon, EditIcon, DoubleCheckIcon } from '../../../assets/SvgIcons/SvgIcons'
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
  Send,
  Eye,
  Clock,
  Filter,
  CheckCircle2,
  XCircle,
  FileText
} from 'lucide-react'
import { toast } from 'sonner'
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2'
import Alertseeting from '../../SuperAdmin/StockAlerts/Alertseeting'
import AutoGeneratePO from '../../SuperAdmin/StockAlerts/AutoGereatePO'
import Notifications from '../../SuperAdmin/StockAlerts/Notifications'
import { stockAlertInitialData } from '../../SuperAdmin/StockAlerts/stockAlertData'
import { getStoredRestockRequests, saveRestockRequest, updateRestockRequestStatus, updateRestockRequest } from '../../SuperAdmin/StockAlerts/restockRequestsHelper'
import Dialog from '../../../components/DeshBoardComponents/common/Dialog'
import { useAuth } from '../../../hooks/useAuth'
import { useLocation, useNavigate } from 'react-router-dom'

const CHStockAlerts = ({ embedded = false }) => {
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  let storedUserType = ''
  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}')
    storedUserType = u?.user_type || u?.role || ''
  } catch (e) {}
  const normalizedRole = String(user?.user_type || user?.role || user?.role_name || storedUserType || localStorage.getItem('role') || localStorage.getItem('userRole') || '').toUpperCase()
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

  // Only Central Hub Admin (not CH-Inventory Manager) collects restock requests
  const isCentralHubAdmin = [
    'OPERATIONS_MANAGER',
    'CENTRAL_HUB_ADMIN',
    'CHA',
    'CENTRAL_HUB_MANAGER'
  ].includes(normalizedRole) && !normalizedRole.includes('INVENTORY')

  // Strictly for Central Hub Inventory Manager role only (no other roles)
  const isCHInventoryManager = [
    'INVENTORY_MANAGER',
    'IM',
    'HUB_INVENTORY_MANAGER',
    'CENTRAL_HUB_INVENTORY_MANAGER',
    'CH_INVENTORY_MANAGER'
  ].includes(normalizedRole) || (
    normalizedRole.includes('INVENTORY') &&
    !normalizedRole.includes('STORE') &&
    !isCentralHubAdmin &&
    !['SUPER_ADMIN', 'SA', 'ADMIN', 'STORE_ADMIN', 'OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA'].includes(normalizedRole)
  )

  const [selectedTab, setSelectedTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('tab') || '').toLowerCase().trim();
      if (q === 'restock' || q === 'restock-requests' || q === 'restock_requests') return 'Restock Requests';
      if (q === 'notifications' || q === 'notification') return 'Notifications';
      if (q === 'thresholds' || q === 'inventory-thresholds') return 'Inventory Thresholds';
      const saved = sessionStorage.getItem('ch_stock_alerts_tab');
      if (saved && ['Inventory Thresholds', 'Restock Requests', 'Notifications'].includes(saved)) return saved;
    } catch {}
    return 'Inventory Thresholds';
  });

  useEffect(() => {
    try {
      sessionStorage.setItem('ch_stock_alerts_tab', selectedTab);
      if (!embedded) {
        const url = new URL(window.location.href);
        if (selectedTab !== 'Inventory Thresholds') {
          const slug = selectedTab === 'Restock Requests' ? 'restock-requests' : 'notifications';
          url.searchParams.set('tab', slug);
        } else {
          url.searchParams.delete('tab');
        }
        window.history.replaceState(window.history.state, '', url.pathname + url.search);
      }
    } catch {}
  }, [selectedTab, embedded]);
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

  // Restock Requests collected from Central Hub Inventory Manager
  const [restockRequestsList, setRestockRequestsList] = useState(() => getStoredRestockRequests())
  const [requestSearchTerm, setRequestSearchTerm] = useState('')
  const [requestStatusFilter, setRequestStatusFilter] = useState('All')
  const [requestPriorityFilter, setRequestPriorityFilter] = useState('All')
  const [selectedRequestDetails, setSelectedRequestDetails] = useState(null)
  const [requestsPage, setRequestsPage] = useState(1)
  const [pickedStockOrderItems, setPickedStockOrderItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('central_hub_stock_orders_picked') || '{}')
    } catch {
      return {}
    }
  })

  const handleTogglePick = (itemKey, orderKey) => {
    const current = pickedStockOrderItems[orderKey] || []
    const isPicked = current.includes(itemKey)
    const updated = isPicked
      ? current.filter(s => s !== itemKey)
      : [...current, itemKey]
    const newMap = { ...pickedStockOrderItems, [orderKey]: updated }
    setPickedStockOrderItems(newMap)
    try {
      localStorage.setItem('central_hub_stock_orders_picked', JSON.stringify(newMap))
    } catch {}
  }

  const handleToggleAllPick = (orderItems, orderKey) => {
    const current = pickedStockOrderItems[orderKey] || []
    const allKeys = orderItems.map((item, idx) => item.sku || `${item.product}-${idx}`)
    const allPicked = allKeys.length > 0 && allKeys.every(k => current.includes(k))
    const updated = allPicked ? [] : allKeys
    const newMap = { ...pickedStockOrderItems, [orderKey]: updated }
    setPickedStockOrderItems(newMap)
    try {
      localStorage.setItem('central_hub_stock_orders_picked', JSON.stringify(newMap))
    } catch {}
  }

  useEffect(() => {
    const refreshRequests = () => {
      setRestockRequestsList(getStoredRestockRequests())
    }
    window.addEventListener('storage', refreshRequests)
    window.addEventListener('focus', refreshRequests)
    return () => {
      window.removeEventListener('storage', refreshRequests)
      window.removeEventListener('focus', refreshRequests)
    }
  }, [])

  const pendingRequestsCount = useMemo(() => {
    return restockRequestsList.filter(r => {
      const st = String(r.status || '').toLowerCase()
      return st.includes('pending')
    }).length
  }, [restockRequestsList])

  const filteredRestockRequests = useMemo(() => {
    return restockRequestsList.filter(req => {
      if (requestStatusFilter !== 'All') {
        const st = String(req.status || '').toLowerCase()
        if (requestStatusFilter === 'Pending' && !st.includes('pending')) return false
        if (requestStatusFilter === 'Approved' && !st.includes('approved')) return false
        if (requestStatusFilter === 'Rejected' && !st.includes('rejected')) return false
      }
      if (requestPriorityFilter !== 'All') {
        if (req.priority?.toLowerCase() !== requestPriorityFilter.toLowerCase()) return false
      }
      if (requestSearchTerm.trim()) {
        const term = requestSearchTerm.toLowerCase()
        const matchId = req.id?.toLowerCase().includes(term)
        const matchBy = req.requestedBy?.toLowerCase().includes(term)
        const matchHub = req.hubStore?.toLowerCase().includes(term)
        const matchItems = req.items?.some(i => i.product?.toLowerCase().includes(term) || i.sku?.toLowerCase().includes(term))
        if (!matchId && !matchBy && !matchHub && !matchItems) return false
      }
      return true
    })
  }, [restockRequestsList, requestStatusFilter, requestPriorityFilter, requestSearchTerm])

  const requestsPerPage = 10
  const totalRequestsPages = Math.ceil(filteredRestockRequests.length / requestsPerPage) || 1
  const currentRequestsPageData = useMemo(() => {
    const start = (requestsPage - 1) * requestsPerPage
    return filteredRestockRequests.slice(start, start + requestsPerPage)
  }, [filteredRestockRequests, requestsPage])

  const handleQuickApproveRequest = (requestId) => {
    updateRestockRequestStatus(requestId, 'Approved', 'Approved directly by Central Hub Admin.')
    setRestockRequestsList(getStoredRestockRequests())
    toast.success(`Request ${requestId} approved successfully!`)
  }

  const handleApproveInModal = (requestId) => {
    updateRestockRequestStatus(requestId, 'Approved', 'Approved by Central Hub Admin.')
    setRestockRequestsList(getStoredRestockRequests())
    if (selectedRequestDetails && selectedRequestDetails.id === requestId) {
      setSelectedRequestDetails(prev => ({ ...prev, status: 'Approved' }))
    }
    toast.success(`Request ${requestId} approved successfully!`)
  }

  const handleRejectInModal = (requestId) => {
    updateRestockRequestStatus(requestId, 'Rejected', 'Rejected by Central Hub Admin.')
    setRestockRequestsList(getStoredRestockRequests())
    if (selectedRequestDetails && selectedRequestDetails.id === requestId) {
      setSelectedRequestDetails(prev => ({ ...prev, status: 'Rejected' }))
    }
    toast.error(`Request ${requestId} has been rejected.`)
  }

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

  const isAllCurrentRequestsPageSelected = useMemo(() => {
    if (!currentRequestsPageData || currentRequestsPageData.length === 0) return false
    return currentRequestsPageData.every(item => Boolean(restockCart[item.id]))
  }, [currentRequestsPageData, restockCart])

  const handleToggleSelectAllRequests = () => {
    if (isAllCurrentRequestsPageSelected) {
      setRestockCart(prev => {
        const next = { ...prev }
        currentRequestsPageData.forEach(item => {
          delete next[item.id]
        })
        return next
      })
      toast.info('Removed request items from restocking list', { duration: 1500 })
    } else {
      setRestockCart(prev => {
        const next = { ...prev }
        currentRequestsPageData.forEach(item => {
          if (!next[item.id]) {
            next[item.id] = {
              ...item,
              orderQty: getDefaultReorderQty(item)
            }
          }
        })
        return next
      })
      toast.success(`Selected all ${currentRequestsPageData.length} items on this page for restocking`, { duration: 2000 })
    }
  }

  // Submit Restocking Request to Super Admin
  const handleSubmitRestockRequest = () => {
    if (cartCount === 0) {
      toast.error('Please select at least one product to restock')
      return
    }

    if (!requestNotes.trim()) {
      toast.error('Please enter comments')
      return
    }

    const requestId = `RR-${Date.now().toString().slice(-6)}`
    const requestDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    const requestTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

    const totalEstimated = cartItemsList.reduce((sum, item) => sum + ((Number(item.orderQty) || 10) * (Number(item.unitPrice) || 60)), 0)

    const newRequest = {
      id: requestId,
      requestedBy: user?.name || 'Central Hub Manager',
      userRole: normalizedRole || 'CH-Inventory Manager',
      hubStore: selectedStore !== 'All' ? selectedStore : 'Bengaluru Central Hub (CH-BLR-01)',
      createdAt: new Date().toISOString(),
      displayDate: `${requestDate} at ${requestTime}`,
      items: cartItemsList.map(item => ({
        ...item,
        status: item.status || (item.stockLevel <= item.minStock * 0.3 ? 'Critical' : 'Low Stock'),
        unitPrice: item.unitPrice || 60
      })),
      totalItems: cartCount,
      totalUnits: totalUnits,
      estimatedAmount: totalEstimated,
      suppliers: uniqueSuppliers,
      priority: requestPriority,
      comments: requestNotes.trim(),
      notes: requestNotes.trim(),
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
        store: selectedStore !== 'All' ? selectedStore : 'Bengaluru Central Hub',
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
      saveRestockRequest(newRequest);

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
    toast.success(`Restock Request ${requestId} sent to Super Admin for approval!`, { duration: 4500 });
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
          title={isCHInventoryManager ? 'View threshold settings' : 'Edit threshold settings'}
        >
          {isCHInventoryManager ? (
            <Eye width={16} height={16} className="text-[#4A5565] hover:text-gray-900" />
          ) : (
            <EditIcon width={16} height={16} fill="#374151" />
          )}
        </button>
      )
    }
  ]

  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1

  const getRequestPriorityBadge = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'critical':
        return (
          <span className="inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full bg-red-100 text-red-800 border border-red-200">
            Critical
          </span>
        )
      case 'high':
        return (
          <span className="inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-100 text-amber-800 border border-amber-200">
            High
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 border border-blue-200">
            {priority || 'Normal'}
          </span>
        )
    }
  }

  const getRequestStatusBadge = (status) => {
    const st = String(status || '').toLowerCase()
    if (st.includes('approved')) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-green-100 text-green-800 border border-green-200">
          <CheckCircle2 className="w-3 h-3 text-green-600" /> Approved
        </span>
      )
    }
    if (st.includes('rejected')) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-red-100 text-red-800 border border-red-200">
          <XCircle className="w-3 h-3 text-red-600" /> Rejected
        </span>
      )
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-amber-100 text-amber-800 border border-amber-200">
        <Clock className="w-3 h-3 text-amber-600" /> Pending Review
      </span>
    )
  }

  const requestColumns = [
    {
      header: 'Request ID',
      accessor: 'id',
      minWidth: '130px',
      headerClassName: 'pl-2',
      cellClassName: 'pl-2',
      render: (row) => (
        <span className="font-mono text-sm font-semibold text-gray-900">
          {row.id || row.requestId}
        </span>
      )
    },
    {
      header: 'Request By',
      accessor: 'requestedBy',
      minWidth: '180px',
      headerClassName: 'pl-2',
      cellClassName: 'pl-2',
      render: (row) => (
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-gray-900">{row.requestedBy || 'Central Hub Inventory Manager'}</span>
          <span className="text-[11px] text-gray-500">{row.userRole || 'CH-Inventory Manager'}</span>
        </div>
      )
    },
    {
      header: 'Number of Products',
      accessor: 'totalItems',
      minWidth: '160px',
      headerClassName: 'pl-2',
      cellClassName: 'pl-2',
      render: (row) => {
        const count = row.items?.length || row.totalItems || 0
        return (
          <span className="text-sm font-inter font-medium text-gray-900">
            {count} {count === 1 ? 'Product' : 'Products'}
          </span>
        )
      }
    },
    {
      header: 'Status',
      accessor: 'status',
      minWidth: '130px',
      headerClassName: 'pl-2',
      cellClassName: 'pl-2',
      render: (row) => {
        const isCritical =
          row.priority?.toLowerCase() === 'critical' ||
          row.items?.some(i => String(i.status).toLowerCase().includes('critical'))
        const statusToShow = isCritical ? 'Critical' : 'Low Stock'
        return getStatusBadge(statusToShow)
      }
    },
    {
      header: 'Action',
      accessor: 'action',
      minWidth: '110px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedRequestDetails(row.rawRequest || row)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white hover:bg-gray-100 border border-gray-300 rounded-lg shadow-2xs transition-colors cursor-pointer"
          title="View Restock Request"
        >
          <Eye className="w-3.5 h-3.5 text-gray-500" />
          <span>View</span>
        </button>
      )
    }
  ]

  const requestCounts = useMemo(() => {
    let pending = 0
    let approved = 0
    let rejected = 0
    let critical = 0
    restockRequestsList.forEach(r => {
      const st = String(r.status || '').toLowerCase()
      if (st.includes('approved')) approved++
      else if (st.includes('rejected')) rejected++
      else pending++

      if (r.priority?.toLowerCase() === 'critical') critical++
    })
    return {
      total: restockRequestsList.length,
      pending,
      approved,
      rejected,
      critical
    }
  }, [restockRequestsList])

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
    ...(isCentralHubAdmin ? [{ title: 'Restock Requests', badge: pendingRequestsCount }] : []),
    { title: 'Notifications', badge: 3 }
  ]

  useEffect(() => {
    if (!isCentralHubAdmin && selectedTab === 'Restock Requests') {
      setSelectedTab('Inventory Thresholds')
    }
  }, [isCentralHubAdmin, selectedTab])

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

        {selectedTab === 'Inventory Thresholds' && (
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
        )}

        {selectedTab === 'Restock Requests' && (
          <button
            type="button"
            onClick={() => navigate('/dashboard/manual-purchase-order')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer bg-[#00A63E] hover:bg-[#008236] text-white shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Restock Request</span>
          </button>
        )}
      </div>

      {selectedTab === 'Inventory Thresholds' && (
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

            {/* Search */}
            <div className="flex items-center gap-2 grow sm:grow-0">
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
            readOnly={false}
            thresholdsReadOnly={isCHInventoryManager || !isCentralHubAdmin}
            isCHInventoryManager={isCHInventoryManager}
            reorderQtyReadOnly={isCHInventoryManager}
            showSaveButton={!isCHInventoryManager}
          />
        </div>
      )}

      {isCentralHubAdmin && selectedTab === 'Restock Requests' && (
        <div className="mt-4 flex flex-col gap-3 pb-6">
          {/* Filter Bar */}
          <div className="bg-white p-3 rounded-xl border border-gray-200 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            {/* Status Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { label: 'All Requests', val: 'All', count: requestCounts.total },
                { label: 'Pending Review', val: 'Pending', count: requestCounts.pending },
                { label: 'Approved', val: 'Approved', count: requestCounts.approved },
                { label: 'Rejected', val: 'Rejected', count: requestCounts.rejected }
              ].map(st => {
                const isActive = requestStatusFilter === st.val
                return (
                  <button
                    key={st.val}
                    type="button"
                    onClick={() => {
                      setRequestStatusFilter(st.val)
                      setRequestsPage(1)
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                      isActive
                        ? 'bg-gray-900 text-white shadow-xs'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <span>{st.label}</span>
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-800'}`}>
                      {st.count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 grow sm:grow-0">
              <div className="relative min-w-[240px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={requestSearchTerm}
                  onChange={(e) => {
                    setRequestSearchTerm(e.target.value)
                    setRequestsPage(1)
                  }}
                  placeholder="Search request ID, manager, items..."
                  className="w-full text-xs pl-8 pr-7 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00A63E]"
                />
                {requestSearchTerm && (
                  <button
                    type="button"
                    onClick={() => {
                      setRequestSearchTerm('')
                      setRequestsPage(1)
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
            data={currentRequestsPageData}
            columns={requestColumns}
            showPagination={true}
            currentPage={requestsPage}
            totalPages={totalRequestsPages}
            totalResults={filteredRestockRequests.length}
            rowsPerPage={requestsPerPage}
            maxHeight="520px"
            emptyMessage="No restock requests match your filter criteria."
            onPageChange={(page) => setRequestsPage(page)}
          />
        </div>
      )}

      {selectedTab === 'Notifications' && (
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
                                onClick={() => handleAdjustQty(item.id, -1)}
                                className="w-5 h-5 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-bold transition cursor-pointer"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                min="1"
                                value={item.orderQty}
                                onChange={(e) => handleSetQty(item.id, e.target.value)}
                                className="w-12 text-center font-bold text-xs text-gray-900 bg-white border border-gray-200 rounded py-0.5 px-1 focus:outline-none focus:ring-1 focus:ring-[#00A63E] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                              />
                              <span className="text-[11px] text-gray-500 font-medium">{item.stockUnit}</span>
                              <button
                                type="button"
                                onClick={() => handleAdjustQty(item.id, 1)}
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

              {/* Comment / Notes Field */}
              <div>
                <label className="text-xs font-medium text-gray-700 block mb-1.5">
                  Comments <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  value={requestNotes}
                  onChange={(e) => setRequestNotes(e.target.value)}
                  placeholder="Enter comments or reason for restock..."
                  className="w-full text-xs p-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-1 focus:ring-[#00A63E] focus:border-[#00A63E] transition-all resize-none"
                />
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
                    <span className="font-semibold text-gray-800 text-sm truncate block">{selectedStore !== 'All' ? selectedStore : 'Bengaluru Central Hub'}</span>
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

      {/* Restock Request Details Modal */}
      {selectedRequestDetails && (() => {
        const orderKey = selectedRequestDetails?.id || selectedRequestDetails?.requestId || 'default';
        const orderItems = (selectedRequestDetails?.items && selectedRequestDetails.items.length > 0)
          ? selectedRequestDetails.items
          : (selectedRequestDetails?.itemsList && selectedRequestDetails.itemsList.length > 0)
            ? selectedRequestDetails.itemsList
            : [];

        const handleDeleteItem = (index) => {
          const nextItems = [...orderItems];
          if (nextItems.length <= 1) {
            toast.error('A restock request must have at least one product.');
            return;
          }
          nextItems.splice(index, 1);
          const updated = {
            ...selectedRequestDetails,
            items: nextItems,
            totalItems: nextItems.length
          };
          setSelectedRequestDetails(updated);
          updateRestockRequest(updated);
          setRestockRequestsList(getStoredRestockRequests());
          toast.success('Product deleted from restock request.');
        };

        const handleSubmitRestockRequestToSuperAdmin = () => {
          const reqId = selectedRequestDetails.id || selectedRequestDetails.requestId;
          updateRestockRequestStatus(reqId, 'Pending Super Admin Approval', 'Restock request submitted to Super Admin by Central Hub Admin.');
          
          try {
            const notifs = JSON.parse(localStorage.getItem('admin_notifications') || '[]');
            notifs.unshift({
              id: `notif-${Date.now()}`,
              title: 'New Restock Request Submitted',
              message: `Central Hub Admin submitted Restock Request ${reqId} for Super Admin review.`,
              type: 'restock',
              requestId: reqId,
              date: new Date().toISOString(),
              read: false
            });
            localStorage.setItem('admin_notifications', JSON.stringify(notifs));
          } catch (e) {
            console.error('Error saving notification', e);
          }

          setRestockRequestsList(getStoredRestockRequests());
          toast.success(`Restock Request ${reqId} submitted to Super Admin successfully!`);
          setSelectedRequestDetails(null);
        };

        return (
          <Dialog
            isOpen={true}
            onClose={() => setSelectedRequestDetails(null)}
            title=""
            size="xl"
          >
            <div className="w-full">
              {/* Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 -mt-2">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag width={20} height={20} className="text-[#00A63E]" />
                  <h2 className="font-inter font-bold text-lg text-dark">Restock Request Details</h2>
                  <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 border border-gray-200">
                    {selectedRequestDetails.id || selectedRequestDetails.requestId}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-medium text-[#7E6F67]">
                    Total Products:
                  </span>
                  <span className="text-xs font-bold px-3 py-1 rounded-full border bg-[#DCFCE7] text-[#008236] border-[#BBF7D0]">
                    {orderItems.length} {orderItems.length === 1 ? 'Product' : 'Products'}
                  </span>
                </div>
              </div>

              {/* Items Table */}
              <div className="w-full overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#F6F5F466] border-t border-b border-bordrColor">
                    <tr>
                      <th className="text-left p-3 text-sm font-semibold text-[#7E6F67]">Product</th>
                      <th className="text-left p-3 text-sm font-semibold text-[#7E6F67]">SKU</th>
                      <th className="text-left p-3 text-sm font-semibold text-[#7E6F67]">Supplier</th>
                      <th className="text-left p-3 text-sm font-semibold text-[#7E6F67]">Days of Stock</th>
                      <th className="text-left p-3 text-sm font-semibold text-[#7E6F67]">Current / Min</th>
                      <th className="text-center p-3 text-sm font-semibold text-[#7E6F67]">Order Qty</th>
                      <th className="text-center p-3 text-sm font-semibold text-[#7E6F67]">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderItems.map((item, index) => {
                      const isCritical = String(item.status || '').toLowerCase().includes('critical');
                      return (
                        <tr
                          key={item.sku || index}
                          className="border-b border-bordrColor hover:bg-gray-50/60 transition-colors"
                        >
                          <td className="p-3 font-inter font-medium text-sm text-dark">
                            {item.product || item.name}
                          </td>
                          <td className="p-3 font-mono text-xs text-[#7E6F67]">{item.sku}</td>
                          <td className="p-3 font-inter text-xs text-gray-800">
                            {item.supplier || 'Unassigned'}
                          </td>
                          <td className="p-3 font-inter text-xs font-semibold">
                            <span className={isCritical ? 'text-red-600' : 'text-amber-600'}>
                              {item.daysOfStock || (isCritical ? '0.4 days' : '1.5 days')}
                            </span>
                          </td>
                          <td className="p-3 font-inter text-xs text-gray-700">
                            <span className="font-semibold text-gray-900">{item.stockLevel ?? 0}</span> / {item.minStock ?? 20} {item.stockUnit || ''}
                          </td>
                          <td className="p-3 text-center">
                            <span className="border-2 rounded-full inline-flex items-center py-1 px-3 justify-center border-bordrColor text-xs font-bold font-inter text-gray-900">
                              x{item.orderQty || item.qty || item.requestedQty || 1}
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            <button
                              type="button"
                              onClick={() => handleDeleteItem(index)}
                              className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center"
                              title="Delete product from request"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Action Controls / Footer */}
              <div className="mt-5 flex items-center justify-between gap-3 pt-3 border-t border-bordrColor">
                <span className="text-xs text-gray-500">
                  Request ID: <strong className="text-gray-800 font-mono">{selectedRequestDetails.id || selectedRequestDetails.requestId}</strong>
                  {selectedRequestDetails.requestedBy && (
                    <span className="ml-2 text-gray-500">
                      • Requested by: <strong className="text-gray-700">{selectedRequestDetails.requestedBy}</strong>
                    </span>
                  )}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRequestDetails(null)}
                    className="px-4 py-2 text-xs font-semibold text-gray-700 bg-white hover:bg-gray-100 border border-gray-300 rounded-xl transition cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmitRestockRequestToSuperAdmin}
                    className="px-5 py-2 text-xs font-semibold text-white bg-[#00A63E] hover:bg-[#008236] rounded-xl shadow-xs transition cursor-pointer flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Restock Request</span>
                  </button>
                </div>
              </div>
            </div>
          </Dialog>
        );
      })()}

      <AutoGeneratePO
        isOpen={isPODialogOpen}
        onClose={() => setIsPODialogOpen(false)}
      />
    </div>
  )
}

export default CHStockAlerts

import React, { createContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DashboardContext = createContext();

export { DashboardContext };

// Helper: map pathname to tab ID
const getTabFromPath = (pathname) => {
  if (!pathname || pathname === '/dashboard' || pathname === '/dashboard/') return 'dashboard';

  // Central Hub routes (detail first, then base)
  if (pathname.startsWith('/dashboard/central-hub-details')) return 'central-hub-details';
  if (pathname.startsWith('/dashboard/central-hub')) return 'central-hub';

  // Store routes
  if (pathname.startsWith('/dashboard/store-stock-orders')) return 'store-stock-orders';
  if (pathname.startsWith('/dashboard/store-details')) return 'store-details';
  if (pathname.startsWith('/dashboard/store-add')) return 'store-add';
  if (pathname.startsWith('/dashboard/store-edit')) return 'store-edit';
  if (pathname.startsWith('/dashboard/store')) return 'store';

  // Delivery Partners routes
  if (pathname.startsWith('/dashboard/delivery-partners-details')) return 'delivery-partners-details';
  if (pathname.startsWith('/dashboard/delivery-panding-approval')) return 'delivery-panding-approval';
  if (pathname.startsWith('/dashboard/delivery-partners')) return 'delivery-partners';

  // Customer routes
  if (pathname.startsWith('/dashboard/customers-details')) return 'customers-details';
  if (pathname.startsWith('/dashboard/customers-edit')) return 'customers-edit';
  if (pathname.startsWith('/dashboard/customers-stock') || pathname.startsWith('/dashboard/customers')) return 'customers';
  if (pathname.startsWith('/dashboard/customer-lookup')) return 'customer-lookup';
  if (pathname.startsWith('/dashboard/register-new-user')) return 'register-new-user';

  // Product requests
  if (pathname.startsWith('/dashboard/product-requests-details') || pathname.startsWith('/dashboard/product-request-details')) return 'product-requests-details';
  if (pathname.startsWith('/dashboard/product-requests')) return 'product-requests';

  // Raw Material Pack Configuration & Loose Products Management
  if (pathname.startsWith('/dashboard/raw-material-packing') || pathname.startsWith('/dashboard/loose-products')) return 'raw-material-packing';

  // Products & catalog
  if (pathname.startsWith('/dashboard/add-product')) return 'add-product';
  if (pathname.startsWith('/dashboard/products')) return 'products';
  if (pathname.startsWith('/dashboard/add-category')) return 'add-category';
  if (pathname.startsWith('/dashboard/categories')) return 'categories';
  if (pathname.startsWith('/dashboard/add-subcategory')) return 'add-subcategory';
  if (pathname.startsWith('/dashboard/sub-categories')) return 'sub-categories';
  if (pathname.startsWith('/dashboard/add-variation')) return 'add-variation';
  if (pathname.startsWith('/dashboard/brands')) return 'brands';
  if (pathname.startsWith('/dashboard/variations')) return 'variations';
  if (pathname.startsWith('/dashboard/add-product-tag')) return 'add-product-tag';
  if (pathname.startsWith('/dashboard/product-tags')) return 'product-tags';
  if (pathname.startsWith('/dashboard/add-unit')) return 'add-unit';
  if (pathname.startsWith('/dashboard/units')) return 'units';

  // Inventory
  if (pathname.startsWith('/dashboard/inventory-details')) return 'inventory-details';
  if (pathname.startsWith('/dashboard/inventory')) return 'inventory';

  // Purchase Orders & Restock
  if (pathname.startsWith('/dashboard/purchase-order-details') || pathname.startsWith('/dashboard/restock-order-details')) return 'purchase-order-details';
  if (pathname.startsWith('/dashboard/manual-purchase-order')) return 'manual-purchase-order';
  if (pathname.startsWith('/dashboard/purchase-orders') || pathname.startsWith('/dashboard/stock-orders') || pathname.startsWith('/dashboard/restock-orders')) return 'purchase-orders';

  // Suppliers
  if (pathname.startsWith('/dashboard/suppliers-details') || pathname.startsWith('/dashboard/supplier-details')) return 'suppliers-details';
  if (pathname.startsWith('/dashboard/suppliers-add-edit')) return 'suppliers-add-edit';
  if (pathname.startsWith('/dashboard/suppliers')) return 'suppliers';

  // GRN
  if (pathname.startsWith('/dashboard/grn-details')) return 'grn-details';
  if (pathname.startsWith('/dashboard/grn-store')) return 'grn-store';
  if (pathname.startsWith('/dashboard/grn-craete')) return 'grn-create';
  if (pathname.startsWith('/dashboard/grn')) return 'grn';

  // Stock Write-Off
  if (pathname.startsWith('/dashboard/stock-writeoff-details') || pathname.startsWith('/dashboard/stock-Write-Off-details')) return 'stock-writeoff-details';
  if (pathname.startsWith('/dashboard/stock-writeoff-stores')) return 'stock-writeoff-stores';
  if (pathname.startsWith('/dashboard/stock-writeoff-create')) return 'stock-writeoff-create';
  if (pathname.startsWith('/dashboard/stock-Write-Off') || pathname.startsWith('/dashboard/stock-writeoff')) return 'stock-write-off';

  // Stock Audit / Control / Cycle Count
  if (pathname.startsWith('/dashboard/cycle-count-details') || pathname.startsWith('/dashboard/cycle-count-detail') || pathname.startsWith('/dashboard/stock-audit-details') || pathname.startsWith('/dashboard/stock-audit-detail') || pathname.startsWith('/dashboard/stock-control-details') || pathname.startsWith('/dashboard/stock-control-detail')) return 'cycle-count-details';
  if (pathname.startsWith('/dashboard/cycle-count/schedule') || pathname.startsWith('/dashboard/cycle-schedule-count') || pathname.startsWith('/dashboard/stock-control/schedule') || pathname.startsWith('/dashboard/stock-control-schedule') || pathname.startsWith('/dashboard/stock-audit/schedule')) return 'stock-control-schedule';
  if (pathname.startsWith('/dashboard/stock-control') || pathname.startsWith('/dashboard/stock_control') || pathname.startsWith('/dashboard/stock-audit') || pathname.startsWith('/dashboard/stock_audit')) return 'stock-control';
  if (pathname.startsWith('/dashboard/cycle-count') || pathname.startsWith('/dashboard/Cycle-Count')) return 'cycle-count';

  // Picklist
  if (pathname.startsWith('/dashboard/picklist-details')) return 'picklist-details';
  if (pathname.startsWith('/dashboard/picklist-packing') || pathname.startsWith('/dashboard/picklist')) return 'picklist-packing';

  // Stock Ledger
  if (pathname.startsWith('/dashboard/stock-ledger-adjustment')) return 'stock-ledger-adjustment';
  if (pathname.startsWith('/dashboard/stock-ledger') || pathname.startsWith('/dashboard/Stock-Ledger')) return 'stock-ledger';

  // Batch & Expiry
  if (pathname.startsWith('/dashboard/batch-expiry-details') || pathname.startsWith('/dashboard/batch-details')) return 'batch-details';
  if (pathname.startsWith('/dashboard/batch-expiry/add')) return 'batch-expiry-add';
  if (pathname.startsWith('/dashboard/batch-expiry') || pathname.startsWith('/dashboard/Batch-Expiry')) return 'batch-expiry';

  // Stock Alerts
  if (pathname.startsWith('/dashboard/stock-view-details')) return 'stock-view-details';
  if (pathname.startsWith('/dashboard/stock-alerts')) return 'stock-alerts';

  // Orders
  if (pathname.startsWith('/dashboard/order-details')) return 'order-details';
  if (pathname.startsWith('/dashboard/assign-order')) return 'assign-order';
  if (pathname.startsWith('/dashboard/order-success')) return 'order-success';
  if (pathname.startsWith('/dashboard/orders') || pathname.startsWith('/dashboard/all-orders')) return 'orders';

  // Customer support & Lookup
  if (pathname.startsWith('/dashboard/customer-lookup')) return 'customer-lookup';
  if (pathname.startsWith('/dashboard/register-new-user')) return 'register-new-user';

  // Executives
  if (pathname.startsWith('/dashboard/executive-details')) return 'executive-details';
  if (pathname.startsWith('/dashboard/executives')) return 'executives';

  // Warehouse Member
  if (pathname.startsWith('/dashboard/warehouse-member-details')) return 'warehouse-member-details';
  if (pathname.startsWith('/dashboard/warehouse-member/add')) return 'warehouse-member-add';
  if (pathname.startsWith('/dashboard/warehouse-member-edit')) return 'warehouse-member-edit';
  if (pathname.startsWith('/dashboard/warehouse-member')) return 'warehouse-member';

  // Subscriptions
  if (pathname.startsWith('/dashboard/subscriptions/create')) return 'subscriptions-create';
  if (pathname.startsWith('/dashboard/subscriptions/renew')) return 'subscriptions-renew';
  if (pathname.startsWith('/dashboard/subscriptions')) return 'subscriptions';

  // Promotions
  if (pathname.startsWith('/dashboard/promotions-details')) return 'promotions-details';
  if (pathname.startsWith('/dashboard/promotions-bundle-details')) return 'promotions-bundle-details';
  if (pathname.startsWith('/dashboard/promotions')) return 'promotions';

  // Wallet Rules & Compliance
  if (pathname.startsWith('/dashboard/wallet-rules')) return 'wallet-rules';
  if (pathname.startsWith('/dashboard/compliance-store-comliance')) return 'compliance-store-compliance';
  if (pathname.startsWith('/dashboard/compliance-view-details')) return 'compliance-view-details';
  if (pathname.startsWith('/dashboard/compliance')) return 'compliance';

  // Users & Roles / User Management
  if (pathname.startsWith('/dashboard/user-details')) return 'user-details';
  if (pathname.startsWith('/dashboard/user-management')) return 'user-management';
  if (pathname.startsWith('/dashboard/users-roles')) return 'users-roles';

  // Banner
  if (pathname.startsWith('/dashboard/add-banner')) return 'add-banner';
  if (pathname.startsWith('/dashboard/edit-banner')) return 'edit-banner';
  if (pathname.startsWith('/dashboard/banner')) return 'banner';

  // Analytics, Settings, Profile
  if (pathname.startsWith('/dashboard/analytics')) return 'analytics';
  if (pathname.startsWith('/dashboard/settings')) return 'settings';
  if (pathname.startsWith('/dashboard/profile')) return 'profile';

  return 'dashboard';
};

export const DashboardProvider = ({ children }) => {
  const location = useLocation();

  // ✅ Initialize selectedTab based on current URL
  const [selectedTab, setSelectedTab] = useState(() => getTabFromPath(location.pathname));
  const [sidebarExpanded, setSidebarExpanded] = useState(() => {
    const saved = localStorage.getItem('dashboard-sidebar-expanded');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [userData, setUserData] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [globalLoading, setGlobalLoading] = useState(false);

  // ✅ Sync selectedTab when URL changes (e.g., back/forward)
  useEffect(() => {
    const override = location.state?.tabOverride;
    if (override) {
      setSelectedTab(override);
    } else {
      const newTab = getTabFromPath(location.pathname);
      if (newTab !== selectedTab) {
        setSelectedTab(newTab);
      }
    }
  }, [location.pathname]);

  // Save sidebar state to localStorage
  useEffect(() => {
    localStorage.setItem('dashboard-sidebar-expanded', JSON.stringify(sidebarExpanded));
  }, [sidebarExpanded]);

  // Auto-collapse sidebar on small screens
  useEffect(() => {
    const breakpoint = 1024;
    const checkWidth = () => {
      setSidebarExpanded(window.innerWidth >= breakpoint);
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  const navigateToTab = (tabId) => {
    setSelectedTab(tabId);
  };

  const toggleSidebar = () => {
    setSidebarExpanded(prev => !prev);
  };

  // Mock data for tabs
  const tabsData = {
    dashboard: { title: 'Dashboard', icon: '📊', description: 'Overview of your analytics and metrics' },

    // Central Hub
    'central-hub': { title: 'Central Hub', icon: '🏢', description: 'Manage central hubs' },
    'central-hub-details': { title: 'Central Hub Details', icon: '🏢', description: 'Central hub details and regional operations' },

    // Store
    store: { title: 'Store', icon: '🏪', description: 'Manage store information and settings' },
    'store-details': { title: 'Store Details', icon: '🏪', description: 'Store details and management' },
    'store-add': { title: 'Add Store', icon: '🏪', description: 'Add new store' },
    'store-edit': { title: 'Edit Store', icon: '🏪', description: 'Edit store details' },
    'store-stock-orders': { title: 'Store Stock Order', icon: '📦', description: 'Inward replenishment order requests submitted by individual retail stores to this Central Hub' },

    // Delivery Partners
    'delivery-partners': { title: 'Delivery Partners', icon: '🚚', description: 'Manage delivery partners' },
    'delivery-partners-details': { title: 'Delivery Partner Details', icon: '🚚', description: 'Delivery partner details' },
    'delivery-panding-approval': { title: 'Pending Approval', icon: '⏳', description: 'Review delivery partner approval requests' },

    // Customers
    customers: { title: 'Customers', icon: '👤', description: 'Manage customer database' },
    'customers-stock': { title: 'Customers', icon: '👤', description: 'Manage customer database' },
    'customers-details': { title: 'Customer Details', icon: '👤', description: 'Customer details' },
    'customers-edit': { title: 'Edit Customer', icon: '👤', description: 'Edit customer information' },
    'customer-lookup': { title: 'Customer Lookup', icon: '🔍', description: 'Search and assist customers' },
    'register-new-user': { title: 'Register New User', icon: '👤', description: 'Register new customers' },

    // Products & Catalog
    'raw-material-packing': { title: 'Raw Material Packing', icon: '📦', description: 'Manage raw material pack configurations and Central Hub inventory' },
    'loose-products': { title: 'Raw Material Packing', icon: '📦', description: 'Manage raw material pack configurations and Central Hub inventory' },
    products: { title: 'Products', icon: '📦', description: 'Manage all your products' },
    'products-menu': { title: 'Products', icon: '📦', description: 'Manage all your products' },
    'all-products': { title: 'Products', icon: '📦', description: 'Manage all your products' },
    'add-product': { title: 'Add Product', icon: '➕', description: 'Add a new product' },
    'product-requests': { title: 'Product Requests', icon: '📝', description: 'Review & approve product, category and subcategory requests' },
    'product-requests-details': { title: 'Product Request Details', icon: '📝', description: 'Product request details' },
    categories: { title: 'Categories', icon: '📁', description: 'Organize products into categories' },
    'all-categories': { title: 'Categories', icon: '📁', description: 'Organize products into categories' },
    'add-category': { title: 'Add Category', icon: '📁', description: 'Add a new category' },
    'sub-categories': { title: 'Sub Categories', icon: '📂', description: 'Manage sub categories of products' },
    'add-subcategory': { title: 'Add Sub Category', icon: '📂', description: 'Add a new sub category' },
    variations: { title: 'Variations', icon: '🏷️', description: 'Manage product variations' },
    'all-variations': { title: 'Variations', icon: '🏷️', description: 'Manage product variations' },
    'add-variation': { title: 'Add Variation', icon: '🏷️', description: 'Add a new variation' },
    brands: { title: 'Brands', icon: '🏷️', description: 'Manage product brands' },
    'product-tags': { title: 'Product Tags', icon: '🏷️', description: 'Manage product tags' },
    'add-product-tag': { title: 'Add Product Tag', icon: '🏷️', description: 'Add a new product tag' },
    units: { title: 'Units', icon: '📏', description: 'Manage measurement units' },
    'all-units': { title: 'Units', icon: '📏', description: 'Manage measurement units' },
    'add-unit': { title: 'Add Unit', icon: '📏', description: 'Add a new measurement unit' },

    // Inventory
    inventory: { title: 'Inventory', icon: '📊', description: 'Manage your inventory items' },
    'inventory-details': { title: 'Inventory Details', icon: '📊', description: 'View inventory item details' },

    // Suppliers
    suppliers: { title: 'Suppliers', icon: '🏢', description: 'Manage supplier information' },
    'suppliers-details': { title: 'Supplier Details', icon: '🏢', description: 'Supplier details' },
    'supplier-details': { title: 'Supplier Details', icon: '🏢', description: 'Supplier details' },
    'suppliers-add-edit': { title: 'Add / Edit Supplier', icon: '🏢', description: 'Add or edit supplier information' },

    // Purchase Orders
    'purchase-orders': { title: 'Purchase Orders', icon: '📋', description: 'Manage purchase orders' },
    'stock-orders': { title: 'Stock Order', icon: '📋', description: 'Create and track store stock orders for restocking' },
    'purchase-order-details': { title: 'Purchase Order Details', icon: '📋', description: 'Purchase order details' },
    'manual-purchase-order': { title: 'Manual Purchase Order', icon: '📋', description: 'Create manual purchase order' },

    // GRN
    grn: { title: 'GRN', icon: '📥', description: 'Goods Received Notes' },
    'grn-details': { title: 'GRN Details', icon: '📥', description: 'GRN details and received items' },
    'grn-store': { title: 'Store GRN', icon: '📥', description: 'Store Goods Received Notes' },
    'grn-create': { title: 'Create GRN', icon: '📥', description: 'Create Goods Received Note' },

    // Stock Audit / Stock Control / Write-Off
    'stock-control': { title: 'Stock Audit', icon: '🔍', description: 'Manage store stock audits' },
    'stock-control-schedule': { title: 'Schedule Stock Audit', icon: '📅', description: 'Schedule inventory stock count' },
    'stock-write-off': { title: 'Stock Write-Off', icon: '🗑️', description: 'Manage stock write-offs' },
    'stock-writeoff-details': { title: 'Stock Write-Off Details', icon: '🗑️', description: 'Stock write-off details' },
    'stock-writeoff-stores': { title: 'Stock Write-Off Stores', icon: '🗑️', description: 'Store stock write-offs' },
    'stock-writeoff-create': { title: 'Create Stock Write-Off', icon: '🗑️', description: 'Create new stock write-off' },

    // Cycle Count
    'cycle-count': { title: 'Stock Audit', icon: '🔍', description: 'Inventory stock audits' },
    'cycle-count-details': { title: 'Stock Audit Details', icon: '🔍', description: 'Inventory stock audit details' },

    // Picklist & Packing
    'picklist-packing': { title: 'Picklist & Packing', icon: '📝', description: 'Manage picklists and packing slips' },
    picklist: { title: 'Picklist & Packing', icon: '📝', description: 'Manage picklists and packing slips' },
    'picklist-details': { title: 'Picklist Details', icon: '📝', description: 'Picklist details' },

    // Stock Ledger
    'stock-ledger': { title: 'Stock Ledger', icon: '📒', description: 'View stock movement history' },
    'stock-ledger-adjustment': { title: 'Stock Adjustment', icon: '📒', description: 'Adjust inventory stock ledger' },

    // Batch & Expiry
    'batch-expiry': { title: 'Batch & Expiry', icon: '⏰', description: 'Manage batch numbers and expiry dates' },
    'batch-details': { title: 'Batch Details', icon: '⏰', description: 'Manage batch details' },
    'batch-expiry-add': { title: 'Add New Batch', icon: '⏰', description: 'Add new batch information' },

    // Stock Alerts
    'stock-alerts': { title: 'Stock Alerts', icon: '⚠️', description: 'View low stock and expiry alerts' },
    'stock-view-details': { title: 'Stock Alert Details', icon: '⚠️', description: 'View stock alert details' },

    // Orders
    orders: { title: 'Orders', icon: '📦', description: 'Manage customer orders' },
    'order-details': { title: 'Order Details', icon: '📦', description: 'Customer order details' },
    'assign-order': { title: 'Assign Order', icon: '📦', description: 'Assign orders to partners' },
    'order-success': { title: 'Order Success', icon: '✅', description: 'Order completed successfully' },

    // Executives
    executives: { title: 'Executives', icon: '🎧', description: 'Manage customer support executives' },
    'executive-details': { title: 'Executive Details', icon: '🎧', description: 'View executive order and call details' },

    // Warehouse Member
    'warehouse-member': { title: 'Warehouse Member', icon: '🏭', description: 'Manage warehouse members' },
    'warehouse-member-add': { title: 'Add Warehouse Member', icon: '➕', description: 'Add new warehouse member' },
    'warehouse-member-details': { title: 'Warehouse Member Details', icon: '🏭', description: 'Warehouse member details' },
    'warehouse-member-edit': { title: 'Edit Warehouse Member', icon: '✏️', description: 'Edit warehouse member' },

    // Subscriptions
    subscriptions: { title: 'Subscriptions', icon: '💳', description: 'Manage subscriptions' },
    'subscriptions-create': { title: 'Create Subscription', icon: '💳', description: 'Create new subscription' },
    'subscriptions-renew': { title: 'Renew Subscription', icon: '💳', description: 'Renew subscription' },

    // Promotions
    promotions: { title: 'Promotions', icon: '🎉', description: 'Manage promotions and discounts' },
    'promotions-details': { title: 'Promotion Details', icon: '🎉', description: 'Promotion details' },
    'promotions-bundle-details': { title: 'Bundle Details', icon: '🎉', description: 'Bundle details' },

    // Wallet Rules & Compliance
    'wallet-rules': { title: 'Wallet Rules', icon: '💰', description: 'Manage wallet rules' },
    compliance: { title: 'Compliance', icon: '✅', description: 'Manage compliance' },
    'compliance-store-compliance': { title: 'Store Compliance Details', icon: '✅', description: 'Store compliance details' },
    'compliance-view-details': { title: 'Compliance Details', icon: '✅', description: 'Compliance details' },

    // Users & Roles
    'users-roles': { title: 'Users & Roles', icon: '👥', description: 'Manage users and permissions' },
    'user-management': { title: 'User Management', icon: '👥', description: 'Manage users and roles' },
    'user-details': { title: 'User Details', icon: '👤', description: 'User account details' },

    // Banner
    banner: { title: 'Banner', icon: '🖼️', description: 'Manage banners' },
    'add-banner': { title: 'Add Banner', icon: '🖼️', description: 'Add promotional banner' },
    'edit-banner': { title: 'Edit Banner', icon: '🖼️', description: 'Edit promotional banner' },

    // Analytics, Settings, Profile
    analytics: { title: 'Analytics', icon: '📈', description: 'View analytics and reports' },
    settings: { title: 'Settings', icon: '⚙️', description: 'Configure settings' },
    profile: { title: 'Profile', icon: '👤', description: 'Manage personal profile' }
  };

  const getCurrentTabData = () => {
    const pathTab = getTabFromPath(location.pathname);
    const tabData = tabsData[pathTab] || tabsData[selectedTab] || tabsData.dashboard;

    let storedUserType = '';
    try {
      const u = JSON.parse(localStorage.getItem('user') || '{}');
      storedUserType = u?.user_type || u?.role || '';
    } catch (e) {}

    const rawRole = String(localStorage.getItem('role') || localStorage.getItem('userRole') || storedUserType || userData?.role || '').toUpperCase();
    const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(rawRole) && !rawRole.includes('INVENTORY');
    const isStoreAdmin = rawRole.includes('STORE') || ['STORE_ADMIN', 'SA_STORE', 'STORE_MANAGER'].includes(rawRole);

    if (isStoreAdmin) {
      if (pathTab === 'purchase-orders' || pathTab === 'stock-orders' || location.pathname.startsWith('/dashboard/purchase-orders') || location.pathname.startsWith('/dashboard/stock-orders')) {
        return {
          ...tabData,
          title: 'Stock Order',
          description: 'Create and track store stock orders for restocking'
        };
      }
      if (pathTab === 'suppliers' || pathTab === 'regional-suppliers' || location.pathname.startsWith('/dashboard/suppliers')) {
        return {
          ...tabData,
          title: 'Regional Suppliers',
          description: 'Manage regional suppliers and supplier onboarding requests'
        };
      }
    }

    if (isCentralHubAdmin) {
      if (pathTab === 'purchase-orders' || location.pathname.startsWith('/dashboard/purchase-orders') || location.pathname.startsWith('/dashboard/restock-orders')) {
        return {
          ...tabData,
          title: 'Restock',
          description: 'Inward replenishment orders placed to Suppliers and Super Admin'
        };
      }
      if (pathTab === 'purchase-order-details' || location.pathname.startsWith('/dashboard/purchase-order-details') || location.pathname.startsWith('/dashboard/restock-order-details')) {
        return {
          ...tabData,
          title: 'Restock Order Details',
          description: 'Restock order details'
        };
      }
      if (pathTab === 'manual-purchase-order' || location.pathname.startsWith('/dashboard/manual-purchase-order')) {
        return {
          ...tabData,
          title: 'Create Restock Order',
          description: 'Create manual restock order'
        };
      }
    }

    return tabData;
  };

  const contextValue = {
    selectedTab,
    setSelectedTab,
    sidebarExpanded,
    userData,
    notifications,
    globalLoading,
    setUserData,
    setNotifications,
    setGlobalLoading,
    navigateToTab,
    toggleSidebar,
    getCurrentTabData,
    tabsData,
    isTabActive: (tabId) => selectedTab === tabId,
    isSidebarExpanded: sidebarExpanded,
  };

  return (
    <DashboardContext.Provider value={contextValue}>
      {children}
    </DashboardContext.Provider>
  );
};

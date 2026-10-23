import React, { createContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DashboardContext = createContext();

export { DashboardContext };

// Helper: map pathname to tab ID
const getTabFromPath = (pathname) => {
  if (!pathname || pathname === '/dashboard' || pathname === '/dashboard/') return 'dashboard';

  // Products & submenu routes
  if (pathname.startsWith('/dashboard/products') || pathname.startsWith('/dashboard/add-product')) return 'products';
  if (pathname.startsWith('/dashboard/product-requests')) return 'product-requests';
  if (pathname.startsWith('/dashboard/categories') || pathname.startsWith('/dashboard/add-category')) return 'categories';
  if (pathname.startsWith('/dashboard/sub-categories') || pathname.startsWith('/dashboard/add-subcategory')) return 'sub-categories';
  if (pathname.startsWith('/dashboard/variations') || pathname.startsWith('/dashboard/add-variation') || pathname.startsWith('/dashboard/brands')) return 'variations';
  if (pathname.startsWith('/dashboard/product-tags') || pathname.startsWith('/dashboard/add-product-tag')) return 'product-tags';
  if (pathname.startsWith('/dashboard/units') || pathname.startsWith('/dashboard/add-unit')) return 'units';

  // Other section routes
  if (pathname.startsWith('/dashboard/store-stock-orders')) return 'store-stock-orders';
  if (pathname.startsWith('/dashboard/store')) return 'store';
  if (pathname.startsWith('/dashboard/central-hub')) return 'central-hub';
  if (pathname.startsWith('/dashboard/customers')) return 'customers';
  if (pathname.startsWith('/dashboard/inventory')) return 'inventory';
  if (pathname.startsWith('/dashboard/suppliers')) return 'suppliers';
  if (pathname.startsWith('/dashboard/purchase-orders') || pathname.startsWith('/dashboard/purchase-order-details')) return 'purchase-orders';
  if (pathname.startsWith('/dashboard/stock-control') || pathname.startsWith('/dashboard/stock-Write-Off') || pathname.startsWith('/dashboard/stock-writeoff')) return 'stock-control';
  if (pathname.startsWith('/dashboard/picklist-packing') || pathname.startsWith('/dashboard/picklist')) return 'picklist-packing';
  if (pathname.startsWith('/dashboard/cycle-count') || pathname.startsWith('/dashboard/Cycle-Count')) return 'cycle-count';
  if (pathname.startsWith('/dashboard/stock-ledger') || pathname.startsWith('/dashboard/Stock-Ledger')) return 'stock-ledger';
  if (pathname.startsWith('/dashboard/batch-expiry') || pathname.startsWith('/dashboard/Batch-Expiry')) return 'batch-expiry';
  if (pathname.startsWith('/dashboard/stock-alerts')) return 'stock-alerts';
  if (pathname.startsWith('/dashboard/analytics')) return 'analytics';
  if (pathname.startsWith('/dashboard/users-roles')) return 'users-roles';
  if (pathname.startsWith('/dashboard/executives') || pathname.startsWith('/dashboard/executive-details')) return 'executives';
  if (pathname.startsWith('/dashboard/warehouse-member')) return 'warehouse-member';
  if (pathname.startsWith('/dashboard/promotions')) return 'promotions';
  if (pathname.startsWith('/dashboard/wallet-rules')) return 'wallet-rules';
  if (pathname.startsWith('/dashboard/compliance')) return 'compliance';
  if (pathname.startsWith('/dashboard/settings')) return 'settings';
  if (pathname.startsWith('/dashboard/profile')) return 'profile';
  if (pathname.startsWith('/dashboard/subscriptions')) return 'subscriptions';
  if (
    pathname.startsWith('/dashboard/orders') ||
    pathname.startsWith('/dashboard/all-orders') ||
    pathname.startsWith('/dashboard/order-details') ||
    pathname.startsWith('/dashboard/assign-order') ||
    pathname.startsWith('/dashboard/order-success')
  ) return 'orders';
  if (pathname.startsWith('/dashboard/customer-lookup')) return 'customer-lookup';
  if (pathname.startsWith('/dashboard/register-new-user')) return 'register-new-user';
  if (pathname.startsWith('/dashboard/delivery-partners')) return 'delivery-partners';
  if (pathname.startsWith('/dashboard/user-management')) return 'user-management';
  if (pathname.startsWith('/dashboard/banner') || pathname.startsWith('/dashboard/add-banner') || pathname.startsWith('/dashboard/edit-banner')) return 'banner';
  if (pathname.startsWith('/dashboard/grn')) return 'grn';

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
    const override = location.state?.tabOverride
    if (override) {
      setSelectedTab(override)
    } else {
      const newTab = getTabFromPath(location.pathname)
      if (newTab !== selectedTab) {
        setSelectedTab(newTab)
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
    store: { title: 'Store', icon: '🏪', description: 'Manage store information and settings' },
    'store-stock-orders': { title: 'Store Stock Order', icon: '📦', description: 'Inward replenishment order requests submitted by individual retail stores to this Central Hub' },
    customers: { title: 'Customers', icon: '👤', description: 'Manage customer database' },
    'customers-stock': { title: 'Customers', icon: '👤', description: 'Manage customer database' },
    products: { title: 'Products', icon: '📦', description: 'Manage all your products' },
    'products-menu': { title: 'Products', icon: '📦', description: 'Manage all your products' },
    'all-products': { title: 'Products', icon: '📦', description: 'Manage all your products' },
    categories: { title: 'Categories', icon: '📁', description: 'Organize products into categories' },
    'all-categories': { title: 'Categories', icon: '📁', description: 'Organize products into categories' },
    'sub-categories': { title: 'Sub Categories', icon: '📂', description: 'Manage sub categories of products' },
    'product-requests': { title: 'Product Requests', icon: '📝', description: 'Review & approve product, category and subcategory requests' },
    variations: { title: 'Variations', icon: '🏷️', description: 'Manage product variations' },
    'all-variations': { title: 'Variations', icon: '🏷️', description: 'Manage product variations' },
    'product-tags': { title: 'Product Tags', icon: '🏷️', description: 'Manage product tags' },
    units: { title: 'Units', icon: '📏', description: 'Manage measurement units' },
    'all-units': { title: 'Units', icon: '📏', description: 'Manage measurement units' },
    inventory: { title: 'Inventory', icon: '📊', description: 'Manage your inventory items' },
    suppliers: { title: 'Suppliers', icon: '🏢', description: 'Manage supplier information' },
    'purchase-orders': { title: 'Purchase Orders', icon: '📋', description: 'Manage purchase orders' },
    'stock-control': { title: 'Stock Audit', icon: '🔍', description: 'Manage store stock audits' },
    'stock-write-off': { title: 'Stock Write-Off', icon: '🗑️', description: 'Manage stock write-offs' },
    'picklist-packing': { title: 'Picklist & Packing', icon: '📝', description: 'Manage picklists and packing slips' },
    picklist: { title: 'Picklist & Packing', icon: '📝', description: 'Manage picklists and packing slips' },
    'cycle-count': { title: 'Stock Audit', icon: '🔍', description: 'Inventory stock audits' },
    'stock-ledger': { title: 'Stock Ledger', icon: '📒', description: 'View stock movement history' },
    'batch-expiry': { title: 'Batch & Expiry', icon: '⏰', description: 'Manage batch numbers and expiry dates' },
    'stock-alerts': { title: 'Stock Alerts', icon: '⚠️', description: 'View low stock and expiry alerts' },
    analytics: { title: 'Analytics', icon: '📈', description: 'View analytics and reports' },
    'users-roles': { title: 'Users & Roles', icon: '👥', description: 'Manage users and permissions' },
    executives: { title: 'Executives', icon: '🎧', description: 'Manage customer support executives' },
    'executive-details': { title: 'Executive Details', icon: '🎧', description: 'View executive order and call details' },
    'warehouse-member': { title: 'Warehouse Member', icon: '🏭', description: 'Manage warehouse members' },
    promotions: { title: 'Promotions', icon: '🎉', description: 'Manage promotions and discounts' },
    'wallet-rules': { title: 'Wallet Rules', icon: '💰', description: 'Manage wallet rules' },
    compliance: { title: 'Compliance', icon: '✅', description: 'Manage compliance' },
    subscriptions: { title: 'Subscriptions', icon: '💳', description: 'Manage subscriptions' },
    orders: { title: 'Orders', icon: '📦', description: 'Manage customer orders' },
    'customer-lookup': { title: 'Customer Lookup', icon: '🔍', description: 'Search and assist customers' },
    'register-new-user': { title: 'Register New User', icon: '👤', description: 'Register new customers' },
    'delivery-partners': { title: 'Delivery Partners', icon: '🚚', description: 'Manage delivery partners' },
    'user-management': { title: 'User Management', icon: '👥', description: 'Manage users and roles' },
    banner: { title: 'Banner', icon: '🖼️', description: 'Manage banners' },
    grn: { title: 'GRN', icon: '📥', description: 'Goods Received Notes' },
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

    if (isCentralHubAdmin && (pathTab === 'purchase-orders' || location.pathname.includes('purchase-order'))) {
      return {
        ...tabData,
        title: 'Restock Orders',
        description: 'Manage restock orders'
      };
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
import React, { createContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DashboardContext = createContext();

export { DashboardContext };

// Helper: map pathname to tab ID
const getTabFromPath = (pathname) => {
  // Handle nested routes (prefix matching)
  if (pathname.startsWith('/dashboard/all-orders')) return 'orders';
  if (pathname.startsWith('/dashboard/customer-lookup')) return 'customer-lookup';
  if (pathname.startsWith('/dashboard/assign-order')) return 'customer-lookup';
  if (pathname.startsWith('/dashboard/order-success')) return 'customer-lookup';
  if (pathname.startsWith('/dashboard/register-new-user')) return 'register-new-user';
  if (pathname.startsWith('/dashboard/order')) return 'orders';
  if (pathname.startsWith('/dashboard/delivery')) return 'delivery-partners';
  if (pathname.startsWith('/dashboard/user')) return 'user-management';
  if (pathname.startsWith('/dashboard/customers')) return 'customers-stock';
  if (pathname.startsWith('/dashboard/cycle')) return 'cycle-count';
  if (pathname.startsWith('/dashboard/batch')) return 'batch-expiry';
  if (pathname.startsWith('/dashboard/add-banner')) return 'banner';
  if (pathname.startsWith('/dashboard/edit-banner')) return 'banner';
  if (pathname.startsWith('/dashboard/add-product')) return 'products';

  // Super Admin routes - GRN and Purchase Orders now nested under Store (view-only, no top-level tab)
  if (pathname.startsWith('/dashboard/store')) return 'store';
  if (pathname.startsWith('/dashboard/grn')) return 'store'; // GRN moved under Store → GRN
  if (pathname.startsWith('/dashboard/purchase-orders')) return 'store'; // PO moved under Store → Purchase Orders (view-only)
  if (pathname.startsWith('/dashboard/purchase-order-details')) return 'store';
  if (pathname.startsWith('/dashboard/inventory')) return 'inventory';
  if (pathname.startsWith('/dashboard/suppliers')) return 'suppliers';
  if (pathname.startsWith('/dashboard/stock-write')) return 'stock-write-off';
  if (pathname.startsWith('/dashboard/picklist-packing')) return 'picklist-packing';
  if (pathname.startsWith('/dashboard/stock-ledger')) return 'stock-ledger';
  if (pathname.startsWith('/dashboard/stock-alerts')) return 'stock-alerts';
  if (pathname.startsWith('/dashboard/analytics')) return 'analytics';
  if (pathname.startsWith('/dashboard/users-roles')) return 'users-roles';
  if (pathname.startsWith('/dashboard/warehouse-member')) return 'warehouse-member';
  if (pathname.startsWith('/dashboard/promotions')) return 'promotions';
  if (pathname.startsWith('/dashboard/wallet-rules')) return 'wallet-rules';
  if (pathname.startsWith('/dashboard/compliance')) return 'compliance';
  if (pathname.startsWith('/dashboard/settings')) return 'settings';
  if (pathname.startsWith('/dashboard/profile')) return 'profile';

  // Exact matches
  const pathToId = {
    '/dashboard': 'dashboard',
    '/dashboard/banner': 'banner',
    '/dashboard/products': 'products',
    '/dashboard/categories': 'categories',
    '/dashboard/sub-categories': 'sub-categories',
    '/dashboard/brands': 'brands',
    '/dashboard/units': 'units',
    '/dashboard/delivery-partners': 'delivery-partners',
    '/dashboard/customers-stock': 'customers-stock',
    '/dashboard/inventory': 'inventory',
    '/dashboard/purchase-orders': 'store',
    '/dashboard/purchase-order-details': 'store',
    '/dashboard/suppliers': 'suppliers',
    '/dashboard/suppliers-details': 'suppliers',
    '/dashboard/suppliers-add-edit': 'suppliers',
    '/dashboard/grn': 'store',
    '/dashboard/grn-store': 'store',
    '/dashboard/grn-details': 'store',
    '/dashboard/stock-writeoff': 'stock-writeoff',
    '/dashboard/picklist': 'picklist',
    '/dashboard/cycle-count': 'cycle-count',
    '/dashboard/stock-ledger': 'stock-ledger',
    '/dashboard/batch-expiry': 'batch-expiry',
    '/dashboard/stock-alerts': 'stock-alerts',
    '/dashboard/user-management': 'user-management',
    '/dashboard/settings': 'settings',
  };
  return pathToId[pathname] || 'dashboard';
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

  // Mock data for tabs (unchanged)
  const tabsData = {
    dashboard: {
      title: 'Dashboard',
      icon: '📊',
      description: 'Overview of your analytics and metrics'
    },
    // Inventory Sidebar Tabs
    banner: {
      title: 'Banner',
      icon: '🖼️',
      description: 'Manage banners'
    },
    products: {
      title: 'Products',
      icon: '📦',
      description: 'Manage all your products'
    },
    categories: {
      title: 'Categories',
      icon: '📁',
      description: 'Organize products into categories'
    },
    'sub-categories': {
      title: 'Sub Categories',
      icon: '📂',
      description: 'Manage sub categories of products'
    },
    brands: {
      title: 'Brands',
      icon: '🏷️',
      description: 'Manage product brands'
    },
    units: {
      title: 'Units',
      icon: '📏',
      description: 'Manage measurement units'
    },
    // Existing Dashboard Tabs
    store: {
      title: 'Store',
      icon: '🏪',
      description: 'Manage store information and settings'
    },
    orders: {
      title: 'Orders',
      icon: '📦',
      description: 'Manage customer orders and tracking'
    },
    'customer-lookup': {
      title: 'Customer Lookup',
      icon: '🔍',
      description: 'Search and view customer details'
    },
    'register-new-user': {
      title: 'Register New User',
      icon: '👤',
      description: 'Register a new user'
    },
    'delivery-partners': {
      title: 'Delivery Partners',
      icon: '🚚',
      description: 'Manage delivery partners and tracking'
    },
    'customers-stock': {
      title: 'Customers Stock',
      icon: '📦',
      description: 'View and manage customer stock'
    },
    inventory: {
      title: 'Inventory',
      icon: '📊',
      description: 'Manage your inventory items'
    },
    'purchase-orders': {
      title: 'Purchase Orders',
      icon: '📋',
      description: 'Manage purchase orders and suppliers (now under Store → Purchase Orders, view-only)'
    },
    'store-purchase-orders': {
      title: 'Purchase Orders',
      icon: '📋',
      description: 'Store Purchase Orders (view-only, linked under Store)'
    },
    suppliers: {
      title: 'Suppliers',
      icon: '🏢',
      description: 'Manage supplier information'
    },
    grn: {
      title: 'GRN',
      icon: '📥',
      description: 'Goods Received Notes management (now under Store → GRN, view-only)'
    },
    'store-grn': {
      title: 'GRN',
      icon: '📥',
      description: 'Store Goods Received Notes (view-only, linked to PO)'
    },
    'stock-write-off': {
      title: 'Stock Write-Off',
      icon: '🗑️',
      description: 'Manage stock write-offs and damages'
    },
    'picklist-packing': {
      title: 'Picklist & Packing',
      icon: '📝',
      description: 'Manage picklists and packing slips'
    },
    'cycle-count': {
      title: 'Cycle Count',
      icon: '🔄',
      description: 'Inventory cycle counting'
    },
    'stock-ledger': {
      title: 'Stock Ledger',
      icon: '📒',
      description: 'View stock movement history'
    },
    'batch-expiry': {
      title: 'Batch & Expiry',
      icon: '⏰',
      description: 'Manage batch numbers and expiry dates'
    },
    'stock-alerts': {
      title: 'Stock Alerts',
      icon: '⚠️',
      description: 'View low stock and expiry alerts'
    },
    analytics: {
      title: 'Analytics',
      icon: '📈',
      description: 'View analytics and reports'
    },
    'users-roles': {
      title: 'Users & Roles',
      icon: '👥',
      description: 'Manage users and permissions'
    },
    'warehouse-member': {
      title: 'Warehouse Member',
      icon: '🏭',
      description: 'Manage warehouse and L1 users'
    },
    promotions: {
      title: 'Promotions',
      icon: '🎉',
      description: 'Manage promotions and discounts'
    },
    'wallet-rules': {
      title: 'Wallet Rules',
      icon: '💰',
      description: 'Manage wallet rules and configurations'
    },
    compliance: {
      title: 'Compliance',
      icon: '✅',
      description: 'Manage compliance and regulations'
    },
    'user-management': {
      title: 'User Management',
      icon: '👥',
      description: 'Manage users and permissions'
    },
    settings: {
      title: 'Settings',
      icon: '⚙️',
      description: 'Configure your dashboard settings'
    },
    profile: {
      title: 'Profile',
      icon: '👤',
      description: 'Manage your personal information and account settings'
    }
  };

  const getCurrentTabData = () => {
    return tabsData[selectedTab] || tabsData.dashboard;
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
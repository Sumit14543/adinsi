import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Context
const DashboardContext = createContext();

// Context Provider Component
export const DashboardProvider = ({ children }) => {
  const [selectedTab, setSelectedTab] = useState('dashboard');
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [userData, setUserData] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [globalLoading, setGlobalLoading] = useState(false);

  // Load selected tab from localStorage on mount
  useEffect(() => {
    const savedTab = localStorage.getItem('dashboard-selected-tab');
    const savedSidebarState = localStorage.getItem('dashboard-sidebar-expanded');

    if (savedTab) setSelectedTab(savedTab);
    if (savedSidebarState) setSidebarExpanded(JSON.parse(savedSidebarState));
  }, []);

  // Save selected tab to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('dashboard-selected-tab', selectedTab);
  }, [selectedTab]);

  // Save sidebar state to localStorage
  useEffect(() => {
    localStorage.setItem('dashboard-sidebar-expanded', JSON.stringify(sidebarExpanded));
  }, [sidebarExpanded]);

  // Tab navigation functions
  const navigateToTab = (tabId) => {
    setSelectedTab(tabId);
  };

  const toggleSidebar = () => {
    setSidebarExpanded(prev => !prev);
  };

  // Mock data for tabs
const tabsData = {
  dashboard: {
    title: 'Dashboard',
    icon: '📊',
    description: 'Overview of your analytics and metrics'
  },

  // ✅ Inventory Sidebar Tabs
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

  // ✅ Existing Dashboard Tabs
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
    description: 'Manage purchase orders and suppliers'
  },
  suppliers: {
    title: 'Suppliers',
    icon: '🏢',
    description: 'Manage supplier information'
  },
  grn: {
    title: 'GRN',
    icon: '📥',
    description: 'Goods Received Notes management'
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
  }
};

  // Get current tab data
  const getCurrentTabData = () => {
    return tabsData[selectedTab] || tabsData.dashboard;
  };

  // Context value
  const contextValue = {
    selectedTab,
    setSelectedTab, // ✅ add this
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
    isSidebarExpanded: sidebarExpanded
  };

  return (
    <DashboardContext.Provider value={contextValue}>
      {children}
    </DashboardContext.Provider>
  );
};

// Custom hook to use the context
export const useDashboard = () => {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }

  return context;
};
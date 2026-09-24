import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ToggleSideBarButton from '../DeshBoardComponents/ToggleSideBarButton';
import LogoSection from '../DeshBoardComponents/LogoSection';
import {
  BatchExpiryIcon, CustomersIcon, CycleCountIcon,
  DeliveryPartnersIcon, DeshboardIcon, GRNIcon,
  InventryIcon, OrdersIcon, PicklistIcon,
  PurchesIcon, SettingsIcon, StockAlertsIcon,
  StockLedgerIcon, StockWriteOffIcon, StoreAdminLogo, SuppliersIcon,
  UserIcon, UserManagementIcon
} from '../../assets/SvgIcons/SvgIcons';
import { useDashboard } from '../../hooks/useDashboard';
import { SideBarBottomSection } from '../DeshBoardComponents/SideBarBottomSection';
const SideBar = () => {
  const navigate = useNavigate();
  const { sidebarExpanded, toggleSidebar, setSelectedTab, selectedTab } = useDashboard();

  // Effect to handle sidebar state persistence on reload
  useEffect(() => {
    // Check if we're on the dashboard page
    const currentPath = window.location.pathname;
    const isDashboardPage = currentPath.includes('/dashboard');
    
    // Get stored sidebar state
    const storedSidebarState = localStorage.getItem('sidebarExpanded');
    
    if (storedSidebarState !== null && isDashboardPage) {
      const shouldBeExpanded = storedSidebarState === 'true';
      // If stored state doesn't match current state, update it
      if (shouldBeExpanded !== sidebarExpanded && toggleSidebar) {
        // Only trigger if we have a toggle function
        if (typeof toggleSidebar === 'function') {
          // You might need to set this through your context
          // This depends on your DashboardContext implementation
        }
      }
    }
  }, []); // Run only on mount

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard' },
    { id: 'orders', label: 'Orders', icon: <OrdersIcon stroke={'currentColor'} width={20} height={20} />, notification: 5, path: '/dashboard/orders' },
    { id: 'delivery-partners', label: 'Delivery Partners', icon: <DeliveryPartnersIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/delivery-partners' },
    { id: 'customers-stock', label: 'Customers Stock', icon: <CustomersIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/customers-stock' },
    { id: 'inventory', label: 'Inventory', icon: <InventryIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/inventory' },
    { id: 'purchase-orders', label: 'Purchase Orders', icon: <PurchesIcon stroke={'currentColor'} width={20} height={20} />, notification: 3, path: '/dashboard/purchase-orders' },
    { id: 'suppliers', label: 'Suppliers', icon: <SuppliersIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/suppliers' },
    { id: 'grn', label: 'GRN', icon: <GRNIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/grn' },
    { id: 'stock-writeoff', label: 'Stock Write-Off', icon: <StockWriteOffIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-writeoff' },
    { id: 'stock-ledger', label: 'Stock Ledger', icon: <StockLedgerIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-ledger' },
    { id: 'stock-alerts', label: 'Stock Alerts', icon: <StockAlertsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-alerts' },
    { id: 'picklist', label: 'Picklist & Packing', icon: <PicklistIcon stroke={'currentColor'} width={20} height={20} />, notification: 2, path: '/dashboard/picklist' },
    { id: 'cycle-count', label: 'Stock Audit', icon: <CycleCountIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/cycle-count' },
    { id: 'batch-expiry', label: 'Batch & Expiry', icon: <BatchExpiryIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/batch-expiry' },
    { id: 'user-management', label: 'User Management', icon: <UserManagementIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/user-management' },
    { id: 'settings', label: 'Settings', icon: <SettingsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/settings' },
    { id: 'profile', label: 'Profile', icon: <UserIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/profile' },
  ];

  const handleNavigation = (path, id) => {
    navigate(path);
    setSelectedTab(id);
  };

    const handleProfile = ()=>{
        navigate('/dashboard/profile');
    }


  const isItemActive = (itemId) => itemId === selectedTab;

  // Don't render sidebar if not on dashboard pages
  const currentPath = window.location.pathname;
  if (!currentPath.includes('/dashboard')) {
    return null;
  }

  return (
    <div className={`
      bg-light h-screen flex flex-col flex-shrink-0
      transition-[width] duration-300 ease-in-out
      ${sidebarExpanded ? 'w-70' : 'w-20'}
      min-w-[80px] max-w-[280px]
      relative
    `}>
      {/* Logo Section */}
      <div className="border-b border-gray-200">
        <LogoSection isExpent={sidebarExpanded} icon={<StoreAdminLogo />} />
      </div>

      {/* Toggle Button */}
      <div className="absolute top-6 -right-5 z-10">
        <ToggleSideBarButton
          toggleSideBar={toggleSidebar}
          isExpent={sidebarExpanded}
        />
      </div>

      {/* Menu Items */}
      <div className="flex-1 py-3 overflow-y-auto hide-scrollbar">
        <nav className="space-y-1 px-4">
          {menuItems.map((item) => (
            <div key={item.id} className="relative flex items-center w-full">
              <button
                onClick={() => handleNavigation(item.path, item.id)}
                className={`
                  w-full flex items-center rounded-2xl
                  transition-all duration-300 ease-in-out font-inter 
                  font-medium text-sm cursor-pointer
                  ${isItemActive(item.id)
                    ? 'bg-green text-white hover:bg-green/90'
                    : 'text-[#030201] hover:bg-gray-100'
                  }
                  ${sidebarExpanded ? 'px-4 py-2.5 justify-start' : 'px-4 py-2.5 justify-center'}
                `}
                title={!sidebarExpanded ? item.label : ''}
              >
                <div className={`${isItemActive(item.id) ? 'text-white' : 'text-[#251D18]'}`}>
                  {item.icon}
                </div>
                {sidebarExpanded && (
                  <span className="ml-3 font-medium truncate text-sm font-inter">
                    {item.label}
                  </span>
                )}
              </button>

              {/* Notification Badge */}
              {item.notification > 0 && (
                <div className={`
                  absolute flex items-center justify-center
                  bg-red-600 rounded-full
                  text-light text-xs font-medium
                  ${sidebarExpanded
                    ? 'w-5 h-5 right-2'
                    : 'w-4 h-4 -top-1 -right-1'
                  }
                `}>
                  {item.notification > 9 ? '9+' : item.notification}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* User Profile (Bottom Section) */}
      <SideBarBottomSection onClick={handleProfile} sidebarExpanded={sidebarExpanded} StoreName="Faizan Khan" />
    </div>
  );
};

export default SideBar;
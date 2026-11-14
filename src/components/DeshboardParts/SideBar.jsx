import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ToggleSideBarButton from '../DeshBoardComponents/ToggleSideBarButton';
import LogoSection from '../DeshBoardComponents/LogoSection';
import {
  BagIcon, BatchExpiryIcon, CustomersIcon, CycleCountIcon,
  DeliveryPartnersIcon, DeshboardIcon, GRNIcon,
  InventryIcon, OrdersIcon, PicklistIcon,
  PurchesIcon, SettingsIcon, StockAlertsIcon,
  StockLedgerIcon, StoreAdminLogo, StoreInventoryManagerLogo, SuppliersIcon,
  UserIcon, UserManagementIcon
} from '../../assets/SvgIcons/SvgIcons';
import { useDashboard } from '../../hooks/useDashboard';
import { useAuth } from '../../hooks/useAuth';
import { SideBarBottomSection } from '../DeshBoardComponents/SideBarBottomSection';

const SideBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarExpanded, toggleSidebar, setSelectedTab, selectedTab } = useDashboard();
  const { user } = useAuth();

  let storedUserType = '';
  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    storedUserType = u?.user_type || u?.role || '';
  } catch (e) {}

  const rawRole = String(user?.user_type || user?.role || storedUserType || '').toUpperCase();
  const isStoreInventoryManager = rawRole === 'STORE_INVENTORY_MANAGER' || rawRole === 'SIM';

  // Exact 16 menu items requested for Store Admin (Flat layout without subsections)
  const allMenuItems = [
    // 1. Dashboard
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard'
    },
    // 2. Order
    {
      id: 'orders',
      label: 'Order',
      icon: <OrdersIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 5,
      path: '/dashboard/orders'
    },
    // 3. Delivery Partner
    {
      id: 'delivery-partner',
      label: 'Delivery Partner',
      icon: <DeliveryPartnersIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/delivery-partners'
    },
    // 4. Customer
    {
      id: 'customer',
      label: 'Customer',
      icon: <CustomersIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/customers-stock'
    },
    // 5. Product
    {
      id: 'products',
      label: 'Product',
      icon: <BagIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/products'
    },
    // 6. Inventory
    {
      id: 'inventory',
      label: 'Inventory',
      icon: <InventryIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/inventory'
    },
    // 6. Stock Order
    {
      id: 'stock-order',
      label: 'Stock Order',
      icon: <PurchesIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 3,
      path: '/dashboard/purchase-orders'
    },
    // 7. Regional Suppliers
    {
      id: 'regional-suppliers',
      label: 'Regional Suppliers',
      icon: <SuppliersIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/suppliers'
    },
    // 8. GRN
    {
      id: 'grn',
      label: 'GRN',
      icon: <GRNIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/grn'
    },
    // 9. Stock Audit
    {
      id: 'stock-audit',
      label: 'Stock Audit',
      icon: <CycleCountIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/cycle-count'
    },
    // 10. Stock Ledger
    {
      id: 'stock-ledger',
      label: 'Stock Ledger',
      icon: <StockLedgerIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/stock-ledger'
    },
    // 11. Stock Alert
    {
      id: 'stock-alert',
      label: 'Stock Alert',
      icon: <StockAlertsIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/stock-alerts'
    },
    // 12. Picklist & Packing
    {
      id: 'picklist-packing',
      label: 'Picklist & Packing',
      icon: <PicklistIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 2,
      path: '/dashboard/picklist'
    },
    // 13. Batch & Expiry
    {
      id: 'batch-expiry',
      label: 'Batch & Expiry',
      icon: <BatchExpiryIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/batch-expiry'
    },
    // 14. User Management
    {
      id: 'user-management',
      label: 'User Management',
      icon: <UserManagementIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/user-management'
    },
    // 15. Settings
    {
      id: 'settings',
      label: 'Settings',
      icon: <SettingsIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/settings'
    },
    // 16. Profile
    {
      id: 'profile',
      label: 'Profile',
      icon: <UserIcon stroke={'currentColor'} width={20} height={20} />,
      notification: 0,
      path: '/dashboard/profile'
    },
  ];

  // Specific items & exact requested order for Store Inventory Manager:
  // 1. Dashboard, 2. Inventory, 3. GRN, 4. Stock Audit, 5. Stock Ledger, 6. Stock Alert, 7. Picklist & Packing, 8. Batch & Expiry, 9. Profile
  const simItemIds = [
    'dashboard',
    'inventory',
    'grn',
    'stock-audit',
    'stock-ledger',
    'stock-alert',
    'picklist-packing',
    'batch-expiry',
    'profile',
  ];

  const menuItems = isStoreInventoryManager
    ? simItemIds.map(id => allMenuItems.find(m => m.id === id)).filter(Boolean)
    : allMenuItems;

  const handleNavigation = (path, id, state = null) => {
    if (state) {
      navigate(path, { state });
    } else {
      navigate(path);
    }
    setSelectedTab(id);
  };

  const handleProfile = () => {
    navigate('/dashboard/profile');
  };

  // Determine if path matches current URL
  const isPathMatching = (itemOrPath, currentPath) => {
    const menuPath = typeof itemOrPath === 'object' && itemOrPath !== null ? itemOrPath.path : itemOrPath;
    if (!menuPath || !currentPath) return false;
    const normCurrent = currentPath.toLowerCase();
    const normMenu = menuPath.toLowerCase();

    if (normMenu === '/dashboard') {
      return normCurrent === '/dashboard';
    }
    if (normMenu === '/dashboard/orders' && (normCurrent.startsWith('/dashboard/orders') || normCurrent.startsWith('/dashboard/order-details'))) {
      return true;
    }
    if (normMenu === '/dashboard/delivery-partners' && normCurrent.startsWith('/dashboard/delivery-')) {
      return true;
    }
    if (normMenu === '/dashboard/customers-stock' && normCurrent.startsWith('/dashboard/customers-')) {
      return true;
    }
    if (normMenu === '/dashboard/products' && (normCurrent.startsWith('/dashboard/products') || normCurrent.startsWith('/dashboard/add-product') || normCurrent.startsWith('/dashboard/product-'))) {
      return true;
    }
    if (normMenu === '/dashboard/purchase-orders' && (normCurrent.startsWith('/dashboard/purchase-orders') || normCurrent.startsWith('/dashboard/stock-orders'))) {
      return true;
    }
    if (normMenu === '/dashboard/suppliers' && normCurrent.startsWith('/dashboard/suppliers')) {
      return true;
    }
    if (normMenu === '/dashboard/grn' && normCurrent.startsWith('/dashboard/grn')) {
      return true;
    }
    if (normMenu === '/dashboard/cycle-count' && (normCurrent.startsWith('/dashboard/cycle-') || normCurrent.startsWith('/dashboard/stock-control') || normCurrent.startsWith('/dashboard/stock-writeoff') || normCurrent.startsWith('/dashboard/stock-audit'))) {
      return true;
    }
    if (normMenu === '/dashboard/stock-ledger' && normCurrent.startsWith('/dashboard/stock-ledger')) {
      return true;
    }
    if (normMenu === '/dashboard/stock-alerts' && normCurrent.startsWith('/dashboard/stock-alerts')) {
      return true;
    }
    if (normMenu === '/dashboard/picklist' && normCurrent.startsWith('/dashboard/picklist')) {
      return true;
    }
    if (normMenu === '/dashboard/batch-expiry' && normCurrent.startsWith('/dashboard/batch-expiry')) {
      return true;
    }
    if (normMenu === '/dashboard/user-management' && (normCurrent.startsWith('/dashboard/user-management') || normCurrent.startsWith('/dashboard/user-details'))) {
      return true;
    }

    return normCurrent === normMenu || normCurrent.startsWith(`${normMenu}/`) || normCurrent.startsWith(`${normMenu}-`);
  };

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
        <LogoSection isExpent={sidebarExpanded} icon={isStoreInventoryManager ? <StoreInventoryManagerLogo /> : <StoreAdminLogo />} />
      </div>

      {/* Toggle Button */}
      <div className="absolute top-6 -right-5 z-10">
        <ToggleSideBarButton
          toggleSideBar={toggleSidebar}
          isExpent={sidebarExpanded}
        />
      </div>

      {/* Menu Items (Flat layout without subsections) */}
      <div className="flex-1 py-3 overflow-y-auto hide-scrollbar">
        <nav className="space-y-1 px-3">
          {menuItems.map((item) => {
            const active = isPathMatching(item, location.pathname);

            return (
              <div key={item.id} className="relative flex items-center w-full">
                <button
                  onClick={() => handleNavigation(item.path, item.id)}
                  className={`
                    w-full flex items-center rounded-2xl
                    transition-all duration-300 ease-in-out font-inter 
                    font-medium text-sm cursor-pointer
                    ${active
                      ? 'bg-green text-white hover:bg-green/90'
                      : 'text-[#030201] hover:bg-gray-100'
                    }
                    ${sidebarExpanded ? 'px-4 py-2.5 justify-start' : 'px-4 py-2.5 justify-center'}
                  `}
                  title={!sidebarExpanded ? item.label : ''}
                >
                  <div className={active ? 'text-white' : 'text-[#251D18]'}>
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
            );
          })}
        </nav>
      </div>

      {/* User Profile (Bottom Section) */}
      <SideBarBottomSection onClick={handleProfile} sidebarExpanded={sidebarExpanded} StoreName="Faizan Khan" />
    </div>
  );
};

export default SideBar;
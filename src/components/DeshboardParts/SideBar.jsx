import React from 'react';
import ToggleSideBarButton from '../DeshBoardComponents/ToggleSideBarButton';
import LogoSection from '../DeshBoardComponents/LogoSection';
import {
    BatchExpiryIcon, CustomersIcon, CycleCountIcon,
    DeliveryPartnersIcon, DeshboardIcon, GRNIcon,
    InventryIcon, OrdersIcon, PhoneIcon, PicklistIcon,
    PurchesIcon, SettingsIcon, StockAlertsIcon,
    StockLedgerIcon, StockWriteOffIcon, SuppliersIcon,
    UserManagementIcon
} from '../../assets/SvgIcons/SvgIcons';
import { useDashboard } from '../../context/DeshBoardContext';
import { SideBarBottomSection } from '../DeshBoardComponents/SideBarBottomSection';
import { useLocation, useNavigate } from 'react-router-dom';

const SideBar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { sidebarExpanded, toggleSidebar } = useDashboard(); // Get from context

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
        { id: 'picklist', label: 'Picklist & Packing', icon: <PicklistIcon stroke={'currentColor'} width={20} height={20} />, notification: 2, path: '/dashboard/picklist' },
        { id: 'cycle-count', label: 'Cycle Count', icon: <CycleCountIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/cycle-count' },
        { id: 'stock-ledger', label: 'Stock Ledger', icon: <StockLedgerIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-ledger' },
        { id: 'batch-expiry', label: 'Batch & Expiry', icon: <BatchExpiryIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/batch-expiry' },
        { id: 'stock-alerts', label: 'Stock Alerts', icon: <StockAlertsIcon stroke={'currentColor'} width={20} height={20} />, notification: 7, path: '/dashboard/stock-alerts' },
        { id: 'user-management', label: 'User Management', icon: <UserManagementIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/user-management' },
        { id: 'settings', label: 'Settings', icon: <SettingsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/settings' },
    ];

    const isTabActive = (path) => {
        // Exact match
        if (location.pathname === path) return true;

        // For orders page specifically, highlight it for order-details
        if (path === '/dashboard/orders' && location.pathname.startsWith('/dashboard/order')) {
            return true;
        }
        else if (path === '/dashboard/delivery-partners' && location.pathname.startsWith('/dashboard/delivery')) {
            return true;
        }
        else if (path === '/dashboard/user-management' && location.pathname.startsWith('/dashboard/user')) {
            return true;
        }
        else if (path === '/dashboard/customers-stock' && location.pathname.startsWith('/dashboard/customers')) {
            return true;
        }
        else if (path === '/dashboard/suppliers' && location.pathname.startsWith('/dashboard/suppliers')) {
            return true;
        }
        else if (path === '/dashboard/grn' && location.pathname.startsWith('/dashboard/grn')) {
            return true;
        }
        else if (path === '/dashboard/stock-writeoff' && location.pathname.startsWith('/dashboard/stock-writeoff')) {
            return true;
        }
        else if (path === '/dashboard/cycle-count' && location.pathname.startsWith('/dashboard/cycle')) {
            return true;
        }
        else if (path === '/dashboard/stock-ledger' && location.pathname.startsWith('/dashboard/stock-ledger')) {
            return true;
        }
         else if (path === '/dashboard/batch-expiry' && location.pathname.startsWith('/dashboard/batch-expiry')) {
            return true;
        }
        return false;
    };

    const handleNavigation = (path) => {
        navigate(path);
    };

    return (
        <div className={`
            bg-light h-screen flex flex-col
            transition-all duration-300 ease-in-out
            ${sidebarExpanded ? 'w-70' : 'w-20'}
            relative
        `}>
            {/* Logo Section */}
            <div className="border-b border-gray-200">
                <LogoSection isExpent={sidebarExpanded} />
            </div>

            {/* Toggle Button */}
            <div className='absolute top-6 -right-5 z-10'>
                <ToggleSideBarButton
                    toggleSideBar={toggleSidebar}
                    isExpent={sidebarExpanded}
                />
            </div>

            {/* Menu Items */}
            <div className="flex-1 py-3 overflow-y-auto hide-scrollbar">
                <nav className="space-y-0 px-4">
                    {menuItems.map((item) => (
                        <div key={item.id} className='relative flex items-center w-full'>
                            <button
                                onClick={() => handleNavigation(item.path)}
                                className={`
                                    w-full flex items-center rounded-2xl
                                    transition-all duration-300 ease-in-out font-inter 
                                    font-medium text-lg
                                    ${isTabActive(item.path)
                                        ? 'bg-green text-white hover:bg-green/90'
                                        : 'text-[#030201] hover:bg-gray-300'
                                    }
                                    ${sidebarExpanded ? 'px-4 py-2.5 justify-start' : 'px-4 py-2.5 justify-center'}
                                `}
                            >
                                <div className={`${isTabActive(item.path) ? 'text-white' : 'text-[#251D18]'}`}>
                                    {item.icon}
                                </div>

                                {sidebarExpanded && (
                                    <span className="ml-3 font-medium truncate text-sm font-inter">
                                        {item.label}
                                    </span>
                                )}
                            </button>

                            {/* Notification Badge - Only show if notification > 0 */}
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
            <SideBarBottomSection sidebarExpanded={sidebarExpanded} StoreName="Faizan Khan" />
        </div>
    );
};

export default SideBar;
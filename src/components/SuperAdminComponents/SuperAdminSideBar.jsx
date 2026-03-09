import React from 'react';
import ToggleSideBarButton from '../DeshBoardComponents/ToggleSideBarButton';
import LogoSection from '../DeshBoardComponents/LogoSection';
import {
    AnalyticsIcon,
    BatchExpiryIcon, ComplianceIcon, CubeIcon, CustomersIcon, CycleCountIcon,
    DeliveryPartnersIcon, DeshboardIcon, FileIcon, GRNIcon,
    InventryIcon, OrdersIcon, PhoneIcon, PicklistIcon,
    PromotionsIcon,
    PurchesIcon, SettingsIcon, StockAlertsIcon,
    StockLedgerIcon, StockWriteOffIcon, StoreIcon, SuppliersIcon,
    TruckIcon,
    UserManagementIcon,
    UserRolesIcon,
    WalletIcon
} from '../../assets/SvgIcons/SvgIcons';
import { useDashboard } from '../../context/DeshBoardContext';
import { SideBarBottomSection } from '../DeshBoardComponents/SideBarBottomSection';
import { useLocation, useNavigate } from 'react-router-dom';

const SuperAdminSideBar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { sidebarExpanded, toggleSidebar, setSelectedTab } = useDashboard(); // Get from context

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard' },
        { id: 'store', label: 'Store', icon: <StoreIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store' },
        { id: 'delivery-partners', label: 'Delivery Partners', icon: <TruckIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/delivery-partners' },
        { id: 'inventory', label: 'Inventory', icon: <CubeIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/inventory' }, // Fixed path
        { id: 'purchase-orders', label: 'Purchase Orders', icon: <FileIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/purchase-orders' },
        { id: 'suppliers', label: 'Suppliers', icon: <SuppliersIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/suppliers' },
        { id: 'grn', label: 'GRN', icon: <GRNIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/grn' },
        { id: 'stock-write-off', label: 'Stock Write-Off', icon: <StockWriteOffIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-write-off' }, // Fixed casing
        { id: 'picklist-packing', label: 'Picklist & Packing', icon: <PicklistIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/picklist-packing' },
        { id: 'cycle-count', label: 'Cycle Count', icon: <CycleCountIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/cycle-count' }, // Fixed casing
        { id: 'stock-ledger', label: 'Stock Ledger', icon: <StockLedgerIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-ledger' }, // Fixed casing
        { id: 'batch-expiry', label: 'Batch & Expiry', icon: <BatchExpiryIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/batch-expiry' }, // Fixed casing
        { id: 'stock-alerts', label: 'Stock Alerts', icon: <StockAlertsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-alerts' },
        { id: 'analytics', label: 'Analytics', icon: <AnalyticsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/analytics' },
        { id: 'users-roles', label: 'Users & Roles', icon: <UserRolesIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/users-roles' },
        { id: 'promotions', label: 'Promotions', icon: <PromotionsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/promotions' },
        { id: 'wallet-rules', label: 'Wallet Rules', icon: <WalletIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/wallet-rules' },
        { id: 'compliance', label: 'Compliance', icon: <ComplianceIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/compliance' }, // Fixed path
        { id: 'settings', label: 'Settings', icon: <SettingsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/settings' },
    ];

    const isTabActive = (path) => {
        // Exact match
        if (location.pathname === path) return true;

        // For store page specifically, highlight it for store-details and store-edit
        if (path === '/dashboard/store' &&
            (location.pathname.startsWith('/dashboard/store-details') ||
                location.pathname.startsWith('/dashboard/store-edit'))) {
            return true;
        }

        // For delivery partners details
        if (path === '/dashboard/delivery-partners' &&
            location.pathname.startsWith('/dashboard/delivery-partners-details')) {
            return true;
        }

        return false;
    };

    const handleNavigation = (path, id,label) => {
        // Update selected tab in context
        setSelectedTab(id);
        // Navigate to the path
        navigate(path);
    };

    return (
        <div className={`
            bg-light h-screen flex flex-col
            transition-all duration-300 ease-in-out 
            ${sidebarExpanded ? 'min-w-55 w-55' : 'w-20'}
            relative border-r border-gray-200
        `}>
            {/* Logo Section */}
            <div className="border-b border-gray-200">
                <LogoSection isExpent={sidebarExpanded} />
            </div>

            {/* Toggle Button */}
            <div className='absolute top-6 -right-3 z-10'>
                <ToggleSideBarButton
                    toggleSideBar={toggleSidebar}
                    isExpent={sidebarExpanded}
                />
            </div>

            {/* Menu Items */}
            <div className="flex-1 py-3 overflow-y-auto hide-scrollbar">
                <nav className="space-y-0 px-3">
                    {menuItems.map((item) => (
                        <div key={item.id} className='relative flex items-center w-full'>
                            <button
                                onClick={() => handleNavigation(item.path, item.id,item.label)}
                                className={`
                                    w-full flex items-center rounded-xl
                                    transition-all duration-300 ease-in-out font-inter 
                                    font-medium text-sm mb-1
                                    ${isTabActive(item.path)
                                        ? 'bg-[#00C900] text-white'
                                        : 'text-gray-700 hover:bg-gray-100'
                                    }
                                    ${sidebarExpanded ? 'px-3 py-2.5 justify-start' : 'px-0 py-2.5 justify-center'}
                                `}
                                title={!sidebarExpanded ? item.label : ''}
                            >
                                <div className={`${isTabActive(item.path) ? 'text-white' : 'text-gray-600'}`}>
                                    {item.icon}
                                </div>

                                {sidebarExpanded && (
                                    <span className="ml-3 font-medium truncate">
                                        {item.label}
                                    </span>
                                )}
                            </button>

                            {/* Notification Badge - Only show if notification > 0 */}
                            {item.notification > 0 && (
                                <div className={`
                                    absolute flex items-center justify-center
                                    bg-red-500 rounded-full
                                    text-white text-xs font-medium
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

export default SuperAdminSideBar;
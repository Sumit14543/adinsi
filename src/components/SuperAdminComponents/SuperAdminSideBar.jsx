import React, { useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ToggleSideBarButton from '../DeshBoardComponents/ToggleSideBarButton';
import LogoSection from '../DeshBoardComponents/LogoSection';
import {
    AnalyticsIcon,
    BatchExpiryIcon,
    ComplianceIcon,
    CubeIcon,
    CustomersIcon,
    CycleCountIcon,
    DeliveryPartnersIcon,
    DeshboardIcon,
    FileIcon,
    GRNIcon,
    InventryIcon,
    OrdersIcon,
    PhoneIcon,
    PicklistIcon,
    PromotionsIcon,
    PurchesIcon,
    SettingsIcon,
    StockAlertsIcon,
    StockLedgerIcon,
    StockWriteOffIcon,
    StoreIcon,
    SuperAdminLogo,
    SuppliersIcon,
    SubscriptionsIcon,
    TruckIcon,
    UserIcon,
    UserManagementIcon,
    UserRolesIcon,
    WalletIcon
} from '../../assets/SvgIcons/SvgIcons';
import { useDashboard } from '../../hooks/useDashboard';
import { useAuth } from '../../hooks/useAuth';
import { SideBarBottomSection } from '../DeshBoardComponents/SideBarBottomSection';

const SuperAdminSideBar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { sidebarExpanded, toggleSidebar, setSelectedTab, selectedTab } = useDashboard();
    const { user } = useAuth();
    const normalizedRole = String(user?.user_type || '').toUpperCase();
    const isOperationsManager = normalizedRole === 'OPERATIONS_MANAGER';
    const isInventoryManager = ['INVENTORY_MANAGER', 'IM', 'HUB_INVENTORY_MANAGER'].includes(normalizedRole);
    const shouldHideRestricted = isOperationsManager || isInventoryManager;

    // Match a menu path to the current location, including detail/edit sub-paths
    const isPathMatching = (menuPath, currentPath) => {
        if (menuPath === '/dashboard') {
            return currentPath === '/dashboard';
        }
        return currentPath === menuPath ||
            currentPath.startsWith(menuPath + '/') ||
            currentPath.startsWith(menuPath + '-');
    };

    const menuItems = useMemo(() => [
        { id: 'dashboard', label: 'Dashboard', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard' },
        { id: 'store', label: 'Store', icon: <StoreIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store' },
        { id: 'delivery-partners', label: 'Delivery Partners', icon: <TruckIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/delivery-partners' },
        { id: 'inventory', label: 'Inventory', icon: <CubeIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/inventory' },
        { id: 'purchase-orders', label: 'Purchase Orders', icon: <FileIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/purchase-orders' },
        { id: 'suppliers', label: 'Suppliers', icon: <SuppliersIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/suppliers' },
        { id: 'grn', label: 'GRN', icon: <GRNIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/grn' },
        { id: 'stock-write-off', label: 'Stock Write-Off', icon: <StockWriteOffIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-write-off' },
        { id: 'picklist-packing', label: 'Picklist & Packing', icon: <PicklistIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/picklist-packing' },
        { id: 'cycle-count', label: 'Cycle Count', icon: <CycleCountIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/cycle-count' },
        { id: 'stock-ledger', label: 'Stock Ledger', icon: <StockLedgerIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-ledger' },
        { id: 'batch-expiry', label: 'Batch & Expiry', icon: <BatchExpiryIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/batch-expiry' },
        { id: 'stock-alerts', label: 'Stock Alerts', icon: <StockAlertsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-alerts' },
        { id: 'analytics', label: 'Analytics', icon: <AnalyticsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/analytics' },
        { id: 'users-roles', label: 'Users & Roles', icon: <UserRolesIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/users-roles' },
        { id: 'warehouse-member', label: 'Warehouse Member', icon: <UserManagementIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/warehouse-member' },
        { id: 'promotions', label: 'Promotions', icon: <PromotionsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/promotions' },
        { id: 'wallet-rules', label: 'Wallet Rules', icon: <WalletIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/wallet-rules' },
        { id: 'compliance', label: 'Compliance', icon: <ComplianceIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/compliance' },
        { id: 'settings', label: 'Settings', icon: <SettingsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/settings' },
        { id: 'profile', label: 'Profile', icon: <UserIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/profile' },
        { id: 'subscriptions', label: 'Subscriptions', icon: <SubscriptionsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/subscriptions' },
    ], []);

    // Hide specific tabs for OPERATIONS_MANAGER and INVENTORY_MANAGER (same set)
    const hiddenForRestricted = useMemo(() => [
        'store',
        'delivery-partners',
        'analytics',
        'users-roles',
        'warehouse-member',
        'promotions',
        'wallet-rules',
        'compliance',
        'settings',
        'subscriptions',
    ], []);

    const displayMenuItems = useMemo(() => (
        shouldHideRestricted
            ? menuItems.filter((item) => !hiddenForRestricted.includes(item.id))
            : menuItems
    ), [shouldHideRestricted, menuItems, hiddenForRestricted]);

    // Sync selected tab with current location
    useEffect(() => {
        const path = location.pathname;

        const match = [...displayMenuItems]
            .sort((a, b) => b.path.length - a.path.length)
            .find((item) => isPathMatching(item.path, path));

        if (match && match.id !== selectedTab) {
            setSelectedTab(match.id);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname, displayMenuItems]);

    const handleNavigation = (path, id) => {
        setSelectedTab(id);
        navigate(path);
    };

    const getActiveId = () => {
        const path = location.pathname;
        const match = [...displayMenuItems]
            .sort((a, b) => b.path.length - a.path.length)
            .find((item) => isPathMatching(item.path, path));
        return match ? match.id : selectedTab;
    };

    const isItemActive = (itemId) => itemId === getActiveId();

    const handleProfile = () => {
        navigate('/dashboard/profile');
    };

    return (
        <div
            className={`
                bg-light h-screen flex flex-col flex-shrink-0
                transition-[width] duration-300 ease-in-out
                ${sidebarExpanded ? 'w-70' : 'w-20'}
                min-w-[80px] max-w-[280px]
                relative border-r border-gray-200
            `}
        >
            {/* Logo Section */}
            <div className="border-b border-gray-200">
                <LogoSection isExpent={sidebarExpanded} icon={<SuperAdminLogo />} />
            </div>

            {/* Toggle Button */}
            <div className="absolute top-6 -right-3 z-10">
                <ToggleSideBarButton toggleSideBar={toggleSidebar} isExpent={sidebarExpanded} />
            </div>

            {/* Menu Items */}
            <div className="flex-1 py-3 overflow-y-auto hide-scrollbar">
                <nav className="space-y-1 px-4">
                    {displayMenuItems.map((item) => (
                        <div key={item.id} className="relative flex items-center w-full">
                            <button
                                onClick={() => handleNavigation(item.path, item.id)}
                                className={`
                                    w-full flex items-center rounded-2xl
                                    transition-all duration-300 ease-in-out font-inter 
                                    font-medium text-sm
                                    ${isItemActive(item.id)
                                        ? 'bg-green text-white hover:bg-green/90'
                                        : 'text-[#030201] hover:bg-gray-100'
                                    }
                                    ${sidebarExpanded ? 'px-4 py-2.5 justify-start' : 'px-4 py-2.5 justify-center'}
                                `}
                                title={!sidebarExpanded ? item.label : ''}
                            >
                                <div className={isItemActive(item.id) ? 'text-white' : 'text-[#251D18]'}>
                                    {item.icon}
                                </div>
                                {sidebarExpanded && (
                                    <span className="ml-3 font-medium truncate">{item.label}</span>
                                )}
                            </button>

                            {/* Notification Badge */}
                            {item.notification > 0 && (
                                <div
                                    className={`
                                        absolute flex items-center justify-center
                                        bg-red-600 rounded-full text-light text-xs font-medium
                                        ${sidebarExpanded
                                            ? 'w-5 h-5 right-2'
                                            : 'w-4 h-4 -top-1 -right-1'
                                        }
                                    `}
                                >
                                    {item.notification > 9 ? '9+' : item.notification}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>
            </div>

            {/* User Profile (Bottom Section) */}
            <SideBarBottomSection
                onClick={handleProfile}
                sidebarExpanded={sidebarExpanded}
                StoreName="Faizan Khan"
            />
        </div>
    );
};

export default SuperAdminSideBar;
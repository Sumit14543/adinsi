import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ToggleSideBarButton from '../DeshBoardComponents/ToggleSideBarButton';
import LogoSection from '../DeshBoardComponents/LogoSection';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
    AnalyticsIcon,
    BagIcon,
    BatchExpiryIcon,
    BoxIcon,
    CentralHubManagerLogo,
    ComplianceIcon,
    CubeIcon,
    CustomersIcon,
    CycleCountIcon,
    DeliveryPartnersIcon,
    DeshboardIcon,
    FileIcon,
    GRNIcon,
    InventoryLogo,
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
    SupportIcon,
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
    const normalizedRole = String(user?.user_type || user?.role || user?.role_name || '').toUpperCase();
    const isOperationsManager = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(normalizedRole);
    const isInventoryManager = ['INVENTORY_MANAGER', 'IM', 'HUB_INVENTORY_MANAGER', 'CENTRAL_HUB_INVENTORY_MANAGER'].includes(normalizedRole) || normalizedRole.includes('INVENTORY');
    const shouldHideRestricted = isOperationsManager || isInventoryManager;

    const [openSubmenus, setOpenSubmenus] = useState(() => {
        const productPaths = ['/dashboard/products', '/dashboard/categories', '/dashboard/sub-categories', '/dashboard/product-requests', '/dashboard/variations', '/dashboard/product-tags', '/dashboard/units', '/dashboard/raw-material-packing', '/dashboard/loose-products'];
        const current = (location.pathname || '').toLowerCase();
        return {
            'products-menu': productPaths.some(p => current.startsWith(p.toLowerCase())),
            'stock-control': current.startsWith('/dashboard/stock-control') || current.startsWith('/dashboard/stock-write-off'),
            'stock-alerts': current.startsWith('/dashboard/stock-alerts'),
            'picklist-packing': current.startsWith('/dashboard/picklist-packing') || current.startsWith('/dashboard/picklist-details'),
        };
    });

    useEffect(() => {
        const current = (location.pathname || '').toLowerCase();
        if (current.startsWith('/dashboard/stock-control') || current.startsWith('/dashboard/stock-write-off')) {
            setOpenSubmenus(prev => ({ ...prev, 'stock-control': true }));
        } else if (current.startsWith('/dashboard/stock-alerts')) {
            setOpenSubmenus(prev => ({ ...prev, 'stock-alerts': true }));
        } else if (current.startsWith('/dashboard/picklist-packing') || current.startsWith('/dashboard/picklist-details')) {
            setOpenSubmenus(prev => ({ ...prev, 'picklist-packing': true }));
        } else {
            const productPaths = ['/dashboard/products', '/dashboard/categories', '/dashboard/sub-categories', '/dashboard/product-requests', '/dashboard/variations', '/dashboard/product-tags', '/dashboard/units', '/dashboard/raw-material-packing', '/dashboard/loose-products'];
            if (productPaths.some(p => current.startsWith(p.toLowerCase()))) {
                setOpenSubmenus(prev => ({ ...prev, 'products-menu': true }));
            }
        }
    }, [location.pathname]);

    const isSubmenuOpen = (itemId) => {
        return Boolean(openSubmenus[itemId]);
    };

    const toggleSubmenu = (itemId) => {
        setOpenSubmenus(prev => ({
            ...prev,
            [itemId]: !prev[itemId]
        }));
    };

    // Match a menu path or item to the current location, including detail/edit sub-paths
    const isPathMatching = (itemOrPath, currentPath) => {
        if (typeof itemOrPath === 'object' && itemOrPath !== null) {
            if (itemOrPath.hasSubmenu && itemOrPath.subItems) {
                return (
                    (itemOrPath.path && isPathMatching(itemOrPath.path, currentPath)) ||
                    itemOrPath.subItems.some(sub => isPathMatching(sub.path, currentPath))
                );
            }
            return isPathMatching(itemOrPath.path, currentPath);
        }

        const menuPath = itemOrPath;
        if (!menuPath || !currentPath) return false;
        const normCurrent = currentPath.toLowerCase();
        const normMenu = menuPath.toLowerCase();

        if (normMenu === '/dashboard') {
            return normCurrent === '/dashboard';
        }
        if (normMenu === '/dashboard/executives' && normCurrent.startsWith('/dashboard/executive')) {
            return true;
        }

        // Context preservation for embedded module details (e.g. suppliers-details opened from Central Hub or Store)
        const searchParams = new URLSearchParams(location.search);
        const fromParam = searchParams.get('from') || location.state?.fromTab || location.state?.originTab;

        if (normCurrent.startsWith('/dashboard/suppliers-details') || normCurrent.startsWith('/dashboard/suppliers-add-edit')) {
            if (fromParam === 'central-hub') {
                return normMenu === '/dashboard/central-hub';
            }
            if (fromParam === 'store') {
                return normMenu === '/dashboard/store';
            }
        }

        // Prevent '/dashboard/store' from matching '/dashboard/store-stock-orders'
        if (normMenu === '/dashboard/store') {
            return (normCurrent === '/dashboard/store' || normCurrent.startsWith('/dashboard/store/') || normCurrent.startsWith('/dashboard/store-')) && !normCurrent.startsWith('/dashboard/store-stock-orders');
        }
        if (normMenu === '/dashboard/user-management' && (normCurrent.startsWith('/dashboard/user-management') || normCurrent.startsWith('/dashboard/users-roles'))) {
            return true;
        }
        if (normMenu === '/dashboard/purchase-orders' && (normCurrent.startsWith('/dashboard/purchase-orders') || normCurrent.startsWith('/dashboard/purchase-order-details') || normCurrent.startsWith('/dashboard/manual-purchase-order'))) {
            return true;
        }
        if (normMenu === '/dashboard/picklist-packing' && (normCurrent.startsWith('/dashboard/picklist-packing') || normCurrent.startsWith('/dashboard/picklist-details'))) {
            return true;
        }
        if (normMenu === '/dashboard/grn' && (normCurrent.startsWith('/dashboard/grn') || normCurrent.startsWith('/dashboard/grn-details'))) {
            return true;
        }
        if ((normMenu === '/dashboard/inventory' || normMenu === '/dashboard/inventory-details') && (normCurrent.startsWith('/dashboard/inventory') || normCurrent.startsWith('/dashboard/inventory-details'))) {
            return true;
        }
        return normCurrent === normMenu ||
            normCurrent.startsWith(normMenu + '/') ||
            normCurrent.startsWith(normMenu + '-');
    };

    const baseMenuItems = useMemo(() => [
        { id: 'dashboard', label: 'Dashboard', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard' },
        { id: 'suppliers', label: 'Supplier', icon: <SuppliersIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/suppliers' },
        { id: 'purchase-orders', label: 'Purchase Order', icon: <PurchesIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/purchase-orders' },
        {
            id: 'products-menu',
            label: 'Products',
            icon: <BagIcon stroke={'currentColor'} width={20} height={20} />,
            notification: 0,
            path: '/dashboard/products',
            hasSubmenu: true,
            subItems: [
                { id: 'all-products', label: 'All Products', path: '/dashboard/products' },
                { id: 'all-categories', label: 'All Categories', path: '/dashboard/categories' },
                { id: 'sub-categories', label: 'Sub Categories', path: '/dashboard/sub-categories' },
                { id: 'product-requests', label: 'Product Requests', path: '/dashboard/product-requests' },
                { id: 'all-variations', label: 'All Variations', path: '/dashboard/variations' },
                { id: 'product-tags', label: 'Product Tags', path: '/dashboard/product-tags' },
                { id: 'all-units', label: 'All Units', path: '/dashboard/units' },
                { id: 'raw-material-packing', label: 'Raw Material Packing', path: '/dashboard/raw-material-packing' }
            ]
        },
        { id: 'central-hub', label: 'Central Hub', icon: <CubeIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/central-hub' },
        { id: 'executives', label: 'Executive', icon: <SupportIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/executives' },
        { id: 'analytics', label: 'Analytics', icon: <AnalyticsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/analytics' },
        { id: 'store', label: 'Store', icon: <StoreIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store' },
        { id: 'customers', label: 'Customer', icon: <CustomersIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/customers' },
        { id: 'users-roles', label: 'Users & Roles', icon: <UserRolesIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/users-roles' },
        { id: 'compliance', label: 'Compliance', icon: <ComplianceIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/compliance' },
        { id: 'wallet-rules', label: 'Wallet Rules', icon: <WalletIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/wallet-rules' },
        { id: 'profile', label: 'Profile', icon: <UserIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/profile' },
        // Additional operational items for restricted managers (Operations Manager / Inventory Manager)
        { id: 'inventory', label: 'Inventory', icon: <CubeIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/inventory' },
        { id: 'grn', label: 'GRN', icon: <GRNIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/grn' },
        { id: 'stock-control', label: 'Stock Audit', icon: <StockWriteOffIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-control' },
        { id: 'stock-ledger', label: 'Stock Ledger', icon: <StockLedgerIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-ledger' },
        { id: 'stock-alerts', label: 'Stock Alerts', icon: <StockAlertsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-alerts' },
        { id: 'picklist-packing', label: 'Picklist & Packing', icon: <PicklistIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/picklist-packing' },
        { id: 'raw-material-packing', label: 'Raw Material Packing', icon: <BoxIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/raw-material-packing' },
        { id: 'batch-expiry', label: 'Batch & Expiry', icon: <BatchExpiryIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/Batch-Expiry' },
        { id: 'promotions', label: 'Promotions', icon: <PromotionsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/promotions' },
        { id: 'settings', label: 'Settings', icon: <SettingsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/settings' },
        { id: 'subscriptions', label: 'Subscriptions', icon: <SubscriptionsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/subscriptions' },
    ], []);

    // Super Admin exact specified order
    const superAdminMenuIds = useMemo(() => [
        'dashboard',
        'suppliers',
        'purchase-orders',
        'products-menu',
        'central-hub',
        'executives',
        'analytics',
        'store',
        'customers',
        'users-roles',
        'compliance',
        'wallet-rules',
        'profile',
    ], []);

    // Central Hub Admin (OPERATIONS_MANAGER / CENTRAL_HUB_ADMIN / CHA) exact specified order (flat layout without subsections)
    const centralHubAdminMenuItems = useMemo(() => [
        { id: 'dashboard', label: 'Dashboard', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard' },
        { id: 'store', label: 'Store', icon: <StoreIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store' },
        { id: 'products', label: 'Product', icon: <BagIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/products' },
        { id: 'inventory', label: 'Inventory', icon: <CubeIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/inventory-details' },
        { id: 'suppliers', label: 'Supplier', icon: <SuppliersIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/suppliers' },
        { id: 'purchase-orders', label: 'Restock', icon: <PurchesIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/purchase-orders' },
        { id: 'grn', label: 'GRN', icon: <GRNIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/grn' },
        { id: 'stock-control', label: 'Stock Audit', icon: <StockWriteOffIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-control' },
        { id: 'stock-ledger', label: 'Stock Ledger', icon: <StockLedgerIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-ledger' },
        { id: 'stock-alerts', label: 'Stock Alert', icon: <StockAlertsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-alerts' },
        { id: 'store-stock-orders', label: 'Store Stock Order', icon: <OrdersIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store-stock-orders' },
        { id: 'picklist-packing', label: 'Picklist & Packing', icon: <PicklistIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/picklist-packing' },
        { id: 'raw-material-packing', label: 'Raw Material Packing', icon: <BoxIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/raw-material-packing' },
        { id: 'batch-expiry', label: 'Batch & Expiry', icon: <BatchExpiryIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/Batch-Expiry' },
        { id: 'user-management', label: 'User Management', icon: <UserManagementIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/user-management' },
        { id: 'profile', label: 'Profile', icon: <UserIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/profile' }
    ], []);

    // Central Hub Inventory Manager (INVENTORY_MANAGER / IM / HUB_INVENTORY_MANAGER) exact specified order (flat layout without subsections)
    const inventoryManagerMenuItems = useMemo(() => [
        { id: 'dashboard', label: 'Dashboard', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard' },
        { id: 'inventory', label: 'Inventory', icon: <CubeIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/inventory-details' },
        { id: 'grn', label: 'GRN', icon: <GRNIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/grn' },
        { id: 'stock-control', label: 'Stock Audit', icon: <StockWriteOffIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-control' },
        { id: 'stock-ledger', label: 'Stock Ledger', icon: <StockLedgerIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-ledger' },
        { id: 'stock-alerts', label: 'Stock Alert', icon: <StockAlertsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-alerts' },
        { id: 'picklist-packing', label: 'Picklist & Packing', icon: <PicklistIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/picklist-packing' },
        { id: 'raw-material-packing', label: 'Raw Material Packing', icon: <BoxIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/raw-material-packing' },
        { id: 'batch-expiry', label: 'Batch & Expiry', icon: <BatchExpiryIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/Batch-Expiry' },
        { id: 'profile', label: 'Profile', icon: <UserIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/profile' }
    ], []);

    const displayMenuItems = useMemo(() => {
        // Central Hub Admin gets exact 14 ordered sections with submenus
        if (isOperationsManager) {
            return centralHubAdminMenuItems;
        }

        // Central Hub Inventory Manager gets exact 9 ordered sections with submenus
        if (isInventoryManager) {
            return inventoryManagerMenuItems;
        }

        // Super Admin gets exact ordered list of items
        return superAdminMenuIds
            .map(id => baseMenuItems.find(item => item.id === id))
            .filter(Boolean);
    }, [isOperationsManager, isInventoryManager, centralHubAdminMenuItems, inventoryManagerMenuItems, superAdminMenuIds, baseMenuItems]);

    const getActiveId = () => {
        const path = location.pathname;
        const searchParams = new URLSearchParams(location.search);
        const fromParam = searchParams.get('from') || location.state?.fromTab || location.state?.originTab;

        if (path.startsWith('/dashboard/suppliers-details') || path.startsWith('/dashboard/suppliers-add-edit')) {
            if (fromParam === 'central-hub') return 'central-hub';
            if (fromParam === 'store') return 'store';
        }

        const match = [...displayMenuItems]
            .sort((a, b) => {
                const lenA = a.hasSubmenu ? Math.max(...a.subItems.map(s => s.path.length)) : a.path.length;
                const lenB = b.hasSubmenu ? Math.max(...b.subItems.map(s => s.path.length)) : b.path.length;
                return lenB - lenA;
            })
            .find((item) => isPathMatching(item, path));
        return match ? match.id : selectedTab;
    };

    // Sync selected tab with current location
    useEffect(() => {
        const activeId = getActiveId();
        if (activeId && activeId !== selectedTab) {
            setSelectedTab(activeId);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname, location.search, location.state, displayMenuItems]);

    const handleNavigation = (path, id, state = null) => {
        setSelectedTab(id);
        if (state) {
            navigate(path, { state });
        } else {
            navigate(path);
        }
    };

    const isItemActive = (itemId) => itemId === getActiveId();

    const isSubActive = (sub) => {
        if (sub.state?.tab) {
            return location.pathname.toLowerCase() === sub.path.toLowerCase() && location.state?.tab === sub.state.tab;
        }
        if (sub.state?.action) {
            return location.pathname.toLowerCase() === sub.path.toLowerCase() && location.state?.action === sub.state.action;
        }
        if (sub.path.toLowerCase() !== location.pathname.toLowerCase()) {
            return isPathMatching(sub.path, location.pathname);
        }
        return !location.state?.tab && !location.state?.action && isPathMatching(sub.path, location.pathname);
    };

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
                <LogoSection isExpent={sidebarExpanded} icon={isInventoryManager ? <InventoryLogo /> : isOperationsManager ? <CentralHubManagerLogo /> : <SuperAdminLogo />} />
            </div>

            {/* Toggle Button */}
            <div className="absolute top-6 -right-3 z-10">
                <ToggleSideBarButton toggleSideBar={toggleSidebar} isExpent={sidebarExpanded} />
            </div>

            {/* Menu Items */}
            <div className="flex-1 py-3 overflow-y-auto hide-scrollbar">
                <nav className="space-y-1 px-4">
                    {displayMenuItems.map((item) => {
                        if (item.hasSubmenu) {
                            const isHeaderActive = isPathMatching(item, location.pathname);

                            return (
                                <div key={item.id} className="flex flex-col w-full">
                                    <button
                                        onClick={() => {
                                            if (!sidebarExpanded) toggleSidebar();
                                            toggleSubmenu(item.id);
                                            const isCurrentSubActive = item.subItems?.some(sub => isPathMatching(sub.path, location.pathname));
                                            if (!isCurrentSubActive && item.path) {
                                                handleNavigation(item.path, item.id);
                                            }
                                        }}
                                        className={`
                                            w-full flex items-center justify-between rounded-2xl
                                            transition-all duration-300 ease-in-out font-inter 
                                            font-medium text-sm cursor-pointer
                                            ${isHeaderActive
                                                ? 'bg-green text-white hover:bg-green/90'
                                                : 'text-[#030201] hover:bg-gray-100'
                                            }
                                            ${sidebarExpanded ? 'px-4 py-2.5' : 'px-4 py-2.5 justify-center'}
                                        `}
                                        title={!sidebarExpanded ? item.label : ''}
                                    >
                                        <div className="flex items-center">
                                            <div className={isHeaderActive ? 'text-white' : 'text-[#251D18]'}>
                                                {item.icon}
                                            </div>
                                            {sidebarExpanded && (
                                                <span className="ml-3 font-medium truncate">{item.label}</span>
                                            )}
                                        </div>
                                        {sidebarExpanded && (
                                            <div
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    toggleSubmenu(item.id);
                                                }}
                                                className="p-1 hover:bg-black/10 rounded-md transition"
                                            >
                                                {isSubmenuOpen(item.id) ? <ChevronUp width={16} height={16} /> : <ChevronDown width={16} height={16} />}
                                            </div>
                                        )}
                                    </button>

                                    {/* Submenu Dropdown List */}
                                    {sidebarExpanded && isSubmenuOpen(item.id) && (
                                        <div className="flex flex-col pl-9 py-1.5 space-y-1 transition-all duration-200">
                                            {item.subItems.map((sub) => {
                                                const subActive = isSubActive(sub);
                                                return (
                                                    <button
                                                        key={sub.id}
                                                        onClick={() => handleNavigation(sub.path, sub.id, sub.state)}
                                                        className={`
                                                            w-full text-left font-inter text-[13px] transition-colors duration-150 py-1 px-2 rounded-lg cursor-pointer
                                                            ${subActive
                                                                ? 'text-green font-semibold'
                                                                : 'text-[#4A5565] hover:text-green font-medium'
                                                            }
                                                        `}
                                                    >
                                                        {sub.label}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            );
                        }

                        return (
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
                        );
                    })}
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

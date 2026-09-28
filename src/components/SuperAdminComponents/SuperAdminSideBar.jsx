import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ToggleSideBarButton from '../DeshBoardComponents/ToggleSideBarButton';
import LogoSection from '../DeshBoardComponents/LogoSection';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
    AnalyticsIcon,
    BagIcon,
    BatchExpiryIcon,
    CentralHubManagerLogo,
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

    const [isProductsOpen, setIsProductsOpen] = useState(() => {
        const productPaths = ['/dashboard/products', '/dashboard/categories', '/dashboard/sub-categories', '/dashboard/product-requests', '/dashboard/variations', '/dashboard/product-tags', '/dashboard/units'];
        return productPaths.some(p => location.pathname.startsWith(p));
    });

    // Auto open products dropdown if navigating to a products sub-path
    useEffect(() => {
        const productPaths = ['/dashboard/products', '/dashboard/categories', '/dashboard/sub-categories', '/dashboard/product-requests', '/dashboard/variations', '/dashboard/product-tags', '/dashboard/units'];
        if (productPaths.some(p => location.pathname.startsWith(p))) {
            setIsProductsOpen(true);
        }
    }, [location.pathname]);

    // Match a menu path or item to the current location, including detail/edit sub-paths
    const isPathMatching = (itemOrPath, currentPath) => {
        if (typeof itemOrPath === 'object' && itemOrPath !== null) {
            if (itemOrPath.hasSubmenu && itemOrPath.subItems) {
                return itemOrPath.subItems.some(sub => isPathMatching(sub.path, currentPath));
            }
            return isPathMatching(itemOrPath.path, currentPath);
        }

        const menuPath = itemOrPath;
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
        { id: 'customers', label: 'Customers', icon: <CustomersIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/customers' },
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
                { id: 'all-units', label: 'All Units', path: '/dashboard/units' }
            ]
        },
        { id: 'inventory', label: 'Inventory', icon: <CubeIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/inventory' },
        { id: 'suppliers', label: 'Suppliers', icon: <SuppliersIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/suppliers' },
        { id: 'purchase-orders', label: 'Purchase Orders', icon: <PurchesIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/purchase-orders' },
        { id: 'grn', label: 'GRN', icon: <GRNIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/grn' },
        { id: 'stock-control', label: 'Stock Audit', icon: <StockWriteOffIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-control' },
        { id: 'stock-ledger', label: 'Stock Ledger', icon: <StockLedgerIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-ledger' },
        { id: 'stock-alerts', label: 'Stock Alerts', icon: <StockAlertsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-alerts' },
        { id: 'picklist-packing', label: 'Picklist & Packing', icon: <PicklistIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/picklist-packing' },
        { id: 'batch-expiry', label: 'Batch & Expiry', icon: <BatchExpiryIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/Batch-Expiry' },
        { id: 'analytics', label: 'Analytics', icon: <AnalyticsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/analytics' },
        { id: 'users-roles', label: 'Users & Roles', icon: <UserRolesIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/users-roles' },
        { id: 'promotions', label: 'Promotions', icon: <PromotionsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/promotions' },
        { id: 'wallet-rules', label: 'Wallet Rules', icon: <WalletIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/wallet-rules' },
        { id: 'compliance', label: 'Compliance', icon: <ComplianceIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/compliance' },
        { id: 'settings', label: 'Settings', icon: <SettingsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/settings' },
        { id: 'profile', label: 'Profile', icon: <UserIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/profile' },
        { id: 'subscriptions', label: 'Subscriptions', icon: <SubscriptionsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/subscriptions' },
    ], []);

    // Hide specific tabs for OPERATIONS_MANAGER and INVENTORY_MANAGER (same set)
    const hiddenForRestricted = useMemo(() => [
        'customers',
        'analytics',
        'users-roles',
        'promotions',
        'wallet-rules',
        'compliance',
        'settings',
        'subscriptions',
    ], []);

    const displayMenuItems = useMemo(() => {
        if (!shouldHideRestricted) return menuItems;
        return menuItems
            .filter((item) => !hiddenForRestricted.includes(item.id))
            .map((item) => {
                if (item.id === 'products-menu') {
                    return {
                        id: 'products-menu',
                        label: 'Products',
                        icon: item.icon,
                        notification: 0,
                        path: '/dashboard/products',
                        hasSubmenu: false,
                    };
                }
                return item;
            });
    }, [shouldHideRestricted, menuItems, hiddenForRestricted]);

    // Sync selected tab with current location
    useEffect(() => {
        const path = location.pathname;

        const match = [...displayMenuItems]
            .sort((a, b) => {
                const lenA = a.hasSubmenu ? Math.max(...a.subItems.map(s => s.path.length)) : a.path.length;
                const lenB = b.hasSubmenu ? Math.max(...b.subItems.map(s => s.path.length)) : b.path.length;
                return lenB - lenA;
            })
            .find((item) => isPathMatching(item, path));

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
            .sort((a, b) => {
                const lenA = a.hasSubmenu ? Math.max(...a.subItems.map(s => s.path.length)) : a.path.length;
                const lenB = b.hasSubmenu ? Math.max(...b.subItems.map(s => s.path.length)) : b.path.length;
                return lenB - lenA;
            })
            .find((item) => isPathMatching(item, path));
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
                <LogoSection isExpent={sidebarExpanded} icon={isOperationsManager ? <CentralHubManagerLogo /> : <SuperAdminLogo />} />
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
                                            setIsProductsOpen(prev => !prev);
                                            handleNavigation(item.path, item.id);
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
                                            <div className="p-1 hover:bg-black/10 rounded-md transition">
                                                {isProductsOpen ? <ChevronUp width={16} height={16} /> : <ChevronDown width={16} height={16} />}
                                            </div>
                                        )}
                                    </button>

                                    {/* Submenu Dropdown List */}
                                    {sidebarExpanded && isProductsOpen && (
                                        <div className="flex flex-col pl-9 py-1.5 space-y-1 transition-all duration-200">
                                            {item.subItems.map((sub) => {
                                                const isSubActive = isPathMatching(sub.path, location.pathname);
                                                return (
                                                    <button
                                                        key={sub.id}
                                                        onClick={() => handleNavigation(sub.path, sub.id)}
                                                        className={`
                                                            w-full text-left font-inter text-[13px] transition-colors duration-150 py-1 px-2 rounded-lg cursor-pointer
                                                            ${isSubActive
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

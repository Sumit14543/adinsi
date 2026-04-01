import React, { useEffect } from 'react';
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
    TruckIcon,
    UserManagementIcon,
    UserRolesIcon,
    WalletIcon
} from '../../assets/SvgIcons/SvgIcons';
import { useDashboard } from '../../context/DeshBoardContext';
import { SideBarBottomSection } from '../DeshBoardComponents/SideBarBottomSection';

const SuperAdminSideBar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { sidebarExpanded, toggleSidebar, setSelectedTab, selectedTab } = useDashboard();

    const menuItems = [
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
        { id: 'promotions', label: 'Promotions', icon: <PromotionsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/promotions' },
        { id: 'wallet-rules', label: 'Wallet Rules', icon: <WalletIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/wallet-rules' },
        { id: 'compliance', label: 'Compliance', icon: <ComplianceIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/compliance' },
        { id: 'settings', label: 'Settings', icon: <SettingsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/settings' },
    ];

    // Sync selected tab with current location (including nested routes)
    useEffect(() => {
        const path = location.pathname;

        // Handle nested routes for Store
        if (path.startsWith('/dashboard/store-details') || path.startsWith('/dashboard/store-edit')) {
            setSelectedTab('store');
        }
        // Handle nested routes for Delivery Partners
        else if (path.startsWith('/dashboard/delivery-partners-details')) {
            setSelectedTab('delivery-partners');
        }
        // Handle other nested routes based on common prefixes
        else if (path.startsWith('/dashboard/order')) {
            setSelectedTab('orders');
        }
        else if (path.startsWith('/dashboard/user')) {
            setSelectedTab('users-roles');
        }
        else if (path.startsWith('/dashboard/promotion')) {
            setSelectedTab('promotions');
        }
        else if (path.startsWith('/dashboard/cycle')) {
            setSelectedTab('cycle-count');
        }
        else if (path.startsWith('/dashboard/batch')) {
            setSelectedTab('batch-expiry');
        }
        else {
            // Exact matches
            const pathToId = {
                '/dashboard': 'dashboard',
                '/dashboard/store': 'store',
                '/dashboard/delivery-partners': 'delivery-partners',
                '/dashboard/inventory': 'inventory',
                '/dashboard/purchase-orders': 'purchase-orders',
                '/dashboard/suppliers': 'suppliers',
                '/dashboard/grn': 'grn',
                '/dashboard/stock-write-off': 'stock-write-off',
                '/dashboard/picklist-packing': 'picklist-packing',
                '/dashboard/cycle-count': 'cycle-count',
                '/dashboard/stock-ledger': 'stock-ledger',
                '/dashboard/batch-expiry': 'batch-expiry',
                '/dashboard/stock-alerts': 'stock-alerts',
                '/dashboard/analytics': 'analytics',
                '/dashboard/users-roles': 'users-roles',
                '/dashboard/promotions': 'promotions',
                '/dashboard/wallet-rules': 'wallet-rules',
                '/dashboard/compliance': 'compliance',
                '/dashboard/settings': 'settings',
            };
            if (pathToId[path]) {
                setSelectedTab(pathToId[path]);
            }
        }
    }, [location.pathname, setSelectedTab]);

    const handleNavigation = (path, id) => {
        navigate(path);
        setSelectedTab(id);
    };

    const isItemActive = (itemId) => itemId === selectedTab;

       const handleProfile = ()=>{
        navigate('/dashboard/profile');
    }

    return (
        <div
            className={`
                bg-light h-screen flex flex-col
                transition-all duration-300 ease-in-out
                ${sidebarExpanded ? 'w-70' : 'w-20'}
                relative border-r border-gray-200
            `}
        >
            {/* Logo Section */}
            <div className="border-b border-gray-200">
                <LogoSection isExpent={sidebarExpanded} icon={<SuperAdminLogo/>} />
            </div>

            {/* Toggle Button */}
            <div className="absolute top-6 -right-3 z-10">
                <ToggleSideBarButton toggleSideBar={toggleSidebar} isExpent={sidebarExpanded} />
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
            <SideBarBottomSection onClick={handleProfile} sidebarExpanded={sidebarExpanded} StoreName="Faizan Khan" />
        </div>
    );
};

export default SuperAdminSideBar;
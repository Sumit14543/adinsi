import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ToggleSideBarButton from '../DeshBoardComponents/ToggleSideBarButton';
import LogoSection from '../DeshBoardComponents/LogoSection';
import {
    BatchExpiryIcon, CustomersIcon, CycleCountIcon,
    DeliveryPartnersIcon, DeshboardIcon, GRNIcon,
    InventryIcon, OrdersIcon, PicklistIcon,
    PurchesIcon, SettingsIcon, StockAlertsIcon,
    StockLedgerIcon, StockWriteOffIcon, StoreAdminLogo, SuppliersIcon,
    UserManagementIcon
} from '../../assets/SvgIcons/SvgIcons';
import { useDashboard } from '../../context/DeshBoardContext'; // Fixed import path
import { SideBarBottomSection } from '../DeshBoardComponents/SideBarBottomSection';

const SideBar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Get context values
    const { sidebarExpanded, toggleSidebar, setSelectedTab, selectedTab } = useDashboard();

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

    // Update selected tab based on location when component mounts or location changes
    useEffect(() => {
        // Handle nested routes
        if (location.pathname.startsWith('/dashboard/order')) {
            setSelectedTab('orders');
        } else if (location.pathname.startsWith('/dashboard/delivery')) {
            setSelectedTab('delivery-partners');
        } else if (location.pathname.startsWith('/dashboard/user')) {
            setSelectedTab('user-management');
        } else if (location.pathname.startsWith('/dashboard/customers')) {
            setSelectedTab('customers-stock');
        } else if (location.pathname.startsWith('/dashboard/cycle')) {
            setSelectedTab('cycle-count');
        } else if (location.pathname.startsWith('/dashboard/batch')) {
            setSelectedTab('batch-expiry');
        } else {
            // Handle exact matches
            const pathToId = {
                '/dashboard': 'dashboard',
                '/dashboard/orders': 'orders',
                '/dashboard/delivery-partners': 'delivery-partners',
                '/dashboard/customers-stock': 'customers-stock',
                '/dashboard/inventory': 'inventory',
                '/dashboard/purchase-orders': 'purchase-orders',
                '/dashboard/suppliers': 'suppliers',
                '/dashboard/grn': 'grn',
                '/dashboard/stock-writeoff': 'stock-writeoff',
                '/dashboard/picklist': 'picklist',
                '/dashboard/cycle-count': 'cycle-count',
                '/dashboard/stock-ledger': 'stock-ledger',
                '/dashboard/batch-expiry': 'batch-expiry',
                '/dashboard/stock-alerts': 'stock-alerts',
                '/dashboard/user-management': 'user-management',
                '/dashboard/settings': 'settings',
            };
            
            if (pathToId[location.pathname]) {
                setSelectedTab(pathToId[location.pathname]);
            }
        }
    }, [location.pathname, setSelectedTab]);

    const handleNavigation = (path, id) => {
        navigate(path);
        setSelectedTab(id);
    };

    // Check if item should be active based on selected tab from context
    const isItemActive = (itemId) => {
        return itemId === selectedTab;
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
                <LogoSection isExpent={sidebarExpanded} icon={<StoreAdminLogo/>} />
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
                <nav className="space-y-1 px-4">
                    {menuItems.map((item) => (
                        <div key={item.id} className='relative flex items-center w-full'>
                            <button
                                onClick={() => handleNavigation(item.path, item.id)}
                                className={`
                                    w-full flex items-center rounded-2xl
                                    transition-all duration-300 ease-in-out font-inter 
                                    font-medium text-lg
                                    ${isItemActive(item.id)
                                        ? 'bg-green text-white hover:bg-green/90'
                                        : 'text-[#030201] hover:bg-gray-300'
                                    }
                                    ${sidebarExpanded ? 'px-4 py-2.5 justify-start' : 'px-4 py-2.5 justify-center'}
                                `}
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
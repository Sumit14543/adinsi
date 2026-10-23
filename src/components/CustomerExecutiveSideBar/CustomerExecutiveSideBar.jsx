import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ToggleSideBarButton from '../DeshBoardComponents/ToggleSideBarButton';
import LogoSection from '../DeshBoardComponents/LogoSection';
import {
    AnalyticsIcon,
    BatchExpiryIcon,
    ComplianceIcon,
    CrocryIcon,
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
    SerachIcon,
    SettingsIcon,
    StockAlertsIcon,
    StockLedgerIcon,
    StockWriteOffIcon,
    StoreIcon,
    ExecutiveLogo,
    SuppliersIcon,
    TruckIcon,
    UserIcon,
    UserManagementIcon,
    UserRolesIcon,
    WalletIcon
} from '../../assets/SvgIcons/SvgIcons';
import { useDashboard } from '../../hooks/useDashboard';
import { SideBarBottomSection } from '../DeshBoardComponents/SideBarBottomSection';
import { SearchAlertIcon } from 'lucide-react';

const CustomerExecutiveSideBar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { sidebarExpanded, toggleSidebar, setSelectedTab, selectedTab } = useDashboard();

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard' },
        { id: 'orders', label: 'Orders', icon: <CrocryIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/all-orders' },
        { id: 'customer-lookup', label: 'Customer Lookup', icon: <SerachIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/customer-lookup' },
        { id: 'register-new-user', label: 'Register New User', icon: <UserIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/register-new-user' },
        { id: 'profile', label: 'Profile', icon: <UserIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/profile' },
        
    ];

    const getActiveId = () => {
        const path = location.pathname;

        // Exact match for dashboard home
        if (path === '/dashboard' || path === '/dashboard/') {
            return 'dashboard';
        }

        // Orders flow (All orders, single order details, assigning, success)
        if (
            path.startsWith('/dashboard/all-orders') ||
            path.startsWith('/dashboard/order-details') ||
            path.startsWith('/dashboard/assign-order') ||
            path.startsWith('/dashboard/order-success') ||
            path.startsWith('/dashboard/orders')
        ) {
            return 'orders';
        }

        if (path.startsWith('/dashboard/customer-lookup')) {
            return 'customer-lookup';
        }

        if (path.startsWith('/dashboard/register-new-user')) {
            return 'register-new-user';
        }

        if (path.startsWith('/dashboard/profile')) {
            return 'profile';
        }

        // Generic fallback for any other menu item
        const match = [...menuItems]
            .filter((item) => item.path !== '/dashboard')
            .sort((a, b) => b.path.length - a.path.length)
            .find((item) => path === item.path || path.startsWith(item.path + '/'));

        return match ? match.id : selectedTab || 'dashboard';
    };

    // Sync selected tab with current location
    useEffect(() => {
        const activeId = getActiveId();
        if (activeId && activeId !== selectedTab) {
            setSelectedTab(activeId);
        }
    }, [location.pathname, setSelectedTab, selectedTab]);

    const handleNavigation = (path, id) => {
        setSelectedTab(id);
        navigate(path);
    };

    const isItemActive = (itemId) => itemId === getActiveId();

    const handleProfile = () => {
        navigate('/dashboard/profile');
    }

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
                <LogoSection isExpent={sidebarExpanded} icon={<ExecutiveLogo />} />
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

export default CustomerExecutiveSideBar;
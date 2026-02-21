import React from 'react';
import ToggleSideBarButton from '../DeshBoardComponents/ToggleSideBarButton';
import LogoSection from '../DeshBoardComponents/LogoSection';
import {
    BatchExpiryIcon, CustomersIcon, CycleCountIcon,
    DeliveryPartnersIcon, DeshboardIcon, GRNIcon,
    InventryIcon, OrdersIcon, PhoneIcon, PicklistIcon,
    PurchesIcon, SettingsIcon, StockAlertsIcon,
    StockLedgerIcon, StockWriteOffIcon, StoreIcon, SuppliersIcon,
    UserManagementIcon
} from '../../assets/SvgIcons/SvgIcons';
import { useDashboard } from '../../context/DeshBoardContext';
import { SideBarBottomSection } from '../DeshBoardComponents/SideBarBottomSection';
import { useLocation, useNavigate } from 'react-router-dom';

const SuperAdminSideBar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { sidebarExpanded, toggleSidebar } = useDashboard(); // Get from context

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard' },
        { id: 'store', label: 'Store', icon: <StoreIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store' },
        // { id: 'globalcatalog', label: 'Global Catalog', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store' },
        // { id: 'analytics', label: 'Analytics', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store' },
        // { id: 'UsersRoles', label: 'Users & Roles', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store' },
        // { id: 'promotions', label: 'Promotions', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store' },
        // { id: 'walletrules', label: 'Wallet Rules', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store' },
        // { id: 'compliance', label: 'Compliance', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store' },
        // { id: 'settings', label: 'Settings', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/store' },

    ];

    const isTabActive = (path) => {
        // Exact match
        if (location.pathname === path) return true;

        // For orders page specifically, highlight it for order-details
        // For orders page specifically, highlight it for order-details
        if (path === '/dashboard/store' &&
            (location.pathname.startsWith('/dashboard/store-details') ||
                location.pathname.startsWith('/dashboard/store-edit'))) {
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
            ${sidebarExpanded ? 'min-w-50' : 'w-20'}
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
                                    font-medium text-lg mb-2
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

export default SuperAdminSideBar;
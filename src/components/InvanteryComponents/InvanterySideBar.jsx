import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ToggleSideBarButton from '../DeshBoardComponents/ToggleSideBarButton';
import LogoSection from '../DeshBoardComponents/LogoSection';
import {
    AnalyticsIcon,
    BannerIcon,
    BatchExpiryIcon,
    BrandIcon,
    ComplianceIcon,
    CubeIcon,
    CustomersIcon,
    CycleCountIcon,
    DeliveryPartnersIcon,
    DeshboardIcon,
    FileIcon,
    FolderIcon,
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
    SuppliersIcon,
    TruckIcon,
    UnitIcon,
    UserIcon,
    UserManagementIcon,
    UserRolesIcon,
    WalletIcon
} from '../../assets/SvgIcons/SvgIcons';
import { useDashboard } from '../../context/DeshBoardContext';
import { SideBarBottomSection } from '../DeshBoardComponents/SideBarBottomSection';
import { toast } from 'sonner';

const InvanterySideBar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { sidebarExpanded, toggleSidebar, setSelectedTab } = useDashboard(); // we still need setSelectedTab to keep context in sync (optional)

    // Define menu items with their path and id
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <DeshboardIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard' },
        { id: 'banner', label: 'Banner', icon: <BannerIcon fill={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/banner' },

        { id: 'products', label: 'Products', icon: <CubeIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/products' },
        { id: 'categories', label: 'Categories', icon: <FolderIcon fill={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/categories' },
        { id: 'sub-categories', label: 'Sub Categories', icon: <FolderIcon fill={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/sub-categories' },
        { id: 'brands', label: 'Brands', icon: <BrandIcon fill={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/brands' },
        { id: 'units', label: 'Units', icon: <TruckIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/units' },
        { id: 'stock-alerts', label: 'Stock Alerts', icon: <StockAlertsIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/stock-alerts' },
        { id: 'profile', label: 'Profile', icon: <UserIcon stroke={'currentColor'} width={20} height={20} />, notification: 0, path: '/dashboard/profile' },
    ];

    // Function to determine if a menu item is active based on current location
    const isItemActive = (item) => {

        // Exact match
        if (location.pathname === item.path) return true;
        // Handle nested routes if needed (uncomment and modify for any items with nested paths)
        if (item.id === "products" && location.pathname.startsWith('/dashboard/add-product')) return true;
        if (item.id === "banner" && location.pathname.startsWith('/dashboard/add-banner')) return true;
        if (item.id === "banner" && location.pathname.startsWith('/dashboard/edit-banner')) return true;

        // if (item.id === 'delivery-partners' && location.pathname.startsWith('/dashboard/delivery-partners')) return true;
        return false;
    };

    // Handle navigation and update context
    const handleNavigation = (path, id) => {
        navigate(path);
        setSelectedTab(id); // keep context in sync if needed elsewhere
    };

    // On every render, sync context with current active item (optional, but ensures consistency)
    React.useEffect(() => {
        const activeItem = menuItems.find(item => isItemActive(item));
        if (activeItem) {
            setSelectedTab(activeItem.id);
        }
    }, [location.pathname, setSelectedTab]);

    const handleProfile = ()=>{
        navigate('/dashboard/profile');
    }

    return (
        <div
            className={`
                bg-light h-screen flex flex-col flex-shrink-0
                transition-[width] duration-300 ease-in-out
                ${sidebarExpanded ? 'w-55' : 'w-20'}
                min-w-[80px] max-w-[280px]
                relative border-r border-gray-200
            `}
        >
            {/* Logo Section */}
            <div className="border-b border-gray-200">
                <LogoSection isExpent={sidebarExpanded} icon={<InventoryLogo/>} />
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
                                    ${isItemActive(item)
                                        ? 'bg-green text-white hover:bg-green/90'
                                        : 'text-[#030201] hover:bg-gray-100'
                                    }
                                    ${sidebarExpanded ? 'px-4 py-2.5 justify-start' : 'px-4 py-2.5 justify-center'}
                                `}
                                title={!sidebarExpanded ? item.label : ''}
                            >
                                <div className={isItemActive(item) ? 'text-white' : 'text-[#251D18]'}>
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

export default InvanterySideBar;
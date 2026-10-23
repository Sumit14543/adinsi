import React from 'react';
import { LogoutIcon } from '../../assets/SvgIcons/SvgIcons';
import { useAuth } from '../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner';
import { logoutApi } from '../../lib/api';
import Cookies from 'js-cookie';

export const SideBarBottomSection = ({ sidebarExpanded, StoreName, onClick }) => {
    // Function to get initials from store name
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const roleMap = {
        'SA': 'Super Admin',
        'AD': 'Store Admin',
        'IM': 'CH-Inventory Manager',
        'CE': 'Executive',
        'CU': 'Executive',
        'DM': 'Delivery Man',
        'SUPER_ADMIN': 'Super Admin',
        'STORE_ADMIN': 'Store Admin',
        'STORE_MANAGER': 'Store Admin',
        'SM': 'Store Admin',
        'STORE_INVENTORY_MANAGER': 'Store Inventory Manager',
        'SIM': 'Store Inventory Manager',
        'INVENTORY_MANAGER': 'CH-Inventory Manager',
        'HUB_INVENTORY_MANAGER': 'CH-Inventory Manager',
        'EXECUTIVE': 'Executive',
        'CUSTOMER': 'Executive',
        'DELIVERY_MAN': 'Delivery Man',
        'OPERATIONS_MANAGER': 'Central Hub Admin',
        'CENTRAL_HUB_ADMIN': 'Central Hub Admin',
        'CHA': 'Central Hub Admin'
    };

    const handleLogout = async (e) => {
        e.stopPropagation();
        const refresh_token = Cookies.get("refresh-token") || localStorage.getItem("refresh-token");

        await logoutApi(refresh_token);
        logout();
        toast.success('Logout Successfully');

        // Clear dashboard preferences
        localStorage.removeItem('dashboard-selected-tab');
        localStorage.removeItem('dashboard-sidebar-expanded');

        // Navigate to login page
        navigate('/login', { replace: true });
    }

    const getInitials = (name) => {
        if (!name || typeof name !== 'string') return 'U';

        const words = name.trim().split(' ');

        if (words.length === 0) return 'U';
        if (words.length === 1) {
            // If only one word, take first two letters or just first letter
            return words[0].charAt(0).toUpperCase();
        }

        // Take first letter of first two words
        return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
    };

    let displayName = ((user?.first_name ? `${user.first_name} ${user.last_name || ''}`.trim() : user?.username || 'User Name')).replace(/Store Manager/gi, 'Store Admin');
    if (/customer/i.test(displayName) && (user?.user_type === 'CUSTOMER' || user?.user_type === 'CU' || user?.user_type === 'EXECUTIVE' || user?.user_type === 'CE' || !user?.user_type)) {
        displayName = displayName.replace(/Customer/gi, 'Executive');
    }

    return (
        <>
            {sidebarExpanded && (
                <div onClick={onClick} className="p-4 border-t border-gray-200 space-y-4 select-text cursor-pointer">
                    {/* User Profile Section */}
                    <div className="flex items-center">
                        {
                            user?.image ?
                                <img
                                    src={user?.image}
                                    alt="Profile"
                                    className='w-10 h-10 rounded-full object-cover border border-gray-200 flex-shrink-0'
                                />
                                :
                                <div className="w-10 h-10 bg-green/20 text-green rounded-full flex items-center justify-center font-bold font-inter text-[16px] flex-shrink-0">
                                    {getInitials(displayName)}
                                </div>
                        }

                        <div className="ml-3 min-w-0 max-w-45">
                            <p className="text-sm font-medium font-inter truncate text-gray-900">
                                {displayName}
                            </p>
                            <p className="text-xs font-inter font-normal truncate text-[#7E6F67]">{roleMap[user?.user_type] || (user?.user_type === 'STORE_MANAGER' ? 'Store Admin' : user?.user_type || 'User Role')}</p>
                        </div>
                    </div>

                    {/* Logout Button - Full Width */}
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center px-4 py-2.5 
                     border-2 border-[#EEEBE8] rounded-2xl bg-white 
                     font-inter gap-3
                     text-[#251D18] text-sm font-medium
                     hover:bg-gray-50 hover:border-[#EEEBE8]/50
                     transition-all duration-200 ease-in-out
                     focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
                    >
                        <LogoutIcon width={20} height={20} />
                        Logout
                    </button>
                </div>
            )}

            {!sidebarExpanded && (
                <div className="p-4 border-t border-gray-200 space-y-4">
                    {/* User Icon - Collapsed */}
                    <div className="flex justify-center">
                        <div onClick={onClick} title="Profile" className="w-10 h-10 cursor-pointer bg-green/20 font-inter text-[16px] font-bold rounded-full flex items-center justify-center text-green">
                            {getInitials(displayName)}
                        </div>
                    </div>

                    {/* Logout Button - Collapsed (Icon Only) */}
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center p-2 
                     border-2 border-[#EEEBE8]  rounded-2xl bg-white 
                     text-gray-700
                     hover:bg-gray-100 hover:border-[#EEEBE8]/50
                     transition-all duration-200 ease-in-out
                     focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
                        title="Logout"
                    >
                        <LogoutIcon width={20} height={20} />
                    </button>
                </div>
            )}
        </>
    );
};

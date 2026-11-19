import React, { useEffect, useState } from 'react';
import { NotificationIcon, AlertIcon, BellIcon2, WarningIcon } from '../../../assets/SvgIcons/SvgIcons';
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2';

const ProductNotifications = ({
  notifications = [],
  onMarkAsRead,
  onMarkAllAsRead,
  onViewProduct,
}) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  const getStatusStyles = (status) => {
    switch (status) {
      case 'High':
        return {
          badgeBg: 'bg-red-50',
          badgeBorder: 'border-red-200',
          badgeText: 'text-red-700',
          iconBg: 'bg-red-100',
          iconStroke: '#DC2626',
          dotColor: 'bg-red-500',
          cardBorder: 'border-red-200',
          cardBg: 'bg-red-50/30',
        };
      case 'Medium':
        return {
          badgeBg: 'bg-yellow-50',
          badgeBorder: 'border-yellow-200',
          badgeText: 'text-yellow-700',
          iconBg: 'bg-yellow-100',
          iconStroke: '#EAB308',
          dotColor: 'bg-yellow-500',
          cardBorder: 'border-yellow-200',
          cardBg: 'bg-yellow-50/30',
        };
      case 'Low':
      case 'New':
        return {
          badgeBg: 'bg-green-50',
          badgeBorder: 'border-green-200',
          badgeText: 'text-green-700',
          iconBg: 'bg-green-100',
          iconStroke: '#22C55E',
          dotColor: 'bg-green-500',
          cardBorder: 'border-green-200',
          cardBg: 'bg-green-50/30',
        };
      default:
        return {
          badgeBg: 'bg-gray-50',
          badgeBorder: 'border-gray-200',
          badgeText: 'text-gray-700',
          iconBg: 'bg-gray-100',
          iconStroke: '#6B7280',
          dotColor: 'bg-gray-500',
          cardBorder: 'border-gray-200',
          cardBg: 'bg-white',
        };
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'High':
        return <AlertIcon width={16} height={16} stroke={'#DC2626'} />;
      case 'Medium':
        return <WarningIcon width={16} height={16} stroke={'#EAB308'} />;
      case 'Low':
      case 'New':
        return <BellIcon2 width={16} height={16} stroke={'#22C55E'} />;
      default:
        return <NotificationIcon width={16} height={16} stroke={'#6B7280'} />;
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  if (loading) {
    return <Skeleton2 />;
  }

  return (
    <div className="pb-30 mt-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="font-inter font-medium text-[16px] text-dark leading-6">Recent Alerts</h1>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">{notifications.length} notifications</span>
          {unreadCount > 0 && onMarkAllAsRead && (
            <button
              type="button"
              onClick={onMarkAllAsRead}
              className="text-xs text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
            >
              Mark all as read
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="bg-white border border-bordrColor rounded-2xl p-8 text-center text-gray-500 text-sm">
            No product notifications
          </div>
        ) : (
          notifications.map((notification) => {
            const styles = getStatusStyles(notification.status);

            return (
              <div
                key={notification.id}
                className={`${notification.status === 'High' ? 'bg-[#B84F0A0D] border-[#B84F0A80]' : 'bg-white border-bordrColor'} border ${!notification.read ? styles.cardBg : ''} 
                          px-5 py-4 rounded-2xl flex gap-4 transition-all`}
              >
                {/* Icon with status-based background */}
                <div className={`w-8 h-8 rounded-xl flex justify-center items-center ${styles.iconBg} flex-shrink-0`}>
                  {getStatusIcon(notification.status)}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-inter font-medium text-[16px] text-dark leading-6">
                      {notification.product}
                    </span>
                    <span className="text-xs text-gray-500">{notification.sku}</span>
                  </div>

                  <div className="font-inter font-normal text-sm text-[#7E6F67] leading-5 mt-1">
                    {notification.message}
                  </div>

                  <div className="flex items-center gap-3 mt-2">
                    <div className="font-inter font-normal text-xs text-[#7E6F67] leading-4">
                      {notification.time}
                    </div>
                    {!notification.read && onMarkAsRead && (
                      <button
                        type="button"
                        onClick={() => onMarkAsRead(notification.id)}
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                      >
                        Mark as read
                      </button>
                    )}
                    {onViewProduct && (
                      <button
                        type="button"
                        onClick={() => onViewProduct(notification.product || notification.title)}
                        className="text-xs text-[#00A63E] hover:underline font-medium cursor-pointer"
                      >
                        View in Products
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ProductNotifications;

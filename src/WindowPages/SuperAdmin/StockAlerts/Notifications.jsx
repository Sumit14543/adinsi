import React, { useEffect, useState } from 'react'
import { NotificationIcon, AlertIcon, BellIcon2, WarningIcon } from '../../../assets/SvgIcons/SvgIcons'
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2';

const Notifications = () => {
    const [loading, setLoading] = useState(false)


    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        // Cleanup function to prevent memory leaks
        return () => clearTimeout(timer);
    }, [setLoading]);
    // Generate 10 dummy notifications
    const notifications = [
        {
            id: 1,
            title: 'Amul Full Cream Milk',
            product: 'Amul Full Cream Milk',
            sku: 'MILK001',
            message: 'Stock is below minimum threshold (5/20). Only 0.3 days of stock remaining.',
            status: 'High',
            time: '13/1/2025, 9:15:00 am',
            read: false
        },
        {
            id: 2,
            title: 'Aashirvaad Atta',
            product: 'Aashirvaad Atta',
            sku: 'ATA001',
            message: 'Stock is running low (15/25). Only 1.9 days of stock remaining.',
            status: 'Medium',
            time: '13/1/2025, 8:30:00 am',
            read: true
        },
        {
            id: 3,
            title: 'Fresh Paneer',
            product: 'Fresh Paneer',
            sku: 'PNR001',
            message: 'Stock is critical (0/10). Out of stock! Immediate reorder required.',
            status: 'High',
            time: '12/1/2025, 4:45:00 pm',
            read: false
        },
        {
            id: 4,
            title: 'Tata Salt',
            product: 'Tata Salt',
            sku: 'SLT001',
            message: 'Stock is above maximum threshold (200/150). Consider reducing orders.',
            status: 'Low',
            time: '12/1/2025, 2:20:00 pm',
            read: true
        },
        {
            id: 5,
            title: 'Colgate Toothpaste',
            product: 'Colgate Toothpaste',
            sku: 'TTH001',
            message: 'Stock is below minimum threshold (8/25). Only 0.8 days of stock remaining.',
            status: 'High',
            time: '12/1/2025, 11:05:00 am',
            read: false
        },
        {
            id: 6,
            title: 'Basmati Rice',
            product: 'Basmati Rice',
            sku: 'RCE001',
            message: 'Stock is running low (18/25). Only 1.2 days of stock remaining.',
            status: 'Medium',
            time: '11/1/2025, 3:30:00 pm',
            read: true
        },
        {
            id: 7,
            title: 'Kissan Ketchup',
            product: 'Kissan Ketchup',
            sku: 'KTP001',
            message: 'Stock is critical (3/12). Only 0.5 days of stock remaining.',
            status: 'High',
            time: '11/1/2025, 10:15:00 am',
            read: false
        },
        {
            id: 8,
            title: 'Nescafe Coffee',
            product: 'Nescafe Coffee',
            sku: 'CFE001',
            message: 'Stock is below minimum threshold (8/15). Only 1.6 days of stock remaining.',
            status: 'Medium',
            time: '10/1/2025, 2:45:00 pm',
            read: true
        },
        {
            id: 9,
            title: 'Coca Cola',
            product: 'Coca Cola',
            sku: 'CLA001',
            message: 'Stock is above maximum threshold (180/120). Overstock alert.',
            status: 'Low',
            time: '10/1/2025, 9:30:00 am',
            read: false
        },
        {
            id: 10,
            title: 'Oreo Cookies',
            product: 'Oreo Cookies',
            sku: 'COK001',
            message: 'Stock is running low (12/25). Only 1.2 days of stock remaining.',
            status: 'Medium',
            time: '09/1/2025, 4:10:00 pm',
            read: true
        }
    ];

    // Get status-specific styles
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
                    cardBg: 'bg-red-50/30'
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
                    cardBg: 'bg-yellow-50/30'
                };
            case 'Low':
                return {
                    badgeBg: 'bg-green-50',
                    badgeBorder: 'border-green-200',
                    badgeText: 'text-green-700',
                    iconBg: 'bg-green-100',
                    iconStroke: '#22C55E',
                    dotColor: 'bg-green-500',
                    cardBorder: 'border-green-200',
                    cardBg: 'bg-green-50/30'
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
                    cardBg: 'bg-white'
                };
        }
    };

    // Get appropriate icon based on status
    const getStatusIcon = (status) => {
        switch (status) {
            case 'High':
                return <AlertIcon width={16} height={16} stroke={'#DC2626'} />;
            case 'Medium':
                return <WarningIcon width={16} height={16} stroke={'#EAB308'} />;
            case 'Low':
                return <BellIcon2 width={16} height={16} stroke={'#22C55E'} />;
            default:
                return <NotificationIcon width={16} height={16} stroke={'#6B7280'} />;
        }
    };

    if (loading) {
        return (
            <Skeleton2 />
        )
    }

    return (
        <div className='pb-30 mt-4'>
            <div className='flex items-center justify-between mb-4'>
                <h1 className='font-inter font-medium text-[16px] text-dark leading-6'>Recent Alerts</h1>
                <span className='text-xs text-gray-500'>{notifications.length} notifications</span>
            </div>

            <div className='space-y-3'>
                {notifications.map((notification) => {
                    const styles = getStatusStyles(notification.status);

                    return (
                        <div
                            key={notification.id}
                            className={`${notification.status === 'High' ? 'bg-[#B84F0A0D] border-[#B84F0A80]':'bg-white border-bordrColor'} border } ${!notification.read ? styles.cardBg : ''} 
                                      px-5 py-4 rounded-2xl flex gap-4 transition-all `}
                        >
                            {/* Icon with status-based background */}
                            <div className={`w-8 h-8 rounded-xl flex justify-center items-center ${styles.iconBg} flex-shrink-0`}>
                                {getStatusIcon(notification.status)}
                            </div>

                            {/* Content */}
                            <div className='flex-1'>
                                <div className='flex items-center gap-3 flex-wrap'>
                                    <span className='font-inter font-medium text-[16px] text-dark leading-6'>
                                        {notification.product}
                                    </span>
                                    <span className='text-xs text-gray-500'>{notification.sku}</span>
                                    <div className={`${styles.badgeBg} border ${styles.badgeBorder} px-3 py-1 ${styles.badgeText} text-[12px] rounded-full`}>
                                        {notification.status}
                                    </div>
                                    {!notification.read && (
                                        <div className={`w-2 h-2 rounded-full ${styles.dotColor}`}></div>
                                    )}
                                </div>

                                <div className='font-inter font-normal text-sm text-[#7E6F67] leading-5 mt-1'>
                                    {notification.message}
                                </div>

                                <div className='flex items-center gap-3 mt-2'>
                                    <div className='font-inter font-normal text-xs text-[#7E6F67] leading-4'>
                                        {notification.time}
                                    </div>
                                    {!notification.read && (
                                        <button className='text-xs text-blue-600 hover:text-blue-800 font-medium'>
                                            Mark as read
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

        </div>
    );
};

export default Notifications;
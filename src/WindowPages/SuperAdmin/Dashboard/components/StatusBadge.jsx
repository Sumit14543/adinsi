import React from 'react'
import { CrocryIcon, DownIcon, GrowIcon, RupeeIcon, UserIcon, StoreIcon, ClockIcon, CycleIcon, CubeIcon, InventryIcon, BatchExpiryIcon, SuppliersIcon } from '../../../../assets/SvgIcons/SvgIcons'
import { useAuth } from '../../../../hooks/useAuth'

const StatusBadge = () => {
    const { user } = useAuth()
    const normalizedRole = String(user?.user_type || '').toUpperCase()
    const isRestricted = ['OPERATIONS_MANAGER', 'INVENTORY_MANAGER', 'IM', 'HUB_INVENTORY_MANAGER'].includes(normalizedRole)

    const productKpiData = [
        {
            id: 1,
            title: 'Total Products',
            value: '1,284',
            subtitle: 'Across 12 categories',
            trend: '+24 new',
            trendUp: true
        },
        {
            id: 2,
            title: 'In Stock',
            value: '987',
            subtitle: '76% availability',
            trend: '+3%',
            trendUp: true
        },
        {
            id: 3,
            title: 'Low Stock',
            value: '156',
            subtitle: 'Needs attention',
            trend: '+12',
            trendUp: false
        },
        {
            id: 4,
            title: 'Out of Stock',
            value: '43',
            subtitle: 'Urgent restock',
            trend: '-5',
            trendUp: true
        },
        {
            id: 5,
            title: 'Total Categories',
            value: '12',
            subtitle: '8 sub-categories',
            trend: null,
            trendUp: true
        },
        {
            id: 6,
            title: 'Total Brands',
            value: '24',
            subtitle: 'Top: SoundMax',
            trend: '+2',
            trendUp: true
        }
    ]

    const defaultKpiData = [
        {
            id: 1,
            title: 'Total Stores',
            value: '5',
            subtitle: '3 active',
            trend: null,
            trendUp: true
        },
        {
            id: 2,
            title: 'Total Orders',
            value: '15,789',
            trend: '+12%',
            trendUp: true
        },
        {
            id: 3,
            title: 'Total Revenue',
            value: '₹45.7L',
            trend: '+8%',
            trendUp: true
        },
        {
            id: 4,
            title: 'Total Customers',
            value: '8,945',
            trend: '+156 this week',
            trendUp: true
        },
        {
            id: 5,
            title: 'Delivery Partners',
            value: '53',
            subtitle: '45 online now',
            trend: null,
            trendUp: true
        },
        {
            id: 6,
            title: 'Avg Delivery Time',
            value: '28 min',
            trend: '-3 min',
            trendUp: false
        }
    ]

    const kpiData = isRestricted ? productKpiData : defaultKpiData

    const getIcon = (title) => {
        switch (title.toLowerCase()) {
            case 'total revenue':
                return <RupeeIcon width={20} height={20} stroke={'#9333EA'} />;
            case 'total orders':
                return <CrocryIcon width={20} height={20} stroke={'#16A34A'} />;
            case 'total stores':
                return <StoreIcon width={20} height={20} stroke={'#2563EB'} />;
            case 'total customers':
                return <UserIcon width={20} height={20} stroke={'#EA580C'} />;
            case 'delivery partners':
                return <CycleIcon width={20} height={20} stroke={'#0891B2'} />;
            case 'avg delivery time':
                return <ClockIcon width={20} height={20} stroke={'#DB2777'} />;
            case 'total products':
                return <CubeIcon width={20} height={20} stroke={'#2563EB'} />;
            case 'in stock':
                return <InventryIcon width={20} height={20} stroke={'#16A34A'} />;
            case 'low stock':
                return <BatchExpiryIcon width={20} height={20} stroke={'#EA580C'} />;
            case 'out of stock':
                return <CycleIcon width={20} height={20} stroke={'#DC2626'} />;
            case 'total categories':
                return <SuppliersIcon width={20} height={20} stroke={'#9333EA'} />;
            case 'total brands':
                return <StoreIcon width={20} height={20} stroke={'#0891B2'} />;
            default:
                return <UserIcon width={20} height={20} stroke={'#6E6F72'} />;
        }
    }

    const getBgColor = (title) => {
        switch (title.toLowerCase()) {
            case 'total revenue':
                return 'bg-[#F3E8FF]';
            case 'total orders':
                return 'bg-[#DCFCE7]';
            case 'total stores':
                return 'bg-[#DBEAFE]';
            case 'total customers':
                return 'bg-[#FFEDD5]';
            case 'delivery partners':
                return 'bg-[#CFFAFE]';
            case 'avg delivery time':
                return 'bg-[#FCE7F3]';
            case 'total products':
                return 'bg-[#DBEAFE]';
            case 'in stock':
                return 'bg-[#DCFCE7]';
            case 'low stock':
                return 'bg-[#FFEDD5]';
            case 'out of stock':
                return 'bg-[#FFE2E2]';
            case 'total categories':
                return 'bg-[#F3E8FF]';
            case 'total brands':
                return 'bg-[#CFFAFE]';
            default:
                return 'bg-[#F3F3F3]';
        }
    }

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-4 mt-4'>
            {kpiData.map((kpi) => (
                <div key={kpi.id} className='bg-white flex items-center justify-between rounded-xl p-3 border border-gray-200'>
                    <div>
                        <div className={`w-9 h-9 rounded-xl flex justify-center items-center ${getBgColor(kpi.title)}`}>
                            {getIcon(kpi.title)}
                        </div>
                        <div className='flex flex-col'>
                            <span className='text-2xl font-bold font-inter text-dark mt-2'>{kpi.value}</span>
                            {kpi.subtitle && (
                                <span className='text-xs text-gray-400'>{kpi.subtitle}</span>
                            )}
                            {kpi.trend && (
                                <div className='flex items-center gap-1'>
                                    {kpi.trendUp ? (
                                        <GrowIcon width={16} height={16} stroke={kpi.title === 'Avg Delivery Time' ? '#DC2626' : '#16A34A'} />
                                    ) : (
                                        <DownIcon width={16} height={16} stroke={'#DC2626'} />
                                    )}
                                    <span className={`text-sm font-semibold py-1 rounded ${kpi.trendUp
                                            ? kpi.title === 'Avg Delivery Time'
                                                ? 'text-red-600'
                                                : 'text-green-600'
                                            : 'text-red-600'
                                        }`}>
                                        {kpi.trend}
                                    </span>
                                </div>
                            )}

                        </div>
                        <h3 className='text-sm font-normal font-inter text-gray-500 mb-1'>{kpi.title}</h3>

                    </div>

                </div>
            ))}
        </div>
    )
}

export default StatusBadge
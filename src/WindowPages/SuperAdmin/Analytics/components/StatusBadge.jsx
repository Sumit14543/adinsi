import React from 'react'
import { CrocryIcon, DownIcon, GrowIcon, RupeeIcon, UserIcon } from '../../../../assets/SvgIcons/SvgIcons'

const StatusBadge = () => {
    const kpiData = [
        {
            id: 1,
            title: 'Total Revenue',
            value: '₹45.7L',
            trend: '+12.5%',
            trendUp: true
        },
        {
            id: 2,
            title: 'Total Orders',
            value: '15,789',
            trend: '+8.3%',
            trendUp: true
        },
        {
            id: 3,
            title: 'Avg Order Value',
            value: '₹289',
            trend: '-2.1%',
            trendUp: false
        },
        {
            id: 4,
            title: 'New Customers',
            value: '417',
            trend: '+15.7%',
            trendUp: true
        }
    ]

    const getIcon = (title) => {
        switch (title.toLowerCase()) {
            case 'total revenue':
                return <RupeeIcon width={24} height={24} stroke={'#16A34A'} />;
            case 'total orders':
                return <CrocryIcon width={24} height={24} stroke={'#2563EB'} />;
            case 'avg order value':
                return <RupeeIcon width={24} height={24} stroke={'#9333EA'} />;
            default:

                return <UserIcon width={24} height={24} stroke={'#6E6F72'} />;
        }

    }

    const getBgColor = (title) => {
        switch (title.toLowerCase()) {
            case 'total revenue':
                return 'bg-[#DCFCE7]';
            case 'total orders':
                return 'bg-[#DBEAFE]';
            case 'avg order value':
                return 'bg-[#F3E8FF]';
            default:

                return 'bg-[#F3F3F3]';
        }

    }
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 mt-4'>
            {kpiData.map((kpi) => (
                <div key={kpi.id} className='bg-white flex items-center justify-between rounded-xl p-3  border border-gray-200'>
                    <div >
                        <h3 className='text-sm font-medium font-inter text-gray-500 mb-1'>{kpi.title}</h3>
                        <div className='flex flex-col'>
                            <span className='text-2xl font-bold text-dark'>{kpi.value}</span>
                            <div className='flex items-center gap-1'>
                                {

                                    kpi.trendUp ? <GrowIcon width={16} height={16} stroke={'#16A34A'} /> : <DownIcon width={16} height={16} stroke={'#DC2626'} />
                                }
                                <span className={`text-sm font-semibold py-1 rounded ${kpi.trendUp
                                    ? 'text-green-600 '
                                    : 'text-red-600 '
                                    }`}>
                                    {kpi.trend}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className={`w-12 h-12 rounded-full flex justify-center items-center ${getBgColor(kpi.title)}`}>
                        {getIcon(kpi.title)}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default StatusBadge
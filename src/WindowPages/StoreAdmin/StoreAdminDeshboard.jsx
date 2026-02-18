import React from 'react'
import Title from '../../components/DeshBoardComponents/common/Title'
import DeshBoardCard from '../../components/DeshBoardComponents/DeshBoardCard'
import { CrocryIcon, CubeIcon, DeliveryPartnersIcon, DollarIcon, GrowIcon, IIcon } from '../../assets/SvgIcons/SvgIcons'

const StoreAdminDeshboard = () => {
    const deshboardData = [
        {
            title: 'Total Orders Today',
            icon: <CrocryIcon stroke={'#155DFC'} />,
            iconBgClass: 'bg-blue-50',
            value: 45,
            des: '+12% from yesterday' // positive - green
        },
        {
            title: 'Pending Orders',
            icon: <IIcon stroke={'#F54900'} />,
            iconBgClass: 'bg-orange-50',
            value: 12,
            des: '-3% from yesterday' // negative - red
        },
        {
            title: 'Out for Delivery',
            icon: <DeliveryPartnersIcon stroke={'#9810FA'} />,
            iconBgClass: 'bg-purple-50',
            value: 23,
            des: '+8% from yesterday' // positive - green
        },
        {
            title: 'Delivered Today',
            icon: <GrowIcon stroke={'#00A63E'} />,
            iconBgClass: 'bg-green-50',
            value: 35,
            des: '+15% from yesterday' // positive - green
        },
        {
            title: 'Active Delivery Partners',
            icon: <DeliveryPartnersIcon stroke={'#4F39F6'} />,
            iconBgClass: 'bg-indigo-50',
            value: 8,
            des: '0% from yesterday' // zero - gray
        },
        {
            title: 'Cash in Hand (COD)',
            icon: <DollarIcon stroke={'#E7000B'} />,
            iconBgClass: 'bg-red-50',
            value: '45,223',
            des: '+5,200 from yesterday' // positive - green
        },
        {
            title: 'Cancelled Orders',
            icon: <CrocryIcon stroke={'#F54900'} />,
            iconBgClass: 'bg-red-50',
            value: 5,
            des: '-2% from yesterday' // negative - red
        },
        {
            title: 'Returns',
            icon: <CrocryIcon stroke={'#F54900'} />,
            iconBgClass: 'bg-gray-50',
            value: 3,
            des: '0% from yesterday' // zero - gray
        }
    ];

    // Dummy data for low stock alerts
    const lowStockAlerts = [
        {
            productName: 'Tomatoes',
            currentStock: 5,
            reorderLevel: 20,
            unit: 'kg',
            status: 'Critical'
        },
        {
            productName: 'Potatoes',
            currentStock: 8,
            reorderLevel: 25,
            unit: 'kg',
            status: 'Low'
        },
        {
            productName: 'Onions',
            currentStock: 3,
            reorderLevel: 15,
            unit: 'kg',
            status: 'Critical'
        },
        {
            productName: 'Rice (Basmati)',
            currentStock: 10,
            reorderLevel: 30,
            unit: 'kg',
            status: 'Low'
        },
        {
            productName: 'Cooking Oil',
            currentStock: 4,
            reorderLevel: 12,
            unit: 'liters',
            status: 'Critical'
        },
        {
            productName: 'Chicken',
            currentStock: 6,
            reorderLevel: 18,
            unit: 'kg',
            status: 'Low'
        },
        {
            productName: 'Milk',
            currentStock: 2,
            reorderLevel: 15,
            unit: 'liters',
            status: 'Critical'
        }
    ];

    // Function to get status color
    const getStatusColor = (status) => {
        return status === 'Critical'
            ? 'bg-red-100 text-red-600'
            : 'bg-yellow-100 text-yellow-700';
    };

    // Dummy data for recent orders
    const recentOrders = [
        {
            orderId: '#ORD-001',
            customer: 'Rajesh Kumar',
            amount: '₹450',
            status: 'Delivered',
            time: '10 mins ago'
        },
        {
            orderId: '#ORD-002',
            customer: 'Priya Sharma',
            amount: '₹890',
            status: 'Preparing',
            time: '25 mins ago'
        },
        {
            orderId: '#ORD-003',
            customer: 'Amit Patel',
            amount: '₹1,250',
            status: 'Out for Delivery',
            time: '40 mins ago'
        },
        {
            orderId: '#ORD-004',
            customer: 'Sunita Reddy',
            amount: '₹320',
            status: 'Delivered',
            time: '1 hour ago'
        },
        {
            orderId: '#ORD-005',
            customer: 'Vikram Singh',
            amount: '₹2,100',
            status: 'Pending',
            time: '2 hours ago'
        },
        {
            orderId: '#ORD-006',
            customer: 'Meera Nair',
            amount: '₹675',
            status: 'Preparing',
            time: '3 hours ago'
        }
    ];

    // Function to get status badge color
    const getOrderStatusColor = (status) => {
        switch (status) {
            case 'Delivered':
                return 'bg-green-100 text-green-700';
            case 'Out for Delivery':
                return 'bg-blue-100 text-blue-700';
            case 'Preparing':
                return 'bg-purple-100 text-purple-700';
            case 'Pending':
                return 'bg-yellow-100 text-yellow-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="p-6">
            {/* Responsive grid with different breakpoints */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-5">
                {
                    deshboardData.map((item, index) => (
                        <DeshBoardCard key={index} item={item} />
                    ))
                }
            </div>

            <div className='flex gap-5 flex-col lg:flex-row'>
                {/* Low Stock Alerts */}
                <div className='bg-white w-full lg:w-1/2 border border-gray-200 rounded-lg p-6'>
                    <div className='flex flex-row gap-3 items-center mb-2'>
                        <CubeIcon width={20} height={20} stroke={'black'} />
                        <p className='font-semibold text-[16px] text-gray-900 font-inter'>Low Stock Alerts</p>
                    </div>
                    <h1 className='text-gray-500 text-[14px] font-inter font-normal leading-6 mb-4'>
                        Products below reorder level
                    </h1>

                    {/* Scrollable container with max height using Tailwind */}
                    <div className=' overflow-y-auto space-y-3 pr-2'>
                        {lowStockAlerts.map((alert, index) => (
                            <div key={index} className='flex flex-row justify-between items-center px-4 py-3 border rounded-xl border-gray-200 hover:shadow-sm transition-shadow'>
                                <div>
                                    <p className='font-inter font-medium text-[15px] text-gray-900 leading-6'>
                                        {alert.productName}
                                    </p>
                                    <p className='font-inter font-normal text-sm text-gray-500 leading-5'>
                                        Current: {alert.currentStock} {alert.unit} • Reorder: {alert.reorderLevel} {alert.unit}
                                    </p>
                                </div>
                                <div className={`rounded-full ${getStatusColor(alert.status)} flex justify-center items-center px-4 py-1.5`}>
                                    <p className='font-inter text-xs font-medium'>{alert.status}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* View all link */}

                </div>

                {/* Recent Orders */}
                <div className='bg-white border w-full lg:w-1/2 border-gray-200 rounded-lg p-6'>
                    <div className='flex flex-row justify-between items-center mb-4'>
                        <p className='font-semibold text-[16px] text-gray-900 font-inter'>Recent Orders</p>

                    </div>

                    {/* Scrollable container for recent orders using Tailwind */}
                    <div className=' overflow-y-auto space-y-3 pr-2'>
                        {recentOrders.map((order, index) => (
                            <div key={index} className='flex flex-row justify-between items-center px-4 py-3 border rounded-xl border-gray-200 hover:shadow-sm transition-shadow'>

                                {/* order Nmae  */}
                                <div className='flex flex-row items-center '>
                                    <div className='w-10 h-10 bg-[#DBEAFE] mr-4 rounded-lg flex justify-center items-center'>
                                        <CrocryIcon />
                                    </div>
                                    <div>
                                        <h1 className='font-inter font-normal text-sm text-dark leading-5'> {order?.orderId || "#ADINSI-048"}</h1>
                                        <p className='font-inter font-normal text-[12px] text-[#6A7282] lea ding-4'>{order?.customer || 'Ramesh Kumar'}</p>
                                    </div>
                                </div>

                                {/* price */}
                                <div className='flex flex-col  items-end'>
                                    <h1 className='font-inter font-normal mb-2 text-lg text-dark leading-5'>{order.amount || "₹450"}</h1>
                                    <div className='bg-[#FFEDD4] border border-white/10 rounded-lg px-4 py-2'>
                                        <p className=' font-inter font-normal text-[12px] text-[#CA3500] leading-4'>{order.status || "Confirmed"}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Note: Tailwind's overflow-y-auto provides default scrollbar styling */}
            {/* No custom CSS needed - browsers provide default scrollbars */}
        </div>
    )
}

export default StoreAdminDeshboard
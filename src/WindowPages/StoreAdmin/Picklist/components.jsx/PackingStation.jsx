import React, { useState, useEffect } from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { CubeIcon, IIcon, UserIcon } from '../../../../assets/SvgIcons/SvgIcons'
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton'
import { toast } from 'sonner'
import Status from './Status'
import { Printer } from 'lucide-react'
import { printCustomerShippingLabel } from './printShippingLabel'

// Dummy data for packing station
const dummyOrders = [
    {
        id: 1,
        orderId: 'ORD-2024-1241',
        picklistId: 'PL-2024-008',
        customerName: 'Karthik Reddy',
        customerPhone: '+91 98765 43210',
        items: 4,
        priority: 'EXPRESS',
        priorityColor: '#DC2828',
        note: 'Call before delivery',
        noteIcon: true,
        estimatedTime: '10 min',
        status: 'waiting'
    },
    {
        id: 2,
        orderId: 'ORD-2024-1242',
        picklistId: 'PL-2024-009',
        customerName: 'Priya Sharma',
        customerPhone: '+91 98765 43211',
        items: 2,
        priority: 'HIGH',
        priorityColor: '#DC2828',
        note: 'Fragile items',
        noteIcon: true,
        estimatedTime: '15 min',
        status: 'waiting'
    },
    {
        id: 3,
        orderId: 'ORD-2024-1243',
        picklistId: 'PL-2024-010',
        customerName: 'Amit Patel',
        customerPhone: '+91 98765 43212',
        items: 6,
        priority: 'NORMAL',
        priorityColor: '#00A63E',
        note: null,
        noteIcon: false,
        estimatedTime: '20 min',
        status: 'waiting'
    },
    {
        id: 4,
        orderId: 'ORD-2024-1244',
        picklistId: 'PL-2024-011',
        customerName: 'Sneha Reddy',
        customerPhone: '+91 98765 43213',
        items: 3,
        priority: 'EXPRESS',
        priorityColor: '#DC2828',
        note: 'Call before delivery',
        noteIcon: true,
        estimatedTime: '12 min',
        status: 'waiting'
    },
    {
        id: 5,
        orderId: 'ORD-2024-1245',
        picklistId: 'PL-2024-012',
        customerName: 'Rahul Kumar',
        customerPhone: '+91 98765 43214',
        items: 5,
        priority: 'HIGH',
        priorityColor: '#DC2828',
        note: 'Contains glass items',
        noteIcon: true,
        estimatedTime: '18 min',
        status: 'waiting'
    },
    {
        id: 6,
        orderId: 'ORD-2024-1246',
        picklistId: 'PL-2024-013',
        customerName: 'Anjali Singh',
        customerPhone: '+91 98765 43215',
        items: 2,
        priority: 'NORMAL',
        priorityColor: '#00A63E',
        note: null,
        noteIcon: false,
        estimatedTime: '8 min',
        status: 'waiting'
    },
    {
        id: 7,
        orderId: 'ORD-2024-1247',
        picklistId: 'PL-2024-014',
        customerName: 'Vikram Mehta',
        customerPhone: '+91 98765 43216',
        items: 7,
        priority: 'EXPRESS',
        priorityColor: '#DC2828',
        note: 'Call before delivery',
        noteIcon: true,
        estimatedTime: '25 min',
        status: 'waiting'
    },
    {
        id: 8,
        orderId: 'ORD-2024-1248',
        picklistId: 'PL-2024-015',
        customerName: 'Neha Gupta',
        customerPhone: '+91 98765 43217',
        items: 3,
        priority: 'HIGH',
        priorityColor: '#DC2828',
        note: 'Perishable items',
        noteIcon: true,
        estimatedTime: '14 min',
        status: 'waiting'
    },
    {
        id: 9,
        orderId: 'ORD-2024-1249',
        picklistId: 'PL-2024-016',
        customerName: 'Rajesh Khanna',
        customerPhone: '+91 98765 43218',
        items: 4,
        priority: 'NORMAL',
        priorityColor: '#00A63E',
        note: null,
        noteIcon: false,
        estimatedTime: '16 min',
        status: 'waiting'
    },
    {
        id: 10,
        orderId: 'ORD-2024-1250',
        picklistId: 'PL-2024-017',
        customerName: 'Divya Nair',
        customerPhone: '+91 98765 43219',
        items: 2,
        priority: 'EXPRESS',
        priorityColor: '#DC2828',
        note: 'Call before delivery',
        noteIcon: true,
        estimatedTime: '10 min',
        status: 'waiting'
    }
]

const PackingStation = () => {
    const handlePrintOrder = (order) => {
        printCustomerShippingLabel({
            orderId: order.orderId,
            picklistId: order.picklistId,
            customerName: order.customerName,
            customerPhone: order.customerPhone,
            totalCount: order.items || 4
        });
    };

    const [orders, setOrders] = useState(dummyOrders)

    const [selectedOrder, setSelectedOrder] = useState(() => {
        try {
            const params = new URLSearchParams(window.location.search);
            const orderIdFromUrl = params.get('order');
            if (orderIdFromUrl) {
                const found = dummyOrders.find(o =>
                    o.orderId?.toLowerCase() === orderIdFromUrl.toLowerCase() ||
                    String(o.id) === orderIdFromUrl
                );
                if (found) return found;
            }
            const saved = sessionStorage.getItem('packing_station_selected_order');
            if (saved) {
                return JSON.parse(saved);
            }
        } catch (e) {
            console.error('Error restoring selected order:', e);
        }
        return null;
    });

    useEffect(() => {
        try {
            const url = new URL(window.location.href);
            if (selectedOrder) {
                sessionStorage.setItem('packing_station_selected_order', JSON.stringify(selectedOrder));
                url.searchParams.set('order', selectedOrder.orderId || selectedOrder.id);
            } else {
                sessionStorage.removeItem('packing_station_selected_order');
                sessionStorage.removeItem('packing_station_step');
                url.searchParams.delete('order');
                url.searchParams.delete('step');
            }
            window.history.replaceState(window.history.state, '', url.pathname + url.search);
        } catch (e) {
            console.error('Error syncing order to URL:', e);
        }
    }, [selectedOrder]);

    const handleStartPacking = (order) => {
        toast.info(`Started packing order ${order.orderId}`)
        setSelectedOrder(order)
        setOrders(prevOrders => 
            prevOrders.map(o => 
                o.id === order.id ? { ...o, status: 'in-progress' } : o
            )
        )
    }

    const handleCompletePacking = (order) => {
        toast.success(`Completed packing order ${order.orderId}`)
        setOrders(prevOrders => prevOrders.filter(o => o.id !== order.id))
        try {
            sessionStorage.removeItem('packing_station_selected_order');
            sessionStorage.removeItem('packing_station_step');
            const url = new URL(window.location.href);
            url.searchParams.delete('order');
            url.searchParams.delete('step');
            window.history.replaceState(window.history.state, '', url.pathname + url.search);
        } catch (e) {}
        setSelectedOrder(null)
    }

    const handleBack = () => {
        try {
            sessionStorage.removeItem('packing_station_selected_order');
            sessionStorage.removeItem('packing_station_step');
            const url = new URL(window.location.href);
            url.searchParams.delete('order');
            url.searchParams.delete('step');
            window.history.replaceState(window.history.state, '', url.pathname + url.search);
        } catch (e) {}
        setSelectedOrder(null)
    }

    // Get priority background color based on priority
    const getPriorityBg = (priority) => {
        switch (priority) {
            case 'EXPRESS':
            case 'HIGH':
                return 'bg-[#DC28281A]'
            case 'NORMAL':
                return 'bg-[#00A63E1A]'
            default:
                return 'bg-[#E9ECF0]'
        }
    }

    // Get priority text color based on priority
    const getPriorityTextColor = (priority) => {
        switch (priority) {
            case 'EXPRESS':
            case 'HIGH':
                return 'text-[#DC2828]'
            case 'NORMAL':
                return 'text-[#00A63E]'
            default:
                return 'text-[#5F6A7A]'
        }
    }

    return (
        <>
            {selectedOrder ? (
                <Status 
                    order={selectedOrder} 
                    onClick={handleBack}
                    onComplete={() => handleCompletePacking(selectedOrder)}
                />
            ) : (
                <div className='mt-4 px-3'>
                    <div className='flex items-center justify-between mb-4'>
                        <h1 className='font-normal text-sm text-[#64554D] leading-5'>
                            {orders.length} order{orders.length > 1 ? 's' : ''} waiting to be packed
                        </h1>
                        <span className='text-xs text-[#9AA6B5]'>Last updated: Just now</span>
                    </div>

                    <div className='flex flex-col gap-3 mt-4 overflow-y-auto max-h-150 hide-scrollbar pr-2'>
                        {orders.map((order) => (
                            <Card 
                                key={order.id} 
                                className='flex items-center justify-between px-6 py-5 gap-4 '
                            >
                                <div className='flex items-center gap-4 flex-1'>
                                    <div className='w-10 h-10 rounded-full bg-[#E3E6E3] flex justify-center items-center text-[#7E6F67] text-xl font-bold'>
                                        <span>{order.id}</span>
                                    </div>
                                    <div className='flex-1'>
                                        <div className='flex items-center gap-3 flex-wrap'>
                                            <span className='font-semibold text-[16px] text-dark leading-6'>
                                                {order.orderId}
                                            </span>
                                            <span className='text-[#9AA6B5]'>·</span>
                                            <span className='font-medium text-sm text-[#4A5565]'>
                                                {order.picklistId}
                                            </span>

                                            {order.estimatedTime && (
                                                <>
                                                    <span className='text-[#9AA6B5]'>·</span>
                                                    <span className='text-xs text-[#5F6A7A]'>{order.estimatedTime}</span>
                                                </>
                                            )}
                                        </div>
                                        <div className='flex items-center gap-4 flex-wrap mt-2'>
                                            <div className='flex items-center gap-1'>
                                                <UserIcon width={16} height={16} stroke={'#7E6F67'} />
                                                <span className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>
                                                    {order.customerName}
                                                </span>
                                            </div>
                                            <div className='flex items-center gap-1'>
                                                <CubeIcon width={16} height={16} stroke={'#7E6F67'} />
                                                <span className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>
                                                    {order.items} item{order.items > 1 ? 's' : ''}
                                                </span>
                                            </div>
                                            {order.note && (
                                                <div className='flex items-center gap-1'>
                                                    <IIcon width={16} height={16} stroke={'#D97706'} />
                                                    <span className='font-inter font-normal text-sm text-[#d97706] leading-5'>
                                                        {order.note}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                        {/* Customer phone (hidden but available) */}
                                        <span className='text-xs text-[#9AA6B5] mt-1 block'>
                                            {order.customerPhone}
                                        </span>
                                    </div>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <button
                                        type='button'
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handlePrintOrder(order);
                                        }}
                                        className='flex items-center gap-1.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-2.5 rounded-xl text-xs font-semibold shadow-2xs transition-colors cursor-pointer'
                                        title='Print Shipping Label'
                                    >
                                        <Printer className='w-4 h-4 text-gray-600' />
                                        <span>Print</span>
                                    </button>
                                    <HeaderButton
                                        className='bg-white rounded-xl border-2 border-[#00A63E33] hover:border-[#00A63E] text-white min-w-35 transition-all'
                                        title='Start Packing'
                                        titleClass='text-dark font-medium'
                                        hoverClass='hover:bg-[#00A63E33]'
                                        onClick={() => handleStartPacking(order)}
                                    />
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* Show message if no orders */}
                    {orders.length === 0 && (
                        <div className='text-center py-10 border-2 border-dashed border-[#E9ECF0] rounded-lg'>
                            <p className='text-[#5F6A7A]'>No orders waiting to be packed</p>
                        </div>
                    )}
                </div>
            )}
        </>
    )
}

export default PackingStation
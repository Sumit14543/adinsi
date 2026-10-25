import React, { useState, useEffect } from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { CubeIcon, IIcon, StoreIcon } from '../../../../assets/SvgIcons/SvgIcons'
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton'
import { toast } from 'sonner'
import Status from './Status'

// Master dataset for packing station - using Order ID as Picklist identifier, and Store Details instead of customer details
const dummyOrders = [
    {
        id: 1,
        orderId: 'ORD-2024-1241',
        picklistId: 'ORD-2024-1241',
        storeName: 'Indiranagar Central Store',
        storeCode: 'STR-BLR-01',
        storePhone: '+91 98765 43210',
        storeAddress: '100ft Road, Indiranagar, Bangalore - 560038',
        items: 4,
        priority: 'EXPRESS',
        priorityColor: '#DC2828',
        note: 'Deliver before noon',
        noteIcon: true,
        estimatedTime: '10 min',
        status: 'waiting'
    },
    {
        id: 2,
        orderId: 'ORD-2024-1242',
        picklistId: 'ORD-2024-1242',
        storeName: 'Koramangala 4th Block Store',
        storeCode: 'STR-BLR-02',
        storePhone: '+91 98765 43211',
        storeAddress: '80ft Road, 4th Block, Koramangala, Bangalore - 560034',
        items: 2,
        priority: 'HIGH',
        priorityColor: '#DC2828',
        note: 'Fragile items included',
        noteIcon: true,
        estimatedTime: '15 min',
        status: 'waiting'
    },
    {
        id: 3,
        orderId: 'ORD-2024-1243',
        picklistId: 'ORD-2024-1243',
        storeName: 'Whitefield Main Store',
        storeCode: 'STR-BLR-03',
        storePhone: '+91 98765 43212',
        storeAddress: 'ITPL Main Road, Whitefield, Bangalore - 560066',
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
        picklistId: 'ORD-2024-1244',
        storeName: 'Electronic City Phase 2 Store',
        storeCode: 'STR-BLR-04',
        storePhone: '+91 98765 43213',
        storeAddress: '34 Electronic City Phase 2, Bangalore - 560100',
        items: 3,
        priority: 'EXPRESS',
        priorityColor: '#DC2828',
        note: 'Priority delivery requested',
        noteIcon: true,
        estimatedTime: '12 min',
        status: 'waiting'
    },
    {
        id: 5,
        orderId: 'ORD-2024-1245',
        picklistId: 'ORD-2024-1245',
        storeName: 'Jayanagar 4th T Block Store',
        storeCode: 'STR-BLR-05',
        storePhone: '+91 98765 43214',
        storeAddress: '11th Main, 4th T Block, Jayanagar, Bangalore - 560041',
        items: 5,
        priority: 'HIGH',
        priorityColor: '#DC2828',
        note: 'Contains glass bottles',
        noteIcon: true,
        estimatedTime: '18 min',
        status: 'waiting'
    },
    {
        id: 6,
        orderId: 'ORD-2024-1246',
        picklistId: 'ORD-2024-1246',
        storeName: 'HSR Layout Sector 1 Store',
        storeCode: 'STR-BLR-06',
        storePhone: '+91 98765 43215',
        storeAddress: '27th Main Road, Sector 1, HSR Layout, Bangalore - 560102',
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
        picklistId: 'ORD-2024-1247',
        storeName: 'Malleshwaram 8th Cross Store',
        storeCode: 'STR-BLR-07',
        storePhone: '+91 98765 43216',
        storeAddress: '8th Cross, Sampige Road, Malleshwaram, Bangalore - 560003',
        items: 7,
        priority: 'EXPRESS',
        priorityColor: '#DC2828',
        note: 'Urgent stock replenishment',
        noteIcon: true,
        estimatedTime: '25 min',
        status: 'waiting'
    },
    {
        id: 8,
        orderId: 'ORD-2024-1248',
        picklistId: 'ORD-2024-1248',
        storeName: 'Hebbal Flyover Store',
        storeCode: 'STR-BLR-08',
        storePhone: '+91 98765 43217',
        storeAddress: 'Bellary Road, Near Hebbal, Bangalore - 560024',
        items: 3,
        priority: 'HIGH',
        priorityColor: '#DC2828',
        note: 'Perishable dairy items',
        noteIcon: true,
        estimatedTime: '14 min',
        status: 'waiting'
    },
    {
        id: 9,
        orderId: 'ORD-2024-1249',
        picklistId: 'ORD-2024-1249',
        storeName: 'Marathahalli Bridge Store',
        storeCode: 'STR-BLR-09',
        storePhone: '+91 98765 43218',
        storeAddress: 'Outer Ring Road, Marathahalli, Bangalore - 560037',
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
        picklistId: 'ORD-2024-1250',
        storeName: 'Banashankari 2nd Stage Store',
        storeCode: 'STR-BLR-10',
        storePhone: '+91 98765 43219',
        storeAddress: '100ft Ring Road, Banashankari 2nd Stage, Bangalore - 560070',
        items: 2,
        priority: 'EXPRESS',
        priorityColor: '#DC2828',
        note: 'Express dispatch required',
        noteIcon: true,
        estimatedTime: '10 min',
        status: 'waiting'
    }
]

const PackingStation = () => {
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
                                className='flex items-center justify-between px-6 py-5 gap-4'
                            >
                                <div className='flex items-center gap-4 flex-1'>
                                    <div className='w-10 h-10 rounded-full bg-[#E3E6E3] flex justify-center items-center text-[#7E6F67] text-xl font-bold flex-shrink-0'>
                                        <span>{order.id}</span>
                                    </div>
                                    <div className='flex-1 min-w-0'>
                                        {/* Order ID - separate Picklist ID removed */}
                                        <div className='flex items-center gap-3 flex-wrap'>
                                            <span className='font-semibold text-[16px] text-dark leading-6 font-mono'>
                                                {order.orderId}
                                            </span>
                                            {order.estimatedTime && (
                                                <>
                                                    <span className='text-[#9AA6B5]'>·</span>
                                                    <span className='text-xs text-[#5F6A7A]'>{order.estimatedTime}</span>
                                                </>
                                            )}
                                        </div>

                                        {/* Store Details replacing Customer Details */}
                                        <div className='flex items-center gap-4 flex-wrap mt-2'>
                                            <div className='flex items-center gap-1.5'>
                                                <StoreIcon width={16} height={16} stroke={'#00A63E'} />
                                                <span className='font-inter font-medium text-sm text-dark leading-5'>
                                                    {order.storeName}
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

                                        {/* Store code & contact */}
                                        <div className='flex items-center gap-2 text-xs text-[#5F6A7A] mt-1'>
                                            <span className='font-mono'>{order.storeCode}</span>
                                            <span>·</span>
                                            <span>{order.storePhone}</span>
                                        </div>
                                    </div>
                                </div>
                                <HeaderButton
                                    className='bg-white rounded-xl border-2 border-[#00A63E33] hover:border-[#00A63E] text-white min-w-35 transition-all cursor-pointer'
                                    title='Start Packing'
                                    titleClass='text-dark font-medium'
                                    hoverClass='hover:bg-[#00A63E33]'
                                    onClick={() => handleStartPacking(order)}
                                />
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
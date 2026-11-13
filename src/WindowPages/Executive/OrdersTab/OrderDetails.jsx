import React from 'react'
import { useLocation } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import {
    Printer,
    XCircle,
    MapPin,
    Phone,
    User,
    Truck,
    Clock,
    CheckCircle2,
    Package,
    Store,
    Building2,
} from 'lucide-react'
import { CardIcon, LocationIcon } from '../../../assets/SvgIcons/SvgIcons'
import Card from '../../StoreAdmin/DeliveryPartners/components/Card'

const OrderDetails = () => {
    const location = useLocation()
    const order = location.state?.order || {}

    const orderId = order.id || 'ORD-1289'
    const placedOn = '2026-01-31 14:32'

    const defaultStore = {
        name: 'Indiranagar Central Store',
        code: 'Store #102',
        address: '12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru - 560038',
        phone: '+91 80 2520 1102',
        manager: 'Rajesh Kumar'
    }
    const store = order.store || defaultStore

    const items = [
        { name: 'Fresh Tomatoes', qty: 2, unit: '1 kg', price: 80 },
        { name: 'Amul Butter', qty: 1, unit: '500 g', price: 265 },
        { name: 'Basmati Rice', qty: 1, unit: '5 kg', price: 549 },
        { name: 'Farm Eggs', qty: 3, unit: '6 pcs', price: 90 },
    ]

    const subTotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
    const deliveryFee = 40
    const tax = Math.round(subTotal * 0.05)
    const total = subTotal + deliveryFee + tax

    const timeline = [
        { label: 'Order Placed', time: '2026-01-31 14:32', done: true, icon: Package },
        { label: 'Order Confirmed', time: '2026-01-31 14:35', done: true, icon: CheckCircle2 },
        { label: 'Out for Delivery', time: '2026-01-31 15:02', done: true, icon: Truck },
        { label: 'Delivered', time: 'Pending', done: false, icon: Clock },
    ]

    return (
        <div className="p-6 w-full pb-16">
            {/* Header row */}
            <div className="flex items-center gap-3 ">
                <BackButton fallbackPath="/dashboard/all-orders" />
                {/* Sub-header row */}
                <div className="flex w-full flex-col sm:flex-row sm:items-center sm:justify-between gap-3  ">
                    <div>
                        <h1 className="font-inter font-semibold text-2xl text-[#24374C]">
                            Order {orderId}
                        </h1>
                        <p className="font-inter text-sm text-[#7F808D]">Placed on {placedOn}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 font-inter font-medium text-sm px-4 py-2 rounded-lg transition-colors">
                            <Printer size={16} />
                            Print Invoice
                        </button>
                        <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-inter font-medium text-sm px-4 py-2 rounded-lg transition-colors">
                            <XCircle size={16} />
                            Cancel Order
                        </button>
                    </div>
                </div>

            </div>



            {/* Body: 2-column layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
                {/* Left column (spans 2) */}
                <div className="lg:col-span-2 flex flex-col gap-5">
                    {/* Order Summary Card */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <Package size={18} className="text-[#3DA459]" />
                            <h2 className="font-inter font-semibold text-lg text-[#24374C]">Order Summary</h2>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {items.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between py-3">
                                    <div>
                                        <p className="font-inter text-sm font-medium text-gray-900">{item.name}</p>
                                        <p className="font-inter text-xs text-gray-500">
                                            {item.unit} × {item.qty}
                                        </p>
                                    </div>
                                    <p className="font-inter text-sm font-medium text-[#24374C]">
                                        ₹{(item.price * item.qty).toLocaleString()}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-gray-200 mt-3 pt-4 space-y-2">
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Subtotal</span>
                                <span>₹{subTotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Delivery Fee</span>
                                <span>₹{deliveryFee}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Tax (5%)</span>
                                <span>₹{tax}</span>
                            </div>
                            <div className="flex justify-between font-semibold text-[#24374C] pt-2 border-t border-gray-100">
                                <span>Total</span>
                                <span>₹{total.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    {/* Order Timeline Card */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-5">
                            <Clock size={18} className="text-[#3DA459]" />
                            <h2 className="font-inter font-semibold text-lg text-[#24374C]">Order Timeline</h2>
                        </div>

                        <div className="relative">
                            {timeline.map((step, idx) => {
                                const Icon = step.icon
                                const isLast = idx === timeline.length - 1
                                return (
                                    <div key={idx} className="flex gap-4 pb-6 last:pb-0 relative">
                                        {!isLast && (
                                            <span
                                                className={`absolute left-[15px] top-8 bottom-0 w-0.5 ${step.done ? 'bg-[#3DA459]' : 'bg-gray-200'
                                                    }`}
                                            />
                                        )}
                                        <div
                                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 ${step.done ? 'bg-[#E8F8DF] text-[#3DA459]' : 'bg-gray-100 text-gray-400'
                                                }`}
                                        >
                                            <Icon size={16} />
                                        </div>
                                        <div>
                                            <p
                                                className={`font-inter text-sm font-medium ${step.done ? 'text-[#24374C]' : 'text-gray-400'
                                                    }`}
                                            >
                                                {step.label}
                                            </p>
                                            <p className="font-inter text-xs text-gray-500 mt-0.5">{step.time}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* Right column */}
                <div className="flex flex-col gap-5">
                    {/* Customer Details Card */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <User size={18} className="text-[#3DA459]" />
                            <h2 className="font-inter font-semibold text-lg text-[#24374C]">Customer Details</h2>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 border-b pb-4 border-[#E5E7EB]">
                                <div className="w-10 h-10 rounded-full bg-[#E8F8DF] text-[#3DA459] flex items-center justify-center font-semibold">
                                    {(order.customer?.name || 'Ramesh Gowda').charAt(0)}
                                </div>
                                <div>
                                    <p className="font-inter text-sm font-medium text-gray-900">
                                        {order.customer?.name || 'Ramesh Gowda'}
                                    </p>
                                    <div className="flex items-center gap-2 text-[10px] text-[#4A5565]">
                                        {order.customer?.phone || '+91 80882 22222'}
                                    </div>
                                     <div className="flex items-center gap-2 text-[10px] text-[#4A5565]">
                                        {order.customer?.email || 'customer@gmail.com'}
                                    </div>
                                </div>
                            </div>
                            <div className="flex  gap-3 items-start  border-b pb-4 border-[#E5E7EB]">
                                <div className=" w-10 h-10 bg-[#E8F8DF] rounded-full mt-1 flex items-center justify-center font-semibold">
                                    <LocationIcon width={16} height={16} stroke={'#3DA459'}/>
                                </div>
                                <div>
                                    <p className="font-inter text-sm font-medium text-gray-900">
                                        {'Delivery Address'}
                                    </p>
                                    <div className="flex items-center gap-2 text-[10px] text-[#4A5565]">
                                        {order.customer?.address || 'Address not available'}
                                    </div>
                                </div>
                            </div>
                           
                             <div className="flex items-center gap-3  pb-4 ">
                                 <div className=" w-10 h-10 bg-[#E8F8DF] rounded-full mt-1 flex items-center justify-center font-semibold">
                                    <CardIcon width={16} height={16} stroke={'#3DA459'}/>
                                </div>
                                <div>
                                    <p className="font-inter text-sm font-medium text-gray-900">
                                        {'Payment method'}
                                    </p>
                                    <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">
                                        {order.payment || 'COD'}
                                    </div>
                                     
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Delivery Partner Card */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <Truck size={18} className="text-[#3DA459]" />
                            <h2 className="font-inter font-semibold text-lg text-[#24374C]">Delivery Partner</h2>
                        </div>

                        <div className="flex items-center gap-3 mb-4">
                            <img
                                src="https://randomuser.me/api/portraits/men/32.jpg"
                                alt="partner"
                                className="w-11 h-11 rounded-full object-cover"
                            />
                            <div>
                                <p className="font-inter text-sm font-medium text-gray-900">
                                    {order.partner && order.partner !== 'Unassigned' ? order.partner : 'Rahul Verma'}
                                </p>
                                <p className="font-inter text-xs text-[#3DA459]">
                                    {order.partner && order.partner !== 'Unassigned' ? 'Online • +91 98765 12345' : 'Awaiting Assignment'}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="w-full flex items-center justify-center gap-2 border border-[#3DA459] text-[#3DA459] hover:bg-[#F0FCF2] font-inter font-medium text-sm px-4 py-2 rounded-lg transition-colors cursor-pointer"
                        >
                            <Phone size={15} />
                            Call Partner
                        </button>
                    </div>

                    {/* Store Information Card */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <Store size={18} className="text-[#3DA459]" />
                            <h2 className="font-inter font-semibold text-lg text-[#24374C]">Store Information</h2>
                        </div>

                        <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 space-y-3">
                            <div>
                                <p className="font-inter text-sm font-semibold text-[#24374C]">
                                    {store.name}
                                </p>
                            </div>

                            <div className="flex items-start gap-2 pt-2.5 border-t border-gray-200/60 text-xs text-gray-600">
                                <MapPin size={14} className="text-[#3DA459] shrink-0 mt-0.5" />
                                <span className="leading-relaxed">{store.address}</span>
                            </div>

                            <div className="flex items-center gap-1.5 pt-2.5 border-t border-gray-200/60 text-xs text-gray-600">
                                <Phone size={13} className="text-[#3DA459] shrink-0" />
                                <span>{store.phone}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OrderDetails

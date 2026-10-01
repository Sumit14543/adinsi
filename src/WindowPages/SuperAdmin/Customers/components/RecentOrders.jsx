import React, { useState } from 'react';
import { BagIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { Calendar, X } from 'lucide-react';

const RecentOrders = ({ customerId, customerData }) => {
  const [selectedModalOrder, setSelectedModalOrder] = useState(null);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return 'text-[#008236] bg-[#DCFCE7] border-green-200';
      case 'Out for Delivery':
        return 'text-[#9333EA] bg-[#F3E8FF] border-[#E9D5FF]';
      case 'Processing':
        return 'text-[#155DFC] bg-[#DBEAFE] border-blue-200';
      case 'Confirmed':
        return 'text-[#D97706] bg-[#FEF3C7] border-amber-200';
      default:
        return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const customerFullName = customerData?.fullName || `${customerData?.firstName || 'John'} ${customerData?.lastName || 'Smith'}`.trim();
  const customerAddress = customerData?.address1 
    ? `${customerData.address1}, ${customerData.address2 ? customerData.address2 + ', ' : ''}${customerData.city || 'Karnataka'} - ${customerData.pincode || '577120'}`
    : '123 Main St, New York, NY 10001, Gandhinagar Koppa, Karnataka - 577120';

  const ordersList = [
    {
      orderId: '#ADINSI-045',
      orderDate: '09 Feb 2026',
      fullDate: '09 Feb 2026, 02:45 PM',
      status: 'Out for Delivery',
      totalAmount: 450,
      from: {
        storeName: 'Adinsi Central Store - Noida Sec 62',
        address: 'Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309'
      },
      to: {
        customerName: customerFullName,
        address: customerAddress
      },
      products: [
        { id: 1, name: 'Amul Taaza Homogenised Toned Milk', quantity: 2, total: 108 },
        { id: 2, name: 'Modern White Sandwich Bread', quantity: 1, total: 45 },
        { id: 3, name: 'Farm Fresh Red Tomatoes', quantity: 2, total: 80 },
        { id: 4, name: 'Fortune Sunlite Refined Sunflower Oil', quantity: 1, total: 177 }
      ]
    },
    {
      orderId: '#ADINSI-044',
      orderDate: '02 Feb 2026',
      fullDate: '02 Feb 2026, 11:15 AM',
      status: 'Delivered',
      totalAmount: 1250,
      from: {
        storeName: 'Adinsi Central Store - Noida Sec 62',
        address: 'Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309'
      },
      to: {
        customerName: customerFullName,
        address: customerAddress
      },
      products: [
        { id: 1, name: 'Aashirvaad Superior MP Sharbati Atta (5 kg)', quantity: 1, total: 345 },
        { id: 2, name: 'India Gate Basmati Rice (5 kg)', quantity: 1, total: 420 },
        { id: 3, name: 'Tata Salt (1 kg)', quantity: 2, total: 56 },
        { id: 4, name: 'Cadbury Dairy Milk Silk Chocolate', quantity: 2, total: 350 }
      ]
    },
    {
      orderId: '#ADINSI-039',
      orderDate: '26 Jan 2026',
      fullDate: '26 Jan 2026, 06:30 PM',
      status: 'Delivered',
      totalAmount: 890,
      from: {
        storeName: 'Adinsi Central Store - Noida Sec 62',
        address: 'Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309'
      },
      to: {
        customerName: customerFullName,
        address: customerAddress
      },
      products: [
        { id: 1, name: 'Cadbury Dairy Milk Silk Chocolate', quantity: 3, total: 525 },
        { id: 2, name: 'Haldiram Nagpur Aloo Bhujia', quantity: 2, total: 190 },
        { id: 3, name: 'Coca-Cola Zero Sugar Soft Drink', quantity: 4, total: 175 }
      ]
    },
    {
      orderId: '#ADINSI-031',
      orderDate: '15 Jan 2026',
      fullDate: '15 Jan 2026, 04:10 PM',
      status: 'Delivered',
      totalAmount: 2150,
      from: {
        storeName: 'Adinsi Central Store - Noida Sec 62',
        address: 'Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309'
      },
      to: {
        customerName: customerFullName,
        address: customerAddress
      },
      products: [
        { id: 1, name: 'Tata Tea Gold Leaf Tea', quantity: 2, total: 640 },
        { id: 2, name: 'Nescafe Classic Instant Coffee', quantity: 1, total: 425 },
        { id: 3, name: 'Kelloggs Corn Flakes Original', quantity: 2, total: 585 },
        { id: 4, name: 'Dabur 100% Pure Honey', quantity: 1, total: 500 }
      ]
    }
  ];

  return (
    <div className='bg-white p-5 rounded-2xl border-2 border-gray-200 mt-4'>
      {/* Header */}
      <div className='flex justify-between items-center mb-4'>
        <h2 className='text-dark font-semibold text-lg'>Recent Orders</h2>
        <span className='text-xs text-gray-500 font-medium'>{ordersList.length} Orders Found</span>
      </div>

      {/* Orders List */}
      <div className='divide-y divide-gray-100'>
        {ordersList.map((order, index) => (
          <div 
            key={index} 
            onClick={() => setSelectedModalOrder(order)}
            className='py-3.5 first:pt-2 last:pb-2 px-2 -mx-2 flex items-center justify-between gap-3 cursor-pointer hover:bg-gray-50/80 rounded-xl transition-colors'
          >
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-200 flex-shrink-0'>
                <BagIcon width={20} height={20} stroke={'#155DFC'} />
              </div>
              <div>
                <p className='font-semibold text-sm text-dark leading-5'>{order.orderId}</p>
                <div className='flex items-center gap-1.5 text-xs text-gray-500 mt-0.5 leading-4'>
                  <Calendar className='w-3 h-3 text-gray-400' />
                  <span>{order.fullDate}</span>
                </div>
              </div>
            </div>

            <div className='flex items-center gap-4'>
              <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${getStatusBadge(order.status)}`}>
                {order.status}
              </span>
              <span className='font-bold text-sm text-dark min-w-[50px] text-right'>
                ₹{order.totalAmount}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Order Details Popup Modal (Matches Image 2) */}
      {selectedModalOrder && (
        <div 
          className='fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4'
          onClick={() => setSelectedModalOrder(null)}
        >
          <div 
            className='bg-white rounded-3xl w-full max-w-[480px] p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200'
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className='flex justify-between items-start'>
              <div>
                <h2 className='text-xl font-bold text-dark leading-tight'>
                  {selectedModalOrder.orderId}
                </h2>
                <p className='text-xs text-gray-500 mt-1'>
                  Order Date: <span className='font-semibold text-dark'>{selectedModalOrder.fullDate}</span>
                </p>
              </div>
              <button
                type='button'
                onClick={() => setSelectedModalOrder(null)}
                className='w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors cursor-pointer'
              >
                <X className='w-4 h-4' />
              </button>
            </div>

            {/* FROM / TO Route Card */}
            <div className='bg-[#F8FAFC] border border-gray-200/80 rounded-2xl p-4 mt-5 space-y-3 text-left'>
              <div>
                <span className='font-bold text-[11px] text-gray-500 uppercase tracking-wider block'>
                  FROM
                </span>
                <p className='font-bold text-sm text-dark mt-1'>
                  {selectedModalOrder.from.storeName}
                </p>
                <p className='text-xs text-gray-500 mt-0.5 leading-relaxed'>
                  {selectedModalOrder.from.address}
                </p>
              </div>

              <div className='border-t border-gray-200/80 pt-3'>
                <span className='font-bold text-[11px] text-gray-500 uppercase tracking-wider block'>
                  TO
                </span>
                <p className='font-bold text-sm text-dark mt-1'>
                  {selectedModalOrder.to.customerName}
                </p>
                <p className='text-xs text-gray-500 mt-0.5 leading-relaxed'>
                  {selectedModalOrder.to.address}
                </p>
              </div>
            </div>

            {/* PRODUCTS IN ORDER */}
            <div className='mt-5'>
              <p className='font-bold text-xs text-gray-700 uppercase tracking-wider mb-2.5 text-left'>
                PRODUCTS IN ORDER ({selectedModalOrder.products.length})
              </p>
              <div className='border border-gray-200 rounded-2xl divide-y divide-gray-100 overflow-hidden bg-white'>
                {selectedModalOrder.products.map((item, idx) => (
                  <div key={idx} className='p-3.5 flex justify-between items-start text-left'>
                    <div>
                      <p className='font-medium text-sm text-dark'>
                        {item.name}
                      </p>
                      <p className='text-xs text-gray-500 mt-0.5'>
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className='font-medium text-sm text-dark flex-shrink-0 ml-3'>
                      ₹{item.total}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Total Amount Footer */}
            <div className='flex justify-between items-center pt-4 mt-4 border-t border-gray-100'>
              <span className='font-bold text-base text-dark'>Total Amount</span>
              <span className='font-bold text-lg text-[#008236]'>₹{selectedModalOrder.totalAmount}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecentOrders;

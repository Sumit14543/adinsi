import React, { useState } from 'react';
import { BagIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { X } from 'lucide-react';

const RecentOrders = ({ customerId, customerData }) => {
  const [selectedModalOrder, setSelectedModalOrder] = useState(null);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return 'text-[#008236] bg-[#DCFCE7] border-[#B9F8CF]';
      case 'Out for Delivery':
        return 'text-[#9333EA] bg-[#F3E8FF] border-[#E9D5FF]';
      case 'Processing':
        return 'text-[#155DFC] bg-[#DBEAFE] border-[#BFDBFE]';
      case 'Confirmed':
        return 'text-[#D97706] bg-[#FEF3C7] border-[#FDE68A]';
      default:
        return 'text-[#9333EA] bg-[#F3E8FF] border-[#E9D5FF]';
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
    },
    {
      orderId: '#ADINSI-028',
      orderDate: '08 Jan 2026',
      status: 'Delivered',
      totalAmount: 620,
      from: {
        storeName: 'Adinsi Central Store - Noida Sec 62',
        address: 'Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309'
      },
      to: {
        customerName: customerFullName,
        address: customerAddress
      },
      products: [
        { id: 1, name: 'Britannia Good Day Butter Cookies', quantity: 4, total: 160 },
        { id: 2, name: 'Amul Butter 500g', quantity: 1, total: 275 },
        { id: 3, name: 'Kissan Fresh Tomato Ketchup', quantity: 1, total: 185 }
      ]
    },
    {
      orderId: '#ADINSI-021',
      orderDate: '22 Dec 2025',
      status: 'Delivered',
      totalAmount: 1450,
      from: {
        storeName: 'Adinsi Central Store - Noida Sec 62',
        address: 'Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309'
      },
      to: {
        customerName: customerFullName,
        address: customerAddress
      },
      products: [
        { id: 1, name: 'Surf Excel Matic Liquid Detergent', quantity: 1, total: 430 },
        { id: 2, name: 'Dettol Original Liquid Handwash Refill', quantity: 2, total: 190 },
        { id: 3, name: 'Comfort After Wash Fabric Conditioner', quantity: 1, total: 240 },
        { id: 4, name: 'Harpic Power Plus Toilet Cleaner', quantity: 2, total: 360 }
      ]
    },
    {
      orderId: '#ADINSI-014',
      orderDate: '10 Dec 2025',
      status: 'Delivered',
      totalAmount: 380,
      from: {
        storeName: 'Adinsi Central Store - Noida Sec 62',
        address: 'Plot A-42, Sector 62, Electronic City, Noida, Uttar Pradesh 201309'
      },
      to: {
        customerName: customerFullName,
        address: customerAddress
      },
      products: [
        { id: 1, name: 'Lay\'s India\'s Magic Masala Potato Chips', quantity: 5, total: 100 },
        { id: 2, name: 'Kurkure Masala Munch Crisps', quantity: 5, total: 100 },
        { id: 3, name: 'Thumbs Up Can 300ml', quantity: 4, total: 180 }
      ]
    }
  ];

  return (
    <div className='bg-light border border-bordrColor rounded-2xl p-5'>
      {/* Title matching exact original design */}
      <h1 className='font-normal text-dark text-[16px] leading-4'>Recent Orders</h1>

      {/* Orders List matching exact original cards */}
      <div className='flex gap-3 flex-col mt-4 max-h-[360px] overflow-y-auto hide-scrollbar pr-1'>
        {ordersList.map((order, index) => (
          <div 
            key={index} 
            onClick={() => setSelectedModalOrder(order)}
            className='flex justify-between border px-4 py-3 items-center border-gray-200 rounded-xl bg-white hover:bg-gray-50/50 transition-colors cursor-pointer'
          >
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-[#dbeafe] flex justify-center items-center flex-shrink-0'>
                <BagIcon width={20} height={20} stroke={'#155DFC'} />
              </div>
              <div>
                <h1 className='font-medium text-[15px] text-dark leading-6'>{order.orderId}</h1>
                <h1 className='font-normal text-[13px] text-[#4A5565] leading-5'>{order.orderDate}</h1>
              </div>
            </div>

            <div className='flex items-center gap-3'>
              <h1 className='font-bold text-dark text-[16px] leading-6'>₹{order.totalAmount}</h1>
              <div className={`font-medium text-xs px-3 py-1 rounded-full border ${getStatusBadge(order.status)}`}>
                {order.status}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Details Popup Modal (Clean, matches design system) */}
      {selectedModalOrder && (
        <div 
          className='fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4'
          onClick={() => setSelectedModalOrder(null)}
        >
          <div 
            className='bg-white rounded-3xl w-full max-w-[480px] p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto'
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header without extra badge */}
            <div className='flex justify-between items-start'>
              <div>
                <h2 className='text-xl font-bold text-dark leading-tight'>
                  {selectedModalOrder.orderId}
                </h2>
                <p className='text-xs text-gray-500 mt-1'>
                  Order Date: <span className='font-semibold text-dark'>{selectedModalOrder.orderDate}</span>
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

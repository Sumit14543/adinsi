import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const ActiveOrders = ({ partnerId }) => {
  const [selectedModalOrder, setSelectedModalOrder] = useState(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedModalOrder(null);
      }
    };
    if (selectedModalOrder) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedModalOrder]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return 'text-[#008236] bg-[#DCFCE7] border-[#B9F8CF]';
      case 'Out for Delivery':
        return 'text-[#8200DB] bg-[#F3E8FF] border-[#E9D5FF]';
      case 'Processing':
        return 'text-[#155DFC] bg-[#DBEAFE] border-[#BFDBFE]';
      case 'Confirmed':
        return 'text-[#D97706] bg-[#FEF3C7] border-[#FDE68A]';
      default:
        return 'text-[#8200DB] bg-[#F3E8FF] border-[#E9D5FF]';
    }
  };

  const ordersList = [
    {
      orderId: '#ADINSI-045',
      customerName: 'Ramesh Kumar',
      orderDate: '09 Feb 2026',
      status: 'Out for Delivery',
      totalAmount: 450,
      to: {
        customerName: 'Ramesh Kumar',
        address: 'House No. 45, Near Bus Stand, Gandhinagar Koppa, Noida - 201309'
      },
      products: [
        { name: 'Amul Taaza Homogenised Toned Milk', quantity: 2, total: 108 },
        { name: 'Modern White Sandwich Bread', quantity: 1, total: 45 },
        { name: 'Farm Fresh Red Tomatoes', quantity: 2, total: 80 },
        { name: 'Fortune Sunlite Refined Sunflower Oil', quantity: 1, total: 217 }
      ]
    },
    {
      orderId: '#ADINSI-044',
      customerName: 'John Smith',
      orderDate: '02 Feb 2026',
      status: 'Delivered',
      totalAmount: 1250,
      to: {
        customerName: 'John Smith',
        address: 'Flat 402, Tower 3, Sector 62, Noida, Uttar Pradesh 201309, Gandhinagar Koppa, Noida - 201309'
      },
      products: [
        { name: 'Aashirvaad Superior MP Sharbati Atta (5 kg)', quantity: 1, total: 345 },
        { name: 'India Gate Basmati Rice (5 kg)', quantity: 1, total: 420 },
        { name: 'Tata Salt (1 kg)', quantity: 2, total: 56 },
        { name: 'Cadbury Dairy Milk Silk Chocolate', quantity: 2, total: 350 }
      ]
    },
    {
      orderId: '#ADINSI-039',
      customerName: 'Priya Sharma',
      orderDate: '26 Jan 2026',
      status: 'Delivered',
      totalAmount: 890,
      to: {
        customerName: 'Priya Sharma',
        address: 'Villa 12, Palm Meadows, Sector 45, Noida - 201303'
      },
      products: [
        { name: 'Cadbury Dairy Milk Silk Chocolate', quantity: 3, total: 525 },
        { name: 'Haldiram Nagpur Aloo Bhujia', quantity: 2, total: 190 },
        { name: 'Coca-Cola Zero Sugar Soft Drink', quantity: 4, total: 175 }
      ]
    },
    {
      orderId: '#ADINSI-031',
      customerName: 'Vikram Singh',
      orderDate: '15 Jan 2026',
      status: 'Delivered',
      totalAmount: 2150,
      to: {
        customerName: 'Vikram Singh',
        address: 'C-304, Green Glen Residency, Sector 50, Noida - 201301'
      },
      products: [
        { name: 'Tata Tea Gold Leaf Tea', quantity: 2, total: 640 },
        { name: 'Nescafe Classic Instant Coffee', quantity: 1, total: 425 },
        { name: 'Kelloggs Corn Flakes Original', quantity: 2, total: 585 },
        { name: 'Dabur 100% Pure Honey', quantity: 1, total: 500 }
      ]
    },
    {
      orderId: '#ADINSI-028',
      customerName: 'Ananya Patel',
      orderDate: '08 Jan 2026',
      status: 'Delivered',
      totalAmount: 620,
      to: {
        customerName: 'Ananya Patel',
        address: 'B-102, Silver Oak Apartments, Sector 18, Noida - 201301'
      },
      products: [
        { name: 'Britannia Good Day Butter Cookies', quantity: 4, total: 160 },
        { name: 'Epigamia Greek Yogurt Natural', quantity: 2, total: 180 },
        { name: 'Tropicana 100% Mixed Fruit Juice', quantity: 2, total: 280 }
      ]
    },
    {
      orderId: '#ADINSI-024',
      customerName: 'Rahul Verma',
      orderDate: '02 Jan 2026',
      status: 'Delivered',
      totalAmount: 1480,
      to: {
        customerName: 'Rahul Verma',
        address: '24/A, Block C, Expressway Towers, Sector 137, Noida - 201305'
      },
      products: [
        { name: 'Daawat Rozana Super Basmati Rice (5 kg)', quantity: 1, total: 490 },
        { name: 'Saffola Gold Pro Healthy Lifestyle Edible Oil (2L)', quantity: 1, total: 610 },
        { name: 'Tata Sampann Unpolished Chana Dal (1 kg)', quantity: 2, total: 380 }
      ]
    },
    {
      orderId: '#ADINSI-019',
      customerName: 'Sneha Rao',
      orderDate: '28 Dec 2025',
      status: 'Delivered',
      totalAmount: 760,
      to: {
        customerName: 'Sneha Rao',
        address: 'Plot 78, Sector 22, Near City Center, Noida - 201301'
      },
      products: [
        { name: 'Nandini Pure Cow Ghee (500 ml)', quantity: 1, total: 360 },
        { name: 'MDH Deggi Mirch (200g)', quantity: 2, total: 240 },
        { name: 'Everest Turmeric Powder (500g)', quantity: 1, total: 160 }
      ]
    }
  ];

  return (
    <div className='bg-light border border-bordrColor rounded-2xl p-5'>
      <h1 className='font-normal text-dark text-[16px] leading-4'>Order History</h1>
      <div className='flex gap-3 flex-col mt-6 max-h-118 overflow-y-scroll hide-scrollbar'>
        {ordersList.map((order, index) => (
          <div
            key={index}
            onClick={() => setSelectedModalOrder(order)}
            className='flex justify-between border px-4 py-3 items-center border-bordrColor rounded-xl cursor-pointer hover:bg-gray-50/90 hover:border-gray-300 transition-all group'
            title="Click to view order details"
          >
            <div>
              <h1 className='font-normal text-[16px] text-[#155DFC] leading-6 group-hover:underline'>
                {order.orderId}
              </h1>
              <h1 className='font-normal text-[14px] text-[#4A5565] leading-5'>
                {order.customerName}
              </h1>
            </div>
            <div className='flex flex-col justify-end items-end gap-2'>
              <h1 className='font-bold text-dark text-[16px] leading-6 mr-4'>
                ₹{order.totalAmount}
              </h1>
              <div className={`font-normal text-xs leading-2 px-4 py-2 rounded-full border ${getStatusBadge(order.status)}`}>
                <p>{order.status}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Details Popup Modal */}
      {selectedModalOrder && (
        <div
          onClick={() => setSelectedModalOrder(null)}
          className='fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4'
        >
          <div
            className='bg-white rounded-3xl w-full max-w-[480px] shadow-2xl relative flex flex-col max-h-[90vh] overflow-hidden'
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className='flex justify-between items-start p-6 pb-4 border-b border-gray-100 flex-shrink-0'>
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
                className='w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors cursor-pointer flex-shrink-0 ml-3'
                title='Close'
              >
                <X className='w-4 h-4' />
              </button>
            </div>

            {/* Modal Body */}
            <div className='p-6 pt-4 overflow-y-auto hide-scrollbar flex-1 space-y-4'>
              {/* TO Destination Card */}
              <div className='bg-[#F8FAFC] border border-gray-200/80 rounded-2xl p-4 text-left'>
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

              {/* PRODUCTS IN ORDER */}
              <div>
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
              <div className='flex justify-between items-center pt-4 border-t border-gray-100'>
                <span className='font-bold text-base text-dark'>Total Amount</span>
                <span className='font-bold text-lg text-[#008236]'>₹{selectedModalOrder.totalAmount}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveOrders;

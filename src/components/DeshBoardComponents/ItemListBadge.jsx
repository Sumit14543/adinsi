import React, { useState } from 'react'
import { CubeIcon, EditIcon } from '../../assets/SvgIcons/SvgIcons'

const ItemListBadge = () => {
  // Dummy order items data
  const [orderItems, setOrderItems] = useState([
    {
      id: 1,
      name: 'Margherita Pizza',
      description: 'Classic cheese and tomato',
      quantity: 2,
      price: 40,
      icon: CubeIcon
    },
    {
      id: 2,
      name: 'Caesar Salad',
      description: 'Fresh lettuce with caesar dressing',
      quantity: 1,
      price: 35,
      icon: CubeIcon
    },
    {
      id: 3,
      name: 'Garlic Breadsticks',
      description: 'Crispy breadsticks with garlic butter',
      quantity: 3,
      price: 25,
      icon: CubeIcon
    }
  ])

  const deliveryFee = 20

  // Calculate subtotal
  const calculateSubtotal = () => {
    return orderItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  // Calculate total
  const calculateTotal = () => {
    return calculateSubtotal() + deliveryFee
  }

  // Format price in Indian Rupees
  const formatPrice = (price) => {
    return `₹${price}`
  }

  // Get total quantity of items
  const getTotalItems = () => {
    return orderItems.reduce((total, item) => total + item.quantity, 0)
  }

  return (
    <div className='flex flex-col px-6 py-6 bg-light border border-bordrColor rounded-2xl w-full h-auto text-sm font-medium text-green-500'>

      {/* Header */}
      <div className='flex flex-row items-center justify-between'>
        <p className='font-inter leading-5 font-medium text-[16px] text-dark'>
          Order Items ({getTotalItems()})
        </p>
        <div className='flex flex-row gap-3 items-center cursor-pointer hover:opacity-70 transition-opacity'>
          <EditIcon width={20} height={20} />
          <p className='font-inter leading-5 font-medium text-[16px] text-dark'>Edit Items</p>
        </div>
      </div>

      {/* Order Items List */}
      <div className='flex flex-col mt-4'>
        {orderItems.map((item, index) => (
          <div 
            key={item.id} 
            className={`
              flex flex-row justify-between 
              ${index !== orderItems.length - 1 ? 'border-b border-bordrColor' : ''} 
              py-4
            `}
          >
            <div className='flex flex-row items-center'>
              <div className='w-12 h-12 rounded-xl bg-[#F6F5F4] justify-center items-center flex'>
                <item.icon width={24} height={24} />
              </div>
              <div className='ml-6'>
                <p className='font-inter font-medium text-[16px] text-dark leading-6'>
                  {item.name}
                </p>
                <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>
                  {item.description}
                </p>
                <p className='font-inter font-normal text-xs text-[#7E6F67] leading-4'>
                  Qty: {item.quantity}
                </p>
              </div>
            </div>
            
            {/* Price */}
            <div className='flex flex-col items-end justify-center'>
              <p className='font-inter font-medium text-[16px] text-dark leading-6'>
                {formatPrice(item.price)} × {item.quantity}
              </p>
              <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>
                = {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Total Section */}
      <div className='mt-2'>
        <div className='flex flex-row justify-between items-center py-3 border-b border-bordrColor'>
          <div className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>
            <p>Subtotal ({getTotalItems()} items)</p>
            <p className='mt-2'>Delivery Fee</p>
          </div>
          <div className='font-inter font-normal text-sm text-dark leading-5 flex flex-col items-end'>
            <p>{formatPrice(calculateSubtotal())}</p>
            <p className='mt-2'>{formatPrice(deliveryFee)}</p>
          </div>
        </div>
        
        <div className='flex flex-row justify-between items-center pt-4'>
          <p className='font-inter font-bold text-xl text-dark leading-7'>Total</p>
          <p className='font-inter font-bold text-xl text-[#31A331] leading-7'>
            {formatPrice(calculateTotal())}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ItemListBadge
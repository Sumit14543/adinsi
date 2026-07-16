import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircleIcon } from '../../../assets/SvgIcons/SvgIcons'

const OrderSuccess = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { customer, subtotal, deliveryFee, total, paymentMethod, fromRegister } = location.state || {}

  const paymentLabel = paymentMethod === 'cod' ? 'Cash on Delivery' : 'Wallet'

  return (
    <div className="p-6 w-full pb-16 flex items-start justify-center pt-16">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 max-w-md w-full">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-[#E8F8EE] flex items-center justify-center mb-4">
            <CheckCircleIcon width={36} height={36} stroke="#3DA459" />
          </div>

          <h1 className="font-inter font-semibold text-xl text-[#24374C]">
            Order Placed Successfully!
          </h1>

          <p className="font-inter text-sm text-[#7F808D] mt-2">
            You have successfully placed an order for {customer?.name || 'the customer'}.
          </p>

          <div className="w-full border border-gray-200 rounded-xl p-4 mt-6 space-y-3 font-inter text-sm text-left">
            <div className="flex items-center justify-between">
              <span className="text-[#7F808D]">Order Amount</span>
              <span className="text-[#24374C] font-medium">₹{subtotal || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#7F808D]">Delivery Fee</span>
              <span className="text-[#24374C] font-medium">₹{deliveryFee || 0}</span>
            </div>
            <div className="border-t border-gray-200 pt-3 flex items-center justify-between">
              <span className="text-[#24374C] font-semibold">Total Amount</span>
              <span className="text-[#24374C] font-bold text-lg">₹{total || 0}</span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[#7F808D]">Payment Mode</span>
              <span className="text-[#24374C] font-medium">{paymentLabel}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/dashboard/all-orders')}
            className="mt-5 w-full bg-[#3DA459] hover:bg-green-700 text-white font-inter font-medium text-sm px-4 py-3 rounded-xl transition-colors"
          >
            View Order Details
          </button>

          <button
            onClick={() => navigate('/dashboard/customer-lookup')}
            className="mt-3 w-full bg-white border border-[#3DA459] text-[#3DA459] hover:bg-green-50 font-inter font-medium text-sm px-4 py-3 rounded-xl transition-colors"
          >
            Place Another Assign Order
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrderSuccess

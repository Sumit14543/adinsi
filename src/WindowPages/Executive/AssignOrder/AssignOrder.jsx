import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import { Phone, Mail, MapPin, UserPlus, ShoppingCart, Truck } from 'lucide-react'

const AssignOrder = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const customer = location.state?.customer || null

  return (
    <div className="p-6 w-full pb-16">
      {/* Header row */}
      <div className="flex items-center gap-3">
        <BackButton fallbackPath="/dashboard/customer-lookup" />
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-3">
          <div>
            <h1 className="font-inter font-semibold text-2xl text-[#24374C]">
              Assign Order
            </h1>
            <p className="font-inter text-sm text-[#7F808D]">
              Build an assisted order and assign it to a delivery partner.
            </p>
          </div>
        </div>
      </div>

      {/* Customer Summary Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 mt-6 max-w-3xl">
        <div className="flex items-center gap-2 mb-4">
          <UserPlus size={18} className="text-[#3DA459]" />
          <h2 className="font-inter font-semibold text-lg text-[#24374C]">Customer</h2>
        </div>
        {customer ? (
          <div className="space-y-2">
            <p className="font-inter text-sm font-medium text-gray-900">{customer.name}</p>
            <div className="flex items-center gap-2 text-[10px] text-[#4A5565]">
              <Phone size={14} /> {customer.phone}
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[#4A5565]">
              <Mail size={14} /> {customer.email}
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[#4A5565]">
              <MapPin size={14} /> {customer.address}
            </div>
          </div>
        ) : (
          <p className="font-inter text-sm text-[#7F808D]">No customer selected.</p>
        )}
      </div>

      {/* Products Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 mt-6 max-w-3xl">
        <div className="flex items-center gap-2 mb-4">
          <ShoppingCart size={18} className="text-[#3DA459]" />
          <h2 className="font-inter font-semibold text-lg text-[#24374C]">Select Products</h2>
        </div>
        <div className="border border-dashed border-gray-300 rounded-xl p-8 text-center">
          <p className="font-inter text-sm text-[#7F808D]">No products added yet.</p>
        </div>
      </div>

      {/* Delivery Partner Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 mt-6 max-w-3xl">
        <div className="flex items-center gap-2 mb-4">
          <Truck size={18} className="text-[#3DA459]" />
          <h2 className="font-inter font-semibold text-lg text-[#24374C]">Assign Delivery Partner</h2>
        </div>
        <div className="border border-dashed border-gray-300 rounded-xl p-8 text-center">
          <p className="font-inter text-sm text-[#7F808D]">No delivery partner assigned yet.</p>
        </div>
      </div>

      {/* Place Order */}
      <div className="mt-6 max-w-3xl">
        <button
          onClick={() => navigate('/dashboard/customer-lookup')}
          className="w-full flex items-center justify-center gap-2 bg-[#3DA459] hover:bg-green-700 text-white font-inter font-medium text-sm px-4 py-2.5 rounded-lg transition-colors"
        >
          <ShoppingCart size={16} />
          Place Order
        </button>
      </div>
    </div>
  )
}

export default AssignOrder

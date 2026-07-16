import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BagIcon, EmailIcon, LocationIcon, PhoneIcon, UserIcon } from '../../../assets/SvgIcons/SvgIcons'
import { Search, User, MapPin, Mail, ShoppingCart } from 'lucide-react'

const CustomerLookup = () => {
  const navigate = useNavigate()
  const [mobile, setMobile] = useState('')
  const [customer, setCustomer] = useState(null)
  const [notFound, setNotFound] = useState(false)

  const digits = mobile.replace(/\D/g, '')
  const isValid = digits.length === 10

  const handleSearch = (e) => {
    e.preventDefault()
    if (!isValid) return
    setNotFound(false)
    if (digits === '1234567890') {
      setNotFound(true)
      setCustomer(null)
      return
    }
    setCustomer({
      name: 'Ramesh Gowda',
      phone: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`,
      email: 'ramesh.gowda@gmail.com',
      address: 'Near Bus Stand, Koppa (Behind SBI Bank)',
    })
  }

  return (
    <div className="p-6 h-full w-full pb-[100px] pt-10">
      <div className='flex items-center justify-center mx-auto w-12 h-12 rounded-full bg-[#DBEFE2]'>
        <PhoneIcon width={24} height={24} stroke={'#00A63E'}/>
      </div>
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-3 mt-6">
        <div className="text-center">
          <h1 className="font-inter font-semibold text-2xl text-[#24374C]">
            Assisted Order - Customer Lookup
          </h1>
          <p className="font-inter text-sm text-[#7F808D]">
            Search for a customer by mobile number to create an order on their behalf.
          </p>
        </div>
       
      </div>

      {/* Lookup Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 mt-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          
          <h2 className="font-inter font-semibold text-lg text-[#24374C]">
             Customer Mobile Number
          </h2>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2.5 focus-within:border-[#3DA459] focus-within:ring-2 focus-within:ring-[#ACE1B9] transition">
            <PhoneIcon width={16} height={16} stroke="#99A1AF" />
            <input
              type="tel"
              inputMode="numeric"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="Enter 10-digit mobile number"
              className="w-full outline-none bg-transparent font-inter text-[#24374C] placeholder-[#AEB0BB]"
            />
          </div>
          <button
            type="submit"
            disabled={!isValid}
            className={`flex items-center justify-center gap-2 bg-[#3DA459] hover:bg-green-700 text-white font-inter font-medium text-sm px-6 py-2.5 rounded-lg transition-all ${
              isValid ? 'opacity-100' : 'opacity-50 cursor-not-allowed'
            }`}
          >
            <Search size={16} />
            Search
          </button>
        </form>
        {!isValid && (
          <p className="font-inter text-xs text-[#7F808D] mt-2">
            Enter all 10 digits to enable search.
          </p>
        )}
      </div>

      {/* No Customer Found Card */}
      {notFound && (
        <div className="bg-white overflow-hidden border-2 border-[#FFF085] rounded-2xl mt-6 max-w-2xl mx-auto">
          <div className="flex items-center px-5 py-2 bg-[#FEFCE8] gap-2">
            <Search size={18} className="text-[#A65F00]" />
            <h2 className="font-inter font-medium text-[16px] text-[#A65F00]">Customer Not Found</h2>
          </div>
          <div className="p-5">
            <p className="font-inter text-sm text-[#7F808D] mb-4">
              No customer found with mobile number {digits}. You can register user profile to place the order.
            </p>
            <button
              onClick={() => navigate('/dashboard/register-new-user')}
              className="w-full flex items-center justify-center gap-2 bg-[#D07900] hover:bg-amber-700 text-white font-inter font-medium text-sm px-4 py-2 rounded-lg transition-colors"
            >
              <User size={16} />
              Register User Profile & Order
            </button>
          </div>
        </div>
      )}

      {/* Customer Card */}
      {customer && (
        <div className="bg-white overflow-hidden border-2 border-[#B9F8CF] rounded-2xl  mt-6 mb-100 max-w-2xl mx-auto">
          <div className="flex items-center px-5 py-2 bg-[#F0FDF4] gap-2 mb-4">
            <User size={18} className="text-[#008236]" />
            <h2 className="font-inter font-medium text-[16px] text-[#008236]">Customer Details</h2>
          </div>

          <div className='p-5'>
          <div className=" ">
            <div className="flex items-start gap-3  pb-4 ">
              <div className="w-10 h-10 rounded-full bg-[#F3E8FF] text-[#3DA459] flex items-center justify-center font-semibold">
               <UserIcon width={20} height={20} stroke={'#9810FA'}/>
              </div>
              <div className='space-y-2'>
                <p className="font-inter text-sm font-medium text-gray-900">{customer.name}</p>
                <div className="flex items-center gap-2 text-[10px] text-[#4A5565]">
                  <PhoneIcon width={14} height={14} stroke="#4A5565" />
                  {customer.phone}
                </div>
                <div className="flex items-center gap-2 text-[10px] text-[#4A5565]">
                  <EmailIcon width={14} height={14} stroke="#4A5565" />
                  {customer.email}
                </div>
                <div className="flex items-center gap-2 text-[10px] text-[#4A5565]">
                  <LocationIcon width={14} height={14} stroke="#4A5565" />
                  {customer.address}
                </div>
                <div className="flex items-center gap-2 text-[10px] text-[#4A5565]">
                  <BagIcon width={14} height={14} stroke="#4A5565" />
                  <p>24 previous orders • Last order: 2026-01-28</p>
                </div>
              </div>
            </div>

           
          </div>


          <button
            onClick={() => navigate('/dashboard/assign-order', { state: { customer } })}
            className="mt-4 w-full flex items-center justify-center gap-2 bg-[#3DA459] hover:bg-green-700 text-white font-inter font-medium text-sm px-4 py-2 rounded-lg transition-colors"
          >
            <ShoppingCart size={16} />
          <p> {`Create Assisted Order for ${customer.name}`}</p>
          </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default CustomerLookup

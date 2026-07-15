import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Phone, Search, UserPlus } from 'lucide-react'

const CustomerLookup = () => {
  const navigate = useNavigate()
  const [mobile, setMobile] = useState('')
  const [customer, setCustomer] = useState(null)

  const handleSearch = (e) => {
    e.preventDefault()
    setCustomer(null)
  }

  return (
    <div className="p-6 w-full pb-16">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full bg-blue-200">
        <div>
          <h1 className="font-inter font-semibold text-2xl text-[#24374C]">
            Customer Lookup
          </h1>
          <p className="font-inter text-sm text-[#7F808D]">
            Search for a customer by mobile number to create an order on their behalf.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard/register-new-user')}
            className="flex items-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 font-inter font-medium text-sm px-4 py-2 rounded-lg transition-colors"
          >
            <UserPlus size={16} />
            Register New User
          </button>
          <button
            type="submit"
            form="lookup-form"
            className="flex items-center gap-2 bg-[#3DA459] hover:bg-green-700 text-white font-inter font-medium text-sm px-4 py-2 rounded-lg transition-colors"
          >
            <Search size={16} />
            Search
          </button>
        </div>
      </div>

      {/* Lookup Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 mt-6 max-w-2xl">
        <div className="flex items-center gap-2 mb-4">
          <Phone size={18} className="text-[#3DA459]" />
          <h2 className="font-inter font-semibold text-lg text-[#24374C]">
            Customer Mobile Number
          </h2>
        </div>

        <form id="lookup-form" onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <input
            type="tel"
            inputMode="numeric"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="e.g. 98765 43210"
            className="flex-1 font-inter text-[#24374C] placeholder-[#AEB0BB] bg-white border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:border-[#3DA459] focus:ring-2 focus:ring-[#ACE1B9] transition"
          />
        </form>

        {customer && (
          <div className="mt-6 bg-[#F0FCF2] border border-[#ACE1B9] rounded-xl p-4">
            {/* Customer details render here */}
          </div>
        )}
      </div>
    </div>
  )
}

export default CustomerLookup

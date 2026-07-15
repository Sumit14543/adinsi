import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ShoppingBag, Clock, CheckCircle2, Search, UserPlus, Users } from 'lucide-react'

const stats = [
  {
    id: 'active',
    label: 'Active Assisted Orders',
    value: 12,
    icon: ShoppingBag,
    iconBg: 'bg-[#E8F8DF]',
    iconColor: 'text-[#3DA459]',
  },
  {
    id: 'pending',
    label: 'Pending Queries',
    value: 5,
    icon: Clock,
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-500',
  },
  {
    id: 'resolved',
    label: 'Resolved Today',
    value: 28,
    icon: CheckCircle2,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
]

const ExecutiveDeshboard = () => {
  const navigate = useNavigate()

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-inter font-semibold text-2xl text-[#24374C]">
          Support Dashboard
        </h1>
        <p className="font-inter text-[#7F808D] mt-1">
          Handle customer queries and create assisted orders.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stats.map(({ id, label, value, icon: Icon, iconBg, iconColor }) => (
          <div
            key={id}
            className="bg-white border border-gray-200 rounded-2xl p-5  flex items-center justify-between"
          >
            <div>
              <p className="font-inter text-sm text-[#7F808D]">{label}</p>
              <p className="font-inter font-semibold text-3xl text-[#24374C] mt-2">
                {value}
              </p>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg}`}>
              <Icon className={`w-6 h-6 ${iconColor}`} />
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-b from-[#F0FCF2] to-[#E8F8DF] border border-[#ACE1B9] rounded-2xl p-10 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center">
          <Users className="w-8 h-8 text-[#3DA459]" />
        </div>
        <h2 className="font-inter font-semibold text-xl text-[#24374C] mt-5">
          Ready to Help Customers?
        </h2>
        <p className="font-inter text-[#3A4757] mt-2 max-w-md">
          Start by looking up a customer or viewing active assisted orders.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button
            onClick={() => navigate('/dashboard/customer-lookup')}
            className="flex items-center justify-center gap-2 bg-[#3DA459] hover:bg-green-700 text-white font-inter font-medium px-6 py-2.5 rounded-lg transition-colors"
          >
            <Search className="w-5 h-5" />
            Customer Lookup
          </button>
          <button
            onClick={() => navigate('/dashboard/register-new-user')}
            className="flex items-center justify-center gap-2 bg-white border border-[#3DA459] text-[#3DA459] hover:bg-[#F0FCF2] font-inter font-medium px-6 py-2.5 rounded-lg transition-colors"
          >
            <UserPlus className="w-5 h-5" />
            Register New User
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExecutiveDeshboard

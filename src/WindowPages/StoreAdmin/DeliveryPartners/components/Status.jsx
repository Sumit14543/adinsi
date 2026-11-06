import React from 'react'
import Card from './Card'

const Status = ({
  partnerData,
  accountStatus = 'active',
  availability = 'online',
  lastActive = '2 minutes ago',
  showLastActive = true,
  size = 'md' // sm, md, lg
}) => {
  console.log("Status component data:", { partnerData }); // Debug log to check the data being passed
  const status = partnerData?.is_active ? 'active' : 'inactive'

  // Status color mapping for background
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'online':
        return 'bg-green-500';
      case 'inactive':
      case 'offline':
        return 'bg-gray-400';
      case 'suspended':
        return 'bg-red-500';
      case 'pending':
        return 'bg-yellow-500';
      case 'busy':
        return 'bg-orange-500';
      default:
        return 'bg-gray-400';
    }
  };

  // Status background color for badges
  const getStatusBgColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'online':
        return 'bg-green-100';
      case 'inactive':
      case 'offline':
        return 'bg-gray-100';
      case 'suspended':
        return 'bg-red-100';
      case 'pending':
        return 'bg-yellow-100';
      case 'busy':
        return 'bg-orange-100';
      default:
        return 'bg-gray-100';
    }
  };

  // Status text color
  const getStatusTextColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'online':
        return 'text-green-700';
      case 'inactive':
      case 'offline':
        return 'text-gray-600';
      case 'suspended':
        return 'text-red-700';
      case 'pending':
        return 'text-yellow-700';
      case 'busy':
        return 'text-orange-700';
      default:
        return 'text-gray-600';
    }
  };

  // Size classes for badges
  const getSizeClasses = (type) => {
    if (type === 'badge') {
      switch (size) {
        case 'sm':
          return 'px-2 py-1 text-xs';
        case 'lg':
          return 'px-5 py-2.5 text-base';
        default: // md
          return 'px-4 py-2 text-sm';
      }
    } else if (type === 'dot') {
      switch (size) {
        case 'sm':
          return 'w-2 h-2';
        case 'lg':
          return 'w-3.5 h-3.5';
        default: // md
          return 'w-2.5 h-2.5';
      }
    }
  };

  // Format status text
  const formatStatusText = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
  };

  return (
    <Card title={'Status'} className="space-y-4">
      {/* Account Status */}
      <div className="space-y-2">
        <h1 className="text-sm font-medium text-gray-600">Account Status</h1>
        <div className={`inline-block ${getStatusBgColor(status)} rounded-full ${getSizeClasses('badge')} border border-white/10`}>
          <p className={`text-sm font-medium ${getStatusTextColor(status)}`}>
            {formatStatusText(status)}
          </p>
        </div>
        {partnerData?.suspension_reason && !partnerData?.is_active && (
          <div className="p-2.5 bg-red-50 rounded-xl border border-red-100 text-left mt-2">
            <span className="text-[11px] font-semibold text-red-700 block">Suspension Reason:</span>
            <span className="text-xs text-red-600 mt-0.5 block">{partnerData.suspension_reason}</span>
          </div>
        )}
      </div>

      {/* Availability Status */}
      <div className="space-y-2">
        <h1 className="text-sm font-medium text-gray-600">Availability</h1>
        <div className="flex items-center gap-3">
          <div className={`${getSizeClasses('dot')} rounded-full ${getStatusColor(availability)}`}></div>
          <p className={`text-sm font-medium ${getStatusTextColor(availability)}`}>
            {formatStatusText(availability)}
          </p>
          {availability.toLowerCase() === 'busy' && (
            <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">
              In meeting
            </span>
          )}
        </div>
      </div>






    </Card>
  )
}

export default Status
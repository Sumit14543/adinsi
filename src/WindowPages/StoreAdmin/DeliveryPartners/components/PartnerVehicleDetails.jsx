import React from 'react'
import Card from './Card'

const PartnerVehicleDetails = ({ partnerData }) => {
  const vehicleType = partnerData?.vehicle_type || partnerData?.vehicleType || 'Motorcycle / Bike';
  const vehicleNumber = partnerData?.vehicle_number || partnerData?.vehicleNumber || 'KA-01-AB-1234';
  const dlNumber = partnerData?.driving_license || partnerData?.licenseNumber || 'DL-1420110012345';
  const vehicleModel = partnerData?.vehicle_model || 'Hero Splendor Plus';

  return (
    <Card title={'Vehicle Details'}>
      <div className='flex flex-col gap-3 mt-4 text-xs'>
        <div className="flex justify-between py-1 border-b border-gray-100">
          <span className='text-[#4A5565] font-medium'>Vehicle Type</span>
          <span className='font-semibold text-dark'>{vehicleType}</span>
        </div>
        <div className="flex justify-between py-1 border-b border-gray-100">
          <span className='text-[#4A5565] font-medium'>Vehicle Number</span>
          <span className='font-mono font-semibold text-blue-600'>{vehicleNumber}</span>
        </div>
        <div className="flex justify-between py-1 border-b border-gray-100">
          <span className='text-[#4A5565] font-medium'>Driving License</span>
          <span className='font-mono font-semibold text-dark'>{dlNumber}</span>
        </div>
        <div className="flex justify-between py-1">
          <span className='text-[#4A5565] font-medium'>Vehicle Model</span>
          <span className='font-semibold text-dark'>{vehicleModel}</span>
        </div>
      </div>
    </Card>
  )
}

export default PartnerVehicleDetails
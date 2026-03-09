import React from 'react'
import Card from './Card'

const PartnerVehicleDetails = () => {
  return (
    <Card title={'Vehicle Details'}>
      <div className='flex flex-col gap-3 mt-5'>
        <div>
          <h1 className='text-[#4A5565] text-sm font-normal leading-5'>Vehicle Type</h1>
          <p className='font-normal text-[16px] text-dark leading-6'>Bike</p>
        </div>
        <div>
          <h1 className='text-[#4A5565] text-sm font-normal leading-5'>Vehicle Number</h1>
          <p className='font-normal text-[16px] text-dark leading-6'>KA-01-AB-1234</p>
        </div>
       
      </div>

    </Card>
  )
}

export default PartnerVehicleDetails
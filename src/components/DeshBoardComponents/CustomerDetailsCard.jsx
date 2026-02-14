import React from 'react'
import { LocationIcon, PhoneIcon, UserIcon } from '../../assets/SvgIcons/SvgIcons'

const CustomerDetailsCard = ({ customerData }) => {
  // Default values in case customerData is not provided
  const {
    name = 'Ramesh Gowda',
    phone = '+91 8088222222',
    address = 'Near Bus Stand, Koppa',
    landmark = 'Behind SBI Bank',
    type = 'Customer'
  } = customerData || {}

  const handleCall = () => {
    // Implement call functionality
    window.location.href = `tel:${phone}`;
  }

  return (
    <div className='flex px-6 py-6 flex-col bg-light border border-bordrColor rounded-2xl w-full text-sm font-medium text-green-500'>
      <h1 className='font-inter font-medium text-dark text-[16px] leading-6'>Customer</h1>

      {/* Customer Info */}
      <div className='flex flex-row items-center gap-4 mt-4'>
        <div className='flex w-12 h-12 rounded-full bg-[#6789CE33] justify-center items-center'>
          <UserIcon />
        </div>
        <div>
          <p className='font-inter font-medium text-dark text-[16px] leading-6'>{name}</p>
          <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>{type}</p>
        </div>
      </div>

      {/* Phone Number */}
      <div className='flex flex-row items-center justify-between mt-2'>
        <div className='flex flex-row gap-2 items-center'>
          <PhoneIcon width={16} height={16} stroke={'#75748D'} />
          <p className='font-inter text-dark font-normal text-[16px] leading-6'>{phone}</p>
        </div>
        <button 
          onClick={handleCall}
          className='font-inter px-7 py-1 border-gray-300 font-medium text-dark text-sm leading-6 border-2 rounded-lg hover:bg-gray-100 transition-colors'
        >
          <p>Call</p>
        </button>
      </div>

      {/* Address */}
      <div className='flex flex-row items-start gap-4 mt-5'>
        <LocationIcon className="mt-1" width={16} height={16} stroke={'#75748D'} />
        <div>
          <p className='font-inter font-normal text-[16px] text-dark leading-6'>{address}</p>
          {landmark && (
            <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>{landmark}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default CustomerDetailsCard
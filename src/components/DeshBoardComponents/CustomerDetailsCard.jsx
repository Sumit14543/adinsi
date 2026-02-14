import React from 'react'
import { LocationIcon, PhoneIcon, UserIcon } from '../../assets/SvgIcons/SvgIcons'

const CustomerDetailsCard = () => {
  return (
    <div className='flex px-6 py-6 flex-col bg-light border border-bordrColor rounded-2xl w-full   text-sm font-medium text-green-500'>
      <h1 className='font-inter font-medium text-dark text-[16px] leading-6'>Customer</h1>

      <div className='flex flex-row items-center gap-4 mt-4'>
        <div className='flex w-12 h-12 rounded-full bg-[#6789CE33] justify-center items-center'>
          <UserIcon />
        </div>
        <div>
          <p className='font-inter font-medium text-dark text-[16px] leading-6'>Ramesh Gowda</p>
          <p className=' font-inter font-normal text-sm text-[#7E6F67] leading-5'>Customer</p>
        </div>
      </div>

      {/* phone number  */}
      <div className='flex flex-row items-center justify-between mt-2'>
        <div className='flex flex-row gap-2 items-center '>
          <PhoneIcon width={16} height={16} stroke={'#75748D'} />
          <p className='font-inter text-dark font-normal text-[16px] leading-6'>+91 8088222222</p>
        </div>
        <button className='font-inte px-7 py-1 border-gray-300 font-medium text-dark text-sm leading-6 border-2 rounded-lg'>
          <p>Call</p>
        </button>
      </div>

      {/* Address  */}
      <div className='flex flex-row items-start gap-4 mt-5'>
        <LocationIcon className="mt-1" width={16} height={16} stroke={'#75748D'} />
        <div>
          <p className='font-inter font-normal text-[16px] text-dark leading-6'>Near Bus Stand, Koppa</p>
          <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>Behind SBI Bank</p>
        </div>
      </div>
    </div>
  )
}

export default CustomerDetailsCard
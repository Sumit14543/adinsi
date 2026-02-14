import React from 'react'
import { CardIcon, CheckCircleIcon } from '../../assets/SvgIcons/SvgIcons'

const PaymentDetailCard = () => {
  return (
    <div className='flex px-6 py-6 flex-col bg-light border border-bordrColor rounded-2xl w-full h-60 text-sm font-medium text-green-500'>
      <h1 className='font-inter font-medium text-dark text-[16px] leading-6'>Payment </h1>

      {/* method?  */}
      <div className='flex flex-row items-center  justify-between mt-5'>
        <p className='font-inter font-normal text-[16px] text-[#7E6F67] leading-6'>Method</p>
        <div className='flex flex-row items-center gap-2 border border-bordrColor rounded-lg  px-3 py-1 '>
          <CardIcon width={12} height={12} stroke={'#000'} />
          <p className='font-inter font-medium text-dark text-xs leading-4'>online</p>
        </div>
      </div>


      {/* Status?  */}
      <div className='flex flex-row items-center  justify-between mt-3 border-b border-bordrColor pb-4'>
        <p className='font-inter font-normal text-[16px] text-[#7E6F67] leading-6'>Status</p>
        <div className='flex flex-row items-center gap-3 bg-[#DCFCE7] border border-[#BBF7D0] rounded-full  px-3 py-1 '>
          <CheckCircleIcon width={12} height={12} stroke={'#15803D'} />
          <p className='font-inter font-medium text-[#15803D] text-xs leading-4'>Paid</p>
        </div>
      </div>


      {/* Total  */}
      <div className=" flex flex-row items-center justify-between mt-3 ">
        <p className='font-inter font-medium text-[16px] text-dark leading-6'>Amount</p>
        <p className='font-inter font-bold text-lg text-[#31A331] leading-7'>₹265</p>

      </div>
    </div>
  )
}

export default PaymentDetailCard
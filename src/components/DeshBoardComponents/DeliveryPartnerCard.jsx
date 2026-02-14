import React from 'react'
import { PhoneIcon, UserIcon } from '../../assets/SvgIcons/SvgIcons'

const DeliveryPartnerCard = () => {

  const isAssigned = true;
  return (
    <div className='flex px-6 py-6 flex-col bg-light border border-bordrColor rounded-2xl w-full h-50  text-sm font-medium text-green-500'>
      <h1 className='font-inter font-medium text-dark text-[16px] leading-6'>Payment </h1>

      {/* user icon  */}
      {
        !isAssigned ? (
          <div className='flex flex-row items-center gap-4 mt-4'>
            <div className='flex w-12 h-12 rounded-full bg-[#6789CE33] justify-center items-center'>
              <UserIcon />
            </div>
            <div>
              <p className='font-inter font-medium text-dark text-[16px] leading-6'>Ravi Kumar</p>
              <p className=' font-inter font-normal text-sm text-[#7E6F67] leading-5'>Delivery Partner</p>
            </div>
          </div>
        ) : (
          <div className='bg-[#FAFAFA] w-full rounded-lg justify-center items-center flex py-4 mt-4 '>
            <p className='font-medium font-inter text-[16px] text-[#251D18] leading-6'>Not assign</p>
          </div>
        )
      }


      {/* button container  */}
      <div>{
        !isAssigned ? (
          <div className='flex flex-row gap-3 mt-5'>
            <button className='flex flex-row  items-center gap-3 border-2 rounded-xl border-bordrColor  py-2 w-full justify-center'>
              <PhoneIcon width={20} height={20} stroke={'#000'} />
              <p className='font-inter font-medium text-sm text-dark leading-5'>Call</p>

            </button>
            <button className='flex flex-row  items-center gap-3 border-2 rounded-xl border-bordrColor  py-2 w-full justify-center'>
              <p className='font-inter font-medium text-sm text-dark leading-5'>Reassign</p>

            </button>
          </div>
        ) : (
          <div className='flex flex-row justify-end mt-5'>
            <button className='flex  flex-row max-w-40 items-center gap-3 border-2 rounded-xl border-bordrColor  py-2 w-full justify-center'>
              <p className='font-inter font-medium text-sm text-dark leading-5'>Assign</p>

            </button>
          </div>
        )
      }


      </div>
    </div>
  )
}

export default DeliveryPartnerCard
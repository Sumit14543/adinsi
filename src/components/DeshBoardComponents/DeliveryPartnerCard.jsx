import React from 'react';
import { PhoneIcon, UserIcon } from '../../assets/SvgIcons/SvgIcons';

const DeliveryPartnerCard = ({ deliveryData = {} }) => {
  
  // Default values from props
  const {
    isAssigned = false,
    partnerName = 'Ravi Kumar',
    partnerPhone = '+91 9876543210',
    partnerImage = null,
    onCall = () => console.log('Call clicked'),
    onAssign = () => console.log('Assign clicked'),
    onReassign = () => console.log('Reassign clicked')
  } = deliveryData;

  return (
    <div className='flex px-6 py-6 flex-col bg-light border border-bordrColor rounded-2xl w-full text-sm font-medium text-green-500'>
      <h1 className='font-inter font-medium text-dark text-[16px] leading-6'>Delivery Partner</h1>

      {/* user icon */}
      {
        isAssigned ? (
          <div className='flex flex-row items-center gap-4 mt-4'>
            <div className='flex w-12 h-12 rounded-full bg-[#6789CE33] justify-center items-center'>
              {partnerImage ? (
                <img src={partnerImage} alt={partnerName} className='w-12 h-12 rounded-full object-cover' />
              ) : (
                <UserIcon />
              )}
            </div>
            <div>
              <p className='font-inter font-medium text-dark text-[16px] leading-6'>{partnerName}</p>
              <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>Delivery Partner</p>
              {partnerPhone && (
                <p className='font-inter font-normal text-xs text-[#7E6F67] leading-4 mt-1'>{partnerPhone}</p>
              )}
            </div>
          </div>
        ) : (
          <div className='bg-[#FAFAFA] w-full rounded-lg justify-center items-center flex py-4 mt-4'>
            <p className='font-medium font-inter text-[16px] text-[#251D18] leading-6'>Not assigned</p>
          </div>
        )
      }

      {/* button container */}
      <div>
        {isAssigned ? (
          <div className='flex flex-row gap-3 mt-5'>
            <button 
              onClick={onCall}
              className='flex flex-row items-center gap-3 border-2 rounded-xl border-bordrColor py-2 w-full justify-center hover:bg-gray-50 transition-colors'
            >
              <PhoneIcon width={20} height={20} stroke={'#000'} />
              <p className='font-inter font-medium text-sm text-dark leading-5'>Call</p>
            </button>
            <button 
              onClick={onReassign}
              className='flex flex-row items-center gap-3 border-2 rounded-xl border-bordrColor py-2 w-full justify-center hover:bg-gray-50 transition-colors'
            >
              <p className='font-inter font-medium text-sm text-dark leading-5'>Reassign</p>
            </button>
          </div>
        ) : (
          <div className='flex flex-row justify-end mt-5'>
            <button 
              onClick={onAssign}
              className='flex flex-row max-w-40 items-center gap-3 border-2 rounded-xl border-bordrColor py-2 w-full justify-center hover:bg-gray-50 transition-colors'
            >
              <p className='font-inter font-medium text-sm text-dark leading-5'>Assign</p>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryPartnerCard;
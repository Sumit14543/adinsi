import React from 'react';
import { CardIcon, CheckCircleIcon } from '../../assets/SvgIcons/SvgIcons';

const PaymentDetailCard = ({ paymentData = {} }) => {
  // Default values in case paymentData is empty
  const {
    paymentType = 'COD',
    payment = 'Pending',
    paymentAmount = 0
  } = paymentData;

  // Determine if payment is paid based on payment status
  const isPaid = payment === 'Paid' || payment === 'Completed';
  const isPending = payment === 'Pending';
  const isFailed = payment === 'Failed';

  // Get status styling
  const getStatusStyles = () => {
    if (isPaid) {
      return {
        bgColor: 'bg-[#DCFCE7]',
        borderColor: 'border-[#BBF7D0]',
        textColor: 'text-[#15803D]',
        iconColor: '#15803D'
      };
    } else if (isPending) {
      return {
        bgColor: 'bg-yellow-100',
        borderColor: 'border-yellow-300',
        textColor: 'text-yellow-700',
        iconColor: '#B45309'
      };
    } else if (isFailed) {
      return {
        bgColor: 'bg-red-100',
        borderColor: 'border-red-300',
        textColor: 'text-red-700',
        iconColor: '#DC2626'
      };
    }
    return {
      bgColor: 'bg-gray-100',
      borderColor: 'border-gray-300',
      textColor: 'text-gray-700',
      iconColor: '#4B5563'
    };
  };

  const statusStyles = getStatusStyles();

  // Format amount with currency symbol
  const formattedAmount = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0
  }).format(paymentAmount);

  return (
    <div className='flex px-6 py-6 flex-col bg-light border border-bordrColor rounded-2xl w-full text-sm font-medium text-green-500'>
      <h1 className='font-inter font-medium text-dark text-[16px] leading-6'>Payment</h1>

      {/* Payment Method */}
      <div className='flex flex-row items-center justify-between mt-5'>
        <p className='font-inter font-normal text-[16px] text-[#7E6F67] leading-6'>Method</p>
        <div className='flex flex-row items-center gap-2 border border-bordrColor rounded-lg px-3 py-1'>
          <CardIcon width={12} height={12} stroke={'#000'} />
          <p className='font-inter font-medium text-dark text-xs leading-4'>
            {paymentType === 'COD' ? 'Cash on Delivery' : paymentType}
          </p>
        </div>
      </div>

      {/* Payment Status */}
      <div className='flex flex-row items-center justify-between mt-3 border-b border-bordrColor pb-4'>
        <p className='font-inter font-normal text-[16px] text-[#7E6F67] leading-6'>Status</p>
        <div className={`flex flex-row items-center gap-3 ${statusStyles.bgColor} border ${statusStyles.borderColor} rounded-full px-3 py-1`}>
          <CheckCircleIcon width={12} height={12} stroke={statusStyles.iconColor} />
          <p className={`font-inter font-medium ${statusStyles.textColor} text-xs leading-4`}>
            {payment}
          </p>
        </div>
      </div>

      {/* Total Amount */}
      <div className="flex flex-row items-center justify-between mt-3">
        <p className='font-inter font-medium text-[16px] text-dark leading-6'>Amount</p>
        <p className='font-inter font-bold text-lg text-[#31A331] leading-7'>
          {formattedAmount}
        </p>
      </div>
    </div>
  );
};

export default PaymentDetailCard;
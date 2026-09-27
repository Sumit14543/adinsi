import React from 'react'
import Card from './Card'

const Financial = ({ partnerData }) => {
    // Read from partnerData if available, otherwise use default
    const cashInHand = partnerData?.cashInHand !== undefined 
        ? (typeof partnerData.cashInHand === 'number' ? partnerData.cashInHand : parseInt(String(partnerData.cashInHand).replace(/[^0-9]/g, '')) || 0)
        : (partnerData?.cash_in_hand !== undefined ? (typeof partnerData.cash_in_hand === 'number' ? partnerData.cash_in_hand : parseInt(String(partnerData.cash_in_hand).replace(/[^0-9]/g, '')) || 0) : 5660);
        
    const totalEarnings = partnerData?.totalEarnings || partnerData?.total_earnings || 45000;

    const isCashInHandZero = !cashInHand || cashInHand === 0;

    const formatIndianCurrency = (number) => {
        if (!number && number !== 0) return '0';
        const [integerPart, decimalPart] = number.toString().split('.');
        const lastThree = integerPart.slice(-3);
        const otherNumbers = integerPart.slice(0, -3);

        const formattedInteger = otherNumbers
            ? otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree
            : lastThree;

        return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
    };

    const getWarningDetails = (amount) => {
        if (isCashInHandZero) {
            return {
                text: 'No Cash',
                bgColor: 'bg-gray-100',
                textColor: 'text-gray-500'
            };
        } else if (amount >= 2000) {
            return {
                text: 'Serious',
                bgColor: 'bg-red-100',
                textColor: 'text-red-600'
            };
        } else if (amount >= 1000) {
            return {
                text: 'Warning',
                bgColor: 'bg-[#FFEDD4]',
                textColor: 'text-[#CA3500]'
            };
        } else {
            return {
                text: 'Normal',
                bgColor: 'bg-green-100',
                textColor: 'text-green-600'
            };
        }
    };

    const getCashAmountColor = (amount) => {
        if (amount >= 2000) return 'text-red-600';
        if (amount >= 1000) return 'text-[#F54900]';
        return 'text-green-600';
    };

    const warningDetails = getWarningDetails(cashInHand);
    const cashAmountColor = getCashAmountColor(cashInHand);

    return (
        <Card title={'Financial'}>
            <div className={`flex flex-col mt-5 ${isCashInHandZero && 'opacity-50'}`} >
                <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Cash in Hand</h1>
                <p className={`font-bold text-2xl ${cashAmountColor} leading-8 transition-colors duration-200`}>
                    ₹{formatIndianCurrency(cashInHand)}
                </p>
                <div className={`${warningDetails.bgColor} px-4 py-2 rounded-full mt-2 inline-block w-fit transition-colors duration-200`}>
                    <p className={`font-normal text-[12px] ${warningDetails.textColor} leading-4`}>
                        {warningDetails.text}
                    </p>
                </div>

                {isCashInHandZero && (
                    <p className='text-xs text-gray-500 mt-2 italic'>
                        No cash available
                    </p>
                )}
            </div>

            <div className='mt-4'>
                <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Total Earnings</h1>
                <h1 className='font-bold text-dark text-[20px] leading-7'>
                    ₹{formatIndianCurrency(totalEarnings)}
                </h1>
            </div>
        </Card>
    );
};

export default Financial;
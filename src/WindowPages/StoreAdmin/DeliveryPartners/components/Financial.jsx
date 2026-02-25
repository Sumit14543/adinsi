import React, { useState } from 'react'
import { toast } from 'sonner'
import Card from './Card'
import Settlement from './Settlement';

const Financial = () => {
    const [isSettlementOpen, setIsSettlementOpen] = useState(false);
    
    // Sample data - in real app, this would come from props or API
    const cashInHand = 5660; // Change this value to test different scenarios
    const totalEarnings = 45000;

    // Check if cash in hand is 0 or null/undefined
    const isCashInHandZero = !cashInHand || cashInHand === 0;

    // Function to format number with commas after 1000 (Indian numbering system)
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

    // Function to determine warning level and styles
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

    // Function to determine cash amount color
    const getCashAmountColor = (amount) => {
        if (amount >= 2000) return 'text-red-600';
        if (amount >= 1000) return 'text-[#F54900]';
        return 'text-green-600';
    };

    const handleRecordSettlement = () => {
        if (isCashInHandZero) {
            toast.error('No cash to settle', {
                description: 'Cash in hand is currently zero',
                duration: 3000,
                position: 'top-right',
            });
            return;
        }
        setIsSettlementOpen(true);
    };

    const handleSettlementSuccess = () => {
        // You can refresh data here or perform any other actions
        console.log('Settlement completed successfully');
    };

    const warningDetails = getWarningDetails(cashInHand);
    const cashAmountColor = getCashAmountColor(cashInHand);

    return (
        <>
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
                    
                    {/* Show message when cash is zero */}
                    {isCashInHandZero && (
                        <p className='text-xs text-gray-500 mt-2 italic'>
                            No cash available for settlement
                        </p>
                    )}
                </div>

                <div className='my-4'>
                    <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Total Earnings</h1>
                    <h1 className='font-bold text-dark text-[20px] leading-7'>
                        ₹{formatIndianCurrency(totalEarnings)}
                    </h1>
                </div>

                <button 
                    onClick={handleRecordSettlement}
                    disabled={isCashInHandZero}
                    className={`
                        p-3 w-full rounded-lg transition-all duration-200 
                        focus:outline-none focus:ring-2 focus:ring-offset-2
                        ${isCashInHandZero 
                            ? 'bg-[#00A63E] cursor-not-allowed opacity-50 ' 
                            : 'bg-[#00A63E] hover:bg-[#008f35] focus:ring-green-500'
                        }
                    `}
                >
                    <p className='font-normal text-white text-sm leading-5'>
                        {isCashInHandZero ? 'No Cash to Settle' : 'Record Settlement'}
                    </p>
                </button>
            </Card>

            {/* Settlement Dialog - Only render if not zero */}
            {!isCashInHandZero && (
                <Settlement
                    isOpen={isSettlementOpen}
                    onClose={() => setIsSettlementOpen(false)}
                    cashInHand={cashInHand}
                    totalEarnings={totalEarnings}
                    onSettlementSuccess={handleSettlementSuccess}
                />
            )}
        </>
    )
}

export default Financial;
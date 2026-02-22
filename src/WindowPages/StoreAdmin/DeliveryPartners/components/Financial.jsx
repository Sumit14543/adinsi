import React from 'react'
import { toast } from 'sonner'
import Card from './Card'

const Financial = () => {
    // Sample data - in real app, this would come from props or API
    const cashInHand = 1200; // Change this value to test different scenarios
    const totalEarnings = 45000;

    // Function to format number with commas after 1000 (Indian numbering system)
    const formatIndianCurrency = (number) => {
        if (!number && number !== 0) return '0';
        
        // Convert to string and handle decimal part
        const [integerPart, decimalPart] = number.toString().split('.');
        
        // Format integer part with Indian numbering system
        // Last 3 digits, then commas after every 2 digits
        const lastThree = integerPart.slice(-3);
        const otherNumbers = integerPart.slice(0, -3);
        
        const formattedInteger = otherNumbers
            ? otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree
            : lastThree;
        
        // Add back decimal part if exists
        return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
    };

    // Function to determine warning level and styles
    const getWarningDetails = (amount) => {
        if (amount >= 2000) {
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
        // Show success toast
        toast.success('Settlement recorded successfully!', {
            description: `Amount: ₹${formatIndianCurrency(cashInHand)}`,
            duration: 4000,
            position: 'top-right',
        });
        
        // Here you would typically make an API call to record the settlement
        console.log('Settlement recorded for amount:', cashInHand);
    };

    const warningDetails = getWarningDetails(cashInHand);
    const cashAmountColor = getCashAmountColor(cashInHand);

    return (
        <Card title={'Financial'}>
            <div className='flex flex-col mt-5'>
                <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Cash in Hand</h1>
                <p className={`font-bold text-2xl ${cashAmountColor} leading-8`}>
                    ₹{formatIndianCurrency(cashInHand)}
                </p>
                <div className={`${warningDetails.bgColor} px-4 py-2 rounded-full mt-2 inline-block w-fit`}>
                    <p className={`font-normal text-[12px] ${warningDetails.textColor} leading-4`}>
                        {warningDetails.text}
                    </p>
                </div>
            </div>

            <div className='my-4'>
                <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Total Earnings</h1>
                <h1 className='font-bold text-dark text-[20px] leading-7'>
                    ₹{formatIndianCurrency(totalEarnings)}
                </h1>
            </div>

            <button 
                onClick={handleRecordSettlement}
                className='bg-[#00A63E] p-3 w-full rounded-lg hover:bg-[#008f35] transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2'
            >
                <p className='font-normal text-white text-sm leading-5'>Record Settlement</p>
            </button>
        </Card>
    )
}

export default Financial
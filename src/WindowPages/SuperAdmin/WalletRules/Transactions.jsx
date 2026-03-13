import React, { useEffect, useState } from 'react'
import { NotificationIcon, AlertIcon, BellIcon2, WarningIcon, GrowIcon } from '../../../assets/SvgIcons/SvgIcons'
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2';
import { Wallet } from 'lucide-react';

const Transactions = () => {
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        // Cleanup function to prevent memory leaks
        return () => clearTimeout(timer);
    }, [setLoading]);

    // Wallet transactions data from the image
    const transactions = [
        {
            id: 1,
            userName: 'Lakshmi Devi',
            title: 'Welcome Bonus',
            orderId: null,
            amount: '+₹50',
            amountType: 'credit',
            date: '2024-06-15',
            time: '09:45 AM',
            expires: '2024-06-22'
        },
        {
            id: 2,
            userName: 'Rahul Sharma',
            title: 'Order Cashback',
            orderId: 'ORD-1234',
            amount: '+₹25',
            amountType: 'credit',
            date: '2024-06-15',
            time: '09:45 AM',
            expires: '2024-06-22'
        },
        {
            id: 3,
            userName: 'Priya Nair',
            title: 'Order Cashback',
            orderId: 'ORD-1234',
            amount: '-₹40',
            amountType: 'debit',
            date: '2024-06-15',
            time: '09:45 AM',
            expires: null
        },
        {
            id: 4,
            userName: 'Lakshmi Devi',
            title: 'Welcome Bonus',
            orderId: null,
            amount: '+₹50',
            amountType: 'credit',
            date: '2024-06-15',
            time: '09:45 AM',
            expires: '2024-06-22'
        },
        {
            id: 5,
            userName: 'Lakshmi Devi',
            title: 'Welcome Bonus',
            orderId: null,
            amount: '+₹50',
            amountType: 'credit',
            date: '2024-06-15',
            time: '09:45 AM',
            expires: '2024-06-22'
        },
        {
            id: 6,
            userName: 'Rahul Sharma',
            title: 'Order Cashback',
            orderId: 'ORD-1234',
            amount: '-₹75',
            amountType: 'debit',
            date: '2024-06-15',
            time: '09:45 AM',
            expires: null
        }
    ];

    // Get amount-specific styles
    const getAmountStyles = (amountType) => {
        return amountType === 'credit'
            ? { textColor: 'text-green-600', bgColor: 'bg-[#DCFCE7]' }
            : { textColor: 'text-red-600', bgColor: 'bg-[#FEE2E2]' };
    };

    if (loading) {
        return (
            <Skeleton2 />
        )
    }

    return (
        <div className='bg-white p-5 mt-4 border-2 border-bordrColor rounded-2xl'>
            <div className='flex items-center justify-between mb-4'>
                <h1 className='font-inter font-bold text-[24px] text-dark leading-6'>Recent Wallet Transactions</h1>
                <span className='text-xs text-gray-500'>{transactions.length} transactions</span>
            </div>
            <h1 className='font-normal mb-8 text-[#7E6F7B] text-[16px] leading-5'>Latest credits and debits across all users</h1>

            <div className='space-y-3'>
                {transactions.map((transaction) => {
                    const amountStyles = getAmountStyles(transaction.amountType);

                    return (
                        <div
                            key={transaction.id}
                            className='bg-white border  items-center border-bordrColor px-5 py-4 rounded-2xl flex gap-4 transition-all '
                        >
                            {/* User Avatar/Icon */}
                            <div className={`w-11 h-11 rounded-full flex justify-center items-center ${amountStyles.bgColor} shrink-0`}>
                                {transaction.amountType === 'credit' ? <GrowIcon width={20} height={20} stroke={'#18A34C'} /> : <Wallet width={20} height={20} stroke={'#DC2626'} />}

                            </div>

                            {/* Content */}
                            <div className='flex-1'>
                                <div className='flex items-center justify-between flex-wrap gap-2'>

                                    {/* left  */}

                                    <div>
                                        <span className='font-inter font-medium text-[22px] text-dark leading-6'>
                                            {transaction.userName}
                                        </span>
                                        <div className='font-inter font-medium text-[17px] text-[#7E6F67] leading-5 mt-0'>
                                            {transaction.title}

                                        </div>
                                        <div >
                                            {transaction.orderId && (
                                                <span className='text-[#9e8d85] font-inter font-normal text-[15px] leading-5'>(Order: {transaction.orderId})</span>
                                            )}
                                        </div>


                                    </div>

                                    {/* right  */}
                                    <div className='flex flex-col justify-center items-end'>
                                        <span className={`font-inter font-bold text-[22px] ${amountStyles.textColor}`}>{transaction.amount}</span>
                                        <span className='text-[#7C7774] text-[16px] font-normal fon-inter'>{`${transaction.date}  ${transaction.time}`}</span>
                                        {transaction.expires && (
                                            <div className='flex items-center gap-3 mt-2'>
                                                <div className='font-inter font-normal text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded-md'>
                                                    Expires: {transaction.expires}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                </div>




                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Transactions;
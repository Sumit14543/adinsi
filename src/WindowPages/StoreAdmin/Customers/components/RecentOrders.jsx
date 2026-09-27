import React from 'react'
import { BagIcon } from '../../../../assets/SvgIcons/SvgIcons'

const RecentOrders = () => {
    return (
        <div className='bg-light border border-bordrColor rounded-2xl p-5'>
            <h1 className='font-normal text-dark text-[16px] leading-4'>Recent Orders</h1>
            <div className='flex gap-3 flex-col mt-4 max-h-[360px] overflow-y-auto hide-scrollbar pr-1'>
                {
                    [1, 2, 3, 4, 5, 6, 7].map((item, index) => (
                        <div key={index} className='flex justify-between border px-4 py-3 items-center border-gray-200 rounded-xl bg-white hover:bg-gray-50/50 transition-colors'>
                            <div className='flex items-center gap-3'>
                                <div className='w-10 h-10 rounded-xl bg-[#dbeafe] flex justify-center items-center flex-shrink-0'>
                                    <BagIcon width={20} height={20} stroke={'#155DFC'}/>
                                </div>
                                <div>
                                    <h1 className='font-medium text-[15px] text-dark leading-6'>#ADINSI-045</h1>
                                    <h1 className='font-normal text-[13px] text-[#4A5565] leading-5'>09 Feb 2026</h1>
                                </div>
                            </div>
                            <div className='flex items-center gap-3'>
                                <h1 className='font-bold text-dark text-[16px] leading-6'>₹450</h1>
                                <div className='font-medium text-xs text-[#9333EA] px-3 py-1 rounded-full border border-[#E9D5FF] bg-[#F3E8FF]'>
                                    Out for Delivery
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default RecentOrders
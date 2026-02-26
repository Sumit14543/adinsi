import React from 'react'
import { BagIcon } from '../../../../assets/SvgIcons/SvgIcons'

const RecentOrders = () => {
    return (
        <div className='bg-light border  border-bordrColor rounded-2xl p-5 '>
            <h1 className='font-normal text-dark text-[16px] leading-4'>Recent Orders</h1>
            <div className=' flex gap-3 flex-col mt-6 max-h-100 overflow-y-scroll'>
                {
                    [1, 2, 3, 4, 5, 6, 7].map((item, index) => (
                        <div className='flex justify-between border px-4 py-3 items-center border-bordrColor rounded-xl'>
                            <div className=' flex items-center gap-3'>
                                <div className='w-10 h-10 rounded-lg bg-[#dbeafe] flex justify-center items-center'>
                                    <BagIcon width={20} height={20} stroke={'#155DFC'}/>
                                </div>
                            <div>
                                <h1 className='font-normal text-[16px] text-dark leading-6'>#ADINSI-045</h1>
                                <h1 className='font-normal text-[14px] text-[#4A5565] leading-5'>09 Feb 2026</h1>
                            </div>
                            </div>
                            <div className=' flex justify-end items-end gap-2'>
                                <h1 className='font-bold text-dark text-[16px] leading-6 mr-4'>₹450</h1>
                                <div className='font-normal text-xs text-[#8200DB] leading-2 px-4 py-2 rounded-full border bg-[#F3E8FF]'>
                                    <p>Out for Delivery</p>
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
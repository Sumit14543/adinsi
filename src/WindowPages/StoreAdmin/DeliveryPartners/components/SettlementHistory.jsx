import React from 'react'

const SettlementHistory = () => {
    return (
        <div className='bg-light border border-bordrColor rounded-2xl p-5 '>
            <h1 className='font-normal text-dark text-[16px] leading-4'>Settlement History</h1>
            <div className=' flex gap-3 flex-col mt-6 max-h-118 overflow-y-scroll'>
                {
                    [1, 2, 3, 4, 5, 6, 7].map((item, index) => (
                        <div key={index} className='flex justify-between border px-4 py-3 items-center border-bordrColor rounded-xl'>
                            <div>
                                <h1 className='font-normal text-[16px] text-dark leading-6'>SET-003</h1>
                                <h1 className='font-normal text-[14px] text-[#6A7282] leading-5'>Ramesh Kumar5</h1>
                            </div>
                            <div className=' flex flex-col justify-end items-end gap-2'>
                                <h1 className='font-bold text-dark text-[16px] leading-6 mr-4'>₹450</h1>
                                <div className='font-normal text-xs text-[#008236] leading-2 px-4 py-2 rounded-full border bg-[#DCFCE7]'>
                                    <p>Complete</p>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default SettlementHistory
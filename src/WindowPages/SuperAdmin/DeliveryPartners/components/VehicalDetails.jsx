import React from 'react'
import { CycleIcon, FileIcon } from '../../../../assets/SvgIcons/SvgIcons'

const VehicalDetails = () => {
    return (
        <div className='bg-light border-2 border-bordrColor rounded-2xl p-6'>
            <div className='flex gap-3 items-center'>
                <CycleIcon  width={20} height={20} stroke={'#0A0A0A'}/>
                <h1 className='font-normal text-[16px] text-dark leading-4'>Vehicle Details</h1>
            </div>

            <div className='grid grid-cols-2 gap-4 mt-6'>
                <div>
                    <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Vehicle Type</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>Bike</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Registration Number</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>KA-20-AB-5678</p>

                    
                </div>

                <div>
                    <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Brand & Model</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>Honda Shine</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Registration Year</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>2021</p>
                </div>
            </div>
        </div>
    )
}

export default VehicalDetails
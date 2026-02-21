import React from 'react'
import { FileIcon } from '../../../../assets/SvgIcons/SvgIcons'
import { MdEmergency } from 'react-icons/md'
import { GrEmergency } from 'react-icons/gr'

const AvailabilityCard = () => {
    return (
        <div className='bg-light border-2 border-bordrColor rounded-2xl p-6'>
            <div className='flex gap-3 items-center'>
                {/* <Expere width={20} height={20} stroke={'#0A0A0A'} /> */}
                <h1 className='font-normal text-[16px] text-dark leading-4'>Availability</h1>
            </div>

            <div className='grid grid-cols-2 gap-4 mt-6'>
                <div>
                    <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Preferred Shift </h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>Full Time</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Hours per Week</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>48 hours</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Can Start</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>Immediate</p>
                </div>


            </div>
        </div>
    )
}

export default AvailabilityCard
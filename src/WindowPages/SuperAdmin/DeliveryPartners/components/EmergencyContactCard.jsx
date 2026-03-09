import React from 'react'
import { FileIcon } from '../../../../assets/SvgIcons/SvgIcons'
import { MdEmergency } from 'react-icons/md'
import { GrEmergency } from 'react-icons/gr'

const EmergencyContactCard = () => {
    return (
        <div className='bg-light border-2 border-bordrColor rounded-2xl p-6'>
            <div className='flex gap-3 items-center'>
                <GrEmergency width={20} height={20} stroke={'#0A0A0A'} />
                <h1 className='font-normal text-[16px] text-dark leading-4'>Emergency Contact</h1>
            </div>

            <div className='grid grid-cols-2 gap-4 mt-6'>
                <div>
                    <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Name</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>Rajesh Patel</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Relationship</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>Brother</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Phone</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>+91 9876543200</p>
                </div>


            </div>
        </div>
    )
}

export default EmergencyContactCard
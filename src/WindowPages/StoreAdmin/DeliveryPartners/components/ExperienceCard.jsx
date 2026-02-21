import React from 'react'
import { FileIcon } from '../../../../assets/SvgIcons/SvgIcons'
import { MdEmergency } from 'react-icons/md'
import { GrEmergency } from 'react-icons/gr'

const ExperienceCard = () => {
    return (
        <div className='bg-light border-2 border-bordrColor rounded-2xl p-6'>
            <div className='flex gap-3 items-center'>
                {/* <Expere width={20} height={20} stroke={'#0A0A0A'} /> */}
                <h1 className='font-normal text-[16px] text-dark leading-4'>Experience</h1>
            </div>

            <div className='grid grid-cols-2 gap-4 mt-6'>
                <div>
                    <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Previous Experience</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>Yes</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Previous Company</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>Swiggy</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Years of Experience</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>2 years</p>
                </div>


            </div>
        </div>
    )
}

export default ExperienceCard
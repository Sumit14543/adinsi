import React from 'react'
import { FileIcon } from '../../../../assets/SvgIcons/SvgIcons'

const PersonalInfoCard = ({ partnerData }) => {
    const name = partnerData?.name || 'Amit Patel';
    const email = partnerData?.email || 'amit.patel@example.com';
    const phone = partnerData?.phone || '+91 9876543216';
    const gender = partnerData?.gender || 'Male';
    const dob = partnerData?.dob || '15 Mar 1995 (31 years)';

    return (
        <div className='bg-light border-2 border-bordrColor rounded-2xl p-6'>
            <div className='flex gap-3 items-center'>
                <FileIcon width={20} height={20} stroke={'#0A0A0A'}/>
                <h1 className='font-normal text-[16px] text-dark leading-4'>Personal Information</h1>
            </div>

            <div className='grid grid-cols-2 gap-4 mt-6'>
                <div>
                    <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Full Name</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>{name}</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Email</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>{email}</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Gender</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>{gender}</p>
                </div>

                <div>
                    <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Phone Number</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>{phone}</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Date of Birth</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>{dob}</p>
                </div>
            </div>
        </div>
    )
}

export default PersonalInfoCard

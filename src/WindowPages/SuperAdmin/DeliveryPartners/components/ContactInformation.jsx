import React from 'react'
import Card from './Card'

const ContactInformation = ({ partnerData }) => {
    return (
        <Card title={'Contact Information'}>
            <div className='flex flex-col gap-3 mt-4 text-xs'>
                <div className="flex justify-between py-1 border-b border-gray-100">
                    <span className='text-[#4A5565] font-medium'>Phone</span>
                    <span className='font-semibold text-dark'>{partnerData?.phone || partnerData?.mobile || '+91 9876543210'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-100">
                    <span className='text-[#4A5565] font-medium'>Email</span>
                    <span className='font-semibold text-dark'>{partnerData?.email || 'ravi.kumar@example.com'}</span>
                </div>
                <div className="flex justify-between py-1">
                    <span className='text-[#4A5565] font-medium'>Address</span>
                    <span className='font-semibold text-dark'>{partnerData?.address || partnerData?.city || 'Jayanagar, Bangalore'}</span>
                </div>
            </div>
        </Card>
    )
}

export default ContactInformation
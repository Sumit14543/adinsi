import React from 'react'
import Card from './Card'

const ContactInformation = ({partnerData}) => {
    
    return (
        <Card title={'Contact Information'}>
            <div className='flex flex-col gap-3 mt-5'>
                {/* Phone Section with Verification Dot */}
                <div>
                    <h1 className='text-[#4A5565] text-sm font-normal leading-5'>Phone</h1>
                    <div className="flex items-center gap-2">
                        <p className='font-normal text-[16px] text-dark leading-6'>
                            +91 {partnerData?.mobile || 'N/A'}
                        </p>
                        {partnerData?.mobile && (
                            <div className="flex items-center gap-1">
                                <div 
                                    className={`w-2 h-2 rounded-full ${
                                        partnerData?.is_mobile_verified ? 'bg-green-500' : 'bg-red-500'
                                    }`}
                                />
                               
                            </div>
                        )}
                    </div>
                </div>
                
                {/* Email Section with Verification Dot */}
                <div>
                    <h1 className='text-[#4A5565] text-sm font-normal leading-5'>Email</h1>
                    <div className="flex items-center gap-2">
                        <p className='font-normal text-[16px] text-dark leading-6'>
                            {partnerData?.email || 'N/A'}
                        </p>
                        {partnerData?.email && (
                            <div className="flex items-center gap-1">
                                <div 
                                    className={`w-2 h-2 rounded-full ${
                                        partnerData?.is_email_verified ? 'bg-green-500' : 'bg-red-500'
                                    }`}
                                />
                                
                            </div>
                        )}
                    </div>
                </div>
                
                {/* Address Section */}
                <div>
                    <h1 className='text-[#4A5565] text-sm font-normal leading-5'>Address</h1>
                    <p className='font-normal text-[16px] text-dark leading-6'>
                        {partnerData?.address || 'N/A'}
                    </p>
                </div>
            </div>
        </Card>
    )
}

export default ContactInformation
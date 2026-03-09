import React from 'react'
import Card from './Card'

const ContactInformation = () => {
    return (
        <Card title={'Contact Information'}>
            <div className='flex flex-col gap-3 mt-5'>
                <div>
                    <h1 className='text-[#4A5565] text-sm font-normal leading-5'>Phone</h1>
                    <p className='font-normal text-[16px] text-dark leading-6'>+91 9876543210</p>
                </div>
                <div>
                    <h1 className='text-[#4A5565] text-sm font-normal leading-5'>Email</h1>
                    <p className='font-normal text-[16px] text-dark leading-6'>ravi.kumar@example.com</p>
                </div>
                <div>
                    <h1 className='text-[#4A5565] text-sm font-normal leading-5'>Address</h1>
                    <p className='font-normal text-[16px] text-dark leading-6'>Jayanagar, Bangalore</p>
                </div>
            </div>

        </Card>
    )
}

export default ContactInformation
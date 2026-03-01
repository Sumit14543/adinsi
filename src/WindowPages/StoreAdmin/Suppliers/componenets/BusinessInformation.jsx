import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { EmailIcon, LocationIcon, PhoneIcon } from '../../../../assets/SvgIcons/SvgIcons'

const BusinessInformation = () => {
    return (
        <Card
            title={'Business Information'}
            className={' border-2'}>
            <div className='flex gap-4 flex-col mt-4'>
                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>Contact Person</span>
                    <span className='font-normal text-dark text-[16px] leading-6'>Ramesh Kumar</span>

                </div>

                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>Category</span>
                    <div>
                        <div className='bg-[#d2e3fa] inline-flex mt-2 rounded-full px-3 py-1'>
                            <span className='font-normal text-[#1447E6] text-[12px] leading-4'>Vegetables</span>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>GST Number</span>
                    <span className='font-normal text-dark text-[16px] leading-6'>29ABCDE1234F1Z5</span>


                </div>

                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>PAN Number</span>
                    <span className='font-normal text-dark text-[16px] leading-6'>ABCDE1234F</span>


                </div>
                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>Bank Account</span>
                    <span className='font-normal text-dark text-[16px] leading-6'>HDFC Bank - **** 4567</span>


                </div>
                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>Payment Terms</span>
                    <span className='font-normal text-dark text-[16px] leading-6'>Net 30</span>


                </div>

                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>Joined Date</span>
                    <span className='font-normal text-dark text-[16px] leading-6'>15 Mar 2025</span>


                </div>
            </div>

        </Card>
    )
}

export default BusinessInformation
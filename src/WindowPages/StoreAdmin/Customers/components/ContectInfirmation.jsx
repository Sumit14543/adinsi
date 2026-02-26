import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { EmailIcon, LocationIcon, PhoneIcon } from '../../../../assets/SvgIcons/SvgIcons'

const ContectInfirmation = () => {
    return (
        <Card
            title={'Contact Information'}
            className={'mt-4 border-2'}>
            <div className='flex gap-4 flex-col mt-4'>
                <div className='flex gap-3'>
                    <PhoneIcon width={20} height={20} stroke={'#99A1AF'} className={''} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Phone</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>+91 8088111111</span>

                    </div>
                </div>

                <div className='flex gap-3'>
                    <EmailIcon width={20} height={20} stroke={'#99A1AF'} className={''} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Email</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>lakshmi.devi@example.com</span>

                    </div>
                </div>
                <div className='flex gap-3'>
                    <LocationIcon width={20} height={20} stroke={'#99A1AF'} className={''} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Address</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>House No. 45, Near Bus Stand</span>
                        <span className='font-normal w-40 text-[#6A7282] text-[12px] leading-4'>Gandhinagar Koppa, Karnataka - 577120 Landmark: Near SBI Bank</span>


                    </div>
                </div>
            </div>

        </Card>
    )
}

export default ContectInfirmation
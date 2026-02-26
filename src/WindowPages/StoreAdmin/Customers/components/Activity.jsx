import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { EmailIcon, LocationIcon, PhoneIcon } from '../../../../assets/SvgIcons/SvgIcons'

const ContectInfirmation = () => {
    return (
        <Card
            title={'Activity'}
            className={'mt-4 border-2'}>
            <div className='flex gap-4 flex-col mt-4'>
                <div className='flex gap-3'>
                    <PhoneIcon width={20} height={20} stroke={'#99A1AF'} className={''} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Joined</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>15 Jan 2026</span>

                    </div>
                </div>

                <div className='flex gap-3'>
                    <EmailIcon width={20} height={20} stroke={'#99A1AF'} className={''} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Last Order</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>09 Feb 2026</span>

                    </div>
                </div>
              
            </div>

        </Card>
    )
}

export default ContectInfirmation
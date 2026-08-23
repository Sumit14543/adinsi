import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { EmailIcon, LocationIcon, PhoneIcon } from '../../../../assets/SvgIcons/SvgIcons'

const ContectInfirmation = ({ supplierData }) => {
    return (
        <Card
            title={'Contact Information'}
            className={'0 border-2'}>
            <div className='flex gap-4 flex-col mt-4'>
                <div className='flex gap-3'>
                    <PhoneIcon width={20} height={20} stroke={'#99A1AF'} className={''} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Phone</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>{supplierData?.supp_mobile ? `+91 ${supplierData.supp_mobile}` : 'N/A'}</span>

                    </div>
                </div>

                <div className='flex gap-3'>
                    <EmailIcon width={20} height={20} stroke={'#99A1AF'} className={''} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Email</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>{supplierData?.supp_email || 'N/A'}</span>

                    </div>
                </div>
                <div className='flex gap-3'>
                    <LocationIcon width={20} height={20} stroke={'#99A1AF'} className={''} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Address</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>
                            {supplierData?.supp_address ? `${supplierData.supp_address}, ${supplierData.supp_city || ''} - ${supplierData.supp_pin || ''}` : 'N/A'}
                        </span>


                    </div>
                </div>
            </div>

        </Card>
    )
}

export default ContectInfirmation

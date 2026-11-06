import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { EmailIcon, LocationIcon, PhoneIcon } from '../../../../assets/SvgIcons/SvgIcons'
import { Building2, MapPin, Globe, Navigation } from 'lucide-react'

const ContectInfirmation = ({ supplierData }) => {
    return (
        <Card
            title={'Contact Information'}
            className={'0 border-2'}>
            <div className='flex gap-4 flex-col mt-4'>
                <div className='flex gap-3'>
                    <PhoneIcon width={20} height={20} stroke={'#99A1AF'} className={'shrink-0 mt-0.5'} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Phone</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>{supplierData?.supp_mobile ? `+91 ${supplierData.supp_mobile}` : 'N/A'}</span>
                    </div>
                </div>

                <div className='flex gap-3'>
                    <EmailIcon width={20} height={20} stroke={'#99A1AF'} className={'shrink-0 mt-0.5'} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Email</span>
                        <span className='font-normal text-dark text-[16px] leading-6 break-all'>{supplierData?.supp_email || 'N/A'}</span>
                    </div>
                </div>

                <div className='flex gap-3'>
                    <LocationIcon width={20} height={20} stroke={'#99A1AF'} className={'shrink-0 mt-0.5'} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Address</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>
                            {supplierData?.supp_address || 'N/A'}
                        </span>
                    </div>
                </div>

                <div className='flex gap-3'>
                    <Building2 width={20} height={20} className={'text-[#99A1AF] shrink-0 mt-0.5'} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>City</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>
                            {supplierData?.supp_city || supplierData?.city || 'N/A'}
                        </span>
                    </div>
                </div>

                <div className='flex gap-3'>
                    <MapPin width={20} height={20} className={'text-[#99A1AF] shrink-0 mt-0.5'} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Pincode</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>
                            {supplierData?.supp_pin || supplierData?.pincode || supplierData?.pin || 'N/A'}
                        </span>
                    </div>
                </div>

                <div className='flex gap-3'>
                    <Navigation width={20} height={20} className={'text-[#99A1AF] shrink-0 mt-0.5'} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>State</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>
                            {supplierData?.supp_state || supplierData?.state || 'N/A'}
                        </span>
                    </div>
                </div>

                <div className='flex gap-3'>
                    <Globe width={20} height={20} className={'text-[#99A1AF] shrink-0 mt-0.5'} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Country</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>
                            {supplierData?.supp_country || supplierData?.country || 'India'}
                        </span>
                    </div>
                </div>
            </div>

        </Card>
    )
}

export default ContectInfirmation

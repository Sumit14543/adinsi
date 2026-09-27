import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { EmailIcon, LocationIcon, PhoneIcon } from '../../../../assets/SvgIcons/SvgIcons'

const ContectInfirmation = ({ customerData }) => {
    const data = customerData || {
        phoneNumber: "+91 8088111111",
        email: "lakshmi.devi@example.com",
        address1: "House No. 45, Near Bus Stand",
        address2: "Gandhinagar Koppa",
        city: "Karnataka",
        pincode: "577120",
        landmark: "Near SBI Bank"
    }

    return (
        <Card
            title={'Contact Information'}
            className={'mt-4 border-2'}>
            <div className='flex gap-4 flex-col mt-4'>
                <div className='flex gap-3 items-start'>
                    <PhoneIcon width={20} height={20} stroke={'#99A1AF'} className={'mt-0.5 flex-shrink-0'} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Phone</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>{data.phoneNumber || data.contact || '+91 8088111111'}</span>
                    </div>
                </div>

                <div className='flex gap-3 items-start'>
                    <EmailIcon width={20} height={20} stroke={'#99A1AF'} className={'mt-0.5 flex-shrink-0'} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Email</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>{data.email || 'lakshmi.devi@example.com'}</span>
                    </div>
                </div>

                <div className='flex gap-3 items-start'>
                    <LocationIcon width={20} height={20} stroke={'#99A1AF'} className={'mt-0.5 flex-shrink-0'} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Address</span>
                        <span className='font-normal text-dark text-[15px] leading-6'>{data.address1 || data.address || 'House No. 45, Near Bus Stand'}</span>
                        <span className='font-normal text-[#6A7282] text-[13px] leading-5 mt-0.5'>
                            {data.address2 ? `${data.address2}, ` : 'Gandhinagar Koppa, '}{data.city || 'Karnataka'}{data.pincode ? ` - ${data.pincode}` : ' - 577120'}
                        </span>
                        <span className='font-normal text-[#6A7282] text-[13px] leading-5'>
                            Landmark: {data.landmark || 'Near SBI Bank'}
                        </span>
                    </div>
                </div>
            </div>
        </Card>
    )
}

export default ContectInfirmation
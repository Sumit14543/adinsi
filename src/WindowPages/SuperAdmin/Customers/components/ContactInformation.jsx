import React from 'react';
import Card from '../../DeliveryPartners/components/Card';
import { EmailIcon, PhoneIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { Home, Briefcase, MapPin } from 'lucide-react';

const ContactInformation = ({ customerData }) => {
    const data = customerData || {
        phoneNumber: "+1 (555) 123-4567",
        email: "john.smith@gmail.com",
        address1: "123 Main St, New York, NY 10001",
        address2: "Gandhinagar Koppa",
        city: "Chikkamagaluru",
        pincode: "577120",
        landmark: "Near SBI Bank"
    };

    // Multiple addresses (Home, Office)
    const addresses = data.addresses || [
        {
            id: 1,
            type: 'Home',
            tag: 'Default',
            isDefault: true,
            icon: Home,
            addressLine1: data.address1 || data.address || "House No. 45, Near Bus Stand",
            addressLine2: data.address2 || "Gandhinagar Koppa",
            city: data.city || "Chikkamagaluru",
            state: data.state || "Karnataka",
            pincode: data.pincode || "577120",
            landmark: data.landmark || "Near SBI Bank"
        },
        {
            id: 2,
            type: 'Office',
            tag: 'Work',
            isDefault: false,
            icon: Briefcase,
            addressLine1: "Tower B, 4th Floor, EcoSpace Business Park",
            addressLine2: "Outer Ring Road, Bellandur",
            city: "Bengaluru",
            state: "Karnataka",
            pincode: "560103",
            landmark: "Near Central Mall"
        }
    ];

    return (
        <Card
            title={'Contact Information'}
            className={'mt-4 border-2'}
        >
            <div className='flex gap-4 flex-col mt-4'>
                {/* Phone */}
                <div className='flex gap-3 items-start'>
                    <PhoneIcon width={20} height={20} stroke={'#99A1AF'} className={'mt-0.5 flex-shrink-0'} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Phone</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>
                            {data.phoneNumber || data.contact || '+91 8088111111'}
                        </span>
                    </div>
                </div>

                {/* Email */}
                <div className='flex gap-3 items-start'>
                    <EmailIcon width={20} height={20} stroke={'#99A1AF'} className={'mt-0.5 flex-shrink-0'} />
                    <div className='flex flex-col'>
                        <span className='font-normal text-sm leading-5 text-[#4A5565]'>Email</span>
                        <span className='font-normal text-dark text-[16px] leading-6'>
                            {data.email || 'lakshmi.devi@example.com'}
                        </span>
                    </div>
                </div>

                {/* Addresses */}
                <div className='flex gap-3 items-start'>
                    <MapPin width={20} height={20} className={'mt-0.5 flex-shrink-0 text-[#99A1AF]'} />
                    <div className='flex flex-col w-full'>
                        <div className='flex items-center justify-between'>
                            <span className='font-normal text-sm leading-5 text-[#4A5565]'>Addresses</span>
                            <span className='text-xs text-gray-500 font-medium'>
                                {addresses.length} Saved
                            </span>
                        </div>

                        {/* List of multiple addresses */}
                        <div className='flex flex-col gap-3 mt-2 w-full'>
                            {addresses.map((addr) => {
                                const IconComponent = addr.icon || (addr.type === 'Office' ? Briefcase : Home);
                                return (
                                    <div
                                        key={addr.id}
                                        className='p-3 rounded-xl border border-gray-200 bg-gray-50/70 hover:bg-gray-50 hover:border-gray-300 transition-colors flex flex-col gap-1'
                                    >
                                        <div className='flex items-center justify-between mb-1'>
                                            <div className='flex items-center gap-1.5'>
                                                <IconComponent className='w-4 h-4 text-[#155DFC]' />
                                                <span className='font-semibold text-xs text-dark uppercase tracking-wider'>
                                                    {addr.type}
                                                </span>
                                            </div>
                                            {addr.isDefault && (
                                                <span className='text-[10px] font-semibold text-[#008236] bg-[#DCFCE7] px-2 py-0.5 rounded-full border border-green-200'>
                                                    Default
                                                </span>
                                            )}
                                        </div>

                                        <p className='font-medium text-dark text-[14px] leading-5'>
                                            {addr.addressLine1}
                                        </p>
                                        <p className='font-normal text-[#6A7282] text-[13px] leading-5'>
                                            {addr.addressLine2 ? `${addr.addressLine2}, ` : ''}
                                            {addr.city}, {addr.state} - {addr.pincode}
                                        </p>
                                        {addr.landmark && (
                                            <p className='font-normal text-[#6A7282] text-[12px] leading-4 text-gray-500 mt-0.5'>
                                                <span className='text-gray-400'>Landmark:</span> {addr.landmark}
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default ContactInformation;

import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import { InvoiceButton } from '../../../components/DeshBoardComponents/InvoiceButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { ClockIcon, CubeIcon, CustomersIcon, CycleIcon, EditIcon, EmailIcon, GrowIcon, LocationIcon, PhoneIcon, StarIcon, SwitchIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Calendar1Icon } from 'lucide-react';

const StoreDetails = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const storeData = location?.state?.storeData;
    console.log("storedata:", storeData)

    const handleEditClick = () => {
        navigate('/dashboard/store-edit',{state:{storeData:storeData}})
        console.log("Edit button clicked", )
    }

    const badge = [
        {
            title: 'Orders Today',
            value: 156,
            icon: <CubeIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Revenue',
            value: 1250,
            icon: <GrowIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Avg Rating',
            value: 90,
            icon: <StarIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Delivery Partners',
            value: 1160,
            icon: <CycleIcon width={16} height={16} stroke={'#7E6F67'} />
        }
    ]

    return (
        <div className='flex flex-col w-full px-4 py-2 pb-30'>
            {/* Header */}
            <div>
                <div className='inline-flex w-full mb-4 flex-row justify-between items-center h-16'>
                    <div className='flex flex-row justify-center items-center gap-5'>
                        <BackButton fallbackPath="/dashboard/orders" />
                        <Title
                            title={storeData?.address}
                            des={`${storeData?.shop_no} , ${storeData?.city}`}
                        />
                    </div>
                    <HeaderButton
                        title={'Edit Store'}
                        onClick={handleEditClick}
                        icon={<EditIcon width={20} height={20} fill={'#fff'} />}
                    />
                </div>
            </div>

            {/* Cards */}
            <div className='flex gap-5'>
                {badge.map((item, index) => (
                    <div
                        key={index}
                        className='flex flex-col h-30 bg-light w-full border border-bordrColor rounded-2xl justify-center items-center p-4'
                    >
                        <p className='font-inter font-bold text-3xl text-dark leading-9'>
                            {item.value}
                        </p>
                        <div className='flex items-center gap-2'>
                            {item.icon}
                            <p className='font-inter font-normal text-[16px] text-[#7E6F67]'>
                                {item.title}
                            </p>
                        </div>
                    </div>
                ))}
            </div>


            {/* store status  */}
            <div className='bg-light border border-bordrColor rounded-2xl mt-3 flex items-center justify-between px-6 py-4'>
                <div className='flex gap-10 items-center'>
                    <p className='font-inter font-medium text-sm text-[#7E6F67] leading-5'>Store Status</p>
                    <div className='bg-[#DCFCE7] px-3 py-1 rounded-full'>
                        <p className='font-inter font-medium text-[12px] text-[#166534]'>Active</p>
                    </div>
                </div>
                <div className='flex items-center gap-3 border-2 border-bordrColor hover:bg-gray-200 rounded-2xl px-4 py-2'>
                    <SwitchIcon width={20} height={20} />
                    <p className='font-inter font-medium text-sm text-dark leading-5'>Deactivate Store</p>
                </div>
            </div>


            <div className=' flex flex-row  gap-4 mt-4'>
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl '>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Store Information</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Store Name</h1>
                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">Jayanagar 4th Block</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Store Code</h1>
                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">BLR-JN4</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Manager</h1>
                    <div className='flex gap-2 items-center'>
                        <CustomersIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">Ramesh Kumar</h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Operating Hours</h1>
                    <div className='flex gap-2 items-center'>
                        <ClockIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">07:00 – 22:00</h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Created On</h1>
                    <div className='flex gap-2 items-center'>
                        <Calendar1Icon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">15 January 2024</h1>
                    </div>




                </div>
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl '>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Contact & Location</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Address</h1>
                    <div className='flex gap-2 items-center'>
                        <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">45, 11th Main Road, Jayanagar 4th Block</h1>
                    </div>


                    <div className='flex '>
                        <div className='w-full'>

                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">City</h1>
                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">Bengaluru</h1>
                        </div>
                        <div className='w-full'>

                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Pincode</h1>
                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">244001</h1>
                        </div>
                    </div>
                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Phone</h1>
                    <div className='flex gap-2 items-center'>
                        <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">+91 80 2653 4567</h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Email</h1>
                    <div className='flex gap-2 items-center'>
                        <EmailIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">jayanagar@freshbasket.in</h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Delivery Radius</h1>
                    <div className='flex gap-2 items-center'>
                        <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">5 Km</h1>
                    </div>




                </div>


            </div>
        </div>
    )
}

export default StoreDetails
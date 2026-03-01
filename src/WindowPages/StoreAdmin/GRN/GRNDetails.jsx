import React from 'react'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import Card from '../DeliveryPartners/components/Card';
import { CalenderIcon, ClockIcon, EmailIcon, FileIcon, LocationIcon, SuppliersIcon, TruckIcon, UserIcon } from '../../../assets/SvgIcons/SvgIcons';
import { PhoneIcon } from 'lucide-react';
import ItemsReceived from './components/ItemsReceived';

const GRNDetails = () => {

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'Total Amount':
                return 'bg-[#DCFCE7] text-[#008236]';
            case 'Received Items':
                return 'bg-[#F5FCDC] text-[#008236]';
            case 'partial':
                return 'bg-[#DBEAFE] text-[#1447E6]';
            case 'returned':
                return 'bg-[#FFD4D4] text-[#CA3500]';
            default:
                return 'bg-gray-100 text-gray-600';
        }
    };

    const badge = [
        {
            title: "Total Ordered",
            value: 28, // Updated from 8 to 28,
            des: "8 items"
        },
        {
            title: "Received Items",
            value: 4, // Count of Received Items status
            des: "Accepted quantity"
        },
        {
            title: "Damaged Items",
            value: 5, // Count of partial status
            des: 'Rejected quantity'
        },
        {
            title: "Total Amount",
            value: 14, // Count of Total Amount status
            des: 'Based on received qty'
        },

    ];

    const getvalueColor = (title) => {
        switch (title) {
            case "Total Ordered":
                return "text-dark";
            case "Received Items":
                return "text-[#00A63E]";
            case "Damaged Items":
                return "text-[#F54900]";
            case "Total Amount":
                return "text-[#9810FA]";

            default:
                return 'text-dark';
        }
    };

    const GRNInformation = [
        {
            title: 'GRN Number',
            value: "GRN001",
            icon: <FileIcon width={20} height={20} stroke={'#99A1AF'} />
        },
        {
            title: 'GRN Date',
            value: "15 Feb 2026",
            icon: <CalenderIcon width={20} height={20} stroke={'#99A1AF'} />
        }, {
            title: 'Received By',
            value: "Rajesh Kumar",
            icon: <UserIcon width={20} height={20} stroke={'#99A1AF'} />
        }, {
            title: 'Received Date & Time',
            value: "15 Feb 2026 10:30 AM",
            icon: <CalenderIcon width={20} height={20} stroke={'#99A1AF'} />
        },
        {
            title: 'Supplier',
            value: "Fresh Farms Pvt Ltd",
            icon: <SuppliersIcon width={20} height={20} stroke={'#99A1AF'} />
        },
        {
            title: 'Invoice Number',
            value: "INV-2026-001",
            icon: <FileIcon width={20} height={20} stroke={'#99A1AF'} />
        },
        {
            title: 'Vehicle Number',
            value: "MH-02-AB-1234",
            icon: <TruckIcon width={20} height={20} stroke={'#99A1AF'} />
        },
        
    ];

    return (
        <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>


            {/* Hedaer  */}
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                    <BackButton fallbackPath='/dashboard/grn' />
                    <div className='flex items-center gap-3'>
                        <Title title={'GRN001'} />
                        <span className='font-inter font-normal text-[16px] text-[#7E6F67] leading-6'>Purchase Order: <span className='text-[#9810FA]'>PO001</span></span>
                    </div>
                </div>

                {/* Buttons  */}
                <div className='flex items-center gap-3'>
                    <div className='bg-white border border-bordrColor rounded-lg px-3 py-1'>
                        <span className='font-normal text-[16px] text-dark'>Supplier: <span>Fresh Farms Pvt Ltd</span></span>
                    </div>
                    <div className={`font-normal text-xs leading-4 px-3 py-1 rounded-full ${getStatusColor('Total Amount')} `}>
                        <span>Complete</span>
                    </div>
                </div>

            </div>


            {/* badge  */}
            <div className='grid grid-cols-4 gap-4 mt-4'>
                {badge.map((item, index) => (
                    <div key={index} className='bg-white flex flex-col justify-between px-6 py-6 gap-1 w-full border-2 rounded-2xl border-gray-200'>
                        <h1 className='font-normal text-[#4A5565] text-xs leading-4'>{item?.title}</h1>
                        <p className={`font-bold text-xl leading-7 mt-4 ${getvalueColor(item.title)}`}>
                            {item.title === "Total Amount" ? `₹${item.value.toLocaleString()}` : item.value}
                        </p>
                        <p className='font-normal text-[16px] text-[#6A7282] leading-4'>{item.des}</p>
                    </div>
                ))}
            </div>

            <div className='grid grid-cols-1 md:grid-cols-[0.8fr_2fr] gap-4'>
                <div className='flex flex-col gap-4'>
                    <Card title={'GRN Information'} className={''}>
                        <div className='mt-4'>
                            {GRNInformation.map((item, index) => (
                                <div key={index}>
                                    <div className='flex gap-3 py-2'>
                                        {item.icon}
                                        <div>
                                            <p className='font-normal text-sm text-[#4A5565] leading-5'>{item.title}</p>
                                            <p className='font-normal text-sm text-dark leading-6'>{item.value}</p>
                                        </div>
                                    </div>
                                    {index < GRNInformation.length - 1 && (
                                        <div className='border-t-2 border-bordrColor py-1' />
                                    )}
                                </div>
                            ))}
                        </div>
                    </Card>
                    <Card title={'Notes'}>
                        <h1 className='font-normal text-dark text-sm leading-5 mt-8'>
                            All items received in good condition. Minor damage on 2 kg tomatoes.
                        </h1>

                    </Card>

                </div>
                <div>
                    <ItemsReceived/>
                </div>

            </div>
        </div>
    )
}

export default GRNDetails
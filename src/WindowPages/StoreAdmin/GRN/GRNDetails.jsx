import React, { useState, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import Card from '../DeliveryPartners/components/Card';
import { CalenderIcon, ClockIcon, EmailIcon, FileIcon, LocationIcon, SuppliersIcon, TruckIcon, UserIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { PhoneIcon } from 'lucide-react';
import ItemsReceived from './components/ItemsReceived';
import { useAuth } from '../../../hooks/useAuth';
import UpdateGRNModal from '../../SuperAdmin/GRN/components/UpdateGRNModal';

const GRNDetails = () => {
    const { user } = useAuth();
    const rawRole = (user?.user_type || user?.role || user?.role_name || '').toUpperCase();
    const isStoreInventoryManager = 
        rawRole === 'STORE_INVENTORY_MANAGER' || 
        rawRole === 'SIM' || 
        (rawRole.includes('INVENTORY') && !rawRole.includes('CENTRAL') && !rawRole.includes('HUB'));

    const location = useLocation();
    const grnData = location?.state?.grnData;
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    const effectiveGrnData = useMemo(() => {
        if (!grnData) return null;
        try {
            const updatedMap = JSON.parse(localStorage.getItem('updated_grns') || '{}');
            const key = grnData.grnNumber || grnData.id;
            return updatedMap[key] || grnData;
        } catch (e) {
            return grnData;
        }
    }, [grnData, refreshKey]);

    const displayGRN = effectiveGrnData?.grnNumber || "GRN001";
    const displayPO = effectiveGrnData?.poNumber || "PO001";
    const displayDate = effectiveGrnData?.date || "15 Feb 2026";
    const displayStatus = effectiveGrnData?.status || "Complete";
    const displayAmount = effectiveGrnData?.amount || "₹14,500";
    const totalOrdered = effectiveGrnData?.expectedQty ?? 28;
    const totalReceived = effectiveGrnData?.receivedQty ?? 4;
    const totalDamaged = effectiveGrnData?.damagedQty ?? 0;

    const getStatusColor = (status = '') => {
        switch (status.toLowerCase()) {
            case 'active':
            case 'completed':
            case 'total amount':
                return 'bg-[#DCFCE7] text-[#008236]';
            case 'received items':
            case 'pending':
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
            value: totalOrdered,
            des: `${effectiveGrnData?.items || 8} items`
        },
        {
            title: "Received Items",
            value: totalReceived,
            des: "Accepted quantity"
        },
        {
            title: "Damaged Items",
            value: totalDamaged,
            des: 'Rejected quantity'
        },
        {
            title: "Total Amount",
            value: displayAmount,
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
            value: displayGRN,
            icon: <FileIcon width={20} height={20} stroke={'#99A1AF'} />
        },
        {
            title: 'GRN Date',
            value: displayDate,
            icon: <CalenderIcon width={20} height={20} stroke={'#99A1AF'} />
        }, {
            title: 'Received By',
            value: effectiveGrnData?.receivedBy || "Rajesh Kumar",
            icon: <UserIcon width={20} height={20} stroke={'#99A1AF'} />
        }, {
            title: 'Received Date & Time',
            value: effectiveGrnData?.updatedAt ? new Date(effectiveGrnData.updatedAt).toLocaleString('en-GB') : `${displayDate} 10:30 AM`,
            icon: <CalenderIcon width={20} height={20} stroke={'#99A1AF'} />
        },
        {
            title: 'Invoice Number',
            value: effectiveGrnData?.invoiceNumber || "INV-2026-001",
            icon: <FileIcon width={20} height={20} stroke={'#99A1AF'} />
        },
        ...(!isStoreInventoryManager ? [{
            title: 'Vehicle Number',
            value: effectiveGrnData?.vehicleNumber || "MH-02-AB-1234",
            icon: <TruckIcon width={20} height={20} stroke={'#99A1AF'} />
        }] : []),
    ];

    return (
        <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>

            {/* Header  */}
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                    <BackButton fallbackPath='/dashboard/grn' />
                    <div className='flex items-center gap-3'>
                        <Title title={displayGRN} />
                        <span className='font-inter font-normal text-[16px] text-[#7E6F67] leading-6'>Stock Order: <span className='text-[#9810FA]'>{displayPO?.replace(/^PO/i, 'SO')}</span></span>
                    </div>
                </div>

                {/* Buttons  */}
                <div className='flex items-center gap-3'>
                    {displayStatus?.toLowerCase() === 'active' && (
                        <button
                            onClick={() => setIsUpdateModalOpen(true)}
                            className="bg-white border border-bordrColor px-3 py-1.5 rounded-lg text-dark hover:bg-gray-50 transition-colors text-sm flex items-center gap-1.5 cursor-pointer font-medium"
                            title="Edit GRN"
                        >
                            <EditIcon width={16} height={16} />
                            <span>Edit GRN</span>
                        </button>
                    )}
                    <div className={`font-normal text-xs leading-4 px-3 py-1 rounded-full ${getStatusColor(displayStatus)} `}>
                        <span>{displayStatus}</span>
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
                            {effectiveGrnData?.notes || "All items received in good condition. Minor damage on 2 kg tomatoes."}
                        </h1>

                    </Card>

                </div>
                <div>
                    <ItemsReceived grnData={effectiveGrnData} />
                </div>

            </div>

            {/* Update GRN Modal */}
            <UpdateGRNModal
                isOpen={isUpdateModalOpen}
                onClose={() => setIsUpdateModalOpen(false)}
                grnData={effectiveGrnData}
                hideSupplier={true}
                isStoreAdmin={true}
                orderLabel="SO"
                onUpdateSuccess={() => {
                    setRefreshKey(prev => prev + 1);
                }}
            />
        </div>
    )
}

export default GRNDetails

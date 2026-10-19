import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import Card from '../DeliveryPartners/components/Card';
import { CalenderIcon, ClockIcon, EmailIcon, FileIcon, LocationIcon, SuppliersIcon, TruckIcon, UserIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { PhoneIcon } from 'lucide-react';
import ItemsReceived from './components/ItemsReceived';
import UpdateGRNModal from './components/UpdateGRNModal';
import { useAuth } from '../../../hooks/useAuth';
import { toast } from 'sonner';

const GRNDetails = ({ embedded = false, grnData = null, onClose = null }) => {
    const location = useLocation();
    const effectiveGrnData = grnData || location?.state?.grnData;
    const store_id = location?.state?.store_id;

    const { user } = useAuth();
    const normalizedRole = String(user?.user_type || user?.role || user?.role_name || '').toUpperCase();
    const isCentralHubAdmin = [
        'OPERATIONS_MANAGER',
        'CENTRAL_HUB_ADMIN',
        'CHA',
        'CENTRAL_HUB_MANAGER',
        'CENTRAL_HUB_INVENTORY_MANAGER',
        'INVENTORY_MANAGER',
        'CH_INVENTORY_MANAGER',
        'IM',
        'HUB_INVENTORY_MANAGER'
    ].some(r => normalizedRole.includes(r.replace(/\s+/g, '_')) || normalizedRole.replace(/_/g, ' ').includes(r));

    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [currentGrn, setCurrentGrn] = useState(effectiveGrnData);

    useEffect(() => {
        if (!effectiveGrnData) return;
        try {
            const updatedMap = JSON.parse(localStorage.getItem('updated_grns') || '{}');
            const key = effectiveGrnData.grnNumber || effectiveGrnData.id;
            if (updatedMap[key]) {
                setCurrentGrn(prev => ({ ...prev, ...updatedMap[key] }));
            } else {
                setCurrentGrn(effectiveGrnData);
            }
        } catch (e) {
            setCurrentGrn(effectiveGrnData);
        }
    }, [effectiveGrnData]);

    const getStatusColor = (status = '') => {
        switch (status.toLowerCase()) {
            case 'active':
                return 'bg-[#E0F2FE] text-[#0284C7]';
            case 'completed':
            case 'total amount':
                return 'bg-[#DCFCE7] text-[#008236]';
            case 'received items':
                return 'bg-[#F5FCDC] text-[#008236]';
            case 'partial':
                return 'bg-[#FEF3C7] text-[#D97706]';
            case 'returned':
                return 'bg-[#FFD4D4] text-[#CA3500]';
            default:
                return 'bg-gray-100 text-gray-600';
        }
    };

    const displayGRN = currentGrn?.grnNumber || "GRN001";
    const displayPO = currentGrn?.poNumber || "PO001";
    const displayDate = currentGrn?.date || "15 Feb 2026";
    const displayAmount = currentGrn?.amount || "₹14,500";
    const displayStatus = currentGrn?.status || "Completed";
    const displaySupplier = currentGrn?.supplier || "Fresh Farms Pvt Ltd";
    const storeTitle = isCentralHubAdmin ? 'GRN Details' : (location?.state?.storeName || currentGrn?.store || 'GRN Details');

    const totalOrdered = currentGrn?.expectedQty ?? 28;
    const totalReceived = currentGrn?.receivedQty ?? 4;
    const totalDamaged = currentGrn?.damagedQty ?? 0;

    const badge = [
        {
            title: "Total Ordered",
            value: totalOrdered,
            des: `${currentGrn?.items || 8} items`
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
            value: currentGrn?.receivedBy || "Rajesh Kumar",
            icon: <UserIcon width={20} height={20} stroke={'#99A1AF'} />
        }, {
            title: 'Received Date & Time',
            value: currentGrn?.updatedAt ? new Date(currentGrn.updatedAt).toLocaleString('en-GB') : `${displayDate} 10:30 AM`,
            icon: <CalenderIcon width={20} height={20} stroke={'#99A1AF'} />
        },
        {
            title: 'Supplier',
            value: displaySupplier,
            icon: <SuppliersIcon width={20} height={20} stroke={'#99A1AF'} />
        },
        {
            title: 'Invoice Number',
            value: currentGrn?.invoiceNumber || "INV-2026-001",
            icon: <FileIcon width={20} height={20} stroke={'#99A1AF'} />
        },
        {
            title: 'Vehicle Number',
            value: currentGrn?.vehicleNumber || "MH-02-AB-1234",
            icon: <TruckIcon width={20} height={20} stroke={'#99A1AF'} />
        },
    ];

    // Embedded mode is used when GRN Details is displayed inside StoreDetails GRN tab (view-only, no navigation)
    if (embedded) {
        return (
            <div className='w-full flex flex-col gap-4 bg-white rounded-2xl border border-[#E9E9E9] p-4'>
                {/* Embedded header - no BackButton navigation, shows GRN/PO linked */}
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                        <Title title={grnData ? `${displayGRN} Details` : 'GRN Details'} />
                        <span className='font-inter font-normal text-[14px] text-[#7E6F67] leading-6'>{displayGRN} | <span className='text-[#9810FA]'>{displayPO}</span></span>
                    </div>
                    <div className='flex items-center gap-2'>
                        <div className='bg-white border border-bordrColor rounded-lg px-3 py-1 hidden md:block'>
                            <span className='font-normal text-sm text-dark'>Supplier: <span>Fresh Farms Pvt Ltd</span></span>
                        </div>
                        <div className={`font-normal text-xs leading-4 px-3 py-1 rounded-full ${getStatusColor('Total Amount')} `}>
                            <span>{displayStatus}</span>
                        </div>
                        {onClose && (
                            <button onClick={onClose} className="text-xs border border-gray-200 px-3 py-1.5 rounded-lg bg-white hover:bg-gray-50">Close</button>
                        )}
                    </div>
                </div>
                <div className='grid grid-cols-4 gap-4'>
                    {badge.map((item, index) => (
                        <div key={index} className='bg-[#F9FAFB] flex flex-col justify-between px-6 py-6 gap-1 w-full border-2 rounded-2xl border-gray-200'>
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
                                {currentGrn?.notes || "All items received in good condition. Minor damage on 2 kg tomatoes."}
                            </h1>
                        </Card>
                    </div>
                    <div>
                        <ItemsReceived grnData={currentGrn} />
                    </div>
                </div>

                {isCentralHubAdmin && isUpdateModalOpen && currentGrn && (
                    <UpdateGRNModal
                        isOpen={isUpdateModalOpen}
                        onClose={() => setIsUpdateModalOpen(false)}
                        grnData={currentGrn}
                        onUpdateSuccess={(updatedData) => {
                            setCurrentGrn(updatedData);
                            setIsUpdateModalOpen(false);
                            toast.success("GRN received items and inventory updated successfully!");
                        }}
                    />
                )}
            </div>
        );
    }

    return (
        <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>


            {/* Header  */}
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                    <BackButton fallbackPath='/dashboard/grn' />
                    <div className='flex items-center gap-3'>
                        <Title title={storeTitle} />
                        <span className='font-inter font-normal text-[16px] text-[#7E6F67] leading-6'>{displayGRN} | <span className='text-[#9810FA]'>{displayPO}</span></span>
                    </div>
                </div>

                {/* Buttons  */}
                <div className='flex items-center gap-3'>
                    <div className='bg-white border border-bordrColor rounded-lg px-3 py-1'>
                        <span className='font-normal text-[16px] text-dark'>Supplier: <span>{displaySupplier}</span></span>
                    </div>
                    <div className={`font-normal text-xs leading-4 px-3 py-1 rounded-full ${getStatusColor(displayStatus)} `}>
                        <span>{displayStatus}</span>
                    </div>

                    {isCentralHubAdmin && String(displayStatus).toLowerCase() === 'active' && (
                        <button
                            onClick={() => setIsUpdateModalOpen(true)}
                            className="bg-green text-white px-3.5 py-1.5 rounded-lg hover:bg-opacity-90 transition-colors text-sm font-medium flex items-center gap-1.5 cursor-pointer shadow-sm"
                        >
                            <EditIcon className="w-4 h-4" />
                            Update GRN
                        </button>
                    )}
                </div>

            </div>


            {/* badge  */}
            <div className='grid grid-cols-4 gap-4 mt-4'>
                {badge.map((item, index) => (
                    <div key={index} className='bg-white flex flex-col justify-between px-6 py-6 gap-1 w-full border-2 rounded-2xl border-gray-200'>
                        <h1 className='font-normal text-[#4A5565] text-xs leading-4'>{item?.title}</h1>
                        <p className={`font-bold text-xl leading-7 mt-4 ${getvalueColor(item.title)}`}>
                            {item.title === "Total Amount" ? item.value : item.value}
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
                            {currentGrn?.notes || "All items received in good condition. Minor damage on 2 kg tomatoes."}
                        </h1>

                    </Card>

                </div>
                <div>
                    <ItemsReceived grnData={currentGrn} />
                </div>

            </div>

            {/* Update GRN Modal - Central Hub Admin only */}
            {isCentralHubAdmin && isUpdateModalOpen && currentGrn && (
                <UpdateGRNModal
                    isOpen={isUpdateModalOpen}
                    onClose={() => setIsUpdateModalOpen(false)}
                    grnData={currentGrn}
                    onUpdateSuccess={(updatedData) => {
                        setCurrentGrn(updatedData);
                        setIsUpdateModalOpen(false);
                        toast.success("GRN received items and inventory updated successfully!");
                    }}
                />
            )}
        </div>
    )
}

export default GRNDetails
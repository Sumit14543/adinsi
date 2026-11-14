import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Title from '../../../components/DeshBoardComponents/common/Title'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { CheckCircleIcon, AlertIcon, ClockIcon, PlusIcon, CubeIcon } from '../../../assets/SvgIcons/SvgIcons'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { toast } from 'sonner'

const CycleCountDetails = () => {
    const location = useLocation();
    const cycleCount = location.state?.cycleCount || {
        countId: 'CC001',
        status: 'In Progress',
        scheduledDate: '12 Feb 2026',
        scheduledBy: 'Admin'
    };

    const [countItems] = useState([
        {
            id: 1,
            product: 'Tomatoes',
            sku: 'TOM-001',
            systemQty: 52,
            actualQty: 52,
            variance: 'No Variance',
            reason: 'Matched',
            status: 'Counted',
            unit: 'kg'
        },
        {
            id: 2,
            product: 'Onions',
            sku: 'ONI-002',
            systemQty: 42,
            actualQty: 40,
            variance: '-2',
            reason: 'Damaged (Spoilage)',
            status: 'Counted',
            unit: 'kg'
        },
        {
            id: 3,
            product: 'Potatoes',
            sku: 'POT-003',
            systemQty: 90,
            actualQty: 90,
            variance: 'No Variance',
            reason: 'Matched',
            status: 'Counted',
            unit: 'kg'
        },
        {
            id: 4,
            product: 'Alphonso Mangoes Premium',
            sku: 'MNG-004',
            systemQty: 23,
            actualQty: 25,
            variance: '+2',
            reason: 'Surplus Count',
            status: 'Counted',
            unit: 'kg'
        },
        {
            id: 5,
            product: 'Bananas Robusta',
            sku: 'BAN-005',
            systemQty: 28,
            actualQty: 31,
            variance: '+3',
            reason: 'Surplus Count',
            status: 'Counted',
            unit: 'dozen'
        },
        {
            id: 6,
            product: 'Shimla Red Apples',
            sku: 'APL-006',
            systemQty: 34,
            actualQty: 34,
            variance: 'No Variance',
            reason: 'Matched',
            status: 'Pending',
            unit: 'kg'
        },
        {
            id: 7,
            product: 'Britannia 100% Whole Wheat Bread 400g',
            sku: 'BRD-WHT-401',
            systemQty: 22,
            actualQty: 21,
            variance: '-1',
            reason: 'Near Expiry',
            status: 'Pending',
            unit: '1 Pcs'
        },
        {
            id: 8,
            product: 'Rice',
            sku: 'RCE-008',
            systemQty: 3,
            actualQty: 3,
            variance: 'No Variance',
            reason: 'Matched',
            status: 'Pending',
            unit: '(5kg) bags'
        }
    ]);

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'in progress':
                return 'text-[#CA3500] bg-[#FFEDD4]';
            case 'completed':
                return 'text-[#008236] bg-[#DCFCE7]';
            case 'pending':
                return 'text-[#6B21A8] bg-[#F3E8FF]';
            case 'returned':
                return 'text-[#B91C1C] bg-[#FEE2E2]';
            default:
                return 'text-[#364153] bg-[#F3F4F6]';
        }
    };

    const getVarianceDisplay = (variance) => {
        if (variance === 'No Variance') {
            return {
                text: 'No Variance',
                className: 'text-green-600'
            };
        }
        return {
            text: variance,
            className: variance.startsWith('+') ? 'text-green-600' : 'text-red-600'
        };
    };

    const getItemStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'counted':
                return 'text-[#008236] bg-[#DCFCE7]';
            case 'pending':
                return 'text-[#CA3500] bg-[#FFEDD4]';
            default:
                return 'text-[#364153] bg-[#F3F4F6]';
        }
    };

    const summaryCards = [
        {
            title: 'Total Items',
            value: '8',
            icon: <CheckCircleIcon width={24} height={24} stroke={'#008236'} />,
            color: 'text-[#008236]'
        },
        {
            title: 'Counted',
            value: '5 / 8',
            subValue: '62%',
            icon: <CheckCircleIcon width={24} height={24} stroke={'#00A63E'} />,
            color: 'text-[#00A63E]'
        },
        {
            title: 'Items with Variance',
            value: '3',
            icon: <AlertIcon width={24} height={24} stroke={'#F54900'} />,
            color: 'text-[#F54900]'
        },
        {
            title: 'Total Variance',
            value: '±7',
            icon: <AlertIcon width={24} height={24} stroke={'#E7000B'} />,
            color: 'text-[#E7000B]'
        }
    ];

    const getReasonBadgeStyle = (reason) => {
        if (!reason || reason === 'None' || reason === 'Matched') {
            return 'bg-green-50 text-green-700 border-green-200';
        }
        if (reason.toLowerCase().includes('expired')) {
            return 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]';
        }
        if (reason.toLowerCase().includes('damage') || reason.toLowerCase().includes('leak') || reason.toLowerCase().includes('broken') || reason.toLowerCase().includes('lost')) {
            return 'bg-[#FFEDD4] text-[#CA3500] border-[#FFD8A8]';
        }
        return 'bg-gray-100 text-gray-700 border-gray-200';
    };

    const columns = [
        {
            id: 'product',
            header: 'PRODUCT & SKU',
            accessor: 'product',
            headerClassName: 'text-left pl-4',
            cellClassName: 'text-sm font-medium text-gray-900 pl-4',
            minWidth: '280px',
            render: (row) => (
                <div className="flex flex-col py-1">
                    <span className="font-semibold text-gray-900 text-sm leading-snug break-words">{row.product}</span>
                    <span className="text-xs font-mono text-[#7E6F67] mt-0.5">
                        {row.sku ? `SKU: ${row.sku}` : ''} {row.unit ? `• ${row.unit}` : ''}
                    </span>
                </div>
            )
        },
        {
            id: 'systemQty',
            header: 'SYSTEM',
            accessor: 'systemQty',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-sm text-center font-bold text-dark',
            minWidth: '100px',
            render: (row) => (
                <span>{row.systemQty}</span>
            )
        },
        {
            id: 'actualQty',
            header: 'PHYSICAL',
            accessor: 'actualQty',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-sm text-center font-bold text-[#155DFC]',
            minWidth: '100px',
            render: (row) => (
                <span>{row.actualQty}</span>
            )
        },
        {
            id: 'variance',
            header: 'VARIANCE',
            accessor: 'variance',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-sm text-center font-bold',
            minWidth: '110px',
            render: (row) => {
                const variance = getVarianceDisplay(row.variance);
                return (
                    <span className={variance.className}>
                        {variance.text}
                    </span>
                );
            }
        },
        {
            id: 'reason',
            header: 'REASON',
            accessor: 'reason',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-center',
            minWidth: '160px',
            render: (row) => (
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getReasonBadgeStyle(row.reason)}`}>
                    {row.reason || 'None'}
                </span>
            )
        },
        {
            id: 'status',
            header: 'STATUS',
            accessor: 'status',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-center',
            minWidth: '110px',
            render: (row) => (
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getItemStatusColor(row.status)}`}>
                    {row.status}
                </span>
            )
        }
    ];

    return (
        <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar bg-gray-50'>
            {/* Header with Back Button */}
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4 mb-6'>
                    <BackButton fallbackPath='/dashboard/cycle-count' />
                    <div className='flex items-start gap-3'>
                        <Title
                            title={`Store: Koramangala Store `}
                            titleClassName={'font-bold text-2xl text-dark 0'}
                            desClassName={'font-normal text-[16px] text-[]'}
                            des={`Audit ID: ${cycleCount.countId || 'CC001'} | Scheduled Date: ${cycleCount.scheduledDate || '12 Feb 2026'} | Completion Date: ${cycleCount.completedDate || '-'} | Scheduled By: ${cycleCount.scheduledBy}`}
                        />
                        <span className={`px-4 py-1.5 rounded-full text-xs font-medium ${getStatusColor(cycleCount.status)}`}>
                            {cycleCount.status}
                        </span>
                    </div>
                </div>
              

            </div>



            {/* Summary Cards */}
            <div className='grid grid-cols-4 gap-4 mb-6'>
                {summaryCards.map((card, index) => (
                    <div
                        key={index}
                        className='bg-white border border-gray-200 rounded-xl p-4 flex items-start justify-between'
                    >
                        <div>
                            <p className='text-sm text-gray-600 mb-1'>{card.title}</p>
                            <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
                            {card.subValue && (
                                <p className='text-xs text-gray-500 mt-1'>{card.subValue} counted</p>
                            )}
                        </div>
                        <div className='p-2 bg-gray-50 rounded-lg'>
                            {card.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Count Items Section */}
            <div className='bg-white border border-gray-200 rounded-xl p-4'>
                <div className='flex items-center gap-3 mb-4'>
                    <CubeIcon width={20} height={20} stroke={'#000'} />
                    <h2 className='font-inter font-bold text-dark text-lg'>Item Variance & Damage Log ({countItems.length})</h2>
                </div>
                <DataTable
                    data={countItems}
                    columns={columns}
                    showPagination={false}
                    isLoading={false}
                    emptyMessage="No items found"
                    maxHeight="400px"
                    hideScrollBar={false}
                />
            </div>

            
        </div>
    );
};

export default CycleCountDetails;
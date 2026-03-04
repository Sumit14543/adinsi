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
            product: 'Tomatoes ',
            systemQty: 52,
            actualQty: 52,
            variance: 'No Variance',
            status: 'Counted',
            unit:'kg'

        },
        {
            id: 2,
            product: 'Onions',
            systemQty: 42,
            actualQty: 40,
            variance: '-2',
            status: 'Counted',
            unit:'kg'
        },
        {
            id: 3,
            product: 'Potatoes ',
            systemQty: 90,
            actualQty: 90,
            variance: 'No Variance',
            status: 'Counted',
            unit:'kg'

        },
        {
            id: 4,
            product: 'Milk ',
            systemQty: 23,
            actualQty: 25,
            variance: '+2',
            status: 'Counted',
            unit:'1l'

        },
        {
            id: 5,
            product: 'Bananas ',
            systemQty: 28,
            actualQty: 31,
            variance: '+3',
            status: 'Counted',
            unit:'dozen'
        },
        {
            id: 6,
            product: 'Apples ',
            systemQty: 34,
            actualQty: 34,
            variance: 'No Variance',
            status: 'Pending',
            unit:'kg'

        },
        {
            id: 7,
            product: 'Bread ',
            systemQty: 22,
            actualQty: 22,
            variance: 'No Variance',
            status: 'Pending',
            unit:"1 Pcs"
        },
        {
            id: 8,
            product: 'Rice ',
            systemQty: 3,
            actualQty: 3,
            variance: 'No Variance',
            status: 'Pending',
            unit:'(5kg) bags'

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

    const columns = [
        {
            id: 'product',
            header: 'PRODUCT',
            accessor: 'product',
            headerClassName: 'text-left pl-4',
            cellClassName: 'text-sm font-medium text-gray-900 pl-4',
            minWidth: '200px',
            render: (row) => (
                <div>
                <span className="font-medium text-gray-900">{row.product}</span>
                <p className='text-[#6A7282] text-xs font-normal'>{row.unit}</p>
                </div>

            )
        },
        {
            id: 'systemQty',
            header: 'SYSTEM QTY',
            accessor: 'systemQty',
                        headerClassName: 'text-center flex justify-center',

            cellClassName: 'text-sm text-center',
            minWidth: '120px',
            render: (row) => (
                <span>{row.systemQty}</span>
            )
        },
        {
            id: 'actualQty',
            header: 'ACTUAL QTY',
            accessor: 'actualQty',
                        headerClassName: 'text-center flex justify-center',

            cellClassName: 'text-sm text-center',
            minWidth: '120px',
            render: (row) => (
                <span>{row.actualQty}</span>
            )
        },
        {
            id: 'variance',
            header: 'VARIANCE',
            accessor: 'variance',
            headerClassName: 'text-center flex justify-center',

            cellClassName: 'text-sm text-center font-medium',
            minWidth: '120px',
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
            id: 'status',
            header: 'STATUS',
            accessor: 'status',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-center ',
            minWidth: '120px',
            render: (row) => (
                <span className={`px-4 py-2 rounded-lg text-xs font-medium ${getItemStatusColor(row.status)}`}>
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
                    <div className='flex items-center gap-3'>
                        <Title
                            title={`${cycleCount.countId} `}
                            titleClassName={'font-bold text-2xl text-dark 0'}
                            desClassName={'font-normal text-[16px] text-[]'}
                            des={`Scheduled Date: ${cycleCount.scheduledDate} | Scheduled By: ${cycleCount.scheduledBy}`}
                        />
                        <span className={`px-4 py-1.5 rounded-full text-xs font-medium ${getStatusColor(cycleCount.status)}`}>
                            {cycleCount.status}
                        </span>
                    </div>
                </div>
                <HeaderButton
                    icon={<CheckCircleIcon width={16} height={16} />}
                    className={'bg-[#00A63E] rounded-lg text-white'}
                    title={'Schedule Count'}
                    hoverClass='hover:bg-green-700'
                    onClick={() => toast.info("Complte count Clicked")}
                />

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
                    <h2 className='text-lg font-normal '>Count Items (8)</h2>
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
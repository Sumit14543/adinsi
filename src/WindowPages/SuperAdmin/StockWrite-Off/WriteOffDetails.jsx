import React from 'react'
import { useLocation } from 'react-router-dom'
import Title from '../../../components/DeshBoardComponents/common/Title';
import { CheckCircleIcon, ClockIcon, CrossCeircleIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Circle } from 'lucide-react';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Card from '../DeliveryPartners/components/Card';
import Summary from './components/Summary';
import Actions from './components/Actions';
import StatusTimeline from './components/StatusTimeline';
import Products from './components/Products';

const WriteOffDetails = () => {
    const location = useLocation();
    const data = location.state?.writeOff; // Access the state passed during navigation
    console.log("Data:", data);

    const getStatusColor = (status) => {
        switch (status) {
            case "Approved":
                return 'text-[#008236] bg-[#DCFCE7] border-[#7BF1A8]';
            case "Pending":
                return 'text-[#CA3500] bg-[#FFEDD4] border-[#FFB86A]';
            case "Rejected":
                return 'text-[#C10007] bg-[#FFE2E2] border-[##FFA2A2]';
            default:
                return "text-gary-500 bg-gray-100 border-gray-800 "
        }
    }

    const getSelection = (status) => {
        switch (status) {
            case "Approved":
                return <CheckCircleIcon width={20} height={20} stroke={'#008236'} />;
            case "Pending":
                return <ClockIcon width={20} height={20} stroke={'#CA3500'} />;
            case "Rejected":
                return <CrossCeircleIcon width={20} height={20} stroke={'#C10007'} />;
            default:
                return <CheckCircleIcon width={20} height={20} stroke={'#008236'} />;
        }
    }

    return (
        <div className='w-full h-full px-5 py-3 pb-30  overflow-y-auto hide-scrollbar bg-gray-50'>


            {/* Header  */}
            <div className='flex items-center justify-between px-4'>
                <div className='flex items-center gap-3'>
                    <BackButton fallbackPath="/dashboard/stock-writeoff" />
                    <Title title={' Write-Off Details'} des={`Complete information about write-off request  ${data.id}`} />
                </div>
                <div className={`px-4 py-1 flex items-center gap-2 rounded-lg border-2 ${getStatusColor(data.status)}`}>
                    {getSelection(data.status)}
                    <p>{data.status}</p>
                </div>
            </div>

            {/* body  */}
            <div className='grid grid-cols-[2fr_0.9fr] gap-3 mt-4'>

                {/* left  */}
                <div className=' flex flex-col gap-4'>
                    <StatusTimeline status={data.status} />
                    <Products />
                    <Card title={''}>
                        <h2 className="text-xl font-semibold text-gray-800">General Notes</h2>
                        <h1 className='font-normal text-[16px] text-dark leading-6 mt-5'>Products damaged during delivery. Waiting for approval to process write-off.</h1>
                    </Card>
                </div>

                {/* right  */}
                <div className=' flex flex-col gap-4'>
                    <Summary />
                    {data.status.toLowerCase() === 'pending' && <Actions />
                    }

                </div>


            </div>
        </div>
    )
}

export default WriteOffDetails
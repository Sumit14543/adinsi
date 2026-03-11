import React from 'react'
import Card from '../../DeliveryPartners/components/Card';
import { AlertIcon, CalenderIcon, CheckCircleIcon, IIcon } from '../../../../assets/SvgIcons/SvgIcons';

const DatesExpiryCard = ({ batch, }) => {

    // Get status details
    const getExpiryStatus = (days) => {
        if (days < 0) return {
            label: 'Expired',
            color: 'text-[#B91C1C] bg-[#FEE2E2]',
            icon: <IIcon width={20} height={20} stroke={'#C10007'} />,
            alert: 'This batch has expired. Consider creating a write-off request.',
            bgLight: 'bg-red-50',
            borderColor: 'border-red-200'
        };
        if (days === 0) return {
            label: 'Expires Today',
            color: 'text-[#B91C1C] bg-[#FEE2E2]',
            icon: <IIcon width={20} height={20} stroke={'#C10007'} />,
            alert: 'This batch expires today. Plan immediate clearance or discount sale.',
            bgLight: 'bg-red-50',
            borderColor: 'border-red-200'
        };
        if (days <= 3) return {
            label: 'Critical',
            color: 'text-[#F97316] bg-[#FFEDD5]',
            icon: <AlertIcon width={20} height={20} stroke={'#CA3500'} />,
            alert: 'This batch requires immediate attention. Plan clearance or discount sale.',
            bgLight: 'bg-orange-50',
            borderColor: 'border-orange-200'
        };
        if (days <= 7) return {
            label: 'Warning',
            color: 'text-[#EAB308] bg-[#FEF9C3]',
            icon: <AlertIcon width={20} height={20} stroke={'#A65F00'} />,
            alert: 'This batch will expire soon. Consider promoting for quick sale.',
            bgLight: 'bg-yellow-50',
            borderColor: 'border-yellow-200'
        };
        return {
            label: 'Fresh',
            color: 'text-[#008236] bg-[#DCFCE7]',
            icon: <CheckCircleIcon width={20} height={20} stroke={'#008236'} />,
            alert: 'This batch is fresh and has good shelf life.',
            bgLight: 'bg-green-50',
            borderColor: 'border-green-200'
        };
    };

    const daysToExpiry = batch.daysToExpiry;
    const status = getExpiryStatus(daysToExpiry);
    const batchId = `B00${batch.id}`;


    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };
    return (
        <Card className="p-6">
            <h2 className="text-xl font-bold text-dark mb-4">Dates & Expiry Status</h2>
            <div className="grid grid-rows-3 gap-4">
                <div className='bg-[#F9FAFB] rounded-xl px-5 py-4'>
                    <p className="text-sm font-normal  text-[#4A5565] mb-1">Manufacture Date</p>
                    <div className=' flex items-center gap-2'>
                        <CalenderIcon width={16} height={16} stroke={'#99A1AF'} />
                        <p className="font-bold text-[16px] text-dark">{formatDate(batch.manufacturedDate)}</p>
                    </div>
                </div>
                <div className='bg-[#F9FAFB] rounded-xl px-5 py-4'>
                    <p className="text-sm font-normal  text-[#4A5565] mb-1">Expiry Date</p>
                    <div className=' flex items-center gap-2'>
                        <CalenderIcon width={16} height={16} stroke={'#99A1AF'} />
                        <p className="font-bold text-[16px] text-dark">{formatDate(batch.expiryDate)}</p>
                    </div>
                </div>
                {/* // In the Dates & Expiry Status Card, change: */}
                <div className='bg-[#F9FAFB] rounded-xl px-5 py-4'>
                    <p className="text-sm font-normal  text-[#4A5565] mb-1">Received Date</p>
                    <div className=' flex items-center gap-2'>
                        <CalenderIcon width={16} height={16} stroke={'#99A1AF'} />
                        <p className="font-bold text-[16px] text-dark">{formatDate(batch.receivedDate || batch.manufacturedDate)}</p>
                    </div>
                </div>
            </div>
            <div className="mt-4 p-5 rounded-xl bg-[#FFF7ED] border-[#FFD6A8] border-2" style={{ backgroundColor: status.bgLight }}>
                <p className="text-sm font-normal font-inter text-[#4A5565]">Days to Expiry</p>
                <p className={`text-2xl  font-bold ${status.label === 'Expired' ? 'text-[#F54900]' : 'text-dark'}`}>
                    {batch.expiryDisplay}
                </p>
            </div>
        </Card>
    )
}

export default DatesExpiryCard
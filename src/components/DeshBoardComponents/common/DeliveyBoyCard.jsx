import React from 'react'
import { CheckCircleIcon2 } from '../../../assets/SvgIcons/SvgIcons'
import WithoutAvatar from './WithoutAvatar'

const DeliveyBoyCard = ({ deliveryData }) => {
    // Determine if the driver is offline
    const isOffline = deliveryData?.status === 'offline';
    console.log("View Button:", deliveryData)

    return (
        <div className={`flex flex-row justify-between items-center  
            ${deliveryData.status ? 'px-1 py-4' : 'border px-6 mt-4 py-4'}  
            border-bordrColor rounded-xl
            ${isOffline ? 'opacity-60' : 'opacity-100'}`}
        >
            <div className='flex flex-row items-center gap-4'>
                {
                    deliveryData.partnerImage ?
                        <img
                            src={deliveryData.partnerImage}
                            className={`w-12 rounded-full h-12 ${isOffline ? 'opacity-60' : ''}`}
                            alt='pic'
                        />
                        :
                        <div className={isOffline ? 'opacity-60' : ''}>
                            <WithoutAvatar name={deliveryData.partnerName} />
                        </div>
                }

                <div>
                    <h1 className='font-inter font-medium text-dark text-[16px] leading-5'>
                        {deliveryData.partnerName || deliveryData.name}
                    </h1>
                    <p className='font-inter font-medium text-sm text-gray leading-5'>
                        {deliveryData?.numOfOrders} active deliveries
                    </p>

                </div>
            </div>
            {
                deliveryData?.ViewButton ?
                    (<div className='flex flex-row gap-3 items-center'>
                        <CheckCircleIcon2 />
                        <p className='font-inter font-medium text-[16px] text-primary'>online</p>
                    </div>) : (deliveryData?.status ?
                        <button
                            className={`px-4 py-2 rounded-xl 
                            ${isOffline
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-[#8FC637] hover:bg-[#6a9328]"
                                }`}
                            disabled={isOffline}
                            onClick={() => {
                                if (!isOffline && deliveryData.onSelect) {
                                    deliveryData.onSelect();
                                }
                            }}
                        >
                            <p className='font-inter font-bold text-[16px] text-light leading-5'>
                                Assign
                            </p>
                        </button>
                        :
                        <CheckCircleIcon2 />)
            }


        </div>
    )
}

export default DeliveyBoyCard
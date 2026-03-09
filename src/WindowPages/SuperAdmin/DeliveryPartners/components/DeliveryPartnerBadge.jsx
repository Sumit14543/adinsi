import React from 'react'

const DeliveryPartnerBadge = () => {

    const badge = [
        {
            id: 1,
            title: 'Total Deliveries',
            value: 256,
            type: 'integer'

        },
        {
            id: 2,
            title: 'Success Rate',
            value: 98.2,
            type: 'percent'
        },
        {
            id: 3,
            title: 'Average Rating',
            value: 4.7,
            type: 'integer'

        },
        {
            id: 4,
            title: 'On-Time Delivery',
            value: 256,
            type: 'integer'

        },
    ]


    const getbadgeColor = (title) => {

        switch (title) {
            case 'Total Deliveries':
                return 'text-dark';
            case 'Success Rate':
                return 'text-[#00A63E]';
            case 'Average Rating':
                return 'text-dark';
            case 'On-Time Delivery':
                return 'text-[#155DFC]';
            default:
                return 'text-dark';
        }

    }
    return (
        <div className='grid grid-cols-2 gap-4'>
            {
                badge.map((item, index) => (
                    <div key={index} className='bg-white border flex flex-col justify-between h-35 border-bordrColor rounded-2xl px-8 py-5'>
                        <h1 className=' font-normal text-sm text-[#4A5565] leading-5'>{item?.title}</h1>
                        <h1 className={`font-bold text-3xl leading-9 ${getbadgeColor(item.title)}`}>{item.value}{item.title === 'Success Rate' || 'On-Time Delivery' ? ' %' : ''}</h1>
                    </div>
                ))
            }
        </div>
    )
}

export default DeliveryPartnerBadge
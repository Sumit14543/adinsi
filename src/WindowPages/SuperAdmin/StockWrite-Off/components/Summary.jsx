import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { CalenderIcon, EmailIcon, LocationIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { PhoneIcon } from 'lucide-react';

const Summary = () => {
  const ContactInformation = [
    {
      title: 'Write-Off ID',
      value: 'WO003',
    },
    {
      title: 'Date Created',
      value: "14 Feb 2026",
      icon: <CalenderIcon width={20} height={20} stroke={'#99A1AF'} />
    }, {
      title: 'Main Reason',
      value: "Damaged",
    }, {
      title: 'Total Products',
      value: 6,
    },
    {
      title: 'Total Quantity',
      value: 5,
    },
    {
      title: 'Total Value Loss',
      value: 25000,
    },
  ];
  return (
    <Card titleClass={'font-bold text-[20px] text-dark leading-7'}>
      <h1 className='font-bold text-dark text-[20px] leading-7'>Summary</h1>
      <div className='mt-4'>
        {ContactInformation.map((item, index) => (
          <div key={index}>
            <div>
              <p className='font-normal text-xs text-[#4A5565] leading-4'>{item.title}</p>

              <div className='flex items-center gap-2 mt-1.5'>
                {item?.icon && item?.icon}
                {
                  item.title.toLowerCase() === 'main reason' ? (
                    <div className='bg-[#FFF7ED] border border-black/10 px-3 py-1 rounded-lg'>
                      <p className='font-normal  text-[12px] text-[#CA3500] leading-4'>{item.value}</p>
                    </div>
                  ) :
                    (
                      <p className={`font-bold  text-[18px] text-dark leading-7 ${item.title.toLowerCase() === 'total value loss' && 'text-red-600 text-[30px] '} `} > {item.title.toLowerCase() === 'total value loss' ? `₹${item.value.toLocaleString()}` : item.value}</p>

                    )
                }
              </div>
            </div>
            {
              index < ContactInformation.length - 1 && (
                <div className='border-t-2 border-bordrColor py-1 mt-5' />
              )
            }
          </div>
        ))}
      </div>

    </Card >
  )
}

export default Summary
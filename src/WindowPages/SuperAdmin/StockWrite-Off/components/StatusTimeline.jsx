import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { AlertIcon, CheckCircleIcon, ClockIcon, CrossCeircleIcon, UserIcon } from '../../../../assets/SvgIcons/SvgIcons'

const StatusTimeline = ({ status = 'approved' }) => {



  const getTextColor = (status) => {

    switch (status.toLowerCase()) {
      case 'approved':
        return 'text-[#008236]';
      case 'pending':
        return 'text-[#CA3500]';
      case 'rejected':
        return 'text-[#C10007]';
      default:
        return 'text-gray-300'
    }

  }

  const getBgColor = (status) => {

    switch (status.toLowerCase()) {
      case 'approved':
        return 'bg-[#DCFCE7]';
      case 'pending':
        return 'bg-[#FFEDD4]';
      case 'rejected':
        return 'bg-[#FFE2E2]';
      default:
        return 'bg-gray-200'
    }

  }

  const getIcon = (status) => {

    switch (status.toLowerCase()) {
      case 'approved':
        return <CheckCircleIcon width={20} height={20} stroke={'#00A63E'} />;
        ;
      case 'pending':
        return <ClockIcon width={20} height={20} stroke={'#F54900'} />;

      case 'rejected':
        return <CrossCeircleIcon width={20} height={20} stroke={'#E7000B'} />;

      default:
        return <AlertIcon width={20} height={20} stroke={'#888'} />;

    }

  }
  return (
    <Card>
      <h1 className='font-bold text-dark text-[20px] leading-7'>Status Timeline</h1>
      <div className='flex flex-col mt-5 mb-3'>


        <div className='inline-flex gap-5'>
          <div className='flex flex-col  justify-center items-center'>
            <div className='w-10 h-10 bg-[#daeaff] rounded-full flex justify-center items-center'>
              <UserIcon width={20} height={20} stroke={'#155DFC'} />
            </div>
            <div className='border-l-2 h-12 mt-4 border-bordrColor' />
          </div>
          <div className='flex flex-col'>
            <span className='font-bold text-[16px] leading-4'>Request Created</span>
            <span className='font-normal text-sm text-[#4A5565] leading-5'>10 Feb 2026 09:15 AM</span>
            <span className='font-normal text-sm text-[#4A5565] leading-5'>by <span className='font-bold'>Priya Sharma</span> (Warehouse Manager)</span>

          </div>
        </div>


        <div className='inline-flex  items-start  gap-5 '>
          <div className='flex flex-col  justify-center items-center'>
            <div className={`w-10 h-10  rounded-full flex justify-center items-center ${getBgColor(status)}`}>
              {getIcon(status)}
            </div>
            {/* <div className='border-l-2 h-12 mt-4 border-bordrColor' /> */}
          </div>
          <div className='flex flex-col  w-full'>
            <span className={`font-bold text-[16px] leading-6 ${getTextColor(status)}`}>{status}</span>
            {status.toLowerCase() !== 'pending' && <span className='font-normal text-sm text-[#4A5565] leading-5'>10 Feb 2026 09:15 AM</span>}
            {
              status.toLowerCase() === 'pending' ? (
                <span className='font-normal text-sm text-[#4A5565] leading-5'>Waiting for admin review</span>

              ) :
                (
                  <span className='font-normal text-sm text-[#4A5565] leading-5'>by<span className='font-bold'>Priya Sharma</span> (Warehouse Manager)</span>

                )
            }
            {status.toLowerCase() === 'rejected' && <div className='p-4 border-2  mt-5 rounded-xl bg-[#FEF2F2] border-[#FFC9C9] gap-2 flex flex-col'>
              <h1 className='text-[#82181A] text-sm font-bold leading-5'>Rejection Reason:</h1>
              <p className='text-[#9F0712] text-sm font-normal'>Items can be sold at discounted price instead of write-off. Please create a discount sale record.</p>
            </div>

            }


          </div>

        </div>

      </div >

    </Card >
  )
}

export default StatusTimeline
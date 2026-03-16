import React from 'react'
import Card from '../../../StoreAdmin/DeliveryPartners/components/Card'
import { CopyIcon } from '../../../../assets/SvgIcons/SvgIcons'

const PromotionDetailsCard = () => {

  // Badge for type
  const getTypeBadge = (type) => {
    const baseClasses = 'px-3 py-1 text-xs font-semibold rounded-full border';
    switch (type) {
      case '% Off': return <span className={`${baseClasses} bg-blue-50 text-blue-700 border-blue-200`}>% Off</span>;
      case 'Flat Off': return <span className={`${baseClasses} bg-green-50 text-green-700 border-green-200`}>Flat Off</span>;
      case 'BOGO': return <span className={`${baseClasses} bg-purple-50 text-purple-700 border-purple-200`}>BOGO</span>;
      case 'Freebie': return <span className={`${baseClasses} bg-orange-50 text-orange-700 border-orange-200`}>Freebie</span>;
      default: return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>{type}</span>;
    }
  };
  return (
    <Card title={'Promotion Details'}>

      <div className='space-y-4 mt-4'>

        <div className='flex items-center justify-between'>
          <h1 className='text-[#706159] font-normal text-sm '>Promo Code</h1>
          <div className='flex items-center gap-3'>
            <p className='font-inter text-sm text-dark'>WELCOME50</p>
            <CopyIcon width={20} height={20} strpke={'#9CA3AF'} />
          </div>
        </div>
        <div className='flex items-center justify-between'>
          <h1 className='text-[#706159] font-normal text-sm '>Type</h1>
          <p className='font-inter text-sm text-dark'>{getTypeBadge('% Off')}</p>
        </div>
        <div className='flex items-center justify-between'>
          <h1 className='text-[#706159] font-normal text-sm '>Value</h1>
          <p className='font-inter text-sm text-dark'>50%</p>
        </div>
        <div className='flex items-center justify-between'>
          <h1 className='text-[#706159] font-normal text-sm '>Max Discount</h1>
          <p className='font-inter text-sm text-dark'>₹100</p>
        </div>
        <div className='flex items-center justify-between'>
          <h1 className='text-[#706159] font-normal text-sm '>Min Order</h1>
          <p className='font-inter text-sm text-dark'>₹299</p>
        </div>
      </div>

    </Card>
  )
}

export default PromotionDetailsCard
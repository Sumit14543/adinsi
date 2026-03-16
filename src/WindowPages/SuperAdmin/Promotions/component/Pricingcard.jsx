import React from 'react'
import Card from '../../../StoreAdmin/DeliveryPartners/components/Card'
import { CopyIcon } from '../../../../assets/SvgIcons/SvgIcons'

const Pricingcard = () => {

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
    <Card title={'Pricing'}>

      <div className='space-y-4 mt-4'>

        <div className='flex items-center justify-between'>
          <h1 className='text-[#706159] font-normal text-sm '>Original Price</h1>
            <p className='font-inter text-sm text-[#a1a8b4] line-through'>₹320</p>
        </div>
        <div className='flex items-center justify-between'>
          <h1 className='text-[#706159] font-normal text-sm '>Bundle Price</h1>
          <p className='font-inter font-bold text-2xl  text-[#C0560A]'>{'₹249'}</p>
        </div>
        <div className='flex items-center justify-between'>
          <h1 className='text-[#706159] font-normal text-sm '>Value</h1>
          <p className='font-inter text-sm bg-green-100 px-3 py-1 rounded-full text-[#15803D]'>₹71 (22%)</p>
        </div>
        <div className='flex items-center justify-between'>
          <h1 className='text-[#706159] font-normal text-sm '>You Save</h1>
          <p className='font-inter text-sm text-dark'>₹100</p>
        </div>
        <div className='flex items-center justify-between'>
          <h1 className='text-[#706159] font-normal text-sm '>Valid Till</h1>
          <p className='font-inter font-medium text-sm text-[#6B7280]'>2024-12-31</p>
        </div>
      </div>

    </Card>
  )
}

export default Pricingcard
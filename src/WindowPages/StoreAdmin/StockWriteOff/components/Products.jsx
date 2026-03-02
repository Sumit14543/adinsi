import React from 'react'
import { PackageIcon } from 'lucide-react'
import Card from '../../DeliveryPartners/components/Card';
import { BoxIcon, CubeIcon } from '../../../../assets/SvgIcons/SvgIcons';

const Products = () => {
  const products = [
    {
      name: 'Ripe Bananas',
      quantity: 3,
      unit: 'dozen',
      price: 60,
      total: 180,
      reason: 'Quality Issues',
      notes: 'Overripe but edible',
    },
    {
      name: 'Orange Carrots',
      quantity: 5,
      unit: 'kg',
      price: 45,
      total: 225,
      reason: 'Quality Issues',
      notes: 'Minor blemishes',
    },
    {
      name: 'Fresh Potatoes',
      quantity: 2,
      unit: 'kg',
      price: 30,
      total: 60,
      reason: 'Quality Issues',
      notes: 'Slight discoloration',
    },
    {
      name: 'Red Onions',
      quantity: 2,
      unit: 'kg',
      price: 40,
      total: 80,
      reason: 'Quality Issues',
      notes: 'Surface damage only',
    }
  ];

  return (
    <Card className="p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Products ({products.length})</h2>
      </div>

      {/* Products Table */}
      <div className="space-y-3">
        {products.map((product, index) => (
          <div className='flex gap-3 border border-bordrColor rounded-2xl px-4 py-4'>
            <div className='w-12 h-12 rounded-xl bg-[#FFE2E2] flex justify-center items-center'>
              <CubeIcon width={20} height={20} stroke={'#E7000B'} />
            </div>

            {/* details  */}
            <div className=''>
              <h1 className='font-bold text-[18px] text-dark leading-7'>{product.name}</h1>
              <p className='font-normal text-[14px] text-[#4A5565] leading-5'>5 kg × ₹50 = <span className='font-bold'>₹250</span></p>

              <h1 className='font-bold text-[14px] text-[#4A5565] mt-2'>Reason</h1>
              <div className='bg-[#FFF7ED] inline-flex border border-black/10 px-3 py-1 mt-1 rounded-lg'>
                <p className='font-normal  text-[12px] text-[#CA3500] leading-4'>{product.reason}</p>
              </div>

              <h1 className='font-bold text-[14px] text-[#4A5565] mt-4'>Notes</h1>
              <p className='font-normal text-sm text-dark leading-5'>{product.notes}</p>


            </div>
          </div>
        ))}
      </div>

    
    </Card>
  )
}

export default Products
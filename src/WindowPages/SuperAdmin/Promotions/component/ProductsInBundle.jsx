import React from 'react'
import Card from '../../../StoreAdmin/DeliveryPartners/components/Card'
import { CompanyIcon } from '../../../../assets/SvgIcons/SvgIcons'

const ProductsInBundle = () => {

    const products = [
        {
            title:'Milk 1L',
            qty:2,
        },
         {
            title:'Bread',
            qty:2,
        },
         {
            title:'Eggs (6)',
            qty:2,
        },
         {
            title:'Butter 100g',
            qty:2,
        },
    ]
    return (
        <Card title={'Products in Bundle'}>
            <div className='mt-8 space-y-6 px-3'>
                <div className='flex items-center justify-between px-15'>
                    <h1 className='text-[#9ca3af] font-bold font-inter  text-sm '>Product</h1>
                    <h1 className='text-[#9ca3af] font-bold font-inter text-sm '>Qty</h1>

                </div>
                {
                    [1, 2, 3, 4].map(() => (
                        <div className='flex items-center justify-between border-b-2 pb-3 px-15 border-bordrColor'>
                            <h1 className='font-inter font-normal  text-[16px] text-dark '>Milk 1L</h1>
                            <p className='font-inter font-bold  text-[16px] text-dark'>2</p>
                        </div>

                    ))
                }





            </div>

        </Card>
    )
}

export default ProductsInBundle
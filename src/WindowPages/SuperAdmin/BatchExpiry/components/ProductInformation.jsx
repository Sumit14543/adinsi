import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { CubeIcon } from '../../../../assets/SvgIcons/SvgIcons'

const ProductInformation = ({ batch }) => {
    const returnableStatus = batch?.returnable !== undefined 
        ? (batch.returnable ? 'Yes' : (typeof batch.returnable === 'string' ? batch.returnable : 'No'))
        : (batch?.isReturnable !== undefined ? (batch.isReturnable ? 'Yes' : 'No') : 'Yes');

    return (
        <Card>
            <h1 className='font-bold text-dark text-xl'>Product Information</h1>
            <div className='flex items-start gap-3 bg-[#F9FAFB] p-4 rounded-xl mt-3'>
                <div className='bg-[#F3E8FF] w-16 h-16 rounded-xl flex justify-center items-center'>
                    <CubeIcon width={24} height={24} stroke={'#9810FA'} />
                </div>
                <div>
                    <h1 className='font-bold text-dark text-xl'>{batch.product}</h1>
                    <p className='font-bold text-sm mt-2 text-[#4A5565]'>Category:<span className='font-normal'> {batch.category}</span></p>
                    <p className='font-bold text-sm text-[#4A5565]'>Batch Number: <span className='font-normal font-space-mono'> {batch.batchNumber}</span></p>
                    <p className='font-bold text-sm text-[#4A5565]'>Quantity:<span className='font-normal'> {batch.quantity} {batch.unit}</span></p>
                    <p className='font-bold text-sm text-[#4A5565]'>Returnable:<span className='font-normal'> {returnableStatus}</span></p>
                </div>
            </div>
        </Card>
    )
}

export default ProductInformation
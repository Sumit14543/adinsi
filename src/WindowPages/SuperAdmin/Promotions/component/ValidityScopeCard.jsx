import React from 'react'
import Card from '../../../StoreAdmin/DeliveryPartners/components/Card'
import { CompanyIcon } from '../../../../assets/SvgIcons/SvgIcons'

const ValidityScopeCard = () => {
    return (
        <Card title={'Validity & Scope'}>
            <div className='mt-8 space-y-6'>
                <div className='flex items-center justify-between'>
                    <h1 className='text-[#706159] font-normal text-sm '>Start Date</h1>
                    <p className='font-inter text-sm text-dark'>2024-01-01</p>
                </div>
                <div className='flex items-center justify-between'>
                    <h1 className='text-[#706159] font-normal text-sm '>End Date</h1>
                    <p className='font-inter text-sm text-dark'>2024-12-31</p>
                </div>

                <div className='flex items-center justify-between'>
                    <h1 className='text-[#706159] font-normal text-sm '>Applicable Stores</h1>
                   <div className='flex items-center gap-3 border border-bordrColor rounded-xl px-3 py-2'>
                    <CompanyIcon width={20} height={20} stroke={'#6B7280'}/>
                    <p className='font-inter text-sm text-dark'>All</p>
                    </div>
                </div>


            </div>

        </Card>
    )
}

export default ValidityScopeCard
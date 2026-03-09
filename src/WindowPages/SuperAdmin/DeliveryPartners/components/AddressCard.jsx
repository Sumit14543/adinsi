import React from 'react'
import { FileIcon, LocationIcon } from '../../../../assets/SvgIcons/SvgIcons'

const AddressCard = () => {
    return (
        <div className='bg-light border-2 border-bordrColor rounded-2xl p-6'>
            <div className='flex gap-3 items-center'>
                <LocationIcon width={20} height={20} stroke={'#0A0A0A'} />
                <h1 className='font-normal text-[16px] text-dark leading-4'>Address</h1>
            </div>


            <p className='font-normal text-[16px] text-dark leading-6 mt-10 w-50'>House No. 234, MG Road Near Bus Stand Koppa, Karnataka - 577120</p>



        </div>
    )
}

export default AddressCard
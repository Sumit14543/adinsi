import React from 'react'
import { CycleIcon, FileIcon } from '../../../../assets/SvgIcons/SvgIcons'
import { BanknoteIcon } from 'lucide-react'
import { BsBank } from 'react-icons/bs'

const BankDetailsCard = () => {
    return (
        <div className='bg-light border-2 border-bordrColor rounded-2xl p-6'>
            <div className='flex gap-3 items-center'>
                <BsBank  width={20} height={20} stroke={'#0A0A0A'}/>
                <h1 className='font-normal text-[16px] text-dark leading-4'>Bank Details</h1>
            </div>

            <div className='grid grid-cols-2 gap-4 mt-6'>
                <div>
                    <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Account Name</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>Amit Patel</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>IFSC Code</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>SBIN0001234</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Branch</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>Koppa Branch</p>

                    
                </div>

                <div>
                    <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Account Number</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>1234567890</p>

                    <h1 className='font-normal text-sm text-[#4A5565] mt-4 leading-5'>Bank Name</h1>
                    <p className='font-normal text-[16px] text-dark leading-4 mt-1'>State Bank of India</p>
                </div>
            </div>
        </div>
    )
}

export default BankDetailsCard
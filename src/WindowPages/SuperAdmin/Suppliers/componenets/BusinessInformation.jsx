import React from 'react'
import Card from '../../DeliveryPartners/components/Card'

const BusinessInformation = ({ supplierData }) => {
    const accountNo = supplierData?.supp_bank_account_no || '';
    const maskedAccount = accountNo ? `**** ${accountNo.slice(-4)}` : 'N/A';
    const categories = Array.isArray(supplierData?.category) ? supplierData.category : [];

    return (
        <Card
            title={'Business Information'}
            className={' border-2'}>
            <div className='flex gap-4 flex-col mt-4'>
                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>Supplier Scope</span>
                    <span className='font-normal text-dark text-[16px] leading-6'>
                        {supplierData?.supplier_scope ? supplierData.supplier_scope.replaceAll('_', ' ') : 'N/A'}
                    </span>
                </div>

                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>Category</span>
                    <div>
                        {categories.length > 0 ? (
                            <div className='flex flex-wrap gap-2 mt-2'>
                                {categories.map((catId) => (
                                    <div key={catId} className='bg-[#d2e3fa] inline-flex rounded-full px-3 py-1'>
                                        <span className='font-normal text-[#1447E6] text-[12px] leading-4'>Category #{catId}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <span className='font-normal text-dark text-[16px] leading-6'>N/A</span>
                        )}
                    </div>
                </div>

                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>GST Number</span>
                    <span className='font-normal text-dark text-[16px] leading-6'>{supplierData?.supp_gst || 'N/A'}</span>
                </div>

                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>PAN Number</span>
                    <span className='font-normal text-dark text-[16px] leading-6'>{supplierData?.supp_pan || 'N/A'}</span>
                </div>

                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>Bank Name & Branch</span>
                    <span className='font-normal text-dark text-[16px] leading-6'>{supplierData?.supp_bank_name_branch || 'N/A'}</span>
                </div>

                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>IFSC Code</span>
                    <span className='font-normal text-dark text-[16px] leading-6'>{supplierData?.supp_bank_ifsc || 'N/A'}</span>
                </div>

                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>Bank Account</span>
                    <span className='font-normal text-dark text-[16px] leading-6'>{maskedAccount}</span>
                </div>
            </div>

        </Card>
    )
}

export default BusinessInformation

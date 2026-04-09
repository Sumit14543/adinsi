import React from 'react';

const ContactInformation = ({ supplierData }) => {
  return (
    <div className='bg-white rounded-xl p-4 border border-bordrColor'>
      <h3 className='text-lg font-semibold mb-4'>Contact Information</h3>
      
      <div className='space-y-3'>
        <div>
          <label className='text-sm text-gray-500'>Email</label>
          <p className='text-gray-900 break-words'>{supplierData?.supp_email || 'N/A'}</p>
        </div>
        
        <div>
          <label className='text-sm text-gray-500'>Phone Number</label>
          <p className='text-gray-900'>+91 {supplierData?.supp_mobile || 'N/A'}</p>
        </div>
        
        <div>
          <label className='text-sm text-gray-500'>Address</label>
          <p className='text-gray-900'>
            {supplierData?.supp_address ? (
              <>
                {supplierData.supp_address}<br />
                {supplierData.supp_city && `${supplierData.supp_city}, `}
                {supplierData.supp_state && `${supplierData.supp_state} - `}
                {supplierData.supp_pin}<br />
                {supplierData.supp_country}
              </>
            ) : (
              'N/A'
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactInformation;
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
          <p className='text-gray-900'>{supplierData?.supp_address || 'N/A'}</p>
        </div>

        <div>
          <label className='text-sm text-gray-500'>City</label>
          <p className='text-gray-900'>{supplierData?.supp_city || supplierData?.city || 'N/A'}</p>
        </div>

        <div>
          <label className='text-sm text-gray-500'>Pincode</label>
          <p className='text-gray-900'>{supplierData?.supp_pin || supplierData?.pincode || supplierData?.pin || 'N/A'}</p>
        </div>

        <div>
          <label className='text-sm text-gray-500'>State</label>
          <p className='text-gray-900'>{supplierData?.supp_state || supplierData?.state || 'N/A'}</p>
        </div>

        <div>
          <label className='text-sm text-gray-500'>Country</label>
          <p className='text-gray-900'>{supplierData?.supp_country || supplierData?.country || 'India'}</p>
        </div>
      </div>
    </div>
  );
};

export default ContactInformation;

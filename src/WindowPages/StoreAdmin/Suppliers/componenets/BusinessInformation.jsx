import React from 'react';

const BusinessInformation = ({ supplierData }) => {
  const gstDoc = supplierData?.supp_gst_document || supplierData?.gst_document || null;
  const panDoc = supplierData?.supp_pan_document || supplierData?.pan_document || null;
  const aadhaarDoc = supplierData?.supp_aadhaar_document || supplierData?.aadhaar_document || null;
  const companyDoc = supplierData?.supp_company_reg_document || supplierData?.company_registration_document || null;
  const aadhaarNumber = supplierData?.supp_aadhaar || supplierData?.aadhaar_number || 'N/A';
  const companyReg = supplierData?.supp_company_reg || supplierData?.company_registration || 'N/A';

  const DocLink = ({ url }) => {
    if (!url) return <p className='text-gray-900'>Not uploaded</p>;
    const isUrl = typeof url === 'string' && (url.startsWith('http') || url.startsWith('/'));
    if (isUrl) {
      const name = url.split('/').pop() || 'View Document';
      return <a href={url} target="_blank" rel="noreferrer" className='text-[#1447E6] underline text-sm truncate block' title={url}>{name}</a>;
    }
    return <p className='text-gray-900 text-sm truncate'>{String(url)}</p>;
  };

  return (
    <div className='bg-white rounded-xl p-4 border border-bordrColor'>
      <h3 className='text-lg font-semibold mb-4'>Business Information</h3>
      
      <div className='space-y-3'>
        <div>
          <label className='text-sm text-gray-500'>GST Number</label>
          <p className='text-gray-900 font-mono'>{supplierData?.supp_gst || 'N/A'}</p>
        </div>
        <div>
          <label className='text-sm text-gray-500'>GST Document</label>
          <DocLink url={gstDoc} />
        </div>
        
        <div>
          <label className='text-sm text-gray-500'>PAN Number</label>
          <p className='text-gray-900 font-mono'>{supplierData?.supp_pan || 'N/A'}</p>
        </div>
        <div>
          <label className='text-sm text-gray-500'>PAN Document</label>
          <DocLink url={panDoc} />
        </div>

        <div>
          <label className='text-sm text-gray-500'>Aadhaar Number</label>
          <p className='text-gray-900 font-mono tracking-wider'>{aadhaarNumber}</p>
        </div>
        <div>
          <label className='text-sm text-gray-500'>Aadhaar Document</label>
          <DocLink url={aadhaarDoc} />
        </div>

        <div>
          <label className='text-sm text-gray-500'>Company Registration</label>
          <p className='text-gray-900'>{companyReg}</p>
        </div>
        <div>
          <label className='text-sm text-gray-500'>Company Registration Document</label>
          <DocLink url={companyDoc} />
        </div>
        
        <div>
          <label className='text-sm text-gray-500'>Bank Name & Branch</label>
          <p className='text-gray-900'>{supplierData?.supp_bank_name_branch || 'N/A'}</p>
        </div>
        
        <div>
          <label className='text-sm text-gray-500'>Account Number</label>
          <p className='text-gray-900 font-mono'>{supplierData?.supp_bank_account_no || 'N/A'}</p>
        </div>
        
        <div>
          <label className='text-sm text-gray-500'>IFSC Code</label>
          <p className='text-gray-900 font-mono'>{supplierData?.supp_bank_ifsc || 'N/A'}</p>
        </div>
        
        <div>
          <label className='text-sm text-gray-500'>Status</label>
          <div className='mt-1'>
            <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
              supplierData?.is_active && !supplierData?.is_blocked 
                ? 'bg-green-100 text-green-700' 
                : supplierData?.is_blocked 
                  ? 'bg-red-100 text-red-700'
                  : 'bg-gray-100 text-gray-700'
            }`}>
              {supplierData?.is_blocked 
                ? 'Blocked' 
                : supplierData?.is_active 
                  ? 'Active' 
                  : 'Inactive'}
            </span>
          </div>
        </div>
        
        <div>
          <label className='text-sm text-gray-500'>Member Since</label>
          <p className='text-gray-900'>
            {supplierData?.created_at 
              ? new Date(supplierData.created_at).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })
              : 'N/A'}
          </p>
        </div>
        
        <div>
          <label className='text-sm text-gray-500'>Last Updated</label>
          <p className='text-gray-900'>
            {supplierData?.updated_at 
              ? new Date(supplierData.updated_at).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })
              : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BusinessInformation;

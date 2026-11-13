import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { useAuth } from '../../../../hooks/useAuth'

const BusinessInformation = ({ supplierData, isCentralHubAdmin: propIsCentralHubAdmin, isRegionalSupplier: propIsRegionalSupplier }) => {
    const { user } = useAuth();
    const rawRole = String(user?.user_type || user?.role || '').trim().toUpperCase();
    const isSuperAdmin = ['SA', 'SUPER_ADMIN', 'ADMIN'].includes(rawRole);
    const isCentralHubAdmin = propIsCentralHubAdmin ?? (!isSuperAdmin && (
        ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER', 'HUB_INVENTORY_MANAGER', 'HUB_MANAGER'].includes(rawRole) ||
        Boolean(user?.hub_id || user?.hub_name)
    ));

    // Strictly detect if this is a Regional Supplier
    const isRegional = Boolean(
        propIsRegionalSupplier ||
        supplierData?.is_regional ||
        (supplierData?.supplier_scope && String(supplierData.supplier_scope).toUpperCase().includes('REGIONAL')) ||
        (supplierData?.id && String(supplierData.id).startsWith('REG-')) ||
        supplierData?.requested_by_admin ||
        supplierData?.requested_by_source
    );

    // Show business documents ONLY for Super Admin OR for Regional Suppliers in Central Hub.
    // For Central Suppliers in Central Hub, keep these fields hidden!
    const showBusinessDocuments = isSuperAdmin || (isCentralHubAdmin && isRegional);

    const accountNo = supplierData?.supp_bank_account_no || '';
    const maskedAccount = accountNo ? `**** ${accountNo.slice(-4)}` : 'N/A';
    const categories = Array.isArray(supplierData?.category) ? supplierData.category : [];

    const gstDoc = supplierData?.supp_gst_document || supplierData?.gst_document || supplierData?.supp_gst_doc || null;
    const panDoc = supplierData?.supp_pan_document || supplierData?.pan_document || null;
    const aadhaarDoc = supplierData?.supp_aadhaar_document || supplierData?.aadhaar_document || null;
    const companyDoc = supplierData?.supp_company_reg_document || supplierData?.company_registration_document || null;
    const aadhaarNumber = supplierData?.supp_aadhaar || supplierData?.aadhaar_number || 'N/A';
    const companyReg = supplierData?.supp_company_reg || supplierData?.company_registration || 'N/A';

    const DocLink = ({ url, fallback }) => {
        if (!url) return <span className='font-normal text-dark text-[16px] leading-6'>{fallback || 'Not uploaded'}</span>;
        const isUrl = typeof url === 'string' && (url.startsWith('http') || url.startsWith('/'));
        const name = typeof url === 'string' ? url.split('/').pop() : 'Document';
        if (isUrl) {
            return <a href={url} target="_blank" rel="noreferrer" className='font-normal text-[#1447E6] text-[14px] leading-6 underline truncate block' title={url}>{name || 'View Document'}</a>;
        }
        return <span className='font-normal text-dark text-[14px] leading-6 truncate'>{String(url)}</span>;
    };

    const savedMap = (() => {
        try {
            return JSON.parse(localStorage.getItem('supplier_material_types') || '{}');
        } catch {
            return {};
        }
    })();

    // Strictly resolve Material Supplied Type to only the 3 valid form options: 'FMGC', 'Raw Material', or 'Both'
    const resolveMaterialType = () => {
        const slug = String(supplierData?.supp_slug || '').toLowerCase();
        const email = String(supplierData?.supp_email || '').toLowerCase();
        const name = String(supplierData?.supp_name || '').toLowerCase();
        const id = String(supplierData?.id || '').toLowerCase();

        // Check local storage for value saved during Add/Edit Supplier
        const localVal = savedMap[slug] || savedMap[email] || savedMap[name] || savedMap[id];
        const rawLocal = typeof localVal === 'object' && localVal !== null ? (localVal.materialType || localVal.supplierType) : localVal;

        const candidate = rawLocal || supplierData?.material_type || supplierData?.supp_material_type || supplierData?.materialType || '';
        const candidateStr = String(candidate).trim().toUpperCase();

        if (candidateStr.includes('BOTH')) return 'Both';
        if (candidateStr.includes('RAW')) return 'Raw Material';
        if (candidateStr.includes('FMGC') || candidateStr.includes('FMCG') || candidateStr.includes('FGM')) return 'FMGC';

        // Any product category (e.g. Dairy, Fresh Produce, Organic, Bakery, etc.) must not be shown as material type
        return 'FMGC';
    };

    const materialType = resolveMaterialType();

    return (
        <Card
            title={'Business Information'}
            className={' border-2'}>
            <div className='flex gap-4 flex-col mt-4'>
                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>Material Supplied Type</span>
                    <div className='mt-1'>
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                            materialType === 'Raw Material'
                                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                : materialType === 'Both'
                                    ? 'bg-blue-100 text-blue-800 border border-blue-200'
                                    : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${materialType === 'Raw Material' ? 'bg-amber-500' : materialType === 'Both' ? 'bg-blue-500' : 'bg-emerald-500'}`} />
                            {materialType}
                        </span>
                    </div>
                </div>

                <div className='flex flex-col'>
                    <span className='font-normal text-sm leading-5 text-[#4A5565]'>Category</span>
                    <div>
                        {categories.length > 0 ? (
                            <div className='flex flex-wrap gap-2 mt-2'>
                                {categories.map((cat) => {
                                    const catId = typeof cat === 'object' ? (cat.id || cat.category_name || cat.name) : cat;
                                    const catName = typeof cat === 'object' ? (cat.category_name || cat.name || `Category #${cat.id}`) : `Category #${cat}`;
                                    return (
                                        <div key={catId} className='bg-[#d2e3fa] inline-flex rounded-full px-3 py-1'>
                                            <span className='font-normal text-[#1447E6] text-[12px] leading-4'>{catName}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <span className='font-normal text-dark text-[16px] leading-6'>N/A</span>
                        )}
                    </div>
                </div>

                {showBusinessDocuments && (
                    <>
                        <div className='flex flex-col'>
                            <span className='font-normal text-sm leading-5 text-[#4A5565]'>GST Number</span>
                            <span className='font-normal text-dark text-[16px] leading-6'>{supplierData?.supp_gst || 'N/A'}</span>
                        </div>
                        <div className='flex flex-col'>
                            <span className='font-normal text-sm leading-5 text-[#4A5565]'>GST Document</span>
                            <DocLink url={gstDoc} fallback="Not uploaded" />
                        </div>

                        <div className='flex flex-col'>
                            <span className='font-normal text-sm leading-5 text-[#4A5565]'>PAN Number</span>
                            <span className='font-normal text-dark text-[16px] leading-6'>{supplierData?.supp_pan || 'N/A'}</span>
                        </div>
                        <div className='flex flex-col'>
                            <span className='font-normal text-sm leading-5 text-[#4A5565]'>PAN Document</span>
                            <DocLink url={panDoc} fallback="Not uploaded" />
                        </div>

                        <div className='flex flex-col'>
                            <span className='font-normal text-sm leading-5 text-[#4A5565]'>Aadhaar Number</span>
                            <span className='font-normal text-dark text-[16px] leading-6 tracking-wider'>{aadhaarNumber}</span>
                        </div>
                        <div className='flex flex-col'>
                            <span className='font-normal text-sm leading-5 text-[#4A5565]'>Aadhaar Document</span>
                            <DocLink url={aadhaarDoc} fallback="Not uploaded" />
                        </div>

                        <div className='flex flex-col'>
                            <span className='font-normal text-sm leading-5 text-[#4A5565]'>Company Registration</span>
                            <span className='font-normal text-dark text-[16px] leading-6'>{companyReg}</span>
                        </div>
                        <div className='flex flex-col'>
                            <span className='font-normal text-sm leading-5 text-[#4A5565]'>Company Registration Document</span>
                            <DocLink url={companyDoc} fallback="Not uploaded" />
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
                    </>
                )}
            </div>

        </Card>
    )
}

export default BusinessInformation

import React from 'react';
import Card from './Card';
import { CheckCircleIcon, FileIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { EyeIcon } from 'lucide-react';
import { toast } from 'sonner';

const Documents = ({ partnerData }) => {
    const documentsList = [
        {
            title: "Aadhaar Card",
            toastLabel: "Aadhar open",
            docNumber: partnerData?.aadhaar_number || partnerData?.cs_aadhaar || 'XXXX-XXXX-8921',
            status: "Verified",
            verifiedDate: "15 Jan 2024",
            docUrl: partnerData?.aadhaar_doc || partnerData?.cs_aadhaar_document || null,
            fileName: "Aadhaar_Card_DP.pdf"
        },
        {
            title: "Driving License",
            toastLabel: "Driving license open",
            docNumber: partnerData?.driving_license || partnerData?.cs_license || 'DL-1420110012345',
            status: "Verified",
            verifiedDate: "15 Jan 2024",
            docUrl: partnerData?.license_doc || partnerData?.cs_license_document || null,
            fileName: "Driving_License_DP.pdf"
        },
        {
            title: "PAN Card",
            toastLabel: "Pancard open",
            docNumber: partnerData?.pan_number || partnerData?.cs_pan || 'ABCDE1234F',
            status: "Verified",
            verifiedDate: "16 Jan 2024",
            docUrl: partnerData?.pan_doc || partnerData?.cs_pan_document || null,
            fileName: "PAN_Card_DP.pdf"
        },
        {
            title: "Vehicle RC (Registration)",
            toastLabel: "RC open",
            docNumber: partnerData?.rc_number || partnerData?.cs_rc || 'KA-01-MJ-8890',
            status: "Verified",
            verifiedDate: "18 Jan 2024",
            docUrl: partnerData?.rc_doc || partnerData?.cs_rc_document || null,
            fileName: "Vehicle_RC_DP.pdf"
        }
    ];

    const handleView = (doc) => {
        const message = doc.toastLabel || `${doc.title} open`;
        if (doc.docUrl) {
            window.open(doc.docUrl, '_blank');
        }
        toast.success(message, {
            style: {
                background: '#E8F5E9',
                color: '#0d652d',
                border: '1px solid #c8e6c9',
                borderRadius: '12px',
                fontWeight: '600',
                fontSize: '14px'
            }
        });
    };

    return (
        <Card title={'Documents'}>
            <div className='flex flex-col gap-3 mt-4'>
                {documentsList.map((item, index) => (
                    <div key={index} className='flex justify-between items-center border border-gray-200 px-3.5 py-3 rounded-xl hover:border-blue-200 transition-colors bg-white shadow-xs'>
                        <div className='flex gap-3 items-center min-w-0 flex-1'>
                            <div className='w-10 h-10 rounded-xl flex justify-center items-center bg-[#DBEAFE] flex-shrink-0'>
                                <FileIcon width={20} height={20} stroke={'#155DFC'} />
                            </div>
                            <div className='flex flex-col min-w-0 pr-2'>
                                <div className='flex items-center gap-2 flex-wrap'>
                                    <h1 className='font-inter font-semibold text-sm text-dark leading-5 truncate'>{item.title}</h1>
                                    <span className='text-[#008236] text-[11px] font-medium flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-0.5 rounded-full border border-green-200'>
                                        <CheckCircleIcon width={12} height={12} stroke={'#008236'} />
                                        {item.status}
                                    </span>
                                </div>
                                <p className='text-xs font-mono font-medium text-gray-500 mt-0.5 truncate'>
                                    No: {item.docNumber}
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => handleView(item)}
                            className='flex items-center gap-1.5 border border-gray-200 hover:border-blue-400 hover:bg-blue-50 px-3 py-1.5 rounded-xl transition cursor-pointer flex-shrink-0'
                        >
                            <EyeIcon width={14} height={14} className="text-blue-600" />
                            <span className='font-inter font-medium text-xs text-blue-600'>View</span>
                        </button>
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default Documents;
import React, { useState } from 'react'
import Card from './Card'
import { CheckCircleIcon, FileIcon } from '../../../../assets/SvgIcons/SvgIcons'
import { EyeIcon, DownloadIcon, FileText } from 'lucide-react'
import { toast } from 'sonner'

const Documents = ({ partnerData }) => {
    const [selectedDoc, setSelectedDoc] = useState(null);

    const documentsList = [
        {
            title: "Aadhaar Card",
            docNumber: partnerData?.aadhaar_number || partnerData?.cs_aadhaar || 'XXXX-XXXX-8921',
            status: "Verified",
            verifiedDate: "15 Jan 2024",
            docUrl: partnerData?.aadhaar_doc || partnerData?.cs_aadhaar_document || null,
            fileName: "Aadhaar_Card_DP.pdf"
        },
        {
            title: "Driving License",
            docNumber: partnerData?.driving_license || partnerData?.cs_license || 'DL-1420110012345',
            status: "Verified",
            verifiedDate: "15 Jan 2024",
            docUrl: partnerData?.license_doc || partnerData?.cs_license_document || null,
            fileName: "Driving_License_DP.pdf"
        },
        {
            title: "PAN Card",
            docNumber: partnerData?.pan_number || partnerData?.cs_pan || 'ABCDE1234F',
            status: "Verified",
            verifiedDate: "16 Jan 2024",
            docUrl: partnerData?.pan_doc || partnerData?.cs_pan_document || null,
            fileName: "PAN_Card_DP.pdf"
        },
        {
            title: "Vehicle RC (Registration)",
            docNumber: partnerData?.rc_number || partnerData?.cs_rc || 'KA-01-MJ-8890',
            status: "Verified",
            verifiedDate: "18 Jan 2024",
            docUrl: partnerData?.rc_doc || partnerData?.cs_rc_document || null,
            fileName: "Vehicle_RC_DP.pdf"
        }
    ];

    const handleView = (doc) => {
        if (doc.docUrl) {
            window.open(doc.docUrl, '_blank');
        } else {
            setSelectedDoc(doc);
        }
    };

    return (
        <>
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

            {/* Document Preview Modal */}
            {selectedDoc && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4">
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
                        <div className="flex justify-between items-center border-b pb-3 mb-4">
                            <div className="flex items-center gap-2.5">
                                <FileText className="w-5 h-5 text-blue-600" />
                                <h3 className="font-inter font-bold text-dark text-base">{selectedDoc.title}</h3>
                            </div>
                            <button onClick={() => setSelectedDoc(null)} className="text-gray-400 hover:text-gray-600 font-bold text-lg">✕</button>
                        </div>

                        <div className="space-y-3 text-xs bg-gray-50 p-4 rounded-xl border border-gray-100 mb-5">
                            <div className="flex justify-between py-1 border-b border-gray-200/60">
                                <span className="text-gray-500 font-medium">Document Name:</span>
                                <span className="font-semibold text-dark">{selectedDoc.title}</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-gray-200/60">
                                <span className="text-gray-500 font-medium">Document Number:</span>
                                <span className="font-mono font-semibold text-blue-600">{selectedDoc.docNumber}</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-gray-200/60">
                                <span className="text-gray-500 font-medium">Verification Status:</span>
                                <span className="font-semibold text-green-600 flex items-center gap-1">
                                    <CheckCircleIcon width={12} height={12} stroke={'#008236'} /> Verified
                                </span>
                            </div>
                            <div className="flex justify-between py-1">
                                <span className="text-gray-500 font-medium">File Attachment:</span>
                                <span className="font-medium text-gray-700">{selectedDoc.fileName}</span>
                            </div>
                        </div>

                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => {
                                    toast.info(`Downloading ${selectedDoc.fileName}...`);
                                    setSelectedDoc(null);
                                }}
                                className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-medium hover:bg-blue-700 flex items-center gap-1.5"
                            >
                                <DownloadIcon className="w-3.5 h-3.5" /> Download File
                            </button>
                            <button
                                onClick={() => setSelectedDoc(null)}
                                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-medium hover:bg-gray-200"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Documents
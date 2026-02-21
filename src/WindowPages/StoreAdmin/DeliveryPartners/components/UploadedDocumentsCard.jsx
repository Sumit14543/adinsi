import React, { useState } from 'react'
import { CalenderIcon, CheckCircleIcon, CycleIcon, DownloadIcon, FileIcon } from '../../../../assets/SvgIcons/SvgIcons'
import { BanknoteIcon, EyeIcon } from 'lucide-react'
import { BsBank } from 'react-icons/bs'
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton'
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';
import { toast, Toaster } from 'sonner'
const UploadedDocumentsCard = () => {
    const [isDocumnet, setIsDocument] = useState(false);
    const [selectedDoc, setSelectedDoc] = useState('')

    const handleView = (doc) => {
        setIsDocument(true)
        console.log('view button clicked')
        setSelectedDoc(doc)
    }

    const handleDownload = (doc) => {
        console.log('Download button clicked')
        toast.success(`${doc?.name} Docunload successfully`)
    }

    const documents = [
        {
            id: 1,
            name: 'Aadhar Card',
            id_no: '1234-5678-9012',
            uploaded_date: '10 Feb 2026',
            expire: '14 Mar 2030',
            image_url: 'https://images.moneycontrol.com/static-mcnews/2025/04/20250404112835_Aadhaar-card-generated-using-AI.png'
        },
        {
            id: 2,
            name: 'Driving License',
            id_no: 'KA-20-20210012345',
            uploaded_date: '10 Feb 2026',
            expire: '14 Mar 2030',
            image_url: 'https://www.autobest.co.in/uploads/blog/371435472854.jpeg'
        },
        {
            id: 3,
            name: 'Vehicle RC',
            id_no: 'KA-20-AB-5678',
            uploaded_date: '10 Feb 2026',
            expire: '14 Mar 2030',
            image_url: 'https://5.imimg.com/data5/SELLER/Default/2021/7/IR/DS/GD/77664500/vehicle-rc-services-500x500.JPG'
        },
        {
            id: 4,
            name: 'PAN Card',
            id_no: '1ABCDE1234F',
            uploaded_date: '10 Feb 2026',
            expire: '14 Mar 2030',
            image_url: 'https://img.indiafilings.com/guides/feature_image/Know-your-PAN-Details.webp'
        },
    ];
    return (
        <div className='bg-light border-2 border-bordrColor rounded-2xl p-6'>


            {/* header  */}
            <div className='flex items-center justify-between'>
                <h1>Uploaded Documents (4/4) </h1>
                <button className='flex gap-2 transition-all duration-300 ease-in-out hover:bg-green  hover:text-light items-center border border-bordrColor rounded-2xl px-5 py-2'>
                    <DownloadIcon stroke={'currentColor'} />
                    <h1 className='font-normal text-sm text-dark leading-5 hover:text-light'>Download All Documents</h1>
                </button>
            </div>

            {/* items  */}
            {
                documents.map((item, index) => (
                    <div key={index} className='flex items-center justify-between border border-bordrColor rounded-2xl px-4 py-3 mt-4'>
                        <div className=' flex gap-3 items-center'>
                            <div className='w-12 h-12 bg-[#d0e1f7] flex justify-center items-center rounded-xl '>
                                <FileIcon width={24} height={24} stroke={'#155DFC'} />

                            </div>
                            <div>
                                <h1 className='font-normal text-dark text-[16px] leading-6'>{item?.name}</h1>
                                <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.id_no}</h1>
                                <div className='flex items-center gap-2'>
                                    <CalenderIcon />
                                    <p className='font-normal text-[12px] text-[#6A7282] leading-4'>Uploaded: {item?.uploaded_date} • Expires: {item?.expire}</p>
                                </div>
                            </div>


                        </div>
                        <div className='flex items-center gap-3'>
                            <div className='flex items-center bg-[#DCFCE7] gap-2 px-4 py-2 rounded-full'>
                                <CheckCircleIcon width={15} height={15} stroke={'#008236'} />
                                <h1 className={'text-[#008236] font-normal text-[12px] leading-4'}>Uploaded</h1>
                            </div>
                            <div onClick={() => handleView(item)} className='flex items-center bg-light border border-bordrColor gap-2 px-4 py-2 rounded-lg hover:bg-gray-100'>
                                <EyeIcon width={16} height={16} stroke={'#000'} />
                                <h1 className={'text-dark font-normal text-sm leading-5'}>View</h1>
                            </div>
                            <div onClick={() => handleDownload(item)} className='flex items-center bg-light border border-bordrColor gap-2 px-4 py-2 rounded-lg  hover:bg-gray-100'>
                                <DownloadIcon width={16} height={16} stroke={'#000'} />
                                <h1 className={'text-dark font-normal text-sm leading-5'}>Download</h1>
                            </div>

                        </div>
                    </div>

                ))
            }



            <Dialog
                isOpen={isDocumnet}
                title={selectedDoc.name}
                size={'md'}
                onClose={() => {
                    setIsDocument(false)
                }}
                footer={
                    <div className='flex gap-3'>

                        <div onClick={() => handleDownload(selectedDoc)} className='flex items-center bg-light border border-bordrColor gap-2 px-4 py-2 rounded-lg  hover:bg-gray-100'>
                            <DownloadIcon width={16} height={16} stroke={'#000'} />
                            <h1 className={'text-dark font-normal text-sm leading-5'}>Download</h1>
                        </div>
                        <div  className='flex items-center bg-light border border-bordrColor gap-2 px-4 py-2 rounded-lg hover:bg-gray-100'>
                            <EyeIcon width={16} height={16} stroke={'#000'} />
                            <h1 className={'text-dark font-normal text-sm leading-5'}>Open Full Screen</h1>
                        </div>

                    </div>
                }
            >
                <div>
                    <h1 className='font-normal text-sm text-[#717182] leading-5'>Document Number: {selectedDoc?.id_no}</h1>
                    <div className='bg-gray-300 w-full h-[300px] rounded-2xl mt-3 overflow-hidden'>
                        {
                            selectedDoc?.image_url ? (
                                <img
                                    className='w-full h-full object-cover'
                                    src={selectedDoc?.image_url}
                                    alt='Document image'
                                />

                            ) : (
                                <div className='flex justify-center items-center h-100 '>
                                    <FileIcon width={65} height={65} stroke={'#99A1AF'} />
                                </div>


                            )
                        }

                    </div>

                </div>
            </Dialog>
        </div>
    )
}

export default UploadedDocumentsCard
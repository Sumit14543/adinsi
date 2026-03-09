import React from 'react'
import Card from './Card'
import { CheckCircleIcon, FileIcon } from '../../../../assets/SvgIcons/SvgIcons'
import { EyeIcon } from 'lucide-react'
import { toast } from 'sonner'

const Documents = () => {

    const document = [
        "Aadhar", "Licence", "RC", "Pen"
    ]

    const handleView = (doc)=>{
        toast.success(`${doc} open `)
    }
    return (
        <Card title={'Documents'}>
            <div className='flex flex-col gap-3 mt-5'>
                {document.map((item, index) => (
                    <div key={index} className='flex justify-between items-center border border-bordrColor px-3 py-2 rounded-lg'>
                        <div className='flex  gap-3 items-center'>

                            <div className='w-12 h-12 rounded-[10px] flex justify-center items-center bg-[#DBEAFE]'>
                                <FileIcon width={20} height={20} stroke={'#155DFC'} />
                            </div>
                            <div className='flex flex-col gap-1'>
                                <h1 className='font-normal text-sm text-dark leading-5'>{item}</h1>
                                <div className='text-[#008236] text-[12px] flex items-center gap-2 bg-[#DCFCE7] px-4 py-1 rounded-full'>
                                    <CheckCircleIcon width={12} height={12} stroke={'#008236'} />
                                    <p>Verified</p>
                                </div>
                            </div>
                        </div>
                        <button onClick={()=>handleView(item)} className='flex  items-center gap-2 border border-bordrColor px-3 py-2 rounded-lg'>
                            <EyeIcon width={16} height={16} />
                            <p className='font-normal text-sm leading-5 text-dark'>View</p>

                        </button>
                    </div>

                ))}

            </div>

        </Card>
    )
}

export default Documents
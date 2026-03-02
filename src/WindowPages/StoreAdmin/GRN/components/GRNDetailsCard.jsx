import React, { useState } from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { DusterbeenIcon, KeyBoardIcon, PlusIcon, ScannerIcon } from '../../../../assets/SvgIcons/SvgIcons'
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton'
import { toast } from 'sonner'

const GRNDetailsCard = () => {
    const [selectedPO, setSelectedPO] = useState('')
    const [receivedBy, setReceivedBy] = useState('')
    const [invoiceNumber, setInvoiceNumber] = useState('')
    const [vehicleNumber, setVehicleNumber] = useState('')
    const [notes, setNotes] = useState('')

    const handleCreateGRN = () => {
        if (!selectedPO) {
            toast.error('Please select a Purchase Order')
            return
        }
        if (!receivedBy) {
            toast.error('Please enter Received By name')
            return
        }
        toast.success('GRN created successfully!')
    }

    return (
        <div className="space-y-4">
            {/* Quick Scan Card */}
            <Card className="border-2 p-4">
                <div className='flex items-center gap-3'>
                    <ScannerIcon />
                    <h1 className="text-lg font-semibold">Quick Scan</h1>
                </div>
                <div className='mt-8 flex items-center gap-3'>
                    <HeaderButton
                        title={'Start Scan'}
                        icon={<ScannerIcon width={16} height={16} stroke={'#000'} />}
                        className={'bg-white rounded-xl border-bordrColor px-4 border-2'}
                        titleClass={'text-dark font-normal text-sm leading-5'}
                        hoverClass='hover:bg-gray-100'
                        onClick={() => toast.info("Start Scan")}
                    />
                    <HeaderButton
                        title={'Manual Entry'}
                        icon={<KeyBoardIcon width={16} height={16} stroke={'#000'} />}
                        className={'bg-white rounded-xl border-bordrColor px-4 border-2'}
                        titleClass={'text-dark font-normal text-sm leading-5'}
                        hoverClass='hover:bg-gray-100'
                        onClick={() => toast.info("Manual Entry")}
                    />
                </div>
            </Card>

            {/* GRN Details Card */}
            <Card title={'GRN Details'} className="p-6">
                <div className="space-y-4 mt-4">
                    {/* First Row - Purchase Order and Received By */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="flex items-center gap-1 text-sm font-medium text-gray-700">
                                Purchase Order <span className="text-red-500">*</span>
                            </label>
                            <select
                                value={selectedPO}
                                onChange={(e) => setSelectedPO(e.target.value)}
                                className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none transition-colors"
                            >
                                <option value="">Select PO</option>
                                <option value="PO-001">PO-001 - Supplier A</option>
                                <option value="PO-002">PO-002 - Supplier B</option>
                                <option value="PO-003">PO-003 - Supplier C</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center gap-1 text-sm font-medium text-gray-700">
                                Received By <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={receivedBy}
                                onChange={(e) => setReceivedBy(e.target.value)}
                                placeholder="Enter received by name"
                                className="w-full p-3 border-2  bg-[#F3F3F5] focus:bg-white  focus:border-bordrColor border-white rounded-xl focus:outline-none "
                            />
                        </div>
                    </div>

                    {/* Second Row - Invoice Number and Vehicle Number */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="flex items-center gap-1 text-sm font-medium text-gray-700">
                                Invoice Number
                            </label>
                            <input
                                type="text"
                                value={invoiceNumber}
                                onChange={(e) => setInvoiceNumber(e.target.value)}
                                placeholder="Supplier invoice number"
                                className="w-full p-3 border-2  bg-[#F3F3F5] focus:bg-white  focus:border-bordrColor border-white rounded-xl focus:outline-none "

                            />
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center gap-1 text-sm font-medium text-gray-700">
                                Vehicle Number
                            </label>
                            <input
                                type="text"
                                value={vehicleNumber}
                                onChange={(e) => setVehicleNumber(e.target.value)}
                                placeholder="Enter vehicle number"
                                className="w-full p-3 border-2  bg-[#F3F3F5] focus:bg-white  focus:border-bordrColor border-white rounded-xl focus:outline-none "

                            />
                        </div>
                    </div>

                    {/* Third Row - Notes (Full Width) */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-1 text-sm font-medium text-gray-700">
                            Notes
                        </label>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Any additional notes about the delivery"
                            rows="3"
                            className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none transition-colors resize-none"
                        />
                    </div>

                    {/* Action Buttons */}

                </div>
            </Card>


            {/* ⚠️ Required to create GRN:  */}
            <div className='bg-[#FFFBEB] border-2 border-[#FEE685] rounded-xl p-5'>
                <h1 className='text-[#973C00] font-normal text-sm leading-5'>⚠️ Required to create GRN:</h1>
                <div className='ml-5 mt-2'>
                    <div className='flex items-center gap-3'>
                        <div className='bg-[#BB4D00] w-2 h-2 rounded-full' />
                        <p className='text-[#BB4D00] font-normal text-sm leading-5'>Select a Purchase Order</p>
                    </div>
                    <div className='flex items-center gap-3'>
                        <div className='bg-[#BB4D00] w-2 h-2 rounded-full' />
                        <p className='text-[#BB4D00] font-normal text-sm leading-5'>Enter Received By name</p>
                    </div>
                </div>

            </div>


            {/* button  */}
            <div className="flex items-center  gap-3 pt-0  border-gray-200">
                <button
                    onClick={() => {
                        setSelectedPO('')
                        setReceivedBy('')
                        setInvoiceNumber('')
                        setVehicleNumber('')
                        setNotes('')
                        toast.info('Form cleared')
                    }}
                    className="px-6 py-3 text-sm w-full font-medium text-gray-700 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    Cancel
                </button>
                <button
                    onClick={handleCreateGRN}
                    className="px-6 py-3 text-sm w-full font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                >
                    Create GRN
                </button>
            </div>
        </div>
    )
}

export default GRNDetailsCard
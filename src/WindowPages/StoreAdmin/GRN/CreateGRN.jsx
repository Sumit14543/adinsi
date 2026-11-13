import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import Card from '../DeliveryPartners/components/Card'
import { toast } from 'sonner'
import { CalenderIcon, CheckCircleIcon, CubeIcon, FileIcon, KeyBoardIcon, ScannerIcon, SuppliersIcon } from '../../../assets/SvgIcons/SvgIcons'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import DataTable from '../../../components/DeshBoardComponents/DataTable'

const CreateGRN = () => {
  const navigate = useNavigate()
  const [selectedPO, setSelectedPO] = useState('')
  const [receivedBy, setReceivedBy] = useState('')
  const [invoiceNumber, setInvoiceNumber] = useState('')
  const [vehicleNumber, setVehicleNumber] = useState('')
  const [notes, setNotes] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Table data matching the image
  const [itemsData, setItemsData] = useState([
    { id: 1, product: 'Tomatoes', unit: 'kg', ordered: 50, received: 50, damaged: 0, batchNo: 'BTH-TOM-001', mfgDate: '2026-02-10', expiry: '2026-02-28' },
    { id: 2, product: 'Onions', unit: 'kg', ordered: 30, received: 30, damaged: 0, batchNo: 'BTH-ONI-002', mfgDate: '2026-02-09', expiry: '2026-03-05' },
    { id: 3, product: 'Potatoes', unit: 'kg', ordered: 45, received: 45, damaged: 0, batchNo: 'BTH-POT-003', mfgDate: '2026-02-08', expiry: '2026-03-15' },
    { id: 4, product: 'Cauliflower', unit: 'kg', ordered: 15, received: 15, damaged: 0, batchNo: 'BTH-CAU-004', mfgDate: '2026-02-11', expiry: '2026-02-24' },
    { id: 5, product: 'Cabbage', unit: 'kg', ordered: 10, received: 10, damaged: 0, batchNo: 'BTH-CAB-005', mfgDate: '2026-02-10', expiry: '2026-02-25' },
    { id: 6, product: 'Carrots', unit: 'kg', ordered: 20, received: 20, damaged: 0, batchNo: 'BTH-CAR-006', mfgDate: '2026-02-12', expiry: '2026-03-02' },
    { id: 7, product: 'Capsicum', unit: 'kg', ordered: 12, received: 12, damaged: 0, batchNo: 'BTH-CAP-007', mfgDate: '2026-02-11', expiry: '2026-02-26' },
    { id: 8, product: 'Broccoli', unit: 'kg', ordered: 8, received: 8, damaged: 0, batchNo: 'BTH-BRO-008', mfgDate: '2026-02-12', expiry: '2026-02-27' },
  ]);

  const itemsColumns = [
    {
      header: 'PRODUCT',
      accessor: 'product',
      minWidth: '130px',
      headerClassName: 'pl-4',
      cellClassName: 'pl-4',
      render: (row) => (
        <div>
          <div className="font-medium text-gray-900">{row.product}</div>
          <div className="text-sm text-gray-500">{row.unit}</div>
        </div>
      ),
    },
    {
      header: 'ORDERED',
      accessor: 'ordered',
      minWidth: '10px',
      headerClassName: 'text-center flex justify-center',
      cellClassName: 'text-center',
      render: (row) => <span className="font-medium text-gray-900">{row.ordered}</span>,
    },
    {
      header: 'RECEIVED *',
      accessor: 'received',
      minWidth: '150px',
      headerClassName: 'text-center flex justify-center',
      cellClassName: 'text-center',
      render: (row) => (
        <input
          type="number"
          defaultValue={row.received}
          min="0"
          max={row.ordered}
          disabled={isLoading}
          className={`w-16 p-1 border border-white focus:bg-white focus:border-gray-300 bg-[#f3f3f5] rounded-md focus:outline-none text-left ${isLoading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          onChange={(e) => console.log('Update received:', row.product, e.target.value)}
        />
      ),
    },
    {
      header: 'DAMAGED',
      accessor: 'damaged',
      minWidth: '100px',
      headerClassName: 'text-center flex justify-center',
      cellClassName: 'text-center',
      render: (row) => (
        <input
          type="number"
          defaultValue={row.damaged}
          min="0"
          disabled={isLoading}
          className={`w-16 p-1 border border-white focus:bg-white focus:border-gray-300 bg-[#f3f3f5] rounded-md focus:outline-none text-left ${isLoading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          onChange={(e) => console.log('Update damaged:', row.product, e.target.value)}
        />
      ),
    },
    {
      header: 'BATCH NO.',
      accessor: 'batchNo',
      minWidth: '120px',
      headerClassName: 'text-center flex justify-center',
      cellClassName: 'text-center',
      render: (row) => (
        <input
          type="text"
          defaultValue={row.batchNo}
          placeholder="BTH-XXX"
          disabled={isLoading}
          className={`w-25 p-1 border border-white focus:bg-white focus:border-gray-300 bg-[#f3f3f5] rounded-md focus:outline-none text-left ${isLoading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          onChange={(e) => console.log('Update batch:', row.product, e.target.value)}
        />
      ),
    },
    {
      header: 'MFG DATE',
      accessor: 'mfgDate',
      minWidth: '120px',
      headerClassName: 'text-center flex justify-center',
      cellClassName: 'text-center',
      render: (row, idx) => (
        <input
          type="date"
          defaultValue={row.mfgDate}
          disabled={isLoading}
          className={`w-32 p-1 border border-white focus:bg-white focus:border-gray-300 bg-[#f3f3f5] rounded-md focus:outline-none text-left ${isLoading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          onChange={(e) => {
            const val = e.target.value;
            setItemsData(prev => prev.map((item, i) => i === idx ? { ...item, mfgDate: val } : item));
          }}
        />
      ),
    },
    {
      header: 'EXPIRY DATE',
      accessor: 'expiry',
      minWidth: '120px',
      headerClassName: 'text-center flex justify-center',
      cellClassName: 'text-center',
      render: (row, idx) => (
        <input
          type="date"
          defaultValue={row.expiry}
          disabled={isLoading}
          className={`w-32 p-1 border border-white focus:bg-white focus:border-gray-300 bg-[#f3f3f5] rounded-md focus:outline-none text-left ${isLoading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          onChange={(e) => {
            const val = e.target.value;
            setItemsData(prev => prev.map((item, i) => i === idx ? { ...item, expiry: val } : item));
          }}
        />
      ),
    },
  ];

  const handleCreateGRN = () => {
    if (!selectedPO) {
      toast.error('Please select a Purchase Order')
      return
    }
    if (!receivedBy) {
      toast.error('Please enter Received By name')
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      toast.success('GRN created successfully!')
      navigate(-1) // Navigate back to previous page
    }, 3000)
  }

  const PurchaseOrderSummary = [
    {
      title: 'SO Number',
      value: "SO001",
      icon: <FileIcon width={20} height={20} stroke={'#99A1AF'} />
    },
    {
      title: 'Supplier',
      value: "Fresh Farms Pvt Ltd",
      icon: <SuppliersIcon width={20} height={20} stroke={'#99A1AF'} />
    }, {
      title: 'SO Date',
      value: "10 Feb 2026",
      icon: <CalenderIcon width={20} height={20} stroke={'#99A1AF'} />
    }, {
      title: 'Total Items',
      value: "8",
      icon: <CubeIcon width={20} height={20} stroke={'#99A1AF'} />
    },
    {
      title: 'Status',
      value: "Approved",
      icon: <CheckCircleIcon width={20} height={20} stroke={'#99A1AF'} />
    },
  ];

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      {/* Header  */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-4'>
          <BackButton fallbackPath='/dashboard/grn' />
          <div className='flex items-center gap-3'>
            <Title title={'Create Goods Receipt Note'}
              des={'Receive inventory from approved purchase orders'}
            />
          </div>
        </div>
      </div>

      {/* body  */}
      <div className='grid grid-cols-[2fr_0.9fr] gap-3'>
        {/* left   */}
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
                disabled={isLoading}
              />
              <HeaderButton
                title={'Manual Entry'}
                icon={<KeyBoardIcon width={16} height={16} stroke={'#000'} />}
                className={'bg-white rounded-xl border-bordrColor px-4 border-2'}
                titleClass={'text-dark font-normal text-sm leading-5'}
                hoverClass='hover:bg-gray-100'
                onClick={() => toast.info("Manual Entry")}
                disabled={isLoading}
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
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-0 focus:border-gray-300 transition-colors bg-white disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isLoading}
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
                    className="w-full p-3 bg-[#F3F3F5] focus:bg-white border-2 border-white rounded-xl focus:outline-none focus:ring-0 focus:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isLoading}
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
                    className="w-full p-3 bg-[#F3F3F5] focus:bg-white border-2 border-white rounded-xl focus:outline-none focus:ring-0 focus:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isLoading}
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
                    className="w-full p-3 bg-[#F3F3F5] focus:bg-white border-2 border-white rounded-xl focus:outline-none focus:ring-0 focus:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isLoading}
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
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-0 focus:border-gray-300 transition-colors resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isLoading}
                />
              </div>
            </div>
          </Card>

          {/* Table - Only show when PO is selected */}
          {selectedPO && (
            <Card className="p-4 border-2">
              <div className='flex items-center gap-3 mb-4'>
                <CubeIcon width={20} height={20} stroke={'#000'} />
                <h1 className="text-lg font-semibold">Items to Receive (8)</h1>
              </div>
              <DataTable
                data={itemsData}
                columns={itemsColumns}
                showPagination={false}
                maxHeight="400px"
                hideScrollBar={false}
                emptyMessage="No items to display"
              />
              <div className="mt-4 text-sm text-[#193CB8] bg-[#e7effe] p-3 rounded-lg border-2 border-[#BEDBFF]">
                <span>🔔 Enter the actual quantities received for each item. "Received" field defaults to the ordered quantity.</span>
              </div>
            </Card>
          )}

          {/* ⚠️ Required to create GRN:  */}
          {(!selectedPO || !receivedBy) && (
            <div className='bg-[#FFFBEB] border-2 border-[#FEE685] rounded-xl p-5'>
              <h1 className='text-[#973C00] font-normal text-sm leading-5'>⚠️ Required to create GRN:</h1>
              <div className='ml-5 mt-2'>
                {!selectedPO && (
                  <div className='flex items-center gap-3'>
                    <div className='bg-[#BB4D00] w-2 h-2 rounded-full' />
                    <p className='text-[#BB4D00] font-normal text-sm leading-5'>Select a Purchase Order</p>
                  </div>
                )}
                {!receivedBy && (
                  <div className='flex items-center gap-3'>
                    <div className='bg-[#BB4D00] w-2 h-2 rounded-full' />
                    <p className='text-[#BB4D00] font-normal text-sm leading-5'>Enter Received By name</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* button  */}
          <div className="flex items-center gap-3 pt-0 border-gray-200">
            <button
              onClick={() => {
                setSelectedPO('')
                setReceivedBy('')
                setInvoiceNumber('')
                setVehicleNumber('')
                setNotes('')
                toast.info('Form cleared')
              }}
              className="px-6 py-3 text-sm w-full font-medium text-gray-700 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              onClick={handleCreateGRN}
              disabled={!receivedBy || isLoading}
              className={`px-6 py-3 text-sm w-full font-medium text-white rounded-lg transition-colors flex items-center justify-center gap-2 ${!receivedBy || isLoading
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700'
                }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Creating...</span>
                </>
              ) : (
                'Create GRN'
              )}
            </button>
          </div>
        </div>

        {/* Right  */}
        <div>
          <Card title={selectedPO && 'Purchase Order Summary'} className={'border-2 p-4'}>
            {selectedPO ? (
              <div className='mt-4'>
                {PurchaseOrderSummary.map((item, index) => (
                  <div key={index}>
                    <div className='flex gap-3 py-2'>
                      {item?.icon}
                      <div>
                        <p className='font-normal text-sm text-[#4A5565] leading-5'>{item?.title}</p>
                        <p className='font-normal text-sm text-dark leading-6'>{item?.value}</p>
                      </div>
                    </div>
                    {index < PurchaseOrderSummary.length - 1 && (
                      <div className='border-t-2 border-bordrColor py-1' />
                    )}
                  </div>
                ))}
                <div className='bg-[#F0FDF4] border-2 border-[#B9F8CF] px-5 py-5 gap-0 flex rounded-xl flex-col mt-4'>
                  <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Total Amount</h1>
                  <h1 className='font-bold text-2xl text-[#008236] leading-8'>₹6,596</h1>
                </div>
              </div>
            ) : (
              <div className='flex items-center flex-col w-full pt-6'>
                <div className='bg-[#F3F4F6] w-16 h-16 rounded-full flex justify-center items-center'>
                  <FileIcon width={32} height={32} stroke={'#99A1AF'} />
                </div>
                <span className='font-normal text-[16px] text-[#6A7282] leading-6 mt-6'>No PO Selected</span>
                <p className='font-normal text-sm text-[#99A1AF] leading-5 mt-4'>Select a purchase order to see details</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}

export default CreateGRN
import React, { useState, useRef, useEffect } from 'react'
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton'
import { BackRoundIcon, CubeWithCheckIcon, DoubleCheckIcon, SelectBoxIcon, TagIcon, WeightIcon, CheckCircleIcon, PrinterIcon, BoxIcon, ScannerIcon, IIcon, UserIcon, PhoneIcon, LocationIcon, TruckIcon, StoreIcon } from '../../../../assets/SvgIcons/SvgIcons'
import Card from '../../DeliveryPartners/components/Card';
import { Check, CheckCircle } from 'lucide-react';
import NextButton from '../../../../components/DeshBoardComponents/common/NextButton';
import { toast } from 'sonner';
import { BiCheckCircle } from 'react-icons/bi';

const stepSlugMap = {
    'verify-items': 'Verify Items',
    'select-box': 'Select Box',
    'weight-notes': 'Weight & Notes',
    'print-label': 'Print Label',
    'seal-done': 'Seal & Done'
};

const reverseStepSlugMap = {
    'Verify Items': 'verify-items',
    'Select Box': 'select-box',
    'Weight & Notes': 'weight-notes',
    'Print Label': 'print-label',
    'Seal & Done': 'seal-done'
};

const StatusScreen = ({ onClick, order }) => {
    const [status, setStatus] = useState(() => {
        try {
            const params = new URLSearchParams(window.location.search);
            const stepFromUrl = (params.get('step') || '').toLowerCase().trim();
            if (stepSlugMap[stepFromUrl]) {
                return stepSlugMap[stepFromUrl];
            }
            const savedStep = sessionStorage.getItem('packing_station_step');
            if (savedStep && ['Verify Items', 'Select Box', 'Weight & Notes', 'Print Label', 'Seal & Done'].includes(savedStep)) {
                return savedStep;
            }
        } catch (e) {}
        return 'Verify Items';
    });

    useEffect(() => {
        try {
            sessionStorage.setItem('packing_station_step', status);
            const url = new URL(window.location.href);
            const slug = reverseStepSlugMap[status] || 'verify-items';
            url.searchParams.set('step', slug);
            window.history.replaceState(window.history.state, '', url.pathname + url.search);
        } catch (e) {}
    }, [status]);
    const [verifiedItems, setVerifiedItems] = useState([]);
    const [selectedBox, setSelectedBox] = useState(null);
    const [packageWeight, setPackageWeight] = useState('1.5');
    const [packingNotes, setPackingNotes] = useState('Call before delivery');
    const [numberOfBoxes, setNumberOfBoxes] = useState(1);
    const [isFragile, setIsFragile] = useState(false);
    const [selectedOption, SetselectedOption] = useState('Print Label');
    const [checklist, setChecklist] = useState({
        itemsVerified: false,
        boxSelected: false,
        labelPrinted: false,
        weightRecorded: false
    });

    const printRef = useRef();

    const orderItems = [
        { product: 'Fresh Carrots 500g', sku: 'VEG-CAR-001', qty: 2, location: 'A-02-01', status: 'Pending' },
        { product: 'Capsicum (Green)', sku: 'VEG-CAP-001', qty: 1, location: 'A-02-03', status: 'Pending' },
        { product: 'Cucumber 500g', sku: 'VEG-CUC-001', qty: 2, location: 'A-03-01', status: 'Pending' },
        { product: 'Amul Paneer 200g', sku: 'DAI-PNR-001', qty: 2, location: 'C-04-02', status: 'Pending' }
    ];

    const storeInfo = {
        name: order?.storeName || 'Indiranagar Central Store',
        code: order?.storeCode || 'STR-BLR-01',
        phone: order?.storePhone || '+91 98765 43210',
        address: order?.storeAddress || '100ft Road, Indiranagar, Bangalore - 560038'
    };

    const handleVerifyItem = (sku) => {
        if (!verifiedItems.includes(sku)) {
            setVerifiedItems([...verifiedItems, sku]);
        }
    };

    const handleSelectBox = (boxType) => {
        setSelectedBox(boxType);
        setChecklist({ ...checklist, boxSelected: true });
    };

    const handleNextStep = () => {
        const steps = ['Verify Items', 'Select Box', 'Weight & Notes', 'Print Label', 'Seal & Done'];
        const currentIndex = steps.indexOf(status);
        if (currentIndex < steps.length - 1) {
            setStatus(steps[currentIndex + 1]);
        }
    };

    const handlePreviousStep = () => {
        const steps = ['Verify Items', 'Select Box', 'Weight & Notes', 'Print Label', 'Seal & Done'];
        const currentIndex = steps.indexOf(status);
        if (currentIndex > 0) {
            setStatus(steps[currentIndex - 1]);
        }
    };

    const handleSealAndDone = () => {
        // Handle final sealing logic here
        toast.success("Product ready to dispatch");
        onClick()
        console.log('Order sealed and ready for dispatch');
        // You might want to navigate back or show success message
    };

    const BoxVarients = [
        {
            label: '📦',
            boxsize: 'Small Box',
            weightcarry: "Up to 2 kg / 5 items"

        },
        {
            label: '📫',
            boxsize: 'Medium Box',
            weightcarry: "Up to 5 kg / 10 items"

        },
        {
            label: '🗃️',
            boxsize: 'Large Box',
            weightcarry: "Up to 10 kg / 20 items"

        },
        {
            label: '🛍️',
            boxsize: 'Carry Bag',
            weightcarry: "Light items only"

        },
    ]

    const finalCheclist = [
        {
            label: "All 4 items verified and packed"
        },
        {
            label: "Box: Small Box ×1"
        },
        {
            label: "Shipping label printed and affixed"
        },
        {
            label: "Weight recorded: 1.5 kg"
        },
        {
            label: "Standard packaging"
        },
    ]

    const handlePrintLabel = () => {
        const printContents = printRef.current.innerHTML;
        const printWindow = window.open('', '', 'width=800,height=600');

        printWindow.document.write(`
        <html>
            <head>
                <title>Print Label</title>
                <style>
                    body {
                        font-family: monospace;
                        padding: 20px;
                    }
                    .border-dark {
                        border: 2px solid black;
                    }
                </style>
            </head>
            <body>
                ${printContents}
            </body>
        </html>
    `);

        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        printWindow.close();
    };

    const getState = (state) => {
        switch (state) {
            case 'Verify Items':
                return (
                    <div className='grid grid-cols-[2fr_1fr] gap-4'>
                        <Card className="p-6">
                            <div className='flex items-center  gap-3 mb-4'>
                                <DoubleCheckIcon width={20} height={20} stroke={'#B84F0A'} />
                                <h2 className="font-inter font-medium text-lg text-dark ">Verify All Items</h2>
                            </div>
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr className='bg-[#F6F5F466] border-t border-b border-bordrColor'>
                                        <th className="text-left p-3 text-sm font-medium text-[#7E6F67]"><Check className='w-5 h-5 text-[#7E6F67]  ml-2' /></th>
                                        <th className="text-left p-3 text-sm font-medium text-[#7E6F67]">Product</th>
                                        <th className="text-left p-3 text-sm font-medium text-[#7E6F67]">SKU</th>
                                        <th className="text-left p-3 text-sm font-medium text-[#7E6F67]">Qty</th>
                                        <th className="text-left p-3 text-sm font-medium text-[#7E6F67]">Location</th>
                                        <th className="text-left p-3 text-sm font-medium text-[#7E6F67]">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orderItems.map((item, index) => (
                                        <tr key={index} className="border-b border-bordrColor">
                                            <td className="p-3">
                                                <button
                                                    onClick={() => handleVerifyItem(item.sku)}
                                                    disabled={verifiedItems.includes(item.sku)}
                                                    className={`w-7 h-7 flex items-center justify-center border-2  rounded-full ${verifiedItems.includes(item.sku) ? 'bg-green-400 border-white cursor-not-allowed' : 'bg-white border-gray-400'}`}>
                                                    <Check className='w-4 h-4 text-white' />
                                                </button>
                                            </td>

                                            <td className="p-3 font-inter font-medium text-sm text-dark">{item.product}</td>
                                            <td className="p-3 font-normal font-space-mono text-sm text-[#7E6F67]">{item.sku}</td>
                                            <td className="p-3 font-inter font-bold text-xs"><div className='border-2 rounded-full flex items-center py-1 justify-center border-bordrColor '>x{item.qty}</div></td>
                                            <td className="p-3 font-space-mono font-bold text font-700 text-xs "><span className='border-2 rounded-full flex items-center justify-center border-bordrColor py-1'>{item.location}</span></td>
                                            <td className="p-3">
                                                {verifiedItems.includes(item.sku) ? (
                                                    <span className="text-green-600 font-inter font-500 text-xs leading-4 border rounded-full px-2 py-1 border-green-600 bg-green-50">Verified</span>
                                                ) : (
                                                    <span className="text-[#7E6F67] font-inter font-500 text-xs leading-4 border rounded-full px-2 py-1 border-[#E9E6E2]">Pending</span>
                                                )}
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                        </Card>
                        <div className=' flex flex-col gap-4'>


                            <Card className={'flex flex-col gap-3 px-10 py-7'}>
                                <div className='flex items-center gap-3 border-b p-3 border-bordrColor'>
                                    <ScannerIcon stroke={'#B84F0A'} />
                                    <p className='font-inter font-medium font-500 text-sm leading-5 text-dark'>Scan to Verify</p>
                                </div>
                                <div className='border p-4 border-bordrColor rounded-2xl'>
                                    <p className='font-space-mono text-sm text-[#7E6F67] font-normal '>Scan SKU / batch...</p>
                                </div>
                                <button className='border w-full p-4 border-bordrColor rounded-2xl'>
                                    <p className='font-inter text-[16px] text-dark font-medium '>Verify Item</p>
                                </button>

                            </Card>

                            <Card className="flex flex-col  px-7 py-8">
                                {/* Progress bar section */}
                                <div className='mb-4 '>
                                    <div className='flex items-center justify-between mb-2'>
                                        <p className='font-inter font-normal text-sm text-[#7E6F67]'>Items verified</p>
                                        <p className='font-inter font-semibold text-sm text-[#1F2937]'>{verifiedItems.length} / {orderItems.length}</p>
                                    </div>

                                    {/* Progress Bar */}
                                    <div className='w-full h-2 bg-gray-200 rounded-full overflow-hidden'>
                                        <div
                                            className='h-full bg-green-600 transition-all duration-300 ease-in-out'
                                            style={{ width: `${(verifiedItems.length / orderItems.length) * 100}%` }}
                                        />
                                    </div>


                                </div>



                                {/* Call before delivery notice */}
                                <div className='flex items-center gap-3 px-5 py-4 border-2 bg-[#FFFBEB] border-[#fde68a] rounded-xl'>
                                    <IIcon width={16} height={16} stroke={'#D97706'} />
                                    <p className='font-inter font-normal text-xs text-[#B45309] leading-4'>Call before delivery</p>
                                </div>
                            </Card>

                            <NextButton title={'Next: Select Box'}
                                className={`bg-[#00A63E] py-3 rounded-2xl ${verifiedItems.length !== orderItems.length && 'opacity-50'} `}
                                hoverClass={verifiedItems.length === orderItems.length ? 'hover:bg-green-700' : ''}
                                disabled={verifiedItems.length !== orderItems.length}
                                onClick={handleNextStep}

                            />
                            <p className='font-inter font-nnormal text-xs text-[#7E6F67] text-center'>Verify all items to continue</p>

                        </div>
                    </div>
                );

            case 'Select Box':
                return (
                    <div>
                        <div className='flex items-center gap-3 mb-4'>
                            <SelectBoxIcon width={20} height={20} stroke={'#00A63E'} />
                            <h2 className="font-inter font-medium text-[16px] text-dark leading-6">Select Packaging Type</h2>
                        </div>
                        <div className='grid grid-cols-[2fr_1fr] gap-4'>
                            <div>


                                {/* choose box  */}
                                <div className='grid grid-cols-1 sm:grid-cols-2 mb-4 gap-2'>
                                    {
                                        BoxVarients.map((item, index) => (

                                            <button
                                                onClick={() => handleSelectBox(item.boxsize)}
                                                className={` border-2 rounded-2xl flex flex-col justify-center items-start px-5 py-4 ${selectedBox === item.boxsize ?
                                                    'bg-green-50 border-green-400'
                                                    : 'bg-white border-bordrColor'
                                                    } `}>
                                                <h1 className='font-normal text-[30px] leading-9'>{item.label}</h1>
                                                <p className='text-dark text-[16px] font-medium'>{item.boxsize}</p>
                                                <p className='font-inter font-normal text-xs text-[#7E6F67]'>{item.weightcarry}</p>


                                            </button>
                                        ))
                                    }

                                </div>

                                <Card className={'flex items-center justify-between'}>
                                    <div className="mb-4 flex items-center gap-3">
                                        <p className="text-sm font-medium text-dark">Number of boxes:</p>
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => setNumberOfBoxes(Math.max(0, numberOfBoxes - 1))}
                                                className="w-8 h-8 border-2 border-bordrColor rounded-md hover:bg-gray-100"
                                            >
                                                -
                                            </button>
                                            <span className="text-lg font-medium">{numberOfBoxes}</span>
                                            <button
                                                onClick={() => setNumberOfBoxes(numberOfBoxes + 1)}
                                                className="w-8 h-8 border-2 border-bordrColor rounded-md hover:bg-gray-100"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                    <div className="">
                                        <label className="flex items-center gap-3 cursor-pointer group">
                                            <div className="relative">
                                                <input
                                                    type="checkbox"
                                                    checked={isFragile}
                                                    onChange={(e) => setIsFragile(e.target.checked)}
                                                    className="sr-only" // Hide the default checkbox
                                                />
                                                {/* Custom round checkbox */}
                                                <div className={`
                w-6 h-6 rounded-full border-2 flex items-center justify-center
                transition-all duration-200
                ${isFragile
                                                        ? 'border-orange-500 bg-orange-500'
                                                        : 'border-gray-300 bg-white group-hover:border-gray-400'
                                                    }
            `}>
                                                    {isFragile && (
                                                        <svg
                                                            width="14"
                                                            height="14"
                                                            viewBox="0 0 14 14"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            className="text-white"
                                                        >
                                                            <path
                                                                d="M11.6666 3.5L5.24992 9.91667L2.33325 7"
                                                                stroke="currentColor"
                                                                strokeWidth="2"
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                            />
                                                        </svg>
                                                    )}
                                                </div>
                                            </div>
                                            <span className="font-medium text-sm text-dark group-hover:text-gray-700 transition-colors">
                                                Fragile / Handle with care
                                            </span>
                                        </label>
                                    </div>
                                </Card>

                            </div>

                            {/* right  */}
                            <div className='flex flex-col gap-4'>
                                <Card className="p-6">
                                    <div className='border-b border-bordrColor'>
                                        <h3 className="font-medium text-sm text-dark mb-2">Order Summary</h3>
                                    </div>
                                    <div className="space-y-2 mb-4">
                                        <div className='flex items-center justify-between'>
                                            <span className="text-gray-600">Order:</span>
                                            <p className="text-sm"> ORD-2024-1241</p>
                                        </div>
                                        <div className='flex items-center justify-between'>
                                            <span className="text-gray-600">Items:</span>
                                            <p className="text-sm"> {orderItems.length}</p>
                                        </div>
                                        <div className='flex items-center justify-between'>
                                            <span className="text-gray-600">Store:</span>
                                            <p className="text-sm font-medium text-dark">{storeInfo.name}</p>
                                        </div>
                                    </div>
                                    <div className="mb-4">
                                        <p className="text-sm font-medium mb-2">Items:</p>
                                        <ul className="list-disc pl-5 text-sm text-gray-600">
                                            {orderItems.map((item, idx) => (
                                                <li key={idx}>{item.product} x{item.qty}</li>
                                            ))}
                                        </ul>
                                    </div>


                                </Card>
                                <NextButton title={'Next: Weight & Notes'}
                                    className={`bg-[#00A63E] py-3 w-full rounded-2xl ${!selectedBox && 'opacity-50 cursor-not-allowed'} `}
                                    hoverClass={selectedBox ? 'hover:bg-green-700' : ''}
                                    disabled={!selectedBox}
                                    onClick={handleNextStep}

                                />
                            </div>
                        </div>
                    </div>
                );

            case 'Weight & Notes':
                return (
                    <div className='grid grid-cols-[2fr_1fr] gap-4'>
                        <Card className="px-10 py-10">


                            <div className=' flex items-center gap-3 border-b pb-2 border-bordrColor'>
                                <WeightIcon width={20} height={20} stroke={'#B84F0A'} />
                                <p className='font-medium text-dark text-[16px]'>Weight & Packaging Details</p>
                            </div>

                            <div className="space-y-4 mt-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Package Weight (kg)</label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={packageWeight}
                                        onChange={(e) => setPackageWeight(e.target.value)}
                                        className="w-40 p-3 pl-5 border-2 border-bordrColor rounded-2xl"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Packing Notes (optional)</label>
                                    <textarea
                                        value={packingNotes}
                                        onChange={(e) => setPackingNotes(e.target.value)}
                                        className="w-full p-2 border-2 border-bordrColor  rounded-2xl pl-5"
                                        rows="1"
                                    />
                                </div>
                                <div className='flex items-center gap-4 bg-[#F6F5F466] border rounded-xl px-4 py-4 border-[#E9E6E2]'>
                                    <SelectBoxIcon width={20} height={20} stroke={'#B84F0A'} />
                                    <p className="text-sm font-normal text-dark"><span className="text-[#7E6F67]">Box: </span> {selectedBox} × {numberOfBoxes}</p>
                                </div>
                            </div>
                        </Card>
                        <div className='flex flex-col gap-4'>
                            <Card className="p-6">
                                <h3 className="font-medium text-sm text-dark mb-4">Store Delivery Info</h3>
                                <div className="space-y-2">
                                    <div className='flex items-center gap-3'>
                                        <StoreIcon width={16} height={16} stroke={'#00A63E'} />
                                        <p className="text-sm font-medium text-dark">{storeInfo.name} ({storeInfo.code})</p>
                                    </div>
                                    <div className='flex items-center gap-3'>
                                        <PhoneIcon width={16} height={16} stroke={'#7E6F67'} />
                                        <p className="text-sm font-normal text-[#7E6F67]">{storeInfo.phone}</p>
                                    </div>
                                    <div className='flex items-center gap-3'>
                                        <LocationIcon width={16} height={16} stroke={'#7E6F67'} />
                                        <p className="text-sm font-normal text-[#7E6F67]">{storeInfo.address}</p>
                                    </div>
                                </div>

                            </Card>
                            <NextButton title={' Next: Print Label'}
                                className={`bg-[#00A63E] py-3 w-full rounded-2xl  `}
                                hoverClass='hover:bg-green-700'
                                onClick={handleNextStep}

                            />
                        </div>
                    </div>
                );


            case 'Print Label':
                return (
                    <div className='grid grid-cols-[2fr_1fr] gap-4'>
                        <Card className="px-10 py-8 justify-center items-center  flex flex-col">
                            <div className="flex items-center gap-2 mb-6 bg-[#F6F5F44D] w-full border-b border-bordrColor pb-3 px-3 py-2">
                                <TagIcon width={20} height={20} stroke={'#B84F0A'} />
                                <span className=" font-inter text-[16px] text-dark font-medium">Shipping Label Preview</span>
                            </div>



                            <div
                                ref={printRef}
                                className="border-2 border-dark p-6 w-100 self-center rounded-lg mb-4"
                            >

                                {/* header  */}
                                <div className='flex items-center justify-between border-b border-bordrColor pb-3'>
                                    <div>
                                        <h3 className='font-space-mono font-bold text-xs text-[#6B7280]'>ADINSI QUICK COMMERCE</h3>
                                        <h1 className='font-space-mono font-normal text-2xl text-dark leading-6'>{order?.orderId || 'ORD-2024-1241'}</h1>
                                    </div>

                                </div>

                                {/* deliver to store  */}
                                <div className='flex flex-col border-b border-bordrColor py-4'>
                                    <h1 className='font-space-mono font-normal text-xs text-[#6B7280]'>DELIVER TO STORE:</h1>
                                    <h3 className='font-space-mono font-bold text-sm text-dark'>{storeInfo.name}</h3>
                                    <h1 className='font-space-mono font-normal text-xs text-dark leading-4'>{storeInfo.code} • {storeInfo.phone}</h1>
                                    <p className='font-space-mono font-normal text-xs text-[#374151] leading-4'>{storeInfo.address}</p>
                                </div>

                                <div className='flex items-center justify-between mt-3'>
                                    <p className='font-space-mono text-xs text-[#4b5563] font-normal'>4 items</p>
                                    <p className='font-space-mono text-xs text-[#4b5563] font-normal'>Wt: 1.5 kg</p>

                                    <p className='font-space-mono text-xs text-[#4b5563] font-normal'>Small Box ×1</p>

                                </div>
                            </div>


                        </Card>
                        <div className='flex flex-col gap-4'>
                            <Card className="px-10 py-10">
                                <h3 className="font-medium font-inter text-sm text-dark  mb-4">Print Options</h3>
                                <button
                                    onClick={handlePrintLabel}
                                    className={`bg-white flex items-center gap-3 border w-full justify-center py-3 rounded-2xl 
    ${selectedOption.toLowerCase() === 'print label' ? 'border-green-500' : 'border-white'} 
    hover:bg-gray-100`}
                                >
                                    <PrinterIcon width={20} height={20} stroke={'#676767'} />
                                    <p className='font-inter font-medium text-[16px] text-[#676767] leading-6 '>Print Label</p>
                                </button>
                                <button
                                    onClick={() => SetselectedOption('skip')}
                                    className={`bg-white mt-4 flex items-center gap-3 border w-full justify-center py-3 rounded-2xl ${selectedOption.toLowerCase() === 'skip' ? 'border-green-500' : 'border-white'}  hover:bg-gray-100`}>
                                    <PrinterIcon width={20} height={20} stroke={'#676767'} />
                                    <p className='font-inter font-medium text-[16px] text-[#676767] leading-6 '>Skip (manual label)</p>
                                </button>
                            </Card>
                            <NextButton title={'Next: Seal & Done'}
                                className={`bg-[#00A63E] py-3 w-full rounded-2xl  `}
                                hoverClass='hover:bg-green-700'
                                onClick={handleNextStep}

                            />
                        </div>
                    </div>
                );

            case 'Seal & Done':
                return (
                    <div className='grid grid-cols-[2fr_1fr] gap-4'>


                        <div className=' flex flex-col gap-4'>
                            <div className='bg-[#B84F0A0D] flex flex-col items-center justify-center  border border-[#B84F0A4D] rounded-xl px-15 py-8'>
                                <CubeWithCheckIcon width={50} height={50} stroke={'#00A63E'} />
                                <h1 className='font-inter font-bold text-[20px] text-dark leading-7 py-4'>Ready to Seal?</h1>
                                <p className='font-inter font-normal text-sm text-[#7E6F67] leading-6 mb-4'>Once sealed, this order will be marked <span className='font-bold'>Packed</span> and moved to the dispatch queue.</p>
                                <HeaderButton
                                    icon={<TruckIcon width={20} height={20} stroke={'#fff'} />}
                                    className='bg-[#00A63E] rounded-xl w-full transition-all py-3'
                                    title={'Seal & Mark Ready for Dispatch'}
                                    titleClass={'text-white font-medium'}
                                    hoverClass='hover:bg-green-700'
                                    onClick={handleSealAndDone}
                                />
                            </div>

                            <Card className={'px-10 py-10'}>
                                <div className=' flex items-center gap-3 bg-[#F6F5F44D] px-3 py-2 border-b pb-2 border-bordrColor'>
                                    <CubeWithCheckIcon width={20} height={20} stroke={'#B84F0A'} />
                                    <p className='font-medium text-dark text-[16px]'>Final Pre-dispatch Checklist</p>
                                </div>
                                <div className='flex py-3 flex-col gap-3'>
                                    {
                                        finalCheclist.map((item, index) => (
                                            <div className=' flex  items-center gap-3 bg-[#F0FDF4] p-4 rounded-xl'>
                                                <div className='bg-[#22C55E] w-6 h-6 rounded-full flex justify-center items-center'>
                                                    <BiCheckCircle className='w-5 h-5 text-white' />
                                                </div>
                                                <span className='font-inter font-medium text-dark text-sm leading-5'>{item?.label}</span>
                                            </div>

                                        ))
                                    }
                                </div>
                            </Card>
                        </div>

                        {/* right  */}
                        <div>
                            <Card className="px-10 py-10">
                                <div className='border-b border-bordrColor mb-4'>
                                    <h3 className="font-medium font-inter text-dark text-sm  pb-2">Order Summary</h3>
                                </div>
                                <div className='space-y-3 border-b pb-4 border-bordrColor'>
                                    <div className='flex items-center justify-between'>
                                        <p className='font-inter font-normal text-sm text-[#7E6F67]'>Order ID</p>
                                        <p className='font-inter font-bold text-sm text-dark'>{order?.orderId || 'ORD-2024-1241'}</p>
                                    </div>

                                    <div className='flex items-center justify-between'>
                                        <p className='font-inter font-normal text-sm text-[#7E6F67]'>Store</p>
                                        <p className='font-inter font-medium text-sm text-dark'>{storeInfo.name}</p>
                                    </div>

                                    <div className='flex items-center justify-between'>
                                        <p className='font-inter font-normal text-sm text-[#7E6F67]'>Store Contact</p>
                                        <p className='font-inter font-normal text-sm text-dark'>{storeInfo.phone}</p>
                                    </div>

                                    <div className='flex items-center justify-between'>
                                        <p className='font-inter font-normal text-sm text-[#7E6F67]'>Items</p>
                                        <p className='font-inter font-normal text-sm text-dark'>{orderItems.length}</p>
                                    </div>

                                    <div className='flex items-center justify-between'>
                                        <p className='font-inter font-normal text-sm text-[#7E6F67]'>Box</p>
                                        <p className='font-inter font-normal text-sm text-dark'>{selectedBox}×{numberOfBoxes}</p>
                                    </div>

                                    <div className='flex items-center justify-between'>
                                        <p className='font-inter font-normal text-sm text-[#7E6F67]'>Weight</p>
                                        <p className='font-inter font-normal text-sm text-dark'>{packageWeight} kg</p>
                                    </div>
                                </div>

                                <p className="text-xs text-[#7E6F67] font-inter mt-4 font-medium mb-2">Store address</p>
                                <p className="text-xs text-dark font-inter font-normal">{storeInfo.address}</p>
                            </Card>
                        </div>


                    </div>
                );

            default:
                return (
                    <div className='grid grid-cols-[2fr_1fr] gap-4'>
                        <Card className="p-6">
                            <p>default</p>
                        </Card>
                        <Card className="p-6">
                            <p>default</p>
                        </Card>
                    </div>
                );
        }
    };

    const statusLevel = [
        { label: "Verify Items", icon: DoubleCheckIcon },
        { label: "Select Box", icon: SelectBoxIcon },
        { label: "Weight & Notes", icon: WeightIcon },
        { label: "Print Label", icon: TagIcon },
        { label: "Seal & Done", icon: CubeWithCheckIcon },
    ];

    const getCurrentStep = () => {
        const steps = ['Verify Items', 'Select Box', 'Weight & Notes', 'Print Label', 'Seal & Done'];
        return steps.indexOf(status) + 1;
    };

    return (
        <div className='mt-4 gap-5 flex flex-col'>
            {/* header */}
            <div className='flex items-center gap-5 justify-between'>
                <div className='flex items-center gap-5'>
                    <HeaderButton
                        icon={<BackRoundIcon width={20} height={20} stroke={'#000'} />}
                        className='bg-white rounded-xl border-2 border-bordrColor text-white transition-all'
                        title={'Back to Queue'}
                        titleClass={'text-dark font-medium'}
                        hoverClass='hover:bg-gray-100'
                        onClick={status !== 'Verify Items' ? handlePreviousStep : onClick}
                    />
                    <span className='font-inter font-bold text-[16px] text-dark'>{order?.orderId || 'ORD-2024-1241'}</span>
                    <span className='font-inter text-sm text-[#7E6F67] font-medium'>— {storeInfo.name}</span>
                </div>
                <div>
                    <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>
                        Step {getCurrentStep()} of 5
                    </p>
                </div>
            </div>

            {/* state */}
            <div className='bg-white border-2 border-bordrColor px-10 py-5 rounded-xl flex justify-between'>
                {statusLevel.map((item, index) => {
                    const stepNumber = index + 1;
                    const currentStepNumber = getCurrentStep();
                    const isCompleted = stepNumber < currentStepNumber;
                    const isCurrent = stepNumber === currentStepNumber;

                    const IconComponent = item.icon;

                    const iconColor = isCompleted
                        ? '#B84F0A'     // Green for completed
                        : isCurrent
                            ? '#ffffff' // White for current
                            : '#7E6F67'; // Gray for upcoming

                    return (
                        <div key={index} className='flex items-center gap-3'>
                            <div
                                className={`inline-flex px-5 py-2 rounded-2xl flex-col items-center gap-1 cursor-pointer ${isCompleted
                                    ? 'bg-[#00A63E]/20'
                                    : isCurrent
                                        ? 'bg-[#00A63E]'
                                        : 'bg-white'
                                    }`}
                                onClick={() => {
                                    if (stepNumber <= currentStepNumber) {
                                        setStatus(item.label);
                                    }
                                }}
                            >
                                <IconComponent width={20} height={20} stroke={iconColor} />

                                <h1
                                    className={`font-inter font-medium text-xs leading-4 ${isCompleted ? 'text-[#B84F0A]' : isCurrent ? 'text-white' : 'text-[#7E6F67]'
                                        }`}
                                >
                                    {item.label}
                                </h1>
                            </div>

                            {index < statusLevel.length - 1 && (
                                <div
                                    className={`border-t-2 w-27 ${index + 1 < currentStepNumber
                                        ? 'border-[#B84F0A]'
                                        : 'border-bordrColor'
                                        }`}
                                />
                            )}
                        </div>
                    );
                })}
            </div>

            {/* body */}
            {getState(status)}
        </div>
    );
};

export default StatusScreen;
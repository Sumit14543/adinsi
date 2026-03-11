// StockLedger/components/TransactionDetails.jsx
import React from 'react';
import { ClipBoardIcon, GrowIcon, DownIcon, CubeIcon, BackRoundIcon } from '../../../../assets/SvgIcons/SvgIcons';
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';
// import { GrowIcon } from '../../../../assets/SvgIcons/SvgIcons';

const TransactionDetails = ({ isOpen, onClose, transaction }) => {

    const getTypeColor = (type) => {
        switch (type?.toUpperCase()) {
            case 'IN':
                return 'text-[#008236] bg-[#DCFCE7]';
            case 'OUT':
                return 'text-[#CA3500] bg-[#FFEDD4]';
            case 'WRITE-OFF':
                return 'text-[#B91C1C] bg-[#FEE2E2]';
            case 'ADJUSTMENT':
                return 'text-[#6B21A8] bg-[#F3E8FF]';
            default:
                return 'text-[#364153] bg-[#F3F4F6]';
        }
    };

    const getTypeIcon = (type) => {
        switch (type?.toUpperCase()) {
            case 'IN':
                return <GrowIcon width={16} height={16} stroke={'#008236'} />;
            case 'OUT':
                return <DownIcon width={16} height={16} stroke={'#C10007'} />;
            case 'WRITE-OFF':
                return '✗';
            case 'ADJUSTMENT':
                return '↻';
            default:
                return '•';
        }
    };

    if (!transaction) return null;

    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title="Transaction Details"
            size="md"
        >
            <h1 className='font-normal text-sm mb-5 text-[#4A5565]'>View complete information about this stock transaction</h1>
            <div className="space-y-6">
                {/* Transaction ID */}


                {/* Transaction Info Grid */}
                <div className="grid grid-cols-4 gap-4 border-b-2 border-gray-100 pb-4">
                    <div className=" border-gray-100 pb-4">
                        <p className="text-sm text-gray-500 mb-1">Transaction ID</p>
                        <p className="text-lg font-semibold text-dark">{transaction.reference}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 mb-1">Date & Time</p>
                        <p className="text-base font-medium text-dark">
                            {transaction.date} {transaction.time}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 mb-1">Type</p>
                        <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium ${getTypeColor(transaction.type)}`}>
                            {getTypeIcon(transaction.type)}
                            {transaction.type}
                        </span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 mb-1">User</p>
                        <p className="text-base font-medium text-dark">{transaction.user}</p>
                    </div>
                </div>

                {/* Product & Reference */}
                <div className="grid grid-cols-2 gap-4 border-b border-gray-100 pb-4">
                    <div >
                        <p className="text-sm text-gray-500 mb-2">Product</p>
                        <div className=' flex  items-center gap-3'>
                            <div className='w-10 h-10 bg-[#F3F4F6] rounded-sm flex justify-center items-center'>
                                <CubeIcon width={20} height={20} stroke={'#4A5565'} />
                            </div>
                            <p className="text-[18px] font-bold text-dark">{transaction.product}</p>
                        </div>
                        <div>

                        </div>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 mb-1">Reference</p>
                        <p className="text-[18px] font-bold text-dark">
                            {transaction.reference}
                        </p>
                        <span className="text-sm text-gray-500 ">{transaction.referenceType}</span>

                    </div>
                </div>

                {/* Stock Movement */}
                <div className="border-b border-gray-100 pb-4">
                    <p className="text-sm text-gray-500 mb-3">Stock Movement</p>
                    <div className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                            <div className="text-center flex-1">
                                <p className="text-xs text-gray-500 mb-1">Before</p>
                                <p className="text-lg font-semibold text-dark">
                                    {transaction.balance.split('→')[0].trim()}
                                </p>
                            </div>

                            <div className='flex items-center gap-3'>

                                <div className="flex items-center justify-center">
                                    {transaction.type === 'IN' && (
                                        <GrowIcon width={20} height={20} stroke={'#00A63E'}/>
                                    )}
                                    {transaction.type === 'OUT' && (
                                        <DownIcon width={20} height={20} stroke={'red'}/>

                                    )}
                                    {transaction.type === 'WRITE-OFF' && (
                                        <DownIcon width={20} height={20} stroke={'red'}/>
                                    )}
                                    {transaction.type === 'ADJUSTMENT' && (
                                        <BackRoundIcon width={20} height={20} stroke={'voilate'}/>
                                    )}
                                </div>
                                <div className=" text-center">
                                    <span className={`inline-flex bg-[#F0FDF4] p-3 rounded-lg  items-center gap-1 text-sm font-medium ${transaction.quantity.startsWith('+') ? 'text-green-600' : 'text-red-600'
                                        }`}>
                                        {transaction.quantity}
                                    </span>
                                </div>
                            </div>


                            <div className="text-center flex-1">
                                <p className="text-xs text-gray-500 mb-1">After</p>
                                <p className="text-lg font-semibold text-dark">
                                    {transaction.balance.split('→')[1].trim()}
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Notes */}
                <div className='border-b-2 border-bordrColor pb-4'>
                    <p className="text-sm text-gray-500 mb-1">Notes</p>
                    <p className="text-[16px] text-dark  rounded-lg">
                        {transaction.notes || 'Received from Fresh Farms'}
                    </p>
                </div>
            </div>


        </Dialog>
    );
};

export default TransactionDetails;
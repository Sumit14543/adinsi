import React, { useState } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Card from '../../SuperAdmin/DeliveryPartners/components/Card';
import {
    CheckCircleIcon,
    CubeIcon,
    CupIcon,
    DiscountIcon,
    RupeeIcon,
} from '../../../assets/SvgIcons/SvgIcons';
import { useLocation, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { toast } from 'sonner'; // Make sure react-toastify is installed and configured

const ViewDetails = () => {
    const location = useLocation();
    const rowData = location.state?.row;
    console.log('row data :', rowData);
    const navigate = useNavigate();

    // State for dialog and update process
    const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);
    const [restockQuantity, setRestockQuantity] = useState(rowData?.requestedQuantity || 0);
    const [isUpdating, setIsUpdating] = useState(false);

    // Handle confirm update
    const handleConfirmUpdate = () => {
        setIsUpdating(true);

        // Simulate API call with 2-second delay
        setTimeout(() => {
            // TODO: Replace with actual API call
            console.log('Updating stock with quantity:', restockQuantity);

            // On success:
            setIsUpdating(false);
            setIsUpdateDialogOpen(false);
            toast.success('Stock updated successfully!'); // Show success toast

            // Optionally refresh data or navigate back
            // navigate(-1); // Uncomment if you want to go back after update
        }, 2000);
    };

    // Status badge renderer
    const getStatusBadge = (status) => {
        switch (status) {
            case 'Pending':
                return (
                    <span className="px-3 py-2 text-xs font-semibold rounded-lg bg-[#FFEDD4] text-[#CA3500]">
                        Pending
                    </span>
                );
            case 'Restocked':
                return (
                    <span className="px-3 py-2 text-xs font-semibold rounded-lg bg-[#D4FFDF] text-[#0A880A]">
                        Restocked
                    </span>
                );
            case 'Reject':
                return (
                    <span className="px-3 py-2 text-xs font-semibold rounded-lg bg-[#FFE2E2] text-[#C10007]">
                        Reject
                    </span>
                );
            default:
                return (
                    <span className="px-3 py-2 text-xs font-semibold rounded-lg bg-gray-100 text-gray-800">
                        {status}
                    </span>
                );
        }
    };

    // Static details (can be replaced with dynamic data from rowData)
    const stockDetails = [
        { title: 'Request Date', val: '10 Jan 2025, 09:30 AM' },
        { title: 'Received Date', val: '12 Jan 2025, 02:15 PM' },
        { title: 'Requested By', val: 'Inventory System Auto-Alert' },
        { title: 'Supplier', val: 'Prime Organics Ltd.' },
    ];

    return (
        <div className="w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col pb-50 bg-gray-50">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <div className="flex gap-2 items-center">
                    <BackButton />
                    <Title
                        title={'View Details'}
                        des={'View specific details for the restock request'}
                    />
                </div>
            </div>

            <Card>
                {/* Product Info & Status */}
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-[#F3F4F6] rounded-lg w-20 h-20 flex justify-center items-center">
                            <CupIcon />
                        </div>
                        <div>
                            <h1 className="font-inter text-[20px] font-semibold text-dark">
                                Organic Coffee Beans
                            </h1>
                            <div className="flex items-center gap-3 mt-2">
                                <div className="flex items-center gap-2">
                                    <CubeIcon width={14} height={14} stroke={'#94A3B8'} />
                                    <h1 className="font-inter text-sm font-normal text-[#94A3B8]">
                                        SKU: ORG-COF-001
                                    </h1>
                                </div>
                                <div className="flex items-center gap-2">
                                    <DiscountIcon width={14} height={14} stroke={'#94A3B8'} />
                                    <h1 className="font-inter text-sm font-normal text-[#94A3B8]">
                                        Beverages
                                    </h1>
                                </div>
                                <div className="flex items-center gap-2">
                                    <RupeeIcon width={14} height={14} stroke={'#94A3B8'} />
                                    <h1 className="font-inter text-sm font-normal text-[#94A3B8]">
                                        499
                                    </h1>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>{getStatusBadge(rowData.status)}</div>
                </div>

                {/* Stock Details Grid */}
                <div className="grid grid-cols-[3fr_1fr]">
                    <div className="grid grid-cols-2">
                        {stockDetails.map((item, index) => (
                            <div key={index}>
                                <h1 className="font-inter pt-10 text-[#94A3B8] font-medium text-[13px]">
                                    {item.title}
                                </h1>
                                <h2 className="font-inter mt-2 font-semibold text-[16px] text-dark">
                                    {item.val}
                                </h2>
                            </div>
                        ))}
                    </div>
                    <div></div>
                </div>

                {/* Quantity & Price Summary */}
                <div className="flex mt-4 items-center justify-between bg-[#F8FAFC] p-5 border border-bordrColor rounded-2xl">
                    <div>
                        <h1 className="font-inter text-[#94A3B8] font-medium text-[13px]">
                            Requested Quantity
                        </h1>
                        <h2 className="font-inter font-medium text-dark text-[18px]">
                            <span className="font-bold text-[24px]">50</span>/Piece
                        </h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <div>
                            <h1 className="font-inter text-[#94A3B8] font-medium text-[13px]">
                                Received Quantity
                            </h1>
                            <h2 className="font-inter font-medium text-dark text-[18px]">
                                <span className="font-bold text-[24px]">40</span>/Piece
                            </h2>
                        </div>
                        <div className="border border-[#EA580C] rounded-xl px-3 py-1">
                            <h1 className="font-inter font-medium text-[#EA580C] text-[13px]">
                                Short by 10 units
                            </h1>
                        </div>
                    </div>

                    <div>
                        <h1 className="font-inter text-[#94A3B8] font-medium text-[13px]">
                            Unit Price
                        </h1>
                        <h2 className="font-inter font-medium text-dark text-[18px]">
                            <span className="font-bold text-[24px]">₹ 499</span>
                        </h2>
                    </div>
                </div>

                {/* Additional Details */}
                <div className="grid grid-cols-2">
                    <div>
                        <h1 className="font-inter pt-5 text-[#94A3B8] font-medium text-[13px]">
                            Request Date
                        </h1>
                        <h2 className="font-inter mt-2 font-semibold text-[16px] text-dark">
                            10 Jan 2025, 09:30 AM
                        </h2>
                    </div>
                    <div>
                        <h1 className="font-inter pt-5 text-[#94A3B8] font-medium text-[13px]">
                            Requested By
                        </h1>
                        <h2 className="font-inter mt-2 font-semibold text-[16px] text-dark">
                            Koppa Inventory
                        </h2>
                    </div>
                </div>

                {/* Remarks / Notes */}
                {rowData.status === 'Restocked' && (
                    <>
                        <h1 className="font-inter font-semibold text-sm text-dark mt-4">
                            Remarks / Notes
                        </h1>
                        <div className="bg-[#F9FAFB] border border-bordrColor rounded-2xl p-4 mt-2">
                            <h1 className="font-inter font-normal text-sm text-dark">
                                Supplier only had 40 units available in the current batch. The
                                remaining 10 units will be fulfilled in the next delivery
                                scheduled for next week. Please update inventory accordingly.
                            </h1>
                        </div>
                    </>
                )}
                {rowData.status === 'Pending' && (
                    <>
                        <h1 className="font-inter mt-5 text-[#94A3B8] font-medium text-[13px]">
                            Remarks / Notes
                        </h1>
                        <div className="bg-[#F9FAFB] border border-bordrColor rounded-2xl p-4 mt-2">
                            <h1 className="font-inter font-normal text-sm text-dark">
                                "All 50 pieces received in good condition. Packaging intact.
                                Ready to be moved to main storage."
                            </h1>
                        </div>
                    </>
                )}

                {/* Action Buttons */}
                <div className="mt-5 flex items-center justify-end">
                    <button
                        onClick={() => navigate(-1)}
                        className="border border-bordrColor px-5 rounded-lg py-3 hover:bg-gray-100"
                    >
                        <h1 className="font-inter text-dark font-normal text-sm">Cancel</h1>
                    </button>
                    <button
                        onClick={() => setIsUpdateDialogOpen(true)}
                        className="border ml-5 flex items-center gap-2 bg-[#00A63E] hover:bg-green-800 border-bordrColor px-5 rounded-lg py-3"
                    >
                        <CheckCircleIcon />
                        <h1 className="font-inter text-white font-bold text-sm">
                            Update in Stock
                        </h1>
                    </button>
                </div>
            </Card>

            {/* Dialog for updating stock */}
            <Dialog
                isOpen={isUpdateDialogOpen}
                onClose={() => !isUpdating && setIsUpdateDialogOpen(false)}
                title="Update Stock"
                size="sm"
                footer={
                    <div className="flex justify-end gap-3">
                        <button
                            onClick={() => setIsUpdateDialogOpen(false)}
                            disabled={isUpdating}
                            className={`px-4 py-2 border border-bordrColor rounded-lg text-dark hover:bg-gray-100 ${isUpdating ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleConfirmUpdate}
                            disabled={isUpdating}
                            className={`px-4 py-2 bg-[#00A63E] text-white rounded-lg hover:bg-green-700 flex items-center gap-2 ${isUpdating ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                        >
                            {isUpdating && <Loader2 className="w-4 h-4 animate-spin" />}
                            {isUpdating ? 'Updating...' : 'Confirm Update'}
                        </button>
                    </div>
                }
            >
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600">
                            Product
                        </label>
                        <p className="mt-1 text-dark font-semibold">
                            {rowData?.productName || 'Organic Coffee Beans'}
                        </p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600">
                            Restock Quantity
                        </label>
                        <div className="mt-1 flex items-center gap-2">
                            <input
                                type="number"
                                value={restockQuantity}
                                onChange={(e) => setRestockQuantity(e.target.value)}
                                disabled={isUpdating}
                                className={`w-full px-3 py-2 border border-bordrColor rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${isUpdating ? 'bg-gray-100 cursor-not-allowed' : ''
                                    }`}
                                min="0"
                                max={rowData?.requestedQuantity || 100}
                            />
                            <span className="text-gray-500">/Piece</span>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">
                            Requested: {rowData?.requestedQuantity || 50} units
                        </p>
                    </div>
                </div>
            </Dialog>
        </div>
    );
};

export default ViewDetails;
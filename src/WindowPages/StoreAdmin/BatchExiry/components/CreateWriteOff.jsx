// StockWriteOff/CreateWriteOff.jsx
import React, { useState } from 'react';
import { AlertIcon, IIcon, NotesIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';

const CreateWriteOff = ({ isOpen, onClose, batch }) => {
    const [reason, setReason] = useState('');
    const [notes, setNotes] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!batch) return null;

    // Get status details
    const getExpiryStatus = (days) => {
        if (days < 0) return { label: 'Expired', color: 'text-[#B91C1C] bg-[#FEE2E2]' };
        if (days === 0) return { label: 'Expires Today', color: 'text-[#B91C1C] bg-[#FEE2E2]' };
        if (days <= 3) return { label: 'Critical', color: 'text-[#F97316] bg-[#FFEDD5]' };
        if (days <= 7) return { label: 'Warning', color: 'text-[#EAB308] bg-[#FEF9C3]' };
        return { label: 'Fresh', color: 'text-[#008236] bg-[#DCFCE7]' };
    };

    const status = getExpiryStatus(batch.daysToExpiry);

    const handleSubmit = () => {
        // Validation
        if (!reason.trim()) {
            toast.error('Please provide a reason for write-off');
            return;
        }

        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            toast.success(`Write-off created for ${batch.product}`);
            setIsSubmitting(false);
            onClose(); // Close the dialog
            // Reset form
            setReason('');
            setNotes('');
        }, 1500);
    };

    const handleClose = () => {
        setReason('');
        setNotes('');
        onClose();
    };

    return (
        <Dialog
            isOpen={isOpen}
            onClose={handleClose}
            title="Create Write-Off"
            size="md"
            showCloseButton={true}
        >
            <div className="space-y-6">
                {/* Description */}
                <p className="text-sm text-gray-500">
                    Create a write-off request for this critical batch
                </p>

                {/* Batch Status */}
                <div className="flex items-center justify-between p-4 bg-orange-50 border border-orange-200 rounded-xl">
                    <div className="flex items-start  gap-3" >
                        <AlertIcon width={20} height={20} stroke={'#CA3500'} className={"mt-1"} />
                        <div className='flex flex-col'>
                            <span className="font-bold text-[16px] text-[#7E2A0C]">Batch Status: {status.label}</span>
                            <span className="text-sm font-normal  text-[#9F2D00]">
                                {batch.daysToExpiry > 0 ? `${batch.daysToExpiry} days remaining` : batch.expiryDisplay}
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">


                    </div>
                </div>

                {/* Batch Details */}
                <div className=" bg-[#F9FAFB]  rounded-xl p-4">
                    <h3 className="font-semibold text-dark mb-3">Batch Details:</h3>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-500">Product:</span>
                            <span className="font-medium text-dark">{batch.product}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-500">Batch:</span>
                            <span className="font-medium text-[#155DFC]">{batch.batchNumber}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-500">Quantity:</span>
                            <span className="font-medium text-dark">{batch.quantity} {batch.unit}</span>
                        </div>
                    </div>
                </div>

                {/* Write-Off Reason */}
                <div>
                    <label className="block text-[16px] font-bold text-dark mb-2">
                        Write-Off Reason <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Provide reason for write-off..."
                        className="w-full p-3 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none min-h-[100px] resize-none"
                    />
                </div>

               

                
            </div>

            {/* Footer with buttons */}
            <div className="flex gap-3 pt-4">
                <button
                    onClick={handleClose}
                    disabled={isSubmitting}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Cancel
                </button>
                <button
                    onClick={handleSubmit}
                    disabled={isSubmitting || !reason.trim()}
                    className={`flex-1 px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2 ${isSubmitting || !reason.trim()
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-[#00A63E] text-white hover:bg-green-700'
                        }`}
                >
                    {isSubmitting ? (
                        <>
                            <span className="animate-spin">⏳</span>
                            Creating...
                        </>
                    ) : (
                        'Create Write-Off'
                    )}
                </button>
            </div>
        </Dialog>
    );
};

export default CreateWriteOff;
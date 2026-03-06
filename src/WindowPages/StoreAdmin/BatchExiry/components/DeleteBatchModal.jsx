// BatchExpiry/components/DeleteBatchModal.jsx
import React, { useState } from 'react';
import { IIcon, AlertIcon, DusterbeenIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';

const DeleteBatchModal = ({ isOpen, onClose, batch, onDeleteSuccess }) => {
    const navigate = useNavigate();
    const [isDeleting, setIsDeleting] = useState(false);

    if (!batch) return null;

    const handleDelete = () => {
        setIsDeleting(true);

        // Simulate API call
        setTimeout(() => {
            toast.success(`Batch ${batch.batchNumber} deleted successfully`);
            setIsDeleting(false);
            onClose();

            // Call success callback if provided
            if (onDeleteSuccess) {
                onDeleteSuccess();
            } else {
                // Navigate back to batch expiry list
                navigate('/dashboard/batch-expiry');
            }
        }, 1500);
    };

    const handleClose = () => {
        onClose();
    };

    return (
        <Dialog
            isOpen={isOpen}
            onClose={handleClose}
            title="Delete Batch"
            footer={<div className="flex gap-3 pt-4">
                <button
                    onClick={handleClose}
                    disabled={isDeleting}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Cancel
                </button>
                <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className={`flex-1 px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2 ${isDeleting
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-red-600 text-white hover:bg-red-700'
                        }`}
                >
                    {isDeleting ? (
                        <>
                            <span className="animate-spin">⏳</span>
                            Deleting...
                        </>
                    ) : (
                        'Delete Batch'
                    )}
                </button>
            </div>}
            size="sm"
            showCloseButton={true}
        >
            <div className="space-y-6">
                {/* Warning Message */}
                <div className="text-center">
                    <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                            <DusterbeenIcon width={32} height={32} stroke={'#DC2626'} />
                        </div>
                    </div>
                    <h3 className="text-xl font-bold text-dark mb-2">Are you sure?</h3>
                    <p className="text-gray-500">
                        Are you sure you want to delete this batch? This action cannot be undone.
                    </p>
                </div>

                {/* Warning Alert */}
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                    <AlertIcon width={20} height={20} stroke={'#DC2626'} className="flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-700">
                        <span className="font-bold">Warning:</span> Deleting this batch will remove all associated records and cannot be recovered.
                    </p>
                </div>

                {/* Batch Details */}
                <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                    <h4 className="font-semibold text-dark mb-3">Batch Details:</h4>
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
                        {batch.daysToExpiry <= 3 && (
                            <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-200">
                                <span className="text-gray-500">Status:</span>
                                <span className="px-3 py-1 rounded-lg text-xs font-medium bg-orange-100 text-orange-600">
                                    {batch.daysToExpiry < 0 ? 'Expired' : batch.daysToExpiry === 0 ? 'Expires Today' : 'Critical'}
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Confirmation Text */}
                <p className="text-xs text-gray-400 text-center">
                    This action is irreversible. All data associated with this batch will be permanently removed.
                </p>
            </div>

            {/* Footer with buttons */}

        </Dialog>
    );
};

export default DeleteBatchModal;
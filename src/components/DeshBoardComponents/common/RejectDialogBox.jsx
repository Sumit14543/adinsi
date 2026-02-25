import React, { useEffect } from 'react';
import { CrossCeircleIcon, WarningIcon } from '../../../assets/SvgIcons/SvgIcons';
import Dialog from './Dialog';

const RejectDialogBox = ({
    isOpen,
    onClose,
    onConfirm,
    message,
    title,
    itemName = '',
    autoClose = false,
    autoCloseTime = 3000,
    isLoading = false
}) => {

    // Auto close functionality
    useEffect(() => {
        if (autoClose && isOpen) {
            const timer = setTimeout(() => {
                onClose();
            }, autoCloseTime);

            return () => clearTimeout(timer);
        }
    }, [autoClose, autoCloseTime, isOpen, onClose]);

    const handleConfirm = () => {
        if (onConfirm) {
            onConfirm();
        }
    };

    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title={title || "Reject Confirmation"}
            size="sm"
            showCloseButton={true}
        >
            <div className='flex flex-col items-center justify-center py-8 px-4'>
                {/* Animated Icon */}
                <div className={`
                    w-24 h-24 rounded-full flex items-center justify-center mb-6
                    transition-all duration-500 ease-in-out
                    bg-red-50 animate-pulse
                    border-4 border-red-100
                `}>
                    <CrossCeircleIcon width={50} height={50} stroke={'#DC2626'} />
                </div>

                {/* Message */}
                <h2 className='text-2xl font-semibold text-dark mb-3 text-center'>
                    {message || (itemName 
                        ? `Reject "${itemName}"?` 
                        : "Are you sure you want to reject this?")}
                </h2>

                {/* Optional Description */}
                <p className='text-gray-500 text-center mb-8 text-sm'>
                    This action cannot be undone. The item will be marked as rejected 
                    and moved to the rejected items list.
                </p>

                {/* Warning Note */}
                <div className='bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 w-full'>
                    <div className='flex items-start gap-3'>
                        <WarningIcon width={20} height={20} stroke={'#B45309'} className="mt-0.5 flex-shrink-0" />
                        <p className='text-amber-800 text-sm'>
                            Please review your decision carefully before proceeding with rejection.
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className='flex gap-4 w-full'>
                    <button
                        onClick={handleConfirm}
                        disabled={isLoading}
                        className={`
                            flex-1 bg-red-500 hover:bg-red-600 text-white 
                            font-medium py-3 px-6 rounded-lg 
                            transition-all duration-300 ease-in-out 
                            hover:scale-105 active:scale-95
                            disabled:opacity-50 disabled:cursor-not-allowed 
                            disabled:hover:scale-100 disabled:active:scale-100
                            ${isLoading ? 'relative cursor-wait' : ''}
                        `}
                    >
                        {isLoading ? (
                            <span className="flex items-center justify-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing...
                            </span>
                        ) : (
                            'Yes, Reject'
                        )}
                    </button>

                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className='flex-1 bg-gray-200 hover:bg-gray-300 text-dark font-medium py-3 px-6 rounded-lg transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed'
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </Dialog>
    );
};

export default RejectDialogBox;
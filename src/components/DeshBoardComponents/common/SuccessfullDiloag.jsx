import React, { useEffect } from 'react'
// import { CheckCircleIcon, CrossCeircleIcon } from '../../../../assets/SvgIcons/SvgIcons'

// import Dialog from '../../../../components/DeshBoardComponents/common/Dialog'
import { CheckCircleIcon, CrossCeircleIcon } from '../../../assets/SvgIcons/SvgIcons';
import Dialog from './Dialog';

const SuccessfullDialog = ({
    isOpen,
    onClose,
    message,
    title,
    type = 'success', // 'success' or 'error'
    autoClose = false,
    autoCloseTime = 3000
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

    const isSuccess = type === 'success';

    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title={title || (isSuccess ? "Success" : "Error")}
            size="sm"
            showCloseButton={true}
        >
            <div className='flex flex-col items-center justify-center py-8 px-4'>
                {/* Animated Icon */}
                <div className={`
          w-24 h-24 rounded-full flex items-center justify-center mb-6
          transition-all duration-500 ease-in-out
          ${isSuccess
                        ? 'bg-green-100 animate-pulse'
                        : 'bg-red-100 animate-shake'
                    }
        `}>
                    {isSuccess ? (
                        <CheckCircleIcon width={50} height={50} stroke={'#008236'} />
                    ) : (
                        <CrossCeircleIcon width={50} height={50} stroke={'#DC2626'} />
                    )}
                </div>

                {/* Message */}
                <h2 className='text-2xl font-semibold text-dark mb-3 text-center'>
                    {message || (isSuccess
                        ? "Operation Completed Successfully!"
                        : "Something Went Wrong!"
                    )}
                </h2>

                {/* Optional Description */}
                <p className='text-gray-500 text-center mb-8 text-sm'>
                    {isSuccess
                        ? "Your changes have been saved successfully."
                        : "Please try again or contact support if the problem persists."
                    }
                </p>

                {/* Action Buttons */}
                <div className='flex gap-4 w-full'>
                    <button
                        onClick={onClose}
                        className={`
              flex-1 font-medium py-3 px-6 rounded-lg 
              transition-all duration-300 ease-in-out 
              hover:scale-105 active:scale-95
              ${isSuccess
                                ? 'bg-green hover:bg-green-600 text-white'
                                : 'bg-red-500 hover:bg-red-600 text-white'
                            }
            `}
                    >
                        {isSuccess ? 'Done' : 'Try Again'}
                    </button>

                    {!isSuccess && (
                        <button
                            onClick={onClose}
                            className='flex-1 bg-gray-200 hover:bg-gray-300 text-dark font-medium py-3 px-6 rounded-lg transition-all duration-300 ease-in-out hover:scale-105 active:scale-95'
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </div>
        </Dialog>
    )
}

export default SuccessfullDialog
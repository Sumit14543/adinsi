import React from 'react';
import { ConfirmCircleIcon } from '../../../assets/SvgIcons/SvgIcons';
import Dialog from './Dialog';

const ConfirmationDialog = ({ isOpen, onClose, orderId, partnerName }) => {
    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title=""
            size="md"
        >
            <div className="flex flex-col items-center justify-center">
                <ConfirmCircleIcon className={'mb-4'} />
                <h1 className='font-inter font-bold text-2xl leading-4 mb-7'>
                    Delivery Partner Assigned
                </h1>
                <p className='font-inter mt-2 font-medium text-black/60 text-[16px] leading-4'>
                    {partnerName} has been successfully assigned
                </p>
                <p className='font-inter mt-2 font-medium text-black/60 text-[16px] leading-4'>
                    to Order {orderId}
                </p>
                <p className='font-inter mt-2 font-medium text-black/60 text-[16px] leading-4'>
                    The delivery partner has been notified.
                </p>

                <button 
                    onClick={onClose}
                    className='bg-primary mt-5 px-16 py-3 rounded-lg font-inter font-bold text-[16px] text-white leading-4'
                >
                    Done
                </button>
            </div>
        </Dialog>
    );
};

export default ConfirmationDialog;
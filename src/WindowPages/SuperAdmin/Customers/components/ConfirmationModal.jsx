import React, { useState } from 'react';
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton';
import { BlockIcon, CheckCircleIcon } from '../../../../assets/SvgIcons/SvgIcons';

const ConfirmationModal = ({ isOpen, onClose, onConfirm, action, customerName }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    onConfirm();
    setIsLoading(false);
    onClose();
  };

  const modalTitle = action === 'block' ? 'Block Customer' : 'Unblock Customer';
  const confirmButtonClass = action === 'block' 
    ? 'bg-[#E7000B] hover:bg-[#C00000]' 
    : 'bg-[#00A63E] hover:bg-[#008236]';
  
  const confirmButtonText = action === 'block' 
    ? (isLoading ? 'Blocking...' : 'Block Customer') 
    : (isLoading ? 'Unblocking...' : 'Unblock Customer');

  const isCancelDisabled = isLoading;

  return (
    <Dialog
      isOpen={isOpen}
      onClose={isLoading ? undefined : onClose}
      title={modalTitle}
      size="sm"
      footer={
        <div className="flex justify-end gap-3">
          <HeaderButton
            onClick={onClose}
            title="Cancel"
            titleClass="text-gray-700"
            hoverClass="hover:bg-gray-200"
            className={`bg-white border border-gray-300 px-6 py-2 rounded-lg ${
              isCancelDisabled ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            disabled={isCancelDisabled}
          />
          <HeaderButton
            onClick={handleConfirm}
            title={confirmButtonText}
            titleClass="text-white"
            className={`${confirmButtonClass} px-6 py-2 rounded-lg text-white font-medium`}
            disabled={isLoading}
            loading={isLoading}
          />
        </div>
      }
    >
      <div className="py-4">
        <p className="text-sm text-gray-600">
          Are you sure you want to {action} <span className="font-semibold text-dark">{customerName}</span>?
        </p>
      </div>
    </Dialog>
  );
};

export default ConfirmationModal;

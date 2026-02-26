import React, { useState } from 'react'
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog'
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton'
import { BlockIcon, CheckCircleIcon, PhoneIcon, LoaderIcon } from '../../../../assets/SvgIcons/SvgIcons'

const ConfirmationModal = ({ isOpen, onClose, onConfirm, action, customerName }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    setIsLoading(true);
    
    // Simulate API call with 2 second delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Call the actual onConfirm function
    onConfirm();
    
    setIsLoading(false);
    onClose();
  };

  const modalTitle = action === 'block' ? 'Block Customer' : 'Unblock Customer';
  const icon = action === 'block' 
    ? <BlockIcon width={24} height={24} /> 
    : <CheckCircleIcon width={24} height={24} stroke={'#00A63E'} />;
  
  const iconBgColor = action === 'block' ? 'bg-[#FEE2E2]' : 'bg-[#DCFCE7]';
  const iconColor = action === 'block' ? 'text-[#E7000B]' : 'text-[#00A63E]';
  
  const confirmButtonClass = action === 'block' 
    ? 'bg-[#E7000B] hover:bg-[#C00000]' 
    : 'bg-[#00A63E] hover:bg-[#008236]';
  
  const confirmButtonText = action === 'block' 
    ? (isLoading ? 'Blocking...' : 'Block Customer') 
    : (isLoading ? 'Unblocking...' : 'Unblock Customer');

  // Disable cancel button while loading
  const isCancelDisabled = isLoading;

  return (
    <Dialog
      isOpen={isOpen}
      onClose={isLoading ? undefined : onClose} // Prevent closing while loading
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
            hoverClass={confirmButtonClass}
            className={`${confirmButtonClass} px-6 py-2 rounded-lg border-none min-w-[140px] flex items-center justify-center gap-2 ${
              isLoading ? 'opacity-80 cursor-wait' : ''
            }`}
            disabled={isLoading}
            icon={isLoading ? <LoaderIcon width={16} height={16} className="animate-spin" stroke="white" /> : null}
          />
        </div>
      }
    >
      <div className="flex flex-col items-center text-center py-4">
        {isLoading ? (
          // Loading state content
          <>
            <div className={`w-16 h-16 ${iconBgColor} rounded-full flex items-center justify-center mb-4 animate-pulse`}>
              <div className={iconColor}>
                {icon}
              </div>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {action === 'block' ? 'Blocking Customer...' : 'Unblocking Customer...'}
            </h3>
            
            <p className="text-sm text-gray-600 mb-4">
              Please wait while we {action === 'block' ? 'block' : 'unblock'} {customerName}
            </p>

            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div 
                className={`${action === 'block' ? 'bg-[#E7000B]' : 'bg-[#00A63E]'} h-2 rounded-full animate-progress`}
                style={{ width: '100%', animation: 'progress 2s linear' }}
              ></div>
            </div>
          </>
        ) : (
          // Normal state content
          <>
            <div className={`w-16 h-16 ${iconBgColor} rounded-full flex items-center justify-center mb-4`}>
              <div className={iconColor}>
                {icon}
              </div>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {action === 'block' ? 'Block Customer?' : 'Unblock Customer?'}
            </h3>
            
            <p className="text-sm text-gray-600 mb-4">
              {action === 'block' 
                ? `Are you sure you want to block ${customerName}? They will not be able to place orders or access their account.`
                : `Are you sure you want to unblock ${customerName}? They will be able to place orders and access their account again.`
              }
            </p>

            {action === 'block' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 w-full text-left">
                <p className="text-xs text-red-800 flex items-start gap-2">
                  <PhoneIcon width={16} height={16} stroke={'red'} className="text-red-600 shrink-0 mt-0.5" />
                  <span>
                    Blocking this customer will:
                    <br />• Prevent them from placing new orders
                    <br />• Cancel any pending orders
                    <br />• Restrict access to their account
                  </span>
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Add animation styles */}
      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-progress {
          animation: progress 2s linear;
        }
      `}</style>
    </Dialog>
  )
}

export default ConfirmationModal
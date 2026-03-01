import React from 'react'
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog'
import { DusterbeenIcon, WarningIcon } from '../../../../assets/SvgIcons/SvgIcons'

const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  supplierName = "this supplier",
  isDeleting = false
}) => {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Supplier"
      size="sm"
      showCloseButton={!isDeleting}
      closeOnClickOutside={!isDeleting}
      closeOnEsc={!isDeleting}
      footer={
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="px-4 py-2 bg-red-600 rounded-lg text-white font-medium hover:bg-red-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed min-w-[130px] justify-center"
          >
            {isDeleting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <DusterbeenIcon width={16} height={16} stroke={'#fff'} />
                Delete Supplier
              </>
            )}
          </button>
        </div>
      }
    >
      <div className="py-2">
        <p className="text-gray-700 mb-4">
          Are you sure you want to delete <span className="font-semibold">{supplierName}</span>? This action cannot be undone.
        </p>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-start gap-2">
          <WarningIcon width={20} height={20} fill={'#F0B100'} />
          <p className="text-sm text-yellow-800">
            Warning: Deleting a supplier will remove all associated data and cannot be undone.
          </p>
        </div>
      </div>
    </Dialog>
  )
}

export default ConfirmationModal
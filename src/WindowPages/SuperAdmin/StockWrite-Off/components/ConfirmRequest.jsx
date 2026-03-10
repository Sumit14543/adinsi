import React, { useState } from 'react'
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog'
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton'
import { InfoIcon } from 'lucide-react'
import { AlertIcon } from '../../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'

const ConfirmRequest = ({ isOpen, onClose, onConfirm, products, productInputs, totalValueLoss, totalQuantity, totalProducts, generalNotes }) => {
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()

    // Calculate total items count (sum of quantities)
    const totalItems = Object.values(productInputs).reduce((sum, input) => {
        return sum + (parseInt(input?.quantity) || 0)
    }, 0)

    const handleConfirmAndSubmit = async () => {
        setIsLoading(true)

        // Simulate API call with 2 second delay
        setTimeout(() => {
            // Call the original onConfirm function
            onConfirm()

            // Show success toast
            toast.success('Write-Off Request Submitted Successfully')

            // Close the modal
            onClose()

            // Navigate back (-1)
            navigate(-1)

            // Reset loading state
            setIsLoading(false)
        }, 2000)
    }

    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title="Confirm Write-Off Request"
            footer={
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E9ECF0]">
                    <HeaderButton
                        className="bg-white px-6 py-2.5 rounded-lg text-dark border-2 border-[#E9ECF0] font-medium"
                        title="Cancel"
                        titleClass={'text-dark'}
                        hoverClass="hover:bg-gray-50"
                        onClick={onClose}
                        disabled={isLoading}
                    />
                    <HeaderButton
                        className={`bg-[#00A63E] px-6 py-2.5 rounded-lg text-white font-medium ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        title={isLoading ? 'Submitting...' : 'Confirm & Submit'}
                        hoverClass={!isLoading ? 'hover:bg-green-700' : ''}
                        onClick={handleConfirmAndSubmit}
                        disabled={isLoading}
                    />
                </div>
            }
            size="md"
        >
            <div className="space-y-4">
                {/* Description */}
                <p className="text-sm text-[#5F6A7A]">
                    Please review the write-off details before submitting
                </p>

                {/* Important Notice */}
                <div className="bg-[#FFF7ED] border border-[#FFD6A8] rounded-lg p-4 flex items-start gap-3">
                    <AlertIcon stroke={'#F54900'} className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                        <h1 className='font-bold text-[16px] text-[#7E2A0C]'>Important Notice</h1>
                        <p className="text-sm text-[#9F2D00]">
                            This write-off request will be sent to admin for approval. Stock will be adjusted only after approval.
                        </p>
                    </div>
                </div>

                {/* Summary Tabs */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="bg-[#F8FAFC] rounded-lg p-3 text-center">
                        <p className="text-xs text-[#5F6A7A] mb-1">Total Products</p>
                        <p className="font-bold text-[20px] text-dark">{totalProducts}</p>
                    </div>
                    <div className="bg-[#F8FAFC] rounded-lg p-3 text-center">
                        <p className="text-xs text-[#5F6A7A] mb-1">Total Quantity</p>
                        <p className="font-bold text-[20px] text-dark">{totalQuantity}</p>
                    </div>
                    <div className="bg-[#F8FAFC] rounded-lg p-3 text-center">
                        <p className="text-xs text-[#5F6A7A] mb-1">Total Value Loss</p>
                        <p className="font-bold text-[20px] text-[#E7000B]">₹{totalValueLoss}</p>
                    </div>
                </div>

                {/* Items Summary */}
                <div className="border-2 border-[#E9ECF0] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-[#4A5565]">Items</span>
                        <span className="font-medium text-dark">{totalItems} items</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-[#4A5565]">Total Price</span>
                        <span className="font-bold text-[18px] text-[#E7000B]">₹{totalValueLoss}</span>
                    </div>
                </div>

                {/* Products Included */}
                <div>
                    <h3 className="font-medium text-[16px] text-dark mb-3">Products Included</h3>
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                        {products.map((product) => {
                            const quantity = parseInt(productInputs[product.id]?.quantity) || 0
                            const reason = productInputs[product.id]?.reason || ''
                            const reasonText = {
                                'damaged': 'Damaged Goods',
                                'expired': 'Expired',
                                'lost': 'Lost',
                                'stolen': 'Stolen',
                                'quality-issues': 'Quality Issues',
                                'other': 'Other'
                            }[reason] || reason

                            if (quantity === 0) return null

                            return (
                                <div key={product.id} className="border-2 border-[#E9ECF0] rounded-lg p-3">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="font-semibold text-dark">{product.name}</h4>
                                            <p className="text-xs text-[#5F6A7A] mt-1">
                                                {quantity} {product.unit} • {reasonText}
                                                {productInputs[product.id]?.notes && (
                                                    <span className="block text-[#9AA6B5] mt-1 italic">
                                                        Note: {productInputs[product.id].notes}
                                                    </span>
                                                )}
                                            </p>
                                        </div>
                                        <p className="font-bold text-[#E7000B]">₹{product.price * quantity}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* General Notes (if any) */}
                {generalNotes && (
                    <div className="border-t border-[#E9ECF0] pt-3">
                        <p className="text-xs text-[#5F6A7A] mb-1">General Notes</p>
                        <p className="text-sm text-dark">{generalNotes}</p>
                    </div>
                )}
            </div>
        </Dialog>
    )
}

export default ConfirmRequest
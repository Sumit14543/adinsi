import React, { useState } from 'react'
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';
import { toast } from 'sonner';
import { getApiError } from '../../../../lib/error';

const Settlement = ({ isOpen, onClose, cashInHand, totalEarnings, onSettlementSuccess }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [settlementAmount, setSettlementAmount] = useState(cashInHand || '');
    const [referenceNumber, setReferenceNumber] = useState('');

    // Format currency function
    const formatIndianCurrency = (number) => {
        if (!number && number !== 0) return '0';

        const [integerPart, decimalPart] = number.toString().split('.');
        const lastThree = integerPart.slice(-3);
        const otherNumbers = integerPart.slice(0, -3);

        const formattedInteger = otherNumbers
            ? otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree
            : lastThree;

        return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!settlementAmount) {
            toast.error('Please enter settlement amount');
            return;
        }

        if (!referenceNumber) {
            toast.error('Please enter reference number');
            return;
        }

        setIsLoading(true);

        try {
            // Simulate API call with 2 second delay
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Handle settlement logic here
            console.log('Settlement Details:', {
                amount: settlementAmount,
                referenceNumber: referenceNumber,
                timestamp: new Date().toISOString()
            });

            // Show success toast
            toast.success('Settlement recorded successfully!', {
                description: `Amount: ₹${formatIndianCurrency(settlementAmount)} | Ref: ${referenceNumber}`,
                duration: 4000,
                position: 'top-right',
            });

            // Call success callback if provided
            if (onSettlementSuccess) {
                onSettlementSuccess();
            }

            // Close dialog after successful settlement
            onClose();

            // Reset form
            setSettlementAmount(cashInHand || '');
            setReferenceNumber('');
        } catch (error) {
            console.error('Error recording settlement:', error);
            toast.error(getApiError(error, 'Failed to record settlement. Please try again.'));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog
            isOpen={isOpen}
            onClose={isLoading ? undefined : onClose}
            title="Record Settlement"
            size="md"
        >
            <div className="space-y-5">
                <h1 className='font-normal text-sm text-[#717182] leading-5'>Current cash in hand: ₹{cashInHand}</h1>

                <form id="settlementForm" onSubmit={handleSubmit} className="space-y-5">
                    {/* Settlement Amount */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Settlement Amount <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                            <input
                                type="number"
                                value={settlementAmount}
                                onChange={(e) => setSettlementAmount(e.target.value)}
                                placeholder="Enter settlement amount"
                                disabled={isLoading}
                                className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200"
                                step="0.01"
                                min="0"
                            />
                        </div>
                    </div>

                    {/* Reference Number */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Reference Number <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={referenceNumber}
                            onChange={(e) => setReferenceNumber(e.target.value)}
                            placeholder="Enter reference number"
                            disabled={isLoading}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200"
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isLoading}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 min-w-[140px] flex items-center justify-center"
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Processing...
                                </>
                            ) : (
                                'Record Settlement'
                            )}
                        </button>
                    </div>

                    {/* Warning Message */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <div className="flex items-start gap-2">
                            <svg className="w-5 h-5 text-yellow-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            <div>
                                <p className="text-sm font-medium text-yellow-800">Please confirm before proceeding</p>
                                <p className="text-xs text-yellow-700 mt-1">
                                    This action will record the settlement. This process cannot be undone.
                                </p>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </Dialog>
    );
};

export default Settlement;
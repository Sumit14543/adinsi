// BatchExpiry/components/ConfirmBatchDetailsModal.jsx
import React, { useRef, useState } from 'react';
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';
import { CalenderIcon, CubeIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../../hooks/useAuth';
import { getApiError } from '../../../../lib/error';

const ConfirmBatchDetailsModal = ({ isOpen, onClose, batchData, onConfirm }) => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const confirmingRef = useRef(false);

    let storedUserType = '';
    try {
        const u = JSON.parse(localStorage.getItem('user') || '{}');
        storedUserType = u?.user_type || u?.role || '';
    } catch (e) {}

    const rawRole = String(
        user?.user_type ||
        user?.role ||
        storedUserType ||
        localStorage.getItem('role') ||
        localStorage.getItem('userRole') ||
        ''
    ).toUpperCase();

    const isStoreRole =
        rawRole === 'STORE_ADMIN' ||
        rawRole === 'STORE_INVENTORY_MANAGER' ||
        rawRole === 'STORE_MANAGER' ||
        rawRole === 'SIM' ||
        rawRole === 'AD' ||
        rawRole === 'SM' ||
        (rawRole.includes('STORE') && !rawRole.includes('CENTRAL'));

    if (!batchData) return null;

    // Format date function
    const formatDate = (dateString) => {
        if (!dateString) return 'Not set';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    // Calculate days to expiry
    const calculateDaysToExpiry = (expiryDate) => {
        if (!expiryDate) return 0;
        const today = new Date();
        const expiry = new Date(expiryDate);
        const diffTime = expiry - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const daysToExpiry = calculateDaysToExpiry(batchData.expiryDate);

    const handleConfirm = async () => {
        if (confirmingRef.current) return;
        confirmingRef.current = true;
        setIsLoading(true);

        try {
            // Preserve the existing confirmation delay and demo behaviour.
            await new Promise(resolve => setTimeout(resolve, 2000));

            if (onConfirm) {
                await onConfirm(batchData);
            } else {
                toast.success('Batch added successfully');
                setTimeout(() => {
                    navigate('/dashboard/batch-expiry');
                }, 1500);
            }

            onClose();
        } catch (error) {
            toast.error(getApiError(error, 'Unable to add batch. Please try again.'));
        } finally {
            confirmingRef.current = false;
            setIsLoading(false);
        }
    };

    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title="Confirm Batch Details"
            size="md"
            showCloseButton={true}
        >
            <div className="space-y-6">
                {/* Description */}
                <p className="text-sm text-gray-500">
                    Please review the batch information before adding.
                </p>

                {/* Batch Details Table */}
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <table className="w-full">
                        <tbody className="divide-y divide-gray-200">
                            {/* Product */}
                            <tr className="bg-white">
                                <td className="px-4 py-3 text-sm font-medium text-gray-500 w-1/3 bg-gray-50">Product</td>
                                <td className="px-4 py-3 text-sm font-bold text-dark">
                                    <div className="flex items-center gap-2">
                                        <CubeIcon width={18} height={18} stroke={'#00A63E'} />
                                        {batchData.selectedProduct?.name || batchData.product || 'Organic Tomatoes'}
                                    </div>
                                </td>
                            </tr>

                            {/* Batch Number */}
                            <tr className="bg-white">
                                <td className="px-4 py-3 text-sm font-medium text-gray-500 bg-gray-50">Batch Number</td>
                                <td className="px-4 py-3 text-sm font-bold text-dark">
                                    {batchData.batchNumber || 'MIKL-2026-0216'}
                                </td>
                            </tr>

                            {/* Quantity */}
                            <tr className="bg-white">
                                <td className="px-4 py-3 text-sm font-medium text-gray-500 bg-gray-50">Quantity</td>
                                <td className="px-4 py-3 text-sm font-bold text-[#9810FA]">
                                    {batchData.quantity || '12'} {batchData.unit || 'kg'}
                                </td>
                            </tr>

                            {/* Expiry Date */}
                            <tr className="bg-white">
                                <td className="px-4 py-3 text-sm font-medium text-gray-500 bg-gray-50">Expiry Date</td>
                                <td className="px-4 py-3 text-sm font-bold text-dark">
                                    <div className="flex items-center gap-2">
                                        <CalenderIcon width={16} height={16} stroke={'#99A1AF'} />
                                        {formatDate(batchData.expiryDate) || '08 Jun 2028'}
                                    </div>
                                </td>
                            </tr>

                            {/* Days to Expiry */}
                            <tr className="bg-white">
                                <td className="px-4 py-3 text-sm font-medium text-gray-500 bg-gray-50">Days to Expiry</td>
                                <td className="px-4 py-3 text-sm font-bold text-dark">
                                    <span className={daysToExpiry <= 3 ? 'text-orange-600' : daysToExpiry < 0 ? 'text-red-600' : 'text-green-600'}>
                                        {daysToExpiry > 0 ? `${daysToExpiry} days` : daysToExpiry === 0 ? 'Expires today' : 'Expired'}
                                        {daysToExpiry === 841 && '841 days'}
                                    </span>
                                </td>
                            </tr>

                            {/* Supplier */}
                            <tr className="bg-white">
                                <td className="px-4 py-3 text-sm font-medium text-gray-500 bg-gray-50">
                                    {isStoreRole ? 'Regional Supplier' : 'Supplier'}
                                </td>
                                <td className="px-4 py-3 text-sm font-bold text-dark">
                                    {batchData.supplier || 'Amul Dairy'}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Additional Info - can be shown if needed */}
                {batchData.notes && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-500">Notes</p>
                        <p className="text-sm text-dark mt-1">{batchData.notes}</p>
                    </div>
                )}
            </div>

            {/* Footer with buttons */}
            <div className="flex gap-3 pt-4">
                <button
                    onClick={onClose}
                    disabled={isLoading}
                    className={`flex-1 px-4 py-3 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 transition-colors ${isLoading
                            ? 'opacity-50 cursor-not-allowed bg-gray-100'
                            : 'hover:bg-gray-50'
                        }`}
                >
                    Cancel
                </button>
                <button
                    onClick={handleConfirm}
                    disabled={isLoading}
                    className="flex-1 px-4 py-3 bg-[#00A63E] text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:bg-[#00A63E] flex items-center justify-center gap-2"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>Adding...</span>
                        </>
                    ) : (
                        'Confirm & Add'
                    )}
                </button>
            </div>
        </Dialog>
    );
};

export default ConfirmBatchDetailsModal;

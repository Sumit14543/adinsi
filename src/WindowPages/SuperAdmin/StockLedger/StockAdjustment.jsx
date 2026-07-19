// StockLedger/components/StockAdjustment.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import { ChevronDown, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import Card from '../DeliveryPartners/components/Card';
import SelectProductModal from '../StockWriteOff/components/SelectProductModal';
import { CrossIcon, CubeIcon, GrowIcon, IIcon } from '../../../assets/SvgIcons/SvgIcons';
import { getApiError } from '../../../lib/error';

const StockAdjustment = () => {
    const navigate = useNavigate();

    // State for form fields
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [quantity, setQuantity] = useState('');
    const [unit, setUnit] = useState('kg');
    const [reason, setReason] = useState('');
    const [notes, setNotes] = useState('');
    
    // Loading state
    const [isLoading, setIsLoading] = useState(false);

    // Modal state
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);

    // Mock data for reasons
    const reasons = [
        'Damaged Goods',
        'Expired Products',
        'Inventory Count Adjustment',
        'Theft/Loss',
        'Quality Check Failed',
        'Return to Supplier',
        'Sample Removal',
        'Promotional Use',
        'Temperature Damage',
        'Spoilage',
    ];

    const units = ['kg', 'units', 'dozen', 'bags', 'liters', 'boxes', 'pieces', 'grams'];

    // Handle product selection from modal
    const handleProductSelect = (products) => {
        console.log('product :', products)
        if (products && products.length > 0) {
            const product = products[0]; // Take the first selected product
            setSelectedProduct({
                id: product.id,
                name: product.name,
                unit: product.unit || 'kg',
                currentStock: product.stock,
                sku: product.sku || 'VEG-002',
                category: product.category || 'Vegetables'
            });
            setUnit(product.unit || 'kg');
            setQuantity(''); // Reset quantity when product changes
            setIsProductModalOpen(false);
        }
    };

    // Handle quantity change
    const handleQuantityChange = (e) => {
        const value = e.target.value;
        // Allow empty string or valid numbers (including negative)
        if (value === '' || value === '-' || !isNaN(parseFloat(value))) {
            setQuantity(value);
        }
    };

    // Calculate numeric quantity for calculations
    const getNumericQuantity = () => {
        if (quantity === '' || quantity === '-') return 0;
        return parseFloat(quantity) || 0;
    };

    // Calculate new stock
    const calculateNewStock = () => {
        if (!selectedProduct) return 0;
        const numQuantity = getNumericQuantity();
        return selectedProduct.currentStock + numQuantity;
    };

    // Determine if quantity is positive (increase) or negative (decrease)
    const isIncrease = () => {
        const numQuantity = getNumericQuantity();
        return numQuantity > 0;
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!selectedProduct) {
            toast.error('Please select a product');
            return;
        }

        if (quantity === '' || quantity === '-') {
            toast.error('Please enter a quantity');
            return;
        }

        const numQuantity = parseFloat(quantity);
        if (isNaN(numQuantity)) {
            toast.error('Please enter a valid quantity');
            return;
        }

        if (!reason) {
            toast.error('Please select a reason');
            return;
        }

        // Check if stock would go negative
        const newStock = calculateNewStock();
        if (newStock < 0) {
            toast.error('Stock cannot be negative. Please adjust quantity.');
            return;
        }

        // Set loading state
        setIsLoading(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Success message
            toast.success(`Stock adjusted successfully! New ${selectedProduct.name} stock: ${newStock} ${unit}`);

            // Navigate back to previous page after 2 seconds
            setTimeout(() => {
                navigate(-1); // Go back to previous page
            }, 2000);

        } catch (error) {
            toast.error(getApiError(error, 'Failed to adjust stock. Please try again.'));
            setIsLoading(false);
        }
    };

    // Handle cancel
    const handleCancel = () => {
        navigate(-1); // Go back to previous page
    };

    // Handle remove selected product
    const handleRemoveProduct = () => {
        setSelectedProduct(null);
        setQuantity('');
        setUnit('kg');
        setReason('');
        setNotes('');
    };

    return (
        <div className='w-full h-full px-5 pb-30 py-3 overflow-y-auto hide-scrollbar bg-gray-50'>
            {/* Header with Back Button */}
            <div className='flex items-center gap-4 mb-6'>
                <BackButton fallbackPath='/dashboard/stock-ledger' />
                <Title
                    title={'Create Stock Adjustment'}
                    des={'Manually adjust inventory levels for stock corrections'}
                    titleClassName={'font-bold text-2xl text-dark'}
                />
            </div>

            {/* Form Container */}
            <div className='max-w-3xl'>
                <Card className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Product Selection - Clickable */}
                        <div>
                            <label className="block text-[16px] font-bold text-dark mb-2">
                                Product <span className="text-red-500">*</span>
                            </label>

                            {!selectedProduct ? (
                                // Product selector button
                                <div
                                    onClick={() => !isLoading && setIsProductModalOpen(true)}
                                    className={`w-full p-3 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none flex items-center justify-between ${!isLoading ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'}`}
                                >
                                    <span className="text-gray-500">Select a product...</span>
                                    <ChevronDown width={16} height={16} stroke={'#000'} />
                                </div>
                            ) : (
                                // Selected product display
                                <div className="border-2 border-[#00C950] bg-[#F0FDF4] rounded-xl p-4">
                                    <div className="flex justify-between items-center">
                                        <div className='flex items-center gap-3'>
                                            <div className='bg-[#DCFCE7] w-10 h-10 rounded-xl flex justify-center items-center'>
                                                <CubeIcon width={20} height={20} stroke={'#00A63E'} />
                                            </div>
                                            <div className=''>
                                                <h3 className="font-bold text-[16px] text-dark">{selectedProduct.name}</h3>
                                                <h3 className='text-[#4A5565] font-normal text-sm'>SKU: {selectedProduct.sku} • Category: {selectedProduct.category}</h3>
                                                <p className="text-sm text-[#4A5565] ">
                                                    Current Stock: <span className="font-bold text-[16px] text-dark">
                                                        <span className='text-[#00A63E] font-bold text-[20px]'>{selectedProduct.currentStock} </span><span className='font-normal text-sm text-[#4A5565]'>{unit}</span>
                                                    </span>
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleRemoveProduct}
                                            disabled={isLoading}
                                            className="text-red-500 hover:bg-green-200 w-10 h-10 flex justify-center items-center rounded-full hover:text-red-700 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <CrossIcon />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Quantity Adjustment with Unit */}
                        <div>
                            <label className="block text-[16px] font-bold text-dark mb-2">
                                Quantity Adjustment <span className="text-red-500">*</span>
                            </label>
                            <div className="flex gap-3">
                                <div className="flex-1 relative">
                                    <input
                                        type="number"
                                        value={quantity}
                                        onChange={handleQuantityChange}
                                        disabled={!selectedProduct || isLoading}
                                        className={`w-full p-3 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none ${(!selectedProduct || isLoading) ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        placeholder="0"
                                        step="0.1"
                                    />
                                </div>
                                <div className="relative min-w-30">
                                    <select
                                        value={unit}
                                        onChange={(e) => setUnit(e.target.value)}
                                        disabled={!selectedProduct || isLoading}
                                        className={`w-full p-3 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none appearance-none cursor-pointer ${(!selectedProduct || isLoading) ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        {units.map((u) => (
                                            <option key={u} value={u}>{u}</option>
                                        ))}
                                    </select>
                                    <ChevronDown
                                        width={16}
                                        height={16}
                                        stroke={'#000'}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
                                    />
                                </div>
                            </div>
                            <div className=' flex items-center gap-1 mt-2'>
                                <IIcon width={16} height={16} stroke={'#6A7282'} />
                                <p className=" text-sm text-[#6A7282]">
                                    Use negative value for stock reduction (e.g., -10 to reduce by 10 units)
                                </p>
                            </div>

                            {/* Dynamic Preview based on quantity */}
                            {selectedProduct && quantity !== '' && quantity !== '-' && !isNaN(parseFloat(quantity)) && (
                                <div className="border-2 border-[#00C950] mt-2 bg-[#F0FDF4] rounded-xl p-4">
                                    <div className="flex justify-between items-center">
                                        <div className='flex items-center gap-3'>
                                            <div className='bg-[#DCFCE7] w-10 h-10 rounded-xl flex justify-center items-center'>
                                                <GrowIcon width={20} height={20} stroke={'#00A63E'} />
                                            </div>
                                            <div className=''>
                                                <h3 className='text-[#4A5565] font-normal text-sm'>
                                                    {isIncrease() ? 'Stock Increase' : 'Stock Decrease'}
                                                </h3>
                                                <span className='text-[#00A63E] font-bold text-[20px]'>
                                                    {selectedProduct.currentStock} {unit} → {calculateNewStock()} {unit}
                                                </span>
                                            </div>
                                        </div>
                                        <div className=''>
                                            <h3 className='text-[#4A5565] font-normal text-sm'>Net Change</h3>
                                            <span className={`font-bold text-[20px] ${isIncrease() ? 'text-[#00A63E]' : 'text-red-600'}`}>
                                                {getNumericQuantity() > 0 ? '+' : ''}{quantity} {unit}
                                            </span>
                                        </div>
                                    </div>
                                    {calculateNewStock() < 0 && (
                                        <p className="text-red-500 text-sm mt-2">
                                            Warning: This adjustment would result in negative stock!
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Reason Selection */}
                        <div>
                            <label className="block text-[16px] font-bold text-dark mb-2">
                                Reason <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <select
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    disabled={!selectedProduct || isLoading}
                                    className={`w-full p-3 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none appearance-none cursor-pointer ${(!selectedProduct || isLoading) ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    <option value="">Select a reason</option>
                                    {reasons.map((r, index) => (
                                        <option key={index} value={r}>{r}</option>
                                    ))}
                                </select>
                                <ChevronDown
                                    width={16}
                                    height={16}
                                    stroke={'#000'}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
                                />
                            </div>
                        </div>

                        {/* Notes */}
                        <div>
                            <label className="block text-[16px] font-bold text-dark mb-2">
                                Notes
                            </label>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                disabled={!selectedProduct || isLoading}
                                placeholder="Additional details..."
                                className={`w-full p-3 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none min-h-30 resize-none ${(!selectedProduct || isLoading) ? 'opacity-50 cursor-not-allowed' : ''}`}
                            />
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 pt-4 border-t border-gray-200">
                            <button
                                type="button"
                                onClick={handleCancel}
                                disabled={isLoading}
                                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={
                                    isLoading ||
                                    !selectedProduct || 
                                    quantity === '' || 
                                    quantity === '-' || 
                                    isNaN(parseFloat(quantity)) || 
                                    !reason ||
                                    calculateNewStock() < 0
                                }
                                className={`flex-1 px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                                    selectedProduct && 
                                    quantity !== '' && 
                                    quantity !== '-' && 
                                    !isNaN(parseFloat(quantity)) && 
                                    reason &&
                                    calculateNewStock() >= 0 &&
                                    !isLoading
                                        ? 'bg-[#00A63E] text-white hover:bg-green-700'
                                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                }`}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="animate-spin" size={18} />
                                        Creating...
                                    </>
                                ) : (
                                    'Create Adjustment'
                                )}
                            </button>
                        </div>
                    </form>
                </Card>

                {/* Help Text */}
                <div className="mt-4 text-sm text-gray-500 text-center">
                    <p>Stock adjustments are recorded in the ledger and cannot be undone.</p>
                </div>
            </div>

            {/* Product Selection Modal */}
            <SelectProductModal
                isOpen={isProductModalOpen}
                onClose={() => setIsProductModalOpen(false)}
                onSelectProducts={handleProductSelect}
            />
        </div>
    );
};

export default StockAdjustment;
import React, { useState } from 'react'
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog'
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton'
import { SearchIcon, XIcon, CheckIcon, CubeIcon } from '../../../../assets/SvgIcons/SvgIcons'

// Dummy product data (20 items)
const dummyProducts = [
    { id: 1, name: 'Organic Tomatoes', category: 'Vegetables', stock: 52, unit: 'kg', price: 60 },
    { id: 2, name: 'Red Onions', category: 'Vegetables', stock: 42, unit: 'kg', price: 40 },
    { id: 3, name: 'Fresh Potatoes', category: 'Vegetables', stock: 90, unit: 'kg', price: 30 },
    { id: 4, name: 'Whole Milk (1L)', category: 'Dairy', stock: 23, unit: 'units', price: 55 },
    { id: 5, name: 'White Bread Loaf', category: 'Bakery', stock: 20, unit: 'units', price: 35 },
    { id: 6, name: 'Brown Eggs (Dozen)', category: 'Dairy', stock: 35, unit: 'units', price: 85 },
    { id: 7, name: 'Basmati Rice (5kg)', category: 'Grains', stock: 15, unit: 'kg', price: 450 },
    { id: 8, name: 'Whole Wheat Flour', category: 'Grains', stock: 28, unit: 'kg', price: 55 },
    { id: 9, name: 'Fresh Chicken (1kg)', category: 'Meat', stock: 18, unit: 'kg', price: 220 },
    { id: 10, name: 'Paneer (200g)', category: 'Dairy', stock: 30, unit: 'units', price: 80 },
    { id: 11, name: 'Cucumber', category: 'Vegetables', stock: 45, unit: 'kg', price: 25 },
    { id: 12, name: 'Carrots', category: 'Vegetables', stock: 38, unit: 'kg', price: 35 },
    { id: 13, name: 'Greek Yogurt', category: 'Dairy', stock: 22, unit: 'units', price: 65 },
    { id: 14, name: 'Apple (Fuji)', category: 'Fruits', stock: 33, unit: 'kg', price: 120 },
    { id: 15, name: 'Banana', category: 'Fruits', stock: 50, unit: 'kg', price: 45 },
    { id: 16, name: 'Orange Juice (1L)', category: 'Beverages', stock: 19, unit: 'units', price: 95 },
    { id: 17, name: 'Cheddar Cheese', category: 'Dairy', stock: 16, unit: 'units', price: 150 },
    { id: 18, name: 'Tomato Ketchup', category: 'Condiments', stock: 27, unit: 'units', price: 75 },
    { id: 19, name: 'Pasta (500g)', category: 'Grains', stock: 31, unit: 'units', price: 45 },
    { id: 20, name: 'Olive Oil (500ml)', category: 'Oils', stock: 14, unit: 'units', price: 320 }
]

const SelectProductModal = ({
    isOpen,
    onClose,
    onSelectProducts,
    selectionMode = 'multiple' // 'single' or 'multiple'
}) => {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedProducts, setSelectedProducts] = useState([])

    // Filter products based on search term
    const filteredProducts = dummyProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const handleToggleProduct = (product) => {
        if (selectionMode === 'single') {
            // Single selection mode - replace selection
            setSelectedProducts([product])
        } else {
            // Multiple selection mode - toggle
            setSelectedProducts(prev => {
                const isSelected = prev.some(p => p.id === product.id)
                if (isSelected) {
                    return prev.filter(p => p.id !== product.id)
                } else {
                    return [...prev, product]
                }
            })
        }
    }

    const handleSelectAll = () => {
        if (selectionMode === 'single') return; // Disable select all in single mode

        if (selectedProducts.length === filteredProducts.length) {
            // Deselect all visible products
            setSelectedProducts(prev =>
                prev.filter(p => !filteredProducts.some(fp => fp.id === p.id))
            )
        } else {
            // Select all visible products
            const newProducts = filteredProducts.filter(
                fp => !selectedProducts.some(sp => sp.id === fp.id)
            )
            setSelectedProducts([...selectedProducts, ...newProducts])
        }
    }

    const handleAddProducts = () => {
        if (selectedProducts.length > 0) {
            onSelectProducts(selectedProducts)
            onClose()
            setSelectedProducts([])
            setSearchTerm('')
        }
    }

    const handleClose = () => {
        onClose()
        setSelectedProducts([])
        setSearchTerm('')
    }

    const isAllSelected = selectionMode !== 'single' &&
        filteredProducts.length > 0 &&
        filteredProducts.every(fp => selectedProducts.some(sp => sp.id === fp.id))

    // Dynamic button text based on selection mode
    const getButtonText = () => {
        if (selectionMode === 'single') {
            return selectedProducts.length > 0 ? 'Select Product' : 'Select Product';
        }
        return `Add ${selectedProducts.length > 0 ? `(${selectedProducts.length})` : ''} Products`;
    };

    return (
        <Dialog
            isOpen={isOpen}
            onClose={handleClose}
            title={selectionMode === 'single' ? "Select Product" : "Select Products"}
            footer={<div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E9ECF0]">
                <HeaderButton
                    className="bg-white px-6 py-2.5 rounded-lg text-dark border-2 border-[#E9ECF0] font-medium"
                    title="Cancel"
                    titleClass={'text-dark'}
                    hoverClass="hover:bg-gray-50"
                    onClick={handleClose}
                />
                <HeaderButton
                    className={`bg-[#00A63E] px-6 py-2.5 rounded-lg text-white font-medium ${selectedProducts.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                    title={getButtonText()}
                    hoverClass={selectedProducts.length > 0 ? 'hover:bg-green-700' : ''}
                    disabled={selectedProducts.length === 0}
                    onClick={handleAddProducts}
                />
            </div>}
            size="lg"
        >
            <div className="space-y-4">
                {/* Search Input */}
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search by product name or category..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full p-3 pl-10 bg-[#F3F3F5] border-2 border-[#E9ECF0] rounded-xl focus:outline-none text-sm"
                    />
                    <SearchIcon className="absolute left-3 top-3.5 text-[#9AA6B5]" width={18} height={18} />
                    {searchTerm && (
                        <button
                            onClick={() => setSearchTerm('')}
                            className="absolute right-3 top-3.5 text-[#9AA6B5] hover:text-[#4A5565]"
                        >
                            <XIcon width={16} height={16} />
                        </button>
                    )}
                </div>

                <p className="text-sm text-[#5F6A7A]">
                    {selectionMode === 'single'
                        ? 'Search and select a product for this batch.'
                        : 'Search and select products you want to write off.'}
                </p>

                {/* Select All Option - Only show in multiple mode */}
                {selectionMode !== 'single' && filteredProducts.length > 0 && (
                    <div className="flex items-center justify-between bg-[#F8FAFC] p-3 rounded-lg">
                        <div className="flex items-center gap-2">
                            <button
                                onClick={handleSelectAll}
                                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${isAllSelected
                                    ? 'bg-[#00A63E] border-[#00A63E]'
                                    : 'border-[#9AA6B5] bg-white'
                                    }`}
                            >
                                {isAllSelected && <CheckIcon width={12} height={12} stroke="white" />}
                            </button>
                            <span className="text-sm font-medium text-dark">Select All</span>
                        </div>
                        <span className="text-sm text-[#5F6A7A]">
                            {selectedProducts.length} product{selectedProducts.length !== 1 ? 's' : ''} selected
                        </span>
                    </div>
                )}



                {/* Products List */}
                <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => {
                            const isSelected = selectedProducts.some(p => p.id === product.id)
                            return (
                                <div
                                    key={product.id}
                                    onClick={() => handleToggleProduct(product)}
                                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${isSelected
                                            ? 'border-[#00A63E] bg-[#F0FDF4]'
                                            : 'border-[#E9ECF0] hover:border-[#9AA6B5]'
                                        }`}
                                >
                                    <div className="flex justify-between items-start">
                                        <div className='flex items-center gap-3'>
                                            <div className={`w-10 h-10 rounded-xl flex justify-center items-center ${isSelected ? 'bg-[#00A63E]/10' : 'bg-[#F3F4F6]'
                                                }`}>
                                                <CubeIcon width={24} height={24} stroke={isSelected ? '#00A63E' : '#99A1AF'} />
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <div>
                                                    <h3 className="font-bold text-[16px] text-dark">{product.name}</h3>
                                                    <p className="text-sm text-[#4A5565] mt-1">{product.category}</p>
                                                    <div className='flex items-center gap-3 mt-1'>
                                                        <p className="text-sm font-normal text-[#4A5565]">
                                                            Stock: <span className="font-bold text-[16px] text-dark">{product.stock} {product.unit}</span>
                                                        </p>
                                                        <p className="text-sm font-normal text-[#4A5565]">
                                                            Price: <span className="font-bold text-[16px] text-dark">₹{product.price}/{product.unit}</span>
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                    </div>
                                </div>
                            )
                        })
                    ) : (
                        <div className="text-center py-8 border-2 border-dashed border-[#E9ECF0] rounded-xl">
                            <p className="text-[#5F6A7A]">No products found</p>
                            <p className="text-sm text-[#9AA6B5] mt-1">Try searching with different keywords</p>
                        </div>
                    )}
                </div>
            </div>
        </Dialog>
    )
}

export default SelectProductModal
// BatchExpiry/AddNewBatch.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import { CalenderIcon, CubeIcon, IIcon, SearchIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import Card from '../DeliveryPartners/components/Card';
import { ChevronDownIcon } from 'lucide-react';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import SelectProductModal from '../StockWriteOff/components/SelectProductModal';
import ConfirmBatchDetailsModal from './components/ConfirmBatchDetailsModal';
import { useAuth } from '../../../hooks/useAuth';

const AddNewBatch = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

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

  // Form state
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [batchNumber, setBatchNumber] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('units');
  const [manufactureDate, setManufactureDate] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [supplier, setSupplier] = useState('');
  const [receivedDate, setReceivedDate] = useState('');
  const [notes, setNotes] = useState('');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  // Mock suppliers
  const suppliers = [
    'Amul Dairy',
    'Modern Bakery',
    'Kashmir Fruits Ltd',
    'Green Valley Farms',
    'Britannia Foods',
    'Tropical Imports',
    'India Gate Foods',
    'Fresh Poultry',
    'Fresh Press',
  ];

  const units = ['units', 'kg', 'dozen', 'bags', 'liters', 'boxes', 'pieces', 'grams'];

  // Handle product selection from modal
  const handleProductSelect = (products) => {
    console.log(products)
    if (products && products.length > 0) {
      const product = products[0]; // Take the first selected product
      setSelectedProduct({
        id: product.id,
        name: product.name,
        category: product.category,
        sku: product.sku || `SKU-${product.id}`,
        unit: product.unit || 'units',
        stock: product.stock
      });
      setUnit(product.unit || 'units');
    }
    setIsProductModalOpen(false);
  };

  // Handle submit button click - opens confirmation modal
  const handleSubmitClick = () => {

    setIsConfirmModalOpen(true);
    // Validation
    // if (!selectedProduct) {
    //   toast.error('Please select a product');
    //   return;
    // }

    // if (!batchNumber.trim()) {
    //   toast.error('Please enter a batch number');
    //   return;
    // }

    // if (!quantity || parseFloat(quantity) <= 0) {
    //   toast.error('Please enter a valid quantity');
    //   return;
    // }

    // if (!manufactureDate) {
    //   toast.error('Please select manufacture date');
    //   return;
    // }

    // if (!expiryDate) {
    //   toast.error('Please select expiry date');
    //   return;
    // }

    // if (!supplier) {
    //   toast.error('Please select a supplier');
    //   return;
    // }

    // if (!receivedDate) {
    //   toast.error('Please select received date');
    //   return;
    // }

    // // Validate expiry date is after manufacture date
    // if (new Date(expiryDate) <= new Date(manufactureDate)) {
    //   toast.error('Expiry date must be after manufacture date');
    //   return;
    // }

    // Open confirmation modal
    
  };

  const handleCancel = () => {
    navigate('/dashboard/batch-expiry');
  };

  // Handle final confirmation
  const handleConfirmAdd = (batchData) => {
    // Here you would typically make an API call to save the batch
    console.log('Saving batch:', batchData);

    toast.success('New batch added successfully');

    // Navigate back to batch expiry list
    setTimeout(() => {
      navigate('/dashboard/batch-expiry');
    }, 1500);
  };

  // Prepare batch data for confirmation modal
  const getBatchDataForConfirmation = () => {
    return {
      selectedProduct,
      product: selectedProduct?.name,
      batchNumber,
      quantity,
      unit,
      manufactureDate,
      expiryDate,
      supplier,
      receivedDate,
      notes
    };
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'Not selected';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar bg-gray-50'>
      {/* Header with Back Button */}
      <div className='flex items-center gap-4 mb-6'>
        <BackButton fallbackPath='/dashboard/batch-expiry' />
        <Title
          title={'Add New Batch'}
          des={'Register a new product batch with expiry information'}
          titleClassName={'font-bold text-2xl text-dark'}
          desClassName={'text-[#7E6F67] font-[16px] font-normal'}
        />
      </div>

      {/* Form Container */}
      <div className='grid grid-cols-[2fr_1fr] gap-4'>

        {/* left column */}
        <div className='space-y-4'>
          <Card>
            {/* Product Information Section */}
            <div className="px-3 py-6">
              <h2 className="text-lg font-semibold text-dark mb-4">Product Information</h2>

              {!selectedProduct ? (
                <div
                  onClick={() => setIsProductModalOpen(true)}
                  className="flex items-center flex-col gap-3 justify-center px-5 py-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  <CubeIcon width={40} height={40} stroke={'#99A1AF'} />
                  <h1 className='font-normal text-[16px] text-[#4A5565]'>No product selected</h1>
                  <div onClick={(e) => e.stopPropagation()}>
                    <HeaderButton
                      icon={<SearchIcon width={20} height={20} stroke={'#000'} />}
                      className={'bg-white border border-gray-200 rounded-lg text-dark '}
                      title={'Select Product'}
                      hoverClass='hover:bg-gray-100'
                      titleClass={'text-dark text-sm font-normal'}
                      onClick={() => setIsProductModalOpen(true)}
                    />
                  </div>
                </div>
              ) : (
                <div className="border-2 border-[#00C950] bg-[#F0FDF4] rounded-xl p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className='flex items-center gap-3'>
                        <div className='bg-[#DCFCE7] w-15 h-15 flex justify-center items-center rounded-xl'>
                          <CubeIcon width={30} height={30} stroke={'#00A63E'} />
                        </div>
                        <div>
                          <h3 className="font-bold text-[18px] text-dark">{selectedProduct.name}</h3>
                          <p className="text-sm text-gray-500 mt-1">
                            {selectedProduct.category} • Current Stock: {selectedProduct.stock} {selectedProduct.unit}
                          </p>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(null)}
                      className="text-dark font-normal bg-white border rounded-xl hover:text-red-500 hover:bg-red-50 border-bordrColor px-5 py-2 text-sm "
                    >
                      Change
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-6">
              {/* Batch Details Section */}
              <div className="border-gray-200">
                <h2 className="text-lg font-semibold text-dark mb-4">Batch Details</h2>

                <div className="space-y-4">
                  {/* Batch Number */}
                  <div>
                    <label className="block text-[16px] font-bold text-dark mb-2">
                      Batch Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={batchNumber}
                      onChange={(e) => setBatchNumber(e.target.value)}
                      placeholder="e.g., MILK-2026-0216"
                      className="w-full p-3 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none"
                    />
                    <p className="mt-1 text-sm text-gray-500">
                      Enter a unique identifier for this batch
                    </p>
                  </div>

                  {/* Quantity with Unit */}
                  <div>
                    <label className="block text-[16px] font-bold text-dark mb-2">
                      Quantity <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <input
                          type="number"
                          value={quantity}
                          onChange={(e) => setQuantity(e.target.value)}
                          placeholder="0"
                          min="0"
                          step="0.1"
                          className="w-full p-3 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div className="relative min-w-30">
                        <select
                          value={unit}
                          onChange={(e) => setUnit(e.target.value)}
                          className="w-full p-3 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none appearance-none cursor-pointer"
                        >
                          {units.map((u) => (
                            <option key={u} value={u}>{u}</option>
                          ))}
                        </select>
                        <ChevronDownIcon className="absolute right-3 top-1/4 transform pointer-events-none" width={16} height={16} />
                      </div>
                    </div>
                  </div>

                  {/* Manufacture Date and Expiry Date */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[16px] font-bold text-dark mb-2">
                        Manufacture Date <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={manufactureDate}
                          onChange={(e) => setManufactureDate(e.target.value)}
                          onFocus={(e) => e.target.showPicker()}
                          onClick={(e) => e.target.showPicker()}
                          className="w-full p-3 pl-12 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none [&::-webkit-calendar-picker-indicator]:hidden"
                          placeholder="dd-mm-yyyy"
                        />
                        <CalenderIcon
                          className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none"
                          width={20}
                          height={20}
                          stroke="#000"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[16px] font-bold text-dark mb-2">
                        Expiry Date <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(e.target.value)}
                          onFocus={(e) => e.target.showPicker()}
                          onClick={(e) => e.target.showPicker()}
                          className="w-full p-3 pl-12 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none [&::-webkit-calendar-picker-indicator]:hidden"
                          placeholder="dd-mm-yyyy"
                        />
                        <CalenderIcon
                          className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none"
                          width={20}
                          height={20}
                          stroke="#000"
                        />
                      </div>
                    </div>
                  </div>

                  {
                    selectedProduct && (
                      <div className="border-2 flex items-center gap-3 border-[#00C950] bg-[#F0FDF4] rounded-xl p-4">
                        <IIcon width={25} height={25} stroke={'#00C950'} />
                        <div>
                          <h1 className='font-bold text-[16px] text-dark'>Status: Fresh</h1>
                          <p className='font-normal text-sm text-[#00A63E]'>
                            {expiryDate ? `${Math.ceil((new Date(expiryDate) - new Date()) / (1000 * 60 * 60 * 24))} days until expiry` : 'Select expiry date'}
                          </p>
                        </div>
                      </div>
                    )
                  }

                  {/* Supplier */}
                  <div>
                    <label className="block text-[16px] font-bold text-dark mb-2">
                      {isStoreRole ? 'Regional Supplier' : 'Supplier'} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={supplier}
                        onChange={(e) => setSupplier(e.target.value)}
                        className="w-full p-3 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none appearance-none cursor-pointer"
                      >
                        <option value="">{isStoreRole ? 'Select a regional supplier' : 'Select a supplier'}</option>
                        {suppliers.map((s, index) => (
                          <option key={index} value={s}>{s}</option>
                        ))}
                      </select>
                      <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" width={16} height={16} />
                    </div>
                  </div>

                  {/* Received Date */}
                  <div>
                    <label className="block text-[16px] font-bold text-dark mb-2">
                      Received Date <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={receivedDate}
                        onChange={(e) => setReceivedDate(e.target.value)}
                        onFocus={(e) => e.target.showPicker()}
                        onClick={(e) => e.target.showPicker()}
                        className="w-full p-3 pl-12 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none [&::-webkit-calendar-picker-indicator]:hidden"
                        placeholder="dd-mm-yyyy"
                      />
                      <CalenderIcon
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none"
                        width={20}
                        height={20}
                        stroke="#000"
                      />
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-[16px] font-bold text-dark mb-2">
                      Notes (Optional)
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add any additional notes about this batch..."
                      className="w-full p-3 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none min-h-[100px] resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right column - Batch Summary */}
        <div>
          <Card className="p-6 bg-blue-50 border border-blue-200">
            <h3 className="font-semibold text-dark mb-2">Batch Summary</h3>
            {
              selectedProduct && (
                <div className="space-y-2">
                  <div className="flex flex-col border-b pb-3 border-bordrColor">
                    <span className="text-sm text-[#4A5565]">Product</span>
                    <span className="font-bold text-[16px] text-dark mt-2">{selectedProduct?.name || 'Not selected'}</span>
                    <span className='text-[#4A5565] font-normal text-sm mt-1'>{selectedProduct?.category}</span>
                  </div>
                  <div className="flex flex-col border-b pb-3 border-bordrColor">
                    <span className="text-sm text-[#4A5565]">Batch Number</span>
                    <span className="font-bold text-[16px] font-Inconsolata mt-2 text-dark">{batchNumber || 'MIKL-2026-0216'}</span>
                  </div>
                  <div className="flex flex-col border-b pb-3 border-bordrColor">
                    <span className="text-sm text-gray-600">Quantity</span>
                    <span className="font-bold text-3xl mt-2 text-[#9810FA]">{quantity || '0'} {unit}</span>
                  </div>
                  <div className='flex flex-col border-b border-bordrColor pb-4 gap-3'>
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-600">Manufacture Date</span>
                      <div className='flex gap-2 items-center mt-1'>
                        <CalenderIcon width={16} height={16} stroke={'#99A1AF'} />
                        <span className="font-bold text-[16px] text-dark">{formatDate(manufactureDate)}</span>
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-600">Expiry Date</span>
                      <div className='flex gap-2 items-center mt-1'>
                        <CalenderIcon width={16} height={16} stroke={'#99A1AF'} />
                        <span className="font-bold text-[16px] text-dark">{formatDate(expiryDate)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-600">{isStoreRole ? 'Regional Supplier' : 'Supplier'}</span>
                    <span className="font-bold text-[16px] text-dark mt-2">{supplier || 'Not selected'}</span>
                  </div>
                  {manufactureDate && expiryDate && (
                    <div className="flex justify-between items-center text-sm pt-2">
                      <span className="text-gray-600">Shelf Life:</span>
                      <span className="font-medium text-dark">
                        {Math.ceil((new Date(expiryDate) - new Date(manufactureDate)) / (1000 * 60 * 60 * 24))} days
                      </span>
                    </div>
                  )}
                </div>
              )
            }

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 pt-4 mt-4">
              <button
                onClick={handleSubmitClick}
                className="w-full px-4 py-3 bg-[#00A63E] text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors"
              >
                Add Batch
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Product Selection Modal - Use single selection mode */}
      <SelectProductModal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        onSelectProducts={handleProductSelect}
        selectionMode="single"
      />
      
      {/* Confirm Batch Details Modal */}
      <ConfirmBatchDetailsModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        batchData={getBatchDataForConfirmation()}
        onConfirm={handleConfirmAdd}
      />
    </div>
  );
};

export default AddNewBatch;
// AutoGeneratePO.jsx
import React, { useState } from 'react'
import Dialog from '../../../components/DeshBoardComponents/common/Dialog'
import { toast } from 'sonner'
import { AlertIcon, BoxIcon, CrocryIcon } from '../../../assets/SvgIcons/SvgIcons'

const AutoGeneratePO = ({ isOpen, onClose }) => {
  const [selectedItems, setSelectedItems] = useState([1, 2, 3, 4]) // Initially all 4 items selected
  const [autoGeneration, setAutoGeneration] = useState(true) // Radio toggle state
  const [isGenerating, setIsGenerating] = useState(false) // Loading state for PO generation

  // Sample low stock items data
  const lowStockItems = [
    {
      id: 1,
      product: 'Amul Full Cream Milk',
      sku: 'MILK001',
      currentStock: 5,
      minStock: 20,
      unit: 'L',
      reorderQty: 50,
      supplier: 'Amul Dairy',
      estCost: 2750,
      selected: true
    },
    {
      id: 2,
      product: 'Fresh Paneer',
      sku: 'PNR001',
      currentStock: 0,
      minStock: 10,
      unit: 'kg',
      reorderQty: 25,
      supplier: 'Amul Dairy',
      estCost: 5000,
      selected: true
    },
    {
      id: 3,
      product: 'Aashirvaad Atta',
      sku: 'ATA001',
      currentStock: 15,
      minStock: 25,
      unit: 'kg',
      reorderQty: 100,
      supplier: 'ITC Limited',
      estCost: 5500,
      selected: true
    },
    {
      id: 4,
      product: 'Britannia Bread',
      sku: 'BRD001',
      currentStock: 3,
      minStock: 15,
      unit: 'pcs',
      reorderQty: 30,
      supplier: 'Britannia Industries',
      estCost: 1050,
      selected: true
    }
  ];

  // Recent POs data
  const recentPOs = [
    {
      id: 'AUTO-PO-2025-001',
      supplier: 'Amul Dairy',
      items: 2,
      amount: 7750,
      date: '12/1/2025',
      status: 'Sent'
    }
  ];

  const totalSelected = selectedItems.length;
  const totalEstValue = lowStockItems
    .filter(item => selectedItems.includes(item.id))
    .reduce((sum, item) => sum + item.estCost, 0);

  const toggleItemSelection = (itemId) => {
    if (!isGenerating) { // Prevent selection changes while generating
      setSelectedItems(prev => 
        prev.includes(itemId)
          ? prev.filter(id => id !== itemId)
          : [...prev, itemId]
      );
    }
  };

  const selectAll = () => {
    if (!isGenerating) {
      setSelectedItems(lowStockItems.map(item => item.id));
    }
  };

  const deselectAll = () => {
    if (!isGenerating) {
      setSelectedItems([]);
    }
  };

  const handleGeneratePO = () => {
    if (selectedItems.length === 0) {
      toast.error('Please select at least one item to generate PO');
      return;
    }

    setIsGenerating(true);

    // Simulate API call for 2 seconds
    setTimeout(() => {
      toast.success(`${selectedItems.length} purchase order(s) generated successfully`);
      setIsGenerating(false);
      onClose();
    }, 2000);
  };

  const footer = (
    <div className="flex justify-end gap-3">
      <button
        onClick={onClose}
        disabled={isGenerating}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Cancel
      </button>
      <button
        onClick={handleGeneratePO}
        disabled={isGenerating || selectedItems.length === 0}
        className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 min-w-[200px] justify-center"
      >
        {isGenerating ? (
          <>
            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Creating POs...</span>
          </>
        ) : (
          <>
            <span>Generate Purchase Orders</span>
            {selectedItems.length > 0 && (
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
                {selectedItems.length}
              </span>
            )}
          </>
        )}
      </button>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={isGenerating ? undefined : onClose} // Prevent closing while generating
      title="Auto Purchase Order Generator"
      size="lg"
      footer={footer}
      showCloseButton={!isGenerating} // Hide close button while generating
      closeOnClickOutside={!isGenerating} // Prevent closing while generating
      closeOnEsc={!isGenerating} // Prevent closing while generating
    >
      <div className="space-y-6">
        {/* Header Section with Radio Toggle */}
        <div className='p-4'>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[16px] leading-6 font-inter font-medium text-gray-800">Automatic PO Generation</h3>
            
            {/* Radio Toggle Button */}
            <label className={`relative inline-flex items-center cursor-pointer ${isGenerating ? 'opacity-50 pointer-events-none' : ''}`}>
              <input
                type="checkbox"
                className="sr-only peer"
                checked={autoGeneration}
                onChange={() => setAutoGeneration(!autoGeneration)}
                disabled={isGenerating}
              />
              <div className={`
                w-11 h-6 rounded-full 
                peer-checked:after:translate-x-5 
                after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                after:bg-white after:border-gray-300 after:border after:rounded-full
                after:h-5 after:w-5 after:transition-all
                ${autoGeneration
                  ? 'bg-green-600 after:translate-x-5'
                  : 'bg-gray-200 after:translate-x-0'
                }
              `}></div>
             
            </label>
          </div>
          <p className="text-sm font-inter font-normal text-[#8D8886] mb-4">Automatically generate POs when stock falls below reorder point</p>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className=" rounded-xl bg-[#FDF2F2] p-4 border border-white ">
              <div className="flex items-center gap-2 mb-1">
                <AlertIcon width={16} height={16} stroke={'#AD3133'}/>
                <span className="text-xs font-inter text-[#9F4D4F] font-medium leading-6">LOW STOCK ITEMS</span>
              </div>
              <span className="text-2xl font-bold text-[#9F4D4F]">{lowStockItems.length}</span>
            </div>
            
            <div className="bg-white flex flex-col justify-between rounded-xl border border-bordrColor p-4">
              <div className="flex items-center gap-2 mb-1">
                <CrocryIcon width={16} height={16} stroke={'#4E6AAF'}/>
                <span className="text-xs font-medium font-inter leading-4 text-[#4E6AAF]">SELECTED FOR PO</span>
              </div>
              <span className="text-2xl font-inter leading-8 font-bold text-[#4E6AAF]">{totalSelected}</span>
            </div>
            
            <div className="bg-white rounded-xl border flex justify-between flex-col border-bordrColor p-4">
              <div className="flex items-center gap-2 mb-1">
                <BoxIcon width={16} height={16} stroke={'#52896D'}/>

                <span className="text-xs font-inter font-medium text-[#52896D]">EST. ORDER VALUE</span>
              </div>
              <span className="text-2xl font-inter font-bold text-[#52896D]">₹{totalEstValue.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Items Below Reorder Point */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-bold font-inter leading-5  text-gray-800">Items Below Reorder Point</h4>
            
            {/* Select All / Deselect All Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={selectAll}
                disabled={isGenerating}
                className="text-xs px-3 py-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Select All
              </button>
              <button
                onClick={deselectAll}
                disabled={isGenerating}
                className="text-xs px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Deselect All
              </button>
            </div>
          </div>
          
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-3 px-4 py-2 border-b-0 bg-[#e2ebf7] rounded-t-lg border border-bordrColor text-xs font-medium text-[#8D8886]">
            <div className="col-span-4">Product</div>
            <div className="col-span-2">Current / Min</div>
            <div className="col-span-2">Reorder Qty</div>
            <div className="col-span-2">Supplier</div>
            <div className="col-span-2 text-right">Est. Cost</div>
          </div>

          {/* Table Body */}
          <div className="space-y-1 max-h-64 border rounded-b-lg pb-2 border-bordrColor overflow-y-auto">
            {lowStockItems.map((item) => (
              <div 
                key={item.id}
                className={`grid grid-cols-12 gap-3 px-4 py-3  cursor-pointer transition-colors ${
                  selectedItems.includes(item.id) 
                    ? 'bg-green-50 ' 
                    : 'hover:bg-gray-50  '
                } ${isGenerating ? 'opacity-50 pointer-events-none' : ''}`}
                onClick={() => toggleItemSelection(item.id)}
              >
                <div className="col-span-4 flex items-start gap-2">
                  {/* Custom Rounded Checkbox */}
                  <div className="relative flex items-center justify-center mt-1">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.id)}
                      onChange={() => toggleItemSelection(item.id)}
                      disabled={isGenerating}
                      className="sr-only peer"
                    />
                    <div className={`
                      w-5 h-5 rounded-full border-2 flex items-center justify-center
                      transition-all duration-200 cursor-pointer
                      ${selectedItems.includes(item.id)
                        ? 'bg-green-500 border-green-500'
                        : 'bg-white border-gray-300 hover:border-gray-400'
                      }
                      ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}
                    `}>
                      {selectedItems.includes(item.id) && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{item.product}</div>
                    <div className="text-xs text-gray-500">{item.sku}</div>
                  </div>
                </div>
                <div className="col-span-2 text-sm text-gray-900 flex items-center">
                  {item.currentStock} / {item.minStock} {item.unit}
                </div>
                <div className="col-span-2 text-sm text-gray-900 flex items-center">
                  {item.reorderQty} {item.unit}
                </div>
                <div className="col-span-2 text-sm text-gray-900 flex items-center">
                  {item.supplier}
                </div>
                <div className="col-span-2 text-sm font-medium text-gray-900 flex items-center justify-end">
                  ₹{item.estCost.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Auto-Generated POs */}
        <div>
          <h4 className="text-base font-semibold text-gray-800 mb-3">Recent Auto-Generated POs</h4>
          <div className="bg-gray-50 rounded-lg p-4">
            {recentPOs.map((po) => (
              <div key={po.id} className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900">{po.id}</span>
                    <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full">
                      {po.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    {po.supplier} • {po.items} items
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900">₹{po.amount.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">{po.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  )
}

export default AutoGeneratePO
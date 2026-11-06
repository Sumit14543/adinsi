// CreatePOModal.jsx
import React, { useState, useEffect, useRef } from 'react';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import { DusterbeenIcon, PlusIcon } from '../../../assets/SvgIcons/SvgIcons';
import { GetSuppliers } from '../../../lib/CS_Api';
import { getStoredRegionalSuppliers } from '../Suppliers/regionalSupplierData';
import { ChevronDown, Search } from 'lucide-react';
import { toast } from 'sonner';

const DEFAULT_SUPPLIERS = [
  'Fresh Foods Supply Co.',
  'Dairy Fresh Farms',
  'Bakery Express',
  'Beverage World',
  'Spice Hub',
  'Meat & More',
  'Organic Harvest',
  'Amul Dairy',
  'Modern Bakery',
  'Green Valley Farms',
  'Kashmir Fruits Ltd'
];

const UNIT_OPTIONS = [
  { value: 'kg', label: 'kg' },
  { value: 'g', label: 'g' },
  { value: 'ltr', label: 'ltr' },
  { value: 'ml', label: 'ml' },
  { value: 'pcs', label: 'pcs' },
  { value: 'packet', label: 'pkt' },
  { value: 'dozen', label: 'doz' },
];

/**
 * MultiSelectSupplierDropdown
 * Positioned absolute directly on the supplier cell container so it originates
 * right from the button without any top-of-screen jumping.
 */
const MultiSelectSupplierDropdown = ({
  selectedValues = [],
  onChange,
  options = [],
  placeholder = 'Select supplier',
  disabled = false,
  direction = 'down'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef(null);

  // Click outside listener
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const toggleSupplier = (val) => {
    if (selectedValues.includes(val)) {
      onChange(selectedValues.filter(s => s !== val));
    } else {
      onChange([...selectedValues, val]);
    }
  };

  const selectAll = () => {
    const all = options.map(o => (typeof o === 'string' ? o : o.value));
    onChange(all);
  };

  const clearAll = () => {
    onChange([]);
  };

  const filteredOptions = options.filter(opt => {
    const name = typeof opt === 'string' ? opt : (opt.label || opt.value);
    return String(name).toLowerCase().includes(search.toLowerCase());
  });

  const renderTriggerLabel = () => {
    if (!selectedValues || selectedValues.length === 0) {
      return <span className="text-gray-400 font-normal">{placeholder}</span>;
    }
    if (selectedValues.length === 1) {
      return <span className="text-gray-800 font-medium truncate">{selectedValues[0]}</span>;
    }
    return (
      <div className="flex items-center gap-1.5 truncate">
        <span className="bg-emerald-100 text-emerald-800 text-[11px] font-semibold px-1.5 py-0.5 rounded shrink-0">
          {selectedValues.length} selected
        </span>
        <span className="text-xs text-gray-700 truncate">
          {selectedValues.join(', ')}
        </span>
      </div>
    );
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => {
          e.stopPropagation();
          if (!disabled) setIsOpen(prev => !prev);
        }}
        className={`w-full flex items-center justify-between gap-2 border border-gray-200 rounded-lg px-3 py-2 text-xs bg-white text-gray-800 hover:border-gray-300 transition-colors cursor-pointer select-none ${
          isOpen ? 'ring-2 ring-[#00C900] border-transparent' : ''
        } ${disabled ? 'bg-gray-100 cursor-not-allowed opacity-60' : ''}`}
      >
        <div className="truncate min-w-0 flex-1 text-left">
          {renderTriggerLabel()}
        </div>
        <ChevronDown
          className={`w-3.5 h-3.5 text-gray-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div
          className={`absolute ${
            direction === 'up' ? 'bottom-full mb-1.5 origin-bottom' : 'top-full mt-1.5 origin-top'
          } left-0 w-68 bg-white rounded-xl shadow-2xl border border-gray-200 p-2.5 z-50 animate-in fade-in zoom-in-95 duration-100`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search box inside dropdown */}
          <div className="flex items-center px-2 py-1.5 bg-gray-50 border border-gray-200 rounded-lg mb-2">
            <Search className="w-3.5 h-3.5 text-gray-400 mr-1.5 shrink-0" />
            <input
              type="text"
              placeholder="Search suppliers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-xs text-gray-800 outline-none"
              autoFocus
            />
          </div>

          {/* Quick Select All / Clear All */}
          <div className="flex items-center justify-between px-1 pb-1.5 mb-1.5 border-b border-gray-100 text-[11px]">
            <button
              type="button"
              onClick={selectAll}
              className="text-[#00A63E] hover:underline font-semibold cursor-pointer"
            >
              Select All
            </button>
            <button
              type="button"
              onClick={clearAll}
              className="text-red-500 hover:underline font-medium cursor-pointer"
            >
              Clear All
            </button>
          </div>

          {/* Suppliers Checkbox List */}
          <div className="max-h-44 overflow-y-auto space-y-1 pr-1">
            {filteredOptions.length === 0 ? (
              <p className="text-center text-xs text-gray-400 py-3">No suppliers found</p>
            ) : (
              filteredOptions.map((opt, i) => {
                const val = typeof opt === 'string' ? opt : opt.value;
                const label = typeof opt === 'string' ? opt : (opt.label || opt.value);
                const isChecked = selectedValues.includes(val);

                return (
                  <label
                    key={val || i}
                    className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs cursor-pointer select-none transition-colors ${
                      isChecked ? 'bg-emerald-50 text-emerald-900 font-medium' : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleSupplier(val)}
                      className="w-4 h-4 rounded text-[#00C900] accent-[#00C900] border-gray-300 focus:ring-[#00C900] cursor-pointer shrink-0"
                    />
                    <span className="truncate">{label}</span>
                  </label>
                );
              })
            )}
          </div>

          {/* Footer with selection count and Done button */}
          <div className="flex items-center justify-between pt-2 mt-2 border-t border-gray-100 px-1">
            <span className="text-[11px] text-gray-500 font-medium">
              {selectedValues.length} selected
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-3 py-1 bg-[#00C900] hover:bg-green-600 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer shadow-2xs"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const CreatePOModal = ({ isOpen, onClose, onCreatePO, isCentralHubAdmin: propIsCentralHubAdmin }) => {
  const rawRole = String(localStorage.getItem('role') || localStorage.getItem('userRole') || '').toUpperCase();
  const isCentralHubAdmin = propIsCentralHubAdmin ?? (['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(rawRole) && !rawRole.includes('INVENTORY'));

  // Restore draft from sessionStorage if page is refreshed
  const [formData, setFormData] = useState(() => {
    try {
      const saved = sessionStorage.getItem('central_hub_restock_draft');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) {
          return parsed;
        }
      }
    } catch {}
    return {
      expectedDelivery: '',
      notes: '',
      items: [{ name: '', suppliers: [], quantity: '', unit: 'kg', price: '' }]
    };
  });
  const [isLoading, setIsLoading] = useState(false);

  // Sync draft to sessionStorage on changes
  useEffect(() => {
    try {
      if (isOpen) {
        sessionStorage.setItem('central_hub_restock_draft', JSON.stringify(formData));
      }
    } catch {}
  }, [formData, isOpen]);

  const [supplierOptions, setSupplierOptions] = useState(() =>
    DEFAULT_SUPPLIERS.map(s => ({ value: s, label: s }))
  );

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const regional = getStoredRegionalSuppliers() || [];
        const res = await GetSuppliers({ page: 1, length: 100, is_active: true });
        const central = res?.data?.data || [];

        const combined = new Set(DEFAULT_SUPPLIERS);
        central.forEach(s => {
          const name = s.supp_name || s.name;
          if (name) combined.add(name);
        });
        regional.forEach(s => {
          const name = s.supp_name || s.name;
          if (name) combined.add(name);
        });

        setSupplierOptions(Array.from(combined).map(name => ({ value: name, label: name })));
      } catch (e) {
        // Fallback to defaults
      }
    };
    fetchSuppliers();
  }, []);

  const handleDateChange = (e) => {
    setFormData(prev => ({ ...prev, expectedDelivery: e.target.value }));
  };

  const handleNotesChange = (e) => {
    setFormData(prev => ({ ...prev, notes: e.target.value }));
  };

  const handleItemChange = (index, field, value) => {
    setFormData(prev => {
      const updatedItems = [...prev.items];
      updatedItems[index] = {
        ...updatedItems[index],
        [field]: value
      };
      return {
        ...prev,
        items: updatedItems
      };
    });
  };

  const handleItemSuppliersChange = (index, selectedSuppliers) => {
    setFormData(prev => {
      const updatedItems = [...prev.items];
      updatedItems[index] = {
        ...updatedItems[index],
        suppliers: selectedSuppliers
      };
      return {
        ...prev,
        items: updatedItems
      };
    });
  };

  const addNewItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { name: '', suppliers: [], quantity: '', unit: 'kg', price: '' }]
    }));
  };

  const removeItem = (index) => {
    if (formData.items.length > 1) {
      setFormData(prev => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index)
      }));
    } else {
      toast.error('At least one item is required');
    }
  };

  const calculateItemTotal = (item) => {
    const quantity = parseFloat(item.quantity) || 0;
    const price = parseFloat(item.price) || 0;
    return quantity * price;
  };

  const calculateGrandTotal = () => {
    return formData.items.reduce((sum, item) => sum + calculateItemTotal(item), 0);
  };

  const handleModalClose = () => {
    sessionStorage.removeItem('central_hub_restock_draft');
    sessionStorage.removeItem('central_hub_restock_modal_open');
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('modal');
      url.searchParams.delete('create');
      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch {}
    onClose();
  };

  const handleSubmit = () => {
    if (!formData.expectedDelivery) {
      toast.error('Please select expected delivery date');
      return;
    }

    // Validate items
    const invalidItems = formData.items.filter(
      item => !item.name?.trim() || !item.quantity || parseFloat(item.quantity) <= 0 || !item.price || parseFloat(item.price) <= 0
    );

    if (invalidItems.length > 0) {
      toast.error('Please fill all item details with valid quantities and prices');
      return;
    }

    // Check each item has at least one supplier
    const missingSupplier = formData.items.find(
      item => !item.suppliers || item.suppliers.length === 0
    );
    if (missingSupplier) {
      toast.error(`Please select at least one supplier for "${missingSupplier.name || 'each item'}"`);
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const processedItems = formData.items.map((item, idx) => {
        const itemSuppliers = item.suppliers || [];
        return {
          ...item,
          sku: `${item.name ? item.name.substring(0, 3).toUpperCase() : 'SKU'}${idx + 101}`,
          supplier: itemSuppliers.join(', '),
          suppliers: itemSuppliers,
          quantity: parseFloat(item.quantity),
          price: parseFloat(item.price),
          total: parseFloat(item.quantity) * parseFloat(item.price)
        };
      });

      const allDistinctSuppliers = Array.from(new Set(processedItems.flatMap(p => p.suppliers || [])));
      const overallSupplier = allDistinctSuppliers.length === 1
        ? allDistinctSuppliers[0]
        : (allDistinctSuppliers.length > 1 ? allDistinctSuppliers.join(', ') : 'Multiple Suppliers');

      const uniqueSuffix = Date.now().toString().slice(-4);
      const newPO = {
        ...formData,
        id: Date.now(),
        requestId: `${isCentralHubAdmin ? 'REQ' : 'PO'}-${new Date().getFullYear()}-${uniqueSuffix}`,
        poNumber: `${isCentralHubAdmin ? 'REQ' : 'PO'}-${new Date().getFullYear()}-${uniqueSuffix}`,
        grnNumber: `GRN-${new Date().getFullYear()}-${uniqueSuffix}`,
        store: isCentralHubAdmin ? 'Central Hub' : 'Koramangala Store',
        supplier: overallSupplier,
        suppliersList: allDistinctSuppliers,
        items: processedItems,
        itemsCount: processedItems.length,
        createdDate: new Date().toISOString().split('T')[0],
        createdAt: new Date().toISOString(),
        status: 'pending',
        totalAmount: calculateGrandTotal(),
        itemsList: processedItems.map((p) => ({
          name: p.name,
          sku: p.sku,
          supplier: p.supplier,
          suppliers: p.suppliers,
          orderedQty: p.quantity,
          receivedQty: 0,
          unit: p.unit,
          price: p.price,
          total: p.total
        }))
      };

      try {
        const existing = JSON.parse(localStorage.getItem('generated_purchase_orders') || '[]');
        localStorage.setItem('generated_purchase_orders', JSON.stringify([newPO, ...existing]));
      } catch (err) {}

      if (isCentralHubAdmin) {
        try {
          const existingReqs = JSON.parse(localStorage.getItem('restocking_requests') || '[]');
          localStorage.setItem('restocking_requests', JSON.stringify([newPO, ...existingReqs]));
        } catch (err) {}
      }

      sessionStorage.removeItem('central_hub_restock_draft');
      sessionStorage.removeItem('central_hub_restock_modal_open');
      try {
        const url = new URL(window.location.href);
        url.searchParams.delete('modal');
        url.searchParams.delete('create');
        window.history.replaceState(window.history.state, '', url.pathname + url.search);
      } catch {}

      onCreatePO?.(newPO);
      toast.success(isCentralHubAdmin ? 'Restock created successfully' : 'Purchase Order created successfully');

      setIsLoading(false);

      // Reset form and close
      setFormData({
        expectedDelivery: '',
        notes: '',
        items: [{ name: '', suppliers: [], quantity: '', unit: 'kg', price: '' }]
      });
      onClose();
    }, 1000);
  };

  const footer = (
    <div className="flex justify-end gap-3">
      <button
        onClick={handleModalClose}
        disabled={isLoading}
        className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-sm"
      >
        Cancel
      </button>
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="px-6 py-2 bg-[#00C900] text-white rounded-lg hover:bg-green-600 transition-colors font-medium disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2 min-w-45 justify-center cursor-pointer shadow-sm text-sm"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Creating...</span>
          </>
        ) : (
          isCentralHubAdmin ? 'Restock' : 'Create Purchase Order'
        )}
      </button>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={handleModalClose}
      title={isCentralHubAdmin ? "Restock" : "Create Purchase Order"}
      size="full"
      footer={footer}
    >
      <div className="space-y-6">
        {/* Top: Expected Delivery Date */}
        <div className="max-w-xs">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Expected Delivery <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.expectedDelivery}
            onChange={handleDateChange}
            disabled={isLoading}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00C900] focus:border-transparent outline-none disabled:bg-gray-100 disabled:cursor-not-allowed bg-white text-sm"
            min={new Date().toISOString().split('T')[0]}
          />
          <p className="text-xs text-gray-500 mt-1">dd-mm-yyyy</p>
        </div>

        {/* Order Items */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="block text-sm font-medium text-gray-700">
              Order Items <span className="text-red-500">*</span>
            </label>
            <button
              onClick={addNewItem}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-white text-dark rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium border border-bordrColor disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <PlusIcon width={16} height={16} stroke={'#000'}/>
              Add Item
            </button>
          </div>

          {/* Items Table with plenty of room below so dropdown never clips */}
          <div className="border border-gray-200 rounded-lg overflow-x-auto min-h-[300px] pb-32">
            <table className="w-full">
              <thead className="bg-[#eff6ff]">
                <tr>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 min-w-48">Product Name</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 min-w-28">SKU</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 min-w-64">Supplier</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 min-w-36">Qty</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 min-w-28">Unit Price</th>
                  <th className="text-right py-3 px-4 text-xs font-medium text-gray-700 min-w-24">Total</th>
                  <th className="py-3 px-4 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {formData.items.map((item, index) => {
                  const isNearBottom = index >= formData.items.length - 1 && formData.items.length >= 3;
                  return (
                    <tr key={index} className="hover:bg-gray-50/50">
                      {/* Product Name */}
                      <td className="py-3 px-4">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                          placeholder="Enter product name"
                          disabled={isLoading}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-[#00C900] focus:border-transparent outline-none text-sm disabled:bg-gray-100 disabled:cursor-not-allowed bg-white"
                        />
                      </td>

                      {/* SKU */}
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-500 font-mono">
                          {item.name ? item.name.substring(0, 3).toUpperCase() + (index + 1) : 'Auto-generated'}
                        </span>
                      </td>

                      {/* Multi-Select Supplier Dropdown with Checkboxes */}
                      <td className="py-3 px-4">
                        <MultiSelectSupplierDropdown
                          selectedValues={item.suppliers || []}
                          onChange={(newVals) => handleItemSuppliersChange(index, newVals)}
                          options={supplierOptions}
                          placeholder="Select supplier"
                          disabled={isLoading}
                          direction={isNearBottom ? 'up' : 'down'}
                        />
                      </td>

                      {/* Qty & Unit */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            min="0"
                            step="any"
                            placeholder="0"
                            disabled={isLoading}
                            className="w-18 px-2.5 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-[#00C900] focus:border-transparent outline-none text-sm disabled:bg-gray-100 disabled:cursor-not-allowed bg-white"
                          />
                          <CustomDropdown
                            value={item.unit}
                            onChange={(val) => handleItemChange(index, 'unit', val)}
                            options={UNIT_OPTIONS}
                            disabled={isLoading}
                            className="w-18"
                            triggerClassName="w-full !rounded-lg border-gray-200 !px-2 !py-2 text-xs bg-white text-gray-700"
                            menuClassName="w-22 max-h-48 shadow-lg z-50"
                          />
                        </div>
                      </td>

                      {/* Unit Price */}
                      <td className="py-3 px-4">
                        <input
                          type="number"
                          value={item.price}
                          onChange={(e) => handleItemChange(index, 'price', e.target.value)}
                          onWheel={(e) => e.target.blur()}
                          min="0"
                          step="any"
                          placeholder="0.00"
                          disabled={isLoading}
                          className="w-24 px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-[#00C900] focus:border-transparent outline-none text-sm disabled:bg-gray-100 disabled:cursor-not-allowed bg-white"
                        />
                      </td>

                      {/* Total */}
                      <td className="py-3 px-4 text-right text-sm font-medium text-gray-800">
                        ₹{calculateItemTotal(item).toFixed(2)}
                      </td>

                      {/* Action */}
                      <td className="py-3 px-4">
                        <button
                          onClick={() => removeItem(index)}
                          disabled={isLoading}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                          title="Remove item"
                        >
                          <DusterbeenIcon width={18} height={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Total outside the table - aligned to the right */}
          <div className="flex justify-end mt-4">
            <div className="bg-gray-50 px-6 py-3 rounded-lg border border-gray-200">
              <div className="flex items-center gap-8">
                <span className="font-medium text-gray-700">Total Amount:</span>
                <span className="font-bold text-xl text-dark">
                  ₹{calculateGrandTotal().toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notes
          </label>
          <textarea
            value={formData.notes}
            onChange={handleNotesChange}
            rows="3"
            placeholder="Additional notes for supplier..."
            disabled={isLoading}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00C900] focus:border-transparent outline-none resize-none disabled:bg-gray-100 disabled:cursor-not-allowed bg-white"
          />
        </div>
      </div>
    </Dialog>
  );
};

export default CreatePOModal;

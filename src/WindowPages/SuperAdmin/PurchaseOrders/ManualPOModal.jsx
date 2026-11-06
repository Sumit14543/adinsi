import React, { useState, useMemo } from 'react';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import { SearchIcon } from '../../../assets/SvgIcons/SvgIcons';
import { 
  Building2, 
  Calendar, 
  Check, 
  Plus, 
  Minus, 
  AlertCircle, 
  Package, 
  Sparkles,
  ShoppingBag
} from 'lucide-react';
import { toast } from 'sonner';

// Standard available products dataset for Central Hub
export const initialAvailableProducts = [
  {
    id: 1,
    name: 'Amul Taaza Homogenised Toned Milk 1L',
    sku: 'MILK-001',
    category: 'Dairy',
    unit: 'L',
    currentQuantity: 14,
    reorderLevel: 25,
    orderQuantity: 50,
    price: 54,
    supplier: 'Amul Dairy'
  },
  {
    id: 2,
    name: 'Aashirvaad Select Sharbati Atta 5kg',
    sku: 'ATTA-002',
    category: 'Staples',
    unit: 'kg',
    currentQuantity: 8,
    reorderLevel: 20,
    orderQuantity: 40,
    price: 285,
    supplier: 'ITC Limited'
  },
  {
    id: 3,
    name: 'Fortune Sunlite Refined Sunflower Oil 1L',
    sku: 'OIL-003',
    category: 'Oils',
    unit: 'L',
    currentQuantity: 5,
    reorderLevel: 15,
    orderQuantity: 30,
    price: 145,
    supplier: 'Adani Wilmar Ltd'
  },
  {
    id: 4,
    name: 'India Gate Feast Rozzana Basmati Rice 5kg',
    sku: 'RICE-005',
    category: 'Staples',
    unit: 'kg',
    currentQuantity: 12,
    reorderLevel: 20,
    orderQuantity: 35,
    price: 380,
    supplier: 'KRBL Limited'
  },
  {
    id: 5,
    name: 'Tata Salt Vacuum Evaporated 1kg',
    sku: 'SALT-004',
    category: 'Staples',
    unit: 'kg',
    currentQuantity: 45,
    reorderLevel: 30,
    orderQuantity: 0,
    price: 28,
    supplier: 'Tata Consumer Products'
  },
  {
    id: 6,
    name: 'Amul Salted Butter 500g',
    sku: 'BTR-001',
    category: 'Dairy',
    unit: 'pcs',
    currentQuantity: 6,
    reorderLevel: 15,
    orderQuantity: 25,
    price: 275,
    supplier: 'Amul Dairy'
  },
  {
    id: 7,
    name: 'Nescafe Classic Instant Coffee Glass Jar 200g',
    sku: 'COF-003',
    category: 'Beverages',
    unit: 'jars',
    currentQuantity: 9,
    reorderLevel: 20,
    orderQuantity: 20,
    price: 620,
    supplier: 'Nestlé India'
  },
  {
    id: 8,
    name: 'Tata Tea Gold Leaf Pouch 500g',
    sku: 'TEA-008',
    category: 'Beverages',
    unit: 'pkts',
    currentQuantity: 11,
    reorderLevel: 18,
    orderQuantity: 30,
    price: 310,
    supplier: 'Tata Consumer Products'
  },
  {
    id: 9,
    name: 'Cadbury Dairy Milk Silk Chocolate 150g',
    sku: 'CHK-002',
    category: 'Snacks',
    unit: 'pcs',
    currentQuantity: 18,
    reorderLevel: 25,
    orderQuantity: 20,
    price: 175,
    supplier: 'Mondelez India'
  },
  {
    id: 10,
    name: 'Parle-G Gold Glucose Biscuits 1kg',
    sku: 'BSC-010',
    category: 'Snacks',
    unit: 'pkts',
    currentQuantity: 32,
    reorderLevel: 25,
    orderQuantity: 0,
    price: 120,
    supplier: 'Parle Products'
  },
  {
    id: 11,
    name: 'Madhur Pure & Hygienic Sugar 5kg',
    sku: 'SGR-011',
    category: 'Staples',
    unit: 'kg',
    currentQuantity: 16,
    reorderLevel: 30,
    orderQuantity: 40,
    price: 240,
    supplier: 'Shree Renuka Sugars'
  },
  {
    id: 12,
    name: 'Surf Excel Matic Front Load Detergent 2kg',
    sku: 'DET-012',
    category: 'Household',
    unit: 'pkts',
    currentQuantity: 7,
    reorderLevel: 15,
    orderQuantity: 20,
    price: 430,
    supplier: 'Hindustan Unilever'
  }
];

const supplierList = [
  'All Suppliers',
  'Amul Dairy',
  'ITC Limited',
  'Adani Wilmar Ltd',
  'KRBL Limited',
  'Tata Consumer Products',
  'Nestlé India',
  'Mondelez India',
  'Parle Products',
  'Shree Renuka Sugars',
  'Hindustan Unilever'
];

const ManualPOModal = ({ isOpen, onClose, onCreatePO }) => {
  const [products, setProducts] = useState(initialAvailableProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSupplier, setSelectedSupplier] = useState('All Suppliers');
  const [expectedDelivery, setExpectedDelivery] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0];
  });
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Categories list
  const categories = useMemo(() => {
    const cats = Array.from(new Set(initialAvailableProducts.map(p => p.category)));
    return ['All', ...cats];
  }, []);

  // Update Reorder Level (active / editable field)
  const handleReorderLevelChange = (id, val) => {
    const parsed = val === '' ? '' : Math.max(0, parseInt(val, 10) || 0);
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, reorderLevel: parsed } : p))
    );
  };

  // Update Order Quantity (active / editable field)
  const handleOrderQtyChange = (id, val) => {
    const parsed = val === '' ? '' : Math.max(0, parseInt(val, 10) || 0);
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, orderQuantity: parsed } : p))
    );
  };

  // Step quantity with +/- buttons
  const handleStepOrderQty = (id, step) => {
    setProducts(prev =>
      prev.map(p => {
        if (p.id === id) {
          const current = typeof p.orderQuantity === 'number' ? p.orderQuantity : 0;
          const next = Math.max(0, current + step);
          return { ...p, orderQuantity: next };
        }
        return p;
      })
    );
  };

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedSupplier !== 'All Suppliers' && p.supplier !== selectedSupplier) return false;
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchSku = p.sku.toLowerCase().includes(q);
        if (!matchName && !matchSku) return false;
      }
      return true;
    });
  }, [products, selectedCategory, selectedSupplier, searchTerm]);

  // Order summary calculations
  const orderSummary = useMemo(() => {
    const selectedItems = products.filter(p => (Number(p.orderQuantity) || 0) > 0);
    const totalItems = selectedItems.length;
    const totalUnits = selectedItems.reduce((acc, p) => acc + (Number(p.orderQuantity) || 0), 0);
    const totalAmount = selectedItems.reduce((acc, p) => acc + ((Number(p.orderQuantity) || 0) * (p.price || 0)), 0);
    return {
      selectedItems,
      totalItems,
      totalUnits,
      totalAmount
    };
  }, [products]);

  // Quick auto-fill low stock items
  const handleAutoFillLowStock = () => {
    setProducts(prev =>
      prev.map(p => {
        if (p.currentQuantity <= p.reorderLevel) {
          const suggested = Math.max(p.reorderLevel * 2 - p.currentQuantity, 20);
          return { ...p, orderQuantity: suggested };
        }
        return p;
      })
    );
    toast.info('Auto-filled suggested order quantities for items below reorder level');
  };

  // Handle Form Submission
  const handleSubmit = () => {
    if (orderSummary.totalItems === 0) {
      toast.error('Please enter an order quantity greater than 0 for at least one product');
      return;
    }
    if (!expectedDelivery) {
      toast.error('Please select an expected delivery date');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const uniqueSuffix = Date.now().toString().slice(-4);
      const supplierName = selectedSupplier !== 'All Suppliers' 
        ? selectedSupplier 
        : (orderSummary.selectedItems[0]?.supplier || 'Central Hub Suppliers Co.');

      const newPO = {
        id: Date.now(),
        poNumber: `PO-CH-${new Date().getFullYear()}-${uniqueSuffix}`,
        grnNumber: `GRN-CH-${new Date().getFullYear()}-${uniqueSuffix}`,
        store: 'Central Hub Bengaluru',
        supplier: supplierName,
        expectedDelivery,
        notes: orderNotes,
        itemsCount: orderSummary.totalItems,
        totalAmount: orderSummary.totalAmount,
        status: 'pending',
        createdDate: new Date().toISOString().split('T')[0],
        requestType: 'Manual Central Hub Request',
        itemsList: orderSummary.selectedItems.map(item => ({
          name: item.name,
          sku: item.sku,
          orderedQty: Number(item.orderQuantity) || 0,
          currentQty: item.currentQuantity,
          reorderLevel: Number(item.reorderLevel) || 0,
          receivedQty: 0,
          unit: item.unit,
          price: item.price
        }))
      };

      try {
        const existing = JSON.parse(localStorage.getItem('generated_purchase_orders') || '[]');
        localStorage.setItem('generated_purchase_orders', JSON.stringify([newPO, ...existing]));
      } catch (err) {
        console.error('Failed to save manual PO', err);
      }

      onCreatePO?.(newPO);
      toast.success(`Manual Purchase Order ${newPO.poNumber} created successfully!`);
      setIsSubmitting(false);
      onClose();
    }, 600);
  };

  const footer = (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 w-full">
      <div className="flex items-center gap-4 text-xs font-inter text-gray-600">
        <div>
          Selected Products:{' '}
          <span className="font-bold text-dark text-sm">{orderSummary.totalItems}</span>
        </div>
        <div className="h-4 w-px bg-gray-300" />
        <div>
          Total Order Units:{' '}
          <span className="font-bold text-[#00A63E] text-sm">{orderSummary.totalUnits}</span>
        </div>
        <div className="h-4 w-px bg-gray-300" />
        <div>
          Estimated Total:{' '}
          <span className="font-bold text-dark text-sm">₹{orderSummary.totalAmount.toLocaleString()}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          className="px-5 py-2.5 border border-gray-300 rounded-xl text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting || orderSummary.totalItems === 0}
          className="px-6 py-2.5 bg-[#00A63E] hover:bg-green-700 text-white rounded-xl text-xs sm:text-sm font-bold transition shadow-xs disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
        >
          {isSubmitting ? (
            <span>Creating...</span>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" />
              <span>Create Purchase Order Request</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Manual Purchase Order Request — Central Hub"
      size="full"
      footer={footer}
    >
      <div className="space-y-4">
        {/* Header controls: Hub, Supplier & Expected Delivery */}
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Destination Central Hub
            </label>
            <div className="flex items-center gap-2 px-3.5 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-dark">
              <Building2 className="w-4 h-4 text-[#00A63E]" />
              <span>Bengaluru Central Hub (CH-BLR-01)</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Select Supplier <span className="text-red-500">*</span>
            </label>
            <CustomDropdown
              value={selectedSupplier}
              onChange={(val) => setSelectedSupplier(val)}
              options={supplierList.map(s => ({ value: s, label: s }))}
              placeholder="Select supplier"
              className="w-full"
              triggerClassName="w-full !rounded-xl border-gray-200 !px-3.5 !py-2 text-sm font-medium text-dark bg-white focus:ring-2 focus:ring-[#00A63E]"
              menuClassName="w-full max-h-56 shadow-lg z-50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Expected Delivery Date <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="date"
                value={expectedDelivery}
                onChange={(e) => setExpectedDelivery(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-3.5 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-dark outline-none focus:ring-2 focus:ring-[#00A63E]"
              />
            </div>
          </div>
        </div>

        {/* Filter and Search Bar with Quick Action */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white">
            <SearchIcon width={16} height={16} stroke="#99A1AF" />
            <input
              type="text"
              placeholder="Search available products by name, SKU..."
              className="w-full outline-none bg-transparent text-sm font-inter text-dark placeholder:text-[#99A1AF]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="text-gray-400 hover:text-gray-600 text-xs cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
              {categories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-white text-dark font-semibold shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAutoFillLowStock}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-green-50 hover:bg-green-100 text-[#00A63E] border border-green-200 rounded-xl text-xs font-semibold cursor-pointer transition shadow-2xs whitespace-nowrap"
              title="Automatically fill order quantities for products below reorder level"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#00A63E]" />
              <span>Fill Low Stock</span>
            </button>
          </div>
        </div>

        {/* Products Table Displaying:
            - Product Name
            - Current Quantity
            - Reorder Level (active / editable)
            - Order Quantity (active / editable)
        */}
        <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white max-h-[460px] overflow-y-auto hide-scrollbar shadow-xs">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
              <tr>
                <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Product Name
                </th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider text-center">
                  Current Quantity
                </th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider text-center">
                  Reorder Level <span className="text-gray-400 font-normal">(Editable)</span>
                </th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider text-center">
                  Order Quantity <span className="text-[#00A63E] font-semibold">(Editable)</span>
                </th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider text-right">
                  Estimated Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-inter text-sm">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400 text-sm">
                    No available products match your filter or search criteria.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const isLow = p.currentQuantity <= (Number(p.reorderLevel) || 0);
                  const isOrdering = (Number(p.orderQuantity) || 0) > 0;
                  const itemTotal = (Number(p.orderQuantity) || 0) * (p.price || 0);

                  return (
                    <tr
                      key={p.id}
                      className={`hover:bg-gray-50/80 transition-colors ${
                        isOrdering ? 'bg-green-50/20' : ''
                      }`}
                    >
                      {/* 1. Product Name */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            isLow ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-gray-100 text-gray-600'
                          }`}>
                            <Package className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-semibold text-dark text-sm leading-tight">{p.name}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs font-mono text-gray-500">{p.sku}</span>
                              <span className="text-xs text-gray-400">•</span>
                              <span className="text-xs text-gray-500">{p.category}</span>
                              <span className="text-xs text-gray-400">•</span>
                              <span className="text-xs text-gray-500 font-medium">₹{p.price}/{p.unit}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* 2. Current Quantity */}
                      <td className="py-3 px-4 text-center">
                        <div className="inline-flex flex-col items-center">
                          <span className={`font-bold text-sm ${isLow ? 'text-red-600' : 'text-gray-900'}`}>
                            {p.currentQuantity} {p.unit}
                          </span>
                          {isLow ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-md mt-0.5 border border-red-100">
                              <AlertCircle className="w-3 h-3" />
                              Low Stock
                            </span>
                          ) : (
                            <span className="text-[10px] text-green-700 bg-green-50 px-2 py-0.5 rounded-md mt-0.5 font-medium">
                              Sufficient
                            </span>
                          )}
                        </div>
                      </td>

                      {/* 3. Reorder Level — Active / Editable Field */}
                      <td className="py-3 px-4 text-center">
                        <div className="inline-flex items-center gap-1.5">
                          <input
                            type="number"
                            min="0"
                            value={p.reorderLevel}
                            onChange={(e) => handleReorderLevelChange(p.id, e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            placeholder="0"
                            className="w-20 px-2.5 py-1.5 text-center font-semibold text-dark bg-white border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#00A63E] focus:border-transparent outline-none transition-all hover:border-gray-400 shadow-2xs"
                            title="Edit Reorder Level threshold"
                          />
                          <span className="text-xs text-gray-500 font-medium w-6 text-left">{p.unit}</span>
                        </div>
                      </td>

                      {/* 4. Order Quantity — Active / Editable Field */}
                      <td className="py-3 px-4 text-center">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleStepOrderQty(p.id, -5)}
                            className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold transition cursor-pointer"
                            title="Decrease quantity by 5"
                          >
                            <Minus className="w-3 h-3" />
                          </button>

                          <input
                            type="number"
                            min="0"
                            value={p.orderQuantity}
                            onChange={(e) => handleOrderQtyChange(p.id, e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            placeholder="0"
                            className={`w-20 px-2.5 py-1.5 text-center font-bold text-sm rounded-lg border outline-none transition-all shadow-2xs ${
                              isOrdering
                                ? 'border-[#00A63E] bg-green-50/50 text-[#00A63E] focus:ring-2 focus:ring-[#00A63E]'
                                : 'border-gray-300 bg-white text-gray-700 focus:ring-2 focus:ring-[#00A63E]'
                            }`}
                            title="Enter Order Quantity"
                          />

                          <button
                            type="button"
                            onClick={() => handleStepOrderQty(p.id, 5)}
                            className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold transition cursor-pointer"
                            title="Increase quantity by 5"
                          >
                            <Plus className="w-3 h-3" />
                          </button>

                          <span className="text-xs text-gray-500 font-medium w-6 text-left">{p.unit}</span>
                        </div>
                      </td>

                      {/* Estimated Total */}
                      <td className="py-3 px-4 text-right">
                        <span className={`font-semibold text-sm ${isOrdering ? 'text-dark' : 'text-gray-400'}`}>
                          ₹{itemTotal.toLocaleString()}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Dialog>
  );
};

export default ManualPOModal;

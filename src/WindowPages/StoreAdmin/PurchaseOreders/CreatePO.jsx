import React, {useState, useEffect} from 'react';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { DusterbeenIcon, PlusIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';

// Helper to get current date in IST (YYYY-MM-DD)
const getCurrentISTDate = () => {
  const now = new Date();
  // Convert to IST by adding 5h30m to UTC
  const istOffset = 5.5 * 60 * 60 * 1000; // 5.5 hours in ms
  const istDate = new Date(now.getTime() + istOffset);
  const year = istDate.getUTCFullYear();
  const month = String(istDate.getUTCMonth() + 1).padStart(2, '0');
  const day = String(istDate.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const CreatePOModal = ({ isOpen, onClose, onCreatePO, initialData = null }) => {
  const [formData, setFormData] = useState({
    supplier: 'Central Hub',
    expectedDelivery: '',
    notes: '',
    items: [{ name: '', quantity: '', unit: 'kg', price: '' }]
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen && initialData && initialData.items && initialData.items.length > 0) {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 3);
      const defDelivery = futureDate.toISOString().split('T')[0];

      setFormData({
        supplier: initialData.supplier || 'Central Hub',
        expectedDelivery: initialData.expectedDelivery || defDelivery,
        notes: initialData.notes || (initialData.requestId ? `Restock order created for approved request ${initialData.requestId}` : ''),
        items: initialData.items.map(it => ({
          name: it.name || it.product || '',
          sku: it.sku || '',
          quantity: it.quantity !== undefined ? it.quantity : (it.orderQty || it.qty || ''),
          unit: it.unit || it.stockUnit || 'kg',
          price: it.price !== undefined ? it.price : (it.unitPrice || '')
        }))
      });
    } else if (!isOpen) {
      setFormData({
        supplier: 'Central Hub',
        expectedDelivery: '',
        notes: '',
        items: [{ name: '', quantity: '', unit: 'kg', price: '' }]
      });
    }
  }, [isOpen, initialData]);

  const handleSupplierChange = (e) => {
    setFormData({ ...formData, supplier: e.target.value });
  };

  const handleDateChange = (e) => {
    setFormData({ ...formData, expectedDelivery: e.target.value });
  };

  const handleNotesChange = (e) => {
    setFormData({ ...formData, notes: e.target.value });
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...formData.items];
    
    if (value === '' && (field === 'quantity' || field === 'price')) {
      updatedItems[index][field] = '';
    } else {
      updatedItems[index][field] = value;
    }
    
    setFormData({ ...formData, items: updatedItems });
  };

  const addNewItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { name: '', quantity: '', unit: 'kg', price: '' }]
    });
  };

  const removeItem = (index) => {
    if (formData.items.length > 1) {
      const updatedItems = formData.items.filter((_, i) => i !== index);
      setFormData({ ...formData, items: updatedItems });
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

  const handleSubmit = () => {
    if (!formData.expectedDelivery) {
      toast.error('Please select expected delivery date');
      return;
    }
    
    const invalidItems = formData.items.filter(
      item => !item.name || !item.quantity || parseFloat(item.quantity) <= 0 || !item.price || parseFloat(item.price) <= 0
    );
    
    if (invalidItems.length > 0) {
      toast.error('Please fill all item details with valid quantities and prices');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const processedItems = formData.items.map((item, idx) => ({
        ...item,
        name: item.name.trim(),
        sku: item.sku || (item.name ? item.name.substring(0, 3).toUpperCase() + '-SKU-' + (idx + 1) : `SKU-00${idx + 1}`),
        quantity: parseFloat(item.quantity),
        orderedQty: parseFloat(item.quantity),
        receivedQty: 0,
        price: parseFloat(item.price)
      }));

      const uniqueSuffix = Date.now().toString().slice(-4);
      const currentYear = new Date().getFullYear();
      const poNumber = `SO-${currentYear}-${uniqueSuffix}`;
      const grnNumber = `GRN-${currentYear}-${uniqueSuffix}`;

      let storeName = 'Noida Sector 62 Cloud Store';
      try {
        const u = JSON.parse(localStorage.getItem('user') || '{}');
        if (u?.store_name || u?.store) storeName = u.store_name || u.store;
      } catch (e) {}

      const newPO = {
        ...formData,
        id: Date.now(),
        poNumber,
        grnNumber,
        store: storeName,
        supplier: 'Central Hub',
        supplierDetails: {
          name: 'Central Hub',
          contact: 'Central Hub Operations Manager',
          email: 'hub.operations@adinsi.com',
          phone: '+91 98765 00001'
        },
        items: processedItems.map(i => i.name).filter(Boolean).join(', ') || 'Store Replenishment Products',
        itemsList: processedItems,
        itemsCount: processedItems.length,
        createdDate: new Date().toISOString().split('T')[0],
        status: 'pending',
        totalAmount: calculateGrandTotal(),
        priority: 'Medium',
        department: 'Store Operations'
      };

      // 1. Automatic GRN Creation: Save to generated_purchase_orders
      try {
        const existingPOs = JSON.parse(localStorage.getItem('generated_purchase_orders') || '[]');
        localStorage.setItem('generated_purchase_orders', JSON.stringify([newPO, ...existingPOs]));
      } catch (err) {
        console.error('Error saving stock order:', err);
      }

      // 2. Automatically generate GRN entry in updated_grns
      try {
        const existingUpdated = JSON.parse(localStorage.getItem('updated_grns') || '{}');
        existingUpdated[grnNumber] = {
          id: newPO.id,
          grnNumber: grnNumber,
          poNumber: poNumber,
          supplier: 'Central Hub',
          store: storeName,
          date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          items: newPO.itemsCount,
          expectedQty: processedItems.reduce((acc, i) => acc + (i.quantity || 0), 0),
          receivedQty: 0,
          amount: `₹${newPO.totalAmount.toLocaleString()}`,
          status: 'Pending',
          itemsList: newPO.itemsList
        };
        localStorage.setItem('updated_grns', JSON.stringify(existingUpdated));
      } catch (err) {
        console.error('Error auto-creating GRN:', err);
      }

      // 3. Dispatch storage event for real-time automatic workflow sync
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('storage'));
      }

      onCreatePO?.(newPO);
      toast.success(`Stock Order ${poNumber} created and GRN ${grnNumber} generated automatically!`);
      setIsLoading(false);
      setFormData({
        supplier: 'Central Hub',
        expectedDelivery: '',
        notes: '',
        items: [{ name: '', quantity: '', unit: 'kg', price: '' }]
      });
      onClose();
    }, 600);
  };

  const footer = (
    <div className="flex justify-end gap-3">
      <button
        onClick={onClose}
        disabled={isLoading}
        className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Cancel
      </button>
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="px-6 py-2 bg-[#00C900] text-white rounded-lg hover:bg-green-600 transition-colors font-medium disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2 min-w-[180px] justify-center"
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
          'Create Stock Order'
        )}
      </button>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Create Stock Order"
      size="full"
      footer={footer}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fulfillment Source (Central Hub)
            </label>
            <input
              type="text"
              readOnly
              value={formData.supplier || 'Central Hub'}
              disabled={true}
              className="w-full px-4 py-2 border border-gray-200 bg-gray-50 text-gray-800 font-medium rounded-lg text-sm outline-none cursor-default"
            />
            <p className="text-xs text-gray-400 mt-1">All store products are fulfilled directly by the single Central Hub</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expected Delivery <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.expectedDelivery}
              onChange={handleDateChange}
              disabled={isLoading}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00C900] focus:border-transparent outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
              min={getCurrentISTDate()} // ✅ Uses IST date for minimum
            />
            <p className="text-xs text-gray-500 mt-1">dd-mm-yyyy</p>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="block text-sm font-medium text-gray-700">
              Order Items <span className="text-red-500">*</span>
            </label>
            <button
              onClick={addNewItem}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-white text-dark rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium border border-bordrColor disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PlusIcon width={16} height={16} stroke={'#000'}/>
              Add Item
            </button>
          </div>

          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-[#EFF6FF]">
                <tr>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700">Product Name</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700">SKU</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700">Qty</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700">Unit Price</th>
                  <th className="text-right py-3 px-4 text-xs font-medium text-gray-700">Total</th>
                  <th className="py-3 px-4 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {formData.items.map((item, index) => (
                  <tr key={index} className="border-t border-gray-100">
                    <td className="py-3 px-4">
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                        placeholder="Enter product name"
                        disabled={isLoading}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-[#00C900] focus:border-transparent outline-none text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-500">
                        {item.name ? item.name.substring(0, 3).toUpperCase() + (index + 1) : 'Auto-generated'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                          onWheel={(e) => e.target.blur()}
                          min="0"
                          step="any"
                          placeholder="0"
                          disabled={isLoading}
                          className="w-20 px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-[#00C900] focus:border-transparent outline-none text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                        />
                        <select
                          value={item.unit}
                          onChange={(e) => handleItemChange(index, 'unit', e.target.value)}
                          disabled={isLoading}
                          className="w-16 px-2 py-2 border border-gray-200 rounded-lg text-sm bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
                        >
                          <option value="kg">kg</option>
                          <option value="g">g</option>
                          <option value="ltr">ltr</option>
                          <option value="ml">ml</option>
                          <option value="pcs">pcs</option>
                          <option value="packet">pkt</option>
                          <option value="dozen">doz</option>
                        </select>
                      </div>
                    </td>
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
                        className="w-24 px-3 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-[#00C900] focus:border-transparent outline-none text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                      />
                    </td>
                    <td className="py-3 px-4 text-right text-sm font-medium">
                      ₹{calculateItemTotal(item).toFixed(2)}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => removeItem(index)}
                        disabled={isLoading}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1 disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Remove item"
                      >
                        <DusterbeenIcon width={18} height={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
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
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00C900] focus:border-transparent outline-none resize-none disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>
      </div>
    </Dialog>
  );
};

export default CreatePOModal;
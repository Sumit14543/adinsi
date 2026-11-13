// ReviewSubmitRequestModal.jsx
// Exact popup matching Central Hub's Review Restocking Request modal
import React, { useState, useEffect, useMemo } from 'react';
import { 
  X, 
  Send, 
  Trash2, 
  ShoppingBag,
  Building2, 
  Clock, 
  CheckCircle2 
} from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../../hooks/useAuth';

const ReviewSubmitRequestModal = ({
  isOpen,
  onClose,
  selectedProducts = [],
  allLowStockProducts = [],
  onSubmitSuccess
}) => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [requestNotes, setRequestNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize items when modal opens
  useEffect(() => {
    if (isOpen) {
      const sourceList = selectedProducts.length > 0 
        ? selectedProducts 
        : allLowStockProducts.slice(0, 3); // default 3 items matching screenshot

      const mapped = sourceList.map(item => {
        const defaultQty = item.orderQty || (item.minStock ? Number(item.minStock) * 2 : 50);
        return {
          id: item.id,
          product: item.product,
          sku: item.sku,
          supplier: item.supplier || 'Amul Dairy',
          stockLevel: item.stockLevel !== undefined ? item.stockLevel : item.currentStock,
          stockUnit: item.stockUnit || item.unit || 'Litre',
          minStock: item.minStock || 20,
          orderQty: defaultQty,
          status: item.status || 'Critical'
        };
      });

      setItems(mapped);
      setRequestNotes('');
      setIsSubmitting(false);
    }
  }, [isOpen, selectedProducts, allLowStockProducts]);

  // Adjust quantity with + and - buttons
  const handleAdjustQty = (id, delta) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const next = Math.max(1, Number(item.orderQty || 1) + delta);
        return { ...item, orderQty: next };
      }
      return item;
    }));
  };

  // Set quantity from input
  const handleSetQty = (id, value) => {
    const parsed = Math.max(1, parseInt(value) || 1);
    setItems(prev => prev.map(item => item.id === id ? { ...item, orderQty: parsed } : item));
  };

  // Remove item
  const handleRemoveProductFromRestock = (id) => {
    if (items.length <= 1) {
      toast.error('At least one product is required in the restocking request.');
      return;
    }
    setItems(prev => prev.filter(item => item.id !== id));
  };

  // Total units count
  const totalUnits = useMemo(() => {
    return items.reduce((sum, item) => sum + Number(item.orderQty || 0), 0);
  }, [items]);

  // Submit request to Central Hub
  const handleSubmitRestockRequest = () => {
    if (items.length === 0) {
      toast.error('No items to submit.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const requestId = `REQ-CH-${Math.floor(100000 + Math.random() * 900000)}`;
      const storeName = user?.store_name || user?.store || 'Noida Sector 62 Cloud Store';
      const requesterName = user?.first_name 
        ? `${user.first_name} ${user.last_name || ''}`.trim() 
        : 'Store Admin';

      const requestPayload = {
        id: requestId,
        requestId: requestId,
        source: 'STORE_ADMIN',
        destination: 'CENTRAL_HUB',
        hubStore: storeName,
        storeName: storeName,
        requestedBy: requesterName,
        userRole: 'Store Inventory Manager',
        priority: items.some(i => i.status === 'Critical') ? 'Critical' : 'High',
        status: 'Pending Central Hub Approval',
        comments: requestNotes.trim() || 'Store replenishment request submitted to Central Hub.',
        createdAt: new Date().toISOString(),
        displayDate: new Date().toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        totalItems: items.length,
        totalUnits: totalUnits,
        items: items.map(i => ({
          id: i.id,
          product: i.product,
          sku: i.sku,
          supplier: i.supplier,
          stockLevel: i.stockLevel,
          minStock: i.minStock,
          stockUnit: i.stockUnit,
          orderQty: i.orderQty,
          status: i.status
        }))
      };

      try {
        // Save to Central Hub restock requests (syncs with CHStockAlerts and SuperAdmin)
        const existingCHRequests = JSON.parse(localStorage.getItem('restock_alert_requests') || '[]');
        localStorage.setItem('restock_alert_requests', JSON.stringify([requestPayload, ...existingCHRequests]));

        // Save to Store Admin restock requests
        const existingStoreRequests = JSON.parse(localStorage.getItem('store_admin_stock_requests') || '[]');
        localStorage.setItem('store_admin_stock_requests', JSON.stringify([requestPayload, ...existingStoreRequests]));

        // Add notification for Central Hub Manager
        const existingCHNotifs = JSON.parse(localStorage.getItem('central_hub_notifications') || '[]');
        const newNotif = {
          id: `NOTIF-CH-${Date.now()}`,
          sender: `${storeName} (Store Admin)`,
          title: `New Restock Request: ${requestId}`,
          message: `${requesterName} requested replenishment for ${items.length} products (${totalUnits} units).`,
          priority: requestPayload.priority,
          date: new Date().toISOString(),
          requestId: requestId,
          read: false
        };
        localStorage.setItem('central_hub_notifications', JSON.stringify([newNotif, ...existingCHNotifs]));

        window.dispatchEvent(new Event('storage'));
        window.dispatchEvent(new Event('central_hub_request_created'));
      } catch (e) {
        console.error('Failed to save restocking request', e);
      }

      setIsSubmitting(false);
      toast.success(`Restock Request ${requestId} submitted to Central Hub successfully!`);
      onSubmitSuccess?.(requestPayload);
      onClose();
    }, 700);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-2xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-gray-100">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-gray-900 font-inter">
                Review Restocking Request
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-[#00A63E] border border-green-200">
                {items.length} Items
              </span>
            </div>
            <p className="text-xs text-gray-500 font-inter mt-0.5">
              Confirm order quantities before submitting request to Central Hub
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer p-1.5 bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {/* Items Table */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
            <div className="overflow-x-auto max-h-[300px]">
              <table className="w-full text-left border-collapse font-inter">
                <thead className="bg-[#F8FAFC] border-b border-gray-200 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3 text-xs font-semibold text-[#4A5565] uppercase tracking-wider">#</th>
                    <th className="px-4 py-3 text-xs font-semibold text-[#4A5565] uppercase tracking-wider">Product & SKU</th>
                    <th className="px-4 py-3 text-xs font-semibold text-[#4A5565] uppercase tracking-wider">Supplier</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] uppercase tracking-wider">Current / Min</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] uppercase tracking-wider min-w-[150px]">Order Qty</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {items.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-gray-50/70 transition-colors">
                      <td className="px-4 py-3 text-xs font-semibold text-gray-500 whitespace-nowrap">
                        #{idx + 1}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col">
                          <span className="font-semibold text-gray-900 text-xs sm:text-sm">{item.product}</span>
                          <span className="text-[11px] font-mono text-gray-500">SKU: {item.sku}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full inline-block">
                          {item.supplier || 'Unassigned'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <span className="text-xs font-bold text-red-600">{item.stockLevel}</span>
                        <span className="text-xs text-gray-400"> / {item.minStock} {item.stockUnit}</span>
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-xl px-2 py-1">
                          <button
                            type="button"
                            onClick={() => handleAdjustQty(item.id, -1)}
                            className="w-5 h-5 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-bold transition cursor-pointer"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={item.orderQty}
                            onChange={(e) => handleSetQty(item.id, e.target.value)}
                            className="w-12 text-center font-bold text-xs text-gray-900 bg-white border border-gray-200 rounded py-0.5 px-1 focus:outline-none focus:ring-1 focus:ring-[#00A63E] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                          />
                          <span className="text-[11px] text-gray-500 font-medium">{item.stockUnit}</span>
                          <button
                            type="button"
                            onClick={() => handleAdjustQty(item.id, 1)}
                            className="w-5 h-5 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-bold transition cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleRemoveProductFromRestock(item.id)}
                          className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Comment / Notes Field */}
          <div>
            <label className="text-xs font-medium text-gray-700 block mb-1.5 font-inter">
              Comments <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              value={requestNotes}
              onChange={(e) => setRequestNotes(e.target.value)}
              placeholder="Enter comments or reason for restock..."
              className="w-full text-xs p-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-1 focus:ring-[#00A63E] focus:border-[#00A63E] transition-all resize-none font-inter"
            />
          </div>

          {/* Order Summary */}
          <div className="bg-[#F9FAFB] border border-gray-200 rounded-2xl p-4">
            <span className="text-xs font-bold text-gray-900 uppercase tracking-wider block border-b border-gray-200 pb-2 mb-2 font-inter">
              Request Summary
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-inter">
              <div>
                <span className="text-gray-500 block text-[11px]">Total Products</span>
                <span className="font-bold text-gray-900 text-sm">{items.length} items</span>
              </div>
              <div>
                <span className="text-gray-500 block text-[11px]">Total Restock Units</span>
                <span className="font-bold text-[#00A63E] text-sm">{totalUnits} units</span>
              </div>
              <div>
                <span className="text-gray-500 block text-[11px]">Destination</span>
                <span className="font-semibold text-gray-800 text-sm truncate block">Central Hub (CH-01)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-gray-100 flex items-center justify-between bg-gray-50 font-inter">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Back to Alert List
          </button>

          <button
            type="button"
            onClick={handleSubmitRestockRequest}
            disabled={isSubmitting || items.length === 0}
            className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#00A63E] hover:bg-[#008236] shadow-md flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>Order / Submit Request</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewSubmitRequestModal;

import React, { useState, useEffect } from 'react';
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';
import { toast } from 'sonner';
import { CheckCircleIcon, FileIcon, CubeIcon, TruckIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { AlertTriangle, Check, Info } from 'lucide-react';

const UpdateGRNModal = ({ isOpen, onClose, grnData, onUpdateSuccess }) => {
  if (!grnData) return null;

  // Initialize receiving items from grnData.itemsList or defaults
  const [items, setItems] = useState([]);
  const [receivedBy, setReceivedBy] = useState('Rajesh Kumar');
  const [invoiceNumber, setInvoiceNumber] = useState('INV-2026-089');
  const [vehicleNumber, setVehicleNumber] = useState('KA-01-MJ-5421');
  const [receivingNotes, setReceivingNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!grnData) return;

    if (grnData.itemsList && Array.isArray(grnData.itemsList) && grnData.itemsList.length > 0) {
      setItems(
        grnData.itemsList.map((item, idx) => ({
          name: item.name || `Item ${idx + 1}`,
          sku: item.sku || `SKU-${idx + 1}`,
          ordered: item.orderedQty ?? item.ordered ?? item.quantity ?? 50,
          received: item.receivedQty ?? item.received ?? item.orderedQty ?? item.ordered ?? 50,
          damaged: item.damaged ?? 0,
          batchNo: item.batchNo || `BTH-2026-${String(idx + 1).padStart(3, '0')}`,
          unit: item.unit || 'pcs'
        }))
      );
    } else {
      // Default items when itemsList is not explicitly populated
      const defaultProducts = [
        { name: 'Organic Tomatoes', sku: 'TOM01', ordered: 50, unit: 'kg' },
        { name: 'Fresh Potatoes', sku: 'POT02', ordered: 45, unit: 'kg' },
        { name: 'Pure Milk 1L', sku: 'MLK01', ordered: 40, unit: 'L' },
        { name: 'Sharbati Atta 5kg', sku: 'ATT01', ordered: 55, unit: 'bags' }
      ];

      setItems(
        defaultProducts.map((p, idx) => ({
          name: p.name,
          sku: p.sku,
          ordered: p.ordered,
          received: grnData.receivedQty > 0 ? Math.round(p.ordered * (grnData.receivedQty / (grnData.expectedQty || 190))) : p.ordered,
          damaged: 0,
          batchNo: `BTH-2026-${String(idx + 1).padStart(3, '0')}`,
          unit: p.unit
        }))
      );
    }
  }, [grnData]);

  const handleReceivedChange = (index, value) => {
    const val = parseInt(value, 10);
    setItems(prev => {
      const next = [...prev];
      next[index] = { ...next[index], received: isNaN(val) ? 0 : Math.max(0, val) };
      return next;
    });
  };

  const handleDamagedChange = (index, value) => {
    const val = parseInt(value, 10);
    setItems(prev => {
      const next = [...prev];
      next[index] = { ...next[index], damaged: isNaN(val) ? 0 : Math.max(0, val) };
      return next;
    });
  };

  const handleBatchChange = (index, value) => {
    setItems(prev => {
      const next = [...prev];
      next[index] = { ...next[index], batchNo: value };
      return next;
    });
  };

  const totalOrdered = items.reduce((sum, item) => sum + (item.ordered || 0), 0);
  const totalReceived = items.reduce((sum, item) => sum + (item.received || 0), 0);
  const totalDamaged = items.reduce((sum, item) => sum + (item.damaged || 0), 0);
  const discrepancy = totalOrdered - totalReceived;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const calculatedStatus = totalReceived >= totalOrdered ? 'Completed' : totalReceived > 0 ? 'Partial' : 'Pending';

      const updatedGRN = {
        ...grnData,
        expectedQty: totalOrdered,
        receivedQty: totalReceived,
        damagedQty: totalDamaged,
        status: calculatedStatus,
        receivedBy,
        invoiceNumber,
        vehicleNumber,
        notes: receivingNotes,
        updatedAt: new Date().toISOString(),
        itemsList: items.map(item => ({
          name: item.name,
          sku: item.sku,
          orderedQty: item.ordered,
          receivedQty: item.received,
          damagedQty: item.damaged,
          batchNo: item.batchNo,
          unit: item.unit
        }))
      };

      // 1. Update in updated_grns storage
      const existingUpdated = JSON.parse(localStorage.getItem('updated_grns') || '{}');
      existingUpdated[grnData.grnNumber || grnData.id] = updatedGRN;
      localStorage.setItem('updated_grns', JSON.stringify(existingUpdated));

      // 2. Also update matching PO in generated_purchase_orders if present
      try {
        const generatedPOs = JSON.parse(localStorage.getItem('generated_purchase_orders') || '[]');
        const updatedPOs = generatedPOs.map(po => {
          if (po.grnNumber === grnData.grnNumber || po.poNumber === grnData.poNumber) {
            return {
              ...po,
              status: calculatedStatus === 'Completed' ? 'delivered' : 'partially_received',
              itemsList: items.map(item => ({
                name: item.name,
                sku: item.sku,
                orderedQty: item.ordered,
                receivedQty: item.received,
                unit: item.unit,
                price: 60
              }))
            };
          }
          return po;
        });
        localStorage.setItem('generated_purchase_orders', JSON.stringify(updatedPOs));
      } catch (err) {}

      // 3. Update Central Hub inventory stock automatically
      try {
        const hubStock = JSON.parse(localStorage.getItem('central_hub_inventory_stock') || '{}');
        items.forEach(item => {
          if (item.sku) hubStock[item.sku] = (hubStock[item.sku] || 0) + (item.received || 0);
          if (item.name) hubStock[item.name] = (hubStock[item.name] || 0) + (item.received || 0);
        });
        localStorage.setItem('central_hub_inventory_stock', JSON.stringify(hubStock));
      } catch (err) {}

      if (onUpdateSuccess) {
        onUpdateSuccess(updatedGRN);
      }

      toast.success(`GRN ${grnData.grnNumber} updated successfully! Central Hub inventory updated with ${totalReceived} units.`, { duration: 4000 });
      onClose();
    } catch (error) {
      console.error('Error updating GRN:', error);
      toast.error('Failed to update GRN. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={`Update Goods Receipt Note (${grnData.grnNumber || 'GRN'})`}
      size="xl"
      showCloseButton={true}
    >
      <form onSubmit={handleSubmit} className="p-4 space-y-5 font-inter">
        {/* Top Metadata Header */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F9FAFB] p-3.5 rounded-2xl border border-gray-200">
          <div>
            <p className="text-[11px] font-medium text-[#7E6F67] uppercase">PO Number</p>
            <p className="text-sm font-semibold text-[#155DFC]">{grnData.poNumber || 'PO001'}</p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-[#7E6F67] uppercase">Supplier</p>
            <p className="text-sm font-semibold text-dark truncate">{grnData.supplier || 'Fresh Farms Pvt Ltd'}</p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-[#7E6F67] uppercase">Central Hub</p>
            <p className="text-sm font-semibold text-dark truncate">{grnData.store || 'Koramangala Store'}</p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-[#7E6F67] uppercase">Current Status</p>
            <span className="inline-block px-2.5 py-0.5 mt-0.5 rounded-full text-xs font-semibold bg-[#FEF9C3] text-[#854D0E]">
              {grnData.status || 'Pending'}
            </span>
          </div>
        </div>

        {/* Live Discrepancy & Receiving Metric Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white p-3 rounded-xl border border-bordrColor">
            <p className="text-xs font-medium text-[#7E6F67]">Total Ordered (PO)</p>
            <p className="text-xl font-bold text-dark mt-1">{totalOrdered}</p>
          </div>
          <div className="bg-white p-3 rounded-xl border border-bordrColor">
            <p className="text-xs font-medium text-[#00A63E]">Actual Received</p>
            <p className="text-xl font-bold text-[#00A63E] mt-1">{totalReceived}</p>
          </div>
          <div className="bg-white p-3 rounded-xl border border-bordrColor">
            <p className="text-xs font-medium text-[#DC2626]">Damaged / Rejected</p>
            <p className="text-xl font-bold text-[#DC2626] mt-1">{totalDamaged}</p>
          </div>
          <div className={`p-3 rounded-xl border ${discrepancy > 0 ? 'bg-[#FEF3C7]/40 border-[#FDE68A]' : 'bg-[#DCFCE7]/40 border-[#BBF7D0]'}`}>
            <p className="text-xs font-medium text-[#7E6F67]">Discrepancy (Short)</p>
            <p className={`text-xl font-bold mt-1 ${discrepancy > 0 ? 'text-[#D97706]' : 'text-[#008236]'}`}>
              {discrepancy > 0 ? `-${discrepancy}` : '0 (Match)'}
            </p>
          </div>
        </div>

        {/* Product Items Table with Actual Received Inputs */}
        <div className="border border-bordrColor rounded-2xl overflow-hidden">
          <div className="bg-gray-50/70 px-4 py-2.5 border-b border-gray-200 flex justify-between items-center">
            <h4 className="text-xs font-semibold text-dark uppercase tracking-wider">Product Receiving Entry</h4>
            <span className="text-[11px] text-[#7E6F67]">Enter actual quantities received at Central Hub</span>
          </div>
          <div className="max-h-60 overflow-y-auto hide-scrollbar">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-[11px] font-semibold text-[#7E6F67] uppercase">
                  <th className="py-2.5 px-3">Product</th>
                  <th className="py-2.5 px-3">SKU</th>
                  <th className="py-2.5 px-3 text-right">Ordered</th>
                  <th className="py-2.5 px-3 text-center">Actual Received *</th>
                  <th className="py-2.5 px-3 text-center">Damaged</th>
                  <th className="py-2.5 px-3">Batch No.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs">
                {items.map((item, index) => {
                  const itemDiff = item.ordered - item.received;
                  return (
                    <tr key={index} className="hover:bg-gray-50/50">
                      <td className="py-2.5 px-3 font-medium text-dark">{item.name}</td>
                      <td className="py-2.5 px-3 text-[#7E6F67]">{item.sku}</td>
                      <td className="py-2.5 px-3 text-right text-dark font-medium">
                        {item.ordered} {item.unit}
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <div className="inline-flex items-center gap-1.5">
                          <input
                            type="number"
                            min="0"
                            value={item.received}
                            onChange={(e) => handleReceivedChange(index, e.target.value)}
                            className="w-16 px-2 py-1 text-center font-semibold text-dark bg-[#F5F5F5] border border-gray-300 rounded-lg focus:bg-white focus:border-green focus:outline-none"
                            required
                          />
                          <span className="text-[11px] text-gray-500">{item.unit}</span>
                          {itemDiff > 0 && (
                            <span className="text-[10px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded font-medium">
                              -{itemDiff}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <input
                          type="number"
                          min="0"
                          value={item.damaged}
                          onChange={(e) => handleDamagedChange(index, e.target.value)}
                          className="w-14 px-2 py-1 text-center text-dark bg-[#F5F5F5] border border-gray-300 rounded-lg focus:bg-white focus:border-red-400 focus:outline-none"
                        />
                      </td>
                      <td className="py-2.5 px-3">
                        <input
                          type="text"
                          value={item.batchNo}
                          onChange={(e) => handleBatchChange(index, e.target.value)}
                          className="w-28 px-2 py-1 text-xs text-dark bg-[#F5F5F5] border border-gray-300 rounded-lg focus:bg-white focus:border-green focus:outline-none"
                          placeholder="Batch #"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Additional Receiving Details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-dark mb-1">Received By *</label>
            <input
              type="text"
              value={receivedBy}
              onChange={(e) => setReceivedBy(e.target.value)}
              className="w-full px-3 py-2 text-xs text-dark bg-white border border-gray-200 rounded-xl focus:border-green focus:outline-none"
              placeholder="Manager Name"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-dark mb-1">Supplier Invoice Number</label>
            <input
              type="text"
              value={invoiceNumber}
              onChange={(e) => setInvoiceNumber(e.target.value)}
              className="w-full px-3 py-2 text-xs text-dark bg-white border border-gray-200 rounded-xl focus:border-green focus:outline-none"
              placeholder="e.g. INV-2026-001"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-dark mb-1">Delivery Vehicle Number</label>
            <input
              type="text"
              value={vehicleNumber}
              onChange={(e) => setVehicleNumber(e.target.value)}
              className="w-full px-3 py-2 text-xs text-dark bg-white border border-gray-200 rounded-xl focus:border-green focus:outline-none"
              placeholder="e.g. KA-01-AB-1234"
            />
          </div>
        </div>

        {/* Remarks / Inspection Notes */}
        <div>
          <label className="block text-xs font-medium text-dark mb-1">Receiving Remarks / Condition Notes</label>
          <textarea
            value={receivingNotes}
            onChange={(e) => setReceivingNotes(e.target.value)}
            rows={2}
            className="w-full px-3 py-2 text-xs text-dark bg-white border border-gray-200 rounded-xl focus:border-green focus:outline-none resize-none"
            placeholder="Add notes about packaging condition, seals, temperature, or any shortages..."
          />
        </div>

        {/* Modal Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-dark border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 text-xs font-semibold text-white bg-green rounded-xl hover:bg-green/90 transition-colors shadow-sm cursor-pointer flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{isSubmitting ? 'Updating...' : 'Update GRN'}</span>
          </button>
        </div>
      </form>
    </Dialog>
  );
};

export default UpdateGRNModal;

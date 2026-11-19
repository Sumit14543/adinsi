import React, { useState, useEffect } from 'react';
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';
import { toast } from 'sonner';
import { CheckCircleIcon, FileIcon, CubeIcon, TruckIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { AlertTriangle, Check, Info, Plus, X } from 'lucide-react';

const UpdateGRNModal = ({
  isOpen,
  onClose,
  grnData,
  onUpdateSuccess,
  hideSupplier = false,
  isStoreAdmin = false,
  orderLabel
}) => {
  if (!grnData) return null;

  return (
    <UpdateGRNContent
      isOpen={isOpen}
      onClose={onClose}
      grnData={grnData}
      onUpdateSuccess={onUpdateSuccess}
      hideSupplier={hideSupplier}
      isStoreAdmin={isStoreAdmin}
      orderLabel={orderLabel}
    />
  );
};

const UpdateGRNContent = ({ isOpen, onClose, grnData, onUpdateSuccess, hideSupplier, isStoreAdmin, orderLabel }) => {
  // Determine whether this modal is operating in SO (Stock Order) or PO (Purchase Order) mode
  const isSO = Boolean(
    orderLabel === 'SO' ||
    isStoreAdmin ||
    hideSupplier ||
    (grnData?.poNumber && grnData.poNumber.startsWith('SO'))
  );
  const currentOrderLabel = orderLabel || (isSO ? 'SO' : 'PO');
  const displayOrderNumber = grnData?.poNumber
    ? (isSO ? grnData.poNumber.replace(/^PO/i, 'SO') : grnData.poNumber)
    : `${currentOrderLabel}001`;

  const toDateInputString = (dateVal, defaultDateStr) => {
    if (!dateVal) return defaultDateStr;
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateVal)) return dateVal;
    const d = new Date(dateVal);
    if (!isNaN(d.getTime())) {
      return d.toISOString().split('T')[0];
    }
    return defaultDateStr;
  };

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
        grnData.itemsList.map((item, idx) => {
          const ordered = item.orderedQty ?? item.ordered ?? item.quantity ?? 50;
          const received = item.receivedQty ?? item.received ?? item.orderedQty ?? item.ordered ?? 50;
          let batches = [];
          if (Array.isArray(item.batches) && item.batches.length > 0) {
            batches = item.batches.map(b => ({
              batchNo: b.batchNo || `BTH-2026-${String(idx + 1).padStart(3, '0')}`,
              quantity: b.quantity ?? received,
              mfgDate: toDateInputString(b.mfgDate || item.mfgDate, '2026-02-10'),
              expiryDate: toDateInputString(b.expiryDate || item.expiryDate, '2026-05-10')
            }));
          } else {
            batches = [
              {
                batchNo: item.batchNo || `BTH-2026-${String(idx + 1).padStart(3, '0')}`,
                quantity: received,
                mfgDate: toDateInputString(item.mfgDate, '2026-02-10'),
                expiryDate: toDateInputString(item.expiryDate, '2026-05-10')
              }
            ];
          }
          return {
            name: item.name || `Item ${idx + 1}`,
            sku: item.sku || `SKU-${idx + 1}`,
            ordered,
            received,
            damaged: item.damaged ?? 0,
            batches,
            mfgDate: toDateInputString(item.mfgDate, '2026-02-10'),
            expiryDate: toDateInputString(item.expiryDate, '2026-05-10'),
            unit: item.unit || 'pcs'
          };
        })
      );
    } else {
      // Default items when itemsList is not explicitly populated
      const defaultProducts = [
        { name: 'Organic Tomatoes', sku: 'TOM01', ordered: 50, unit: 'kg', mfgDate: '2026-02-10', expiryDate: '2026-02-25' },
        { name: 'Fresh Potatoes', sku: 'POT02', ordered: 45, unit: 'kg', mfgDate: '2026-02-08', expiryDate: '2026-03-15' },
        { name: 'Pure Milk 1L', sku: 'MLK01', ordered: 40, unit: 'L', mfgDate: '2026-02-12', expiryDate: '2026-02-18' },
        { name: 'Sharbati Atta 5kg', sku: 'ATT01', ordered: 55, unit: 'bags', mfgDate: '2026-01-20', expiryDate: '2026-07-20' }
      ];

      setItems(
        defaultProducts.map((p, idx) => {
          const rec = grnData.receivedQty > 0
            ? Math.round(p.ordered * (grnData.receivedQty / (grnData.expectedQty || 190)))
            : (p.ordered > 5 ? p.ordered - 1 : p.ordered);
          return {
            name: p.name,
            sku: p.sku,
            ordered: p.ordered,
            received: rec,
            damaged: 0,
            mfgDate: p.mfgDate,
            expiryDate: p.expiryDate,
            batches: [
              {
                batchNo: `BTH-2026-${String(idx + 1).padStart(3, '0')}`,
                quantity: rec,
                mfgDate: p.mfgDate,
                expiryDate: p.expiryDate
              }
            ],
            unit: p.unit
          };
        })
      );
    }
  }, [grnData]);

  const handleReceivedChange = (itemIndex, value) => {
    const val = parseInt(value, 10);
    const newReceived = isNaN(val) ? 0 : Math.max(0, val);
    setItems(prev => {
      const next = [...prev];
      const currentItem = next[itemIndex];
      // If only 1 batch, keep its quantity in sync with total received
      let updatedBatches = currentItem.batches;
      if (currentItem.batches && currentItem.batches.length === 1) {
        updatedBatches = [{ ...currentItem.batches[0], quantity: newReceived }];
      }
      next[itemIndex] = {
        ...currentItem,
        received: newReceived,
        batches: updatedBatches
      };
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

  const handleItemFieldChange = (index, field, value) => {
    setItems(prev => {
      const next = [...prev];
      const updatedBatches = [...next[index].batches];
      if (updatedBatches.length === 1 && (field === 'mfgDate' || field === 'expiryDate')) {
        updatedBatches[0] = { ...updatedBatches[0], [field]: value };
      }
      next[index] = { ...next[index], [field]: value, batches: updatedBatches };
      return next;
    });
  };

  const handleBatchFieldChange = (itemIndex, batchIndex, field, value) => {
    setItems(prev => {
      const next = [...prev];
      const currentItem = next[itemIndex];
      const updatedBatches = [...currentItem.batches];

      if (field === 'quantity') {
        const val = parseInt(value, 10);
        const qty = isNaN(val) ? 0 : Math.max(0, val);
        updatedBatches[batchIndex] = { ...updatedBatches[batchIndex], quantity: qty };
        // Recalculate total received quantity as the sum of all batches
        const sumReceived = updatedBatches.reduce((acc, b) => acc + (parseInt(b.quantity, 10) || 0), 0);
        next[itemIndex] = {
          ...currentItem,
          received: sumReceived,
          batches: updatedBatches
        };
      } else {
        updatedBatches[batchIndex] = { ...updatedBatches[batchIndex], [field]: value };
        const itemSync = {};
        if (field === 'mfgDate' && batchIndex === 0) itemSync.mfgDate = value;
        if (field === 'expiryDate' && batchIndex === 0) itemSync.expiryDate = value;
        next[itemIndex] = {
          ...currentItem,
          ...itemSync,
          batches: updatedBatches
        };
      }
      return next;
    });
  };

  const handleAddBatch = (itemIndex) => {
    setItems(prev => {
      const next = [...prev];
      const currentItem = next[itemIndex];
      const nextBatchNumber = `BTH-2026-${String(itemIndex + 1).padStart(3, '0')}-${currentItem.batches.length + 1}`;
      const lastBatch = currentItem.batches[currentItem.batches.length - 1];
      const defaultMfg = lastBatch?.mfgDate || currentItem.mfgDate || '2026-02-10';
      const defaultExp = lastBatch?.expiryDate || currentItem.expiryDate || '2026-05-10';

      const updatedBatches = [
        ...currentItem.batches,
        {
          batchNo: nextBatchNumber,
          quantity: 0,
          mfgDate: defaultMfg,
          expiryDate: defaultExp
        }
      ];
      next[itemIndex] = {
        ...currentItem,
        batches: updatedBatches
      };
      return next;
    });
  };

  const handleRemoveBatch = (itemIndex, batchIndex) => {
    setItems(prev => {
      const next = [...prev];
      const currentItem = next[itemIndex];
      if (currentItem.batches.length <= 1) return prev;
      const updatedBatches = currentItem.batches.filter((_, idx) => idx !== batchIndex);
      const sumReceived = updatedBatches.reduce((acc, b) => acc + (parseInt(b.quantity, 10) || 0), 0);
      next[itemIndex] = {
        ...currentItem,
        received: sumReceived,
        batches: updatedBatches
      };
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
          batches: item.batches,
          batchNo: item.batches && item.batches.length > 0
            ? item.batches.map(b => `${b.batchNo}${b.quantity ? ` (${b.quantity} ${item.unit || 'pcs'})` : ''}`).join(', ')
            : `BTH-2026-001`,
          mfgDate: item.batches?.[0]?.mfgDate || item.mfgDate,
          expiryDate: item.batches?.[0]?.expiryDate || item.expiryDate,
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
                batches: item.batches,
                mfgDate: item.batches?.[0]?.mfgDate || item.mfgDate,
                expiryDate: item.batches?.[0]?.expiryDate || item.expiryDate,
                unit: item.unit,
                price: 60
              }))
            };
          }
          return po;
        });
        localStorage.setItem('generated_purchase_orders', JSON.stringify(updatedPOs));
      } catch (err) {}

      // 3. Update inventory stock automatically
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

      toast.success(`GRN ${grnData.grnNumber || 'GRN'} updated successfully! Stock updated with ${totalReceived} units.`, { duration: 4000 });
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
      size="full"
      className="max-w-6xl"
      showCloseButton={true}
    >
      <form onSubmit={handleSubmit} className="p-4 space-y-5 font-inter">
        {/* Top Metadata Header */}
        <div className={`grid grid-cols-1 ${hideSupplier ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-3 bg-[#F9FAFB] p-3.5 rounded-2xl border border-gray-200`}>
          <div>
            <p className="text-[11px] font-medium text-[#7E6F67] uppercase">{currentOrderLabel} NUMBER</p>
            <p className="text-sm font-semibold text-[#155DFC]">{displayOrderNumber}</p>
          </div>
          {!hideSupplier && (
            <div>
              <p className="text-[11px] font-medium text-[#7E6F67] uppercase">Supplier</p>
              <p className="text-sm font-semibold text-dark truncate">{grnData.supplier || 'Fresh Farms Pvt Ltd'}</p>
            </div>
          )}
          <div>
            <p className="text-[11px] font-medium text-[#7E6F67] uppercase">Current Status</p>
            <span className="inline-block px-2.5 py-0.5 mt-0.5 rounded-full text-xs font-semibold bg-[#FEF9C3] text-[#854D0E]">
              {grnData.status || 'Active'}
            </span>
          </div>
        </div>

        {/* Live Discrepancy & Receiving Metric Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white p-3 rounded-xl border border-bordrColor">
            <p className="text-xs font-medium text-[#7E6F67]">Total Ordered ({currentOrderLabel})</p>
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

        {/* Product Items Table with Actual Received Inputs & Multiple Batches */}
        <div className="border border-bordrColor rounded-2xl overflow-hidden">
          <div className="bg-gray-50/70 px-4 py-2.5 border-b border-gray-200 flex justify-between items-center">
            <h4 className="text-xs font-semibold text-dark uppercase tracking-wider">Product Receiving Entry</h4>
            <span className="text-[11px] text-[#7E6F67]">Enter actual quantities received & batches</span>
          </div>
          <div className="max-h-72 overflow-y-auto hide-scrollbar">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-[11px] font-semibold text-[#7E6F67] uppercase">
                  <th className="py-2.5 px-3">Product</th>
                  <th className="py-2.5 px-3">SKU</th>
                  <th className="py-2.5 px-3 text-right">Ordered</th>
                  <th className="py-2.5 px-3 text-center">Actual Received *</th>
                  <th className="py-2.5 px-3 text-center">Damaged</th>
                  <th className="py-2.5 px-3">Mfg Date</th>
                  <th className="py-2.5 px-3">Expiry Date</th>
                  <th className="py-2.5 px-3">Batch Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs">
                {items.map((item, index) => {
                  const itemDiff = item.ordered - item.received;
                  return (
                    <tr key={index} className="hover:bg-gray-50/50">
                      <td className="py-2.5 px-3 font-medium text-dark align-top">{item.name}</td>
                      <td className="py-2.5 px-3 text-[#7E6F67] align-top">{item.sku}</td>
                      <td className="py-2.5 px-3 text-right text-dark font-medium align-top">
                        {item.ordered} {item.unit}
                      </td>
                      <td className="py-2.5 px-3 text-center align-top">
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
                      <td className="py-2.5 px-3 text-center align-top">
                        <input
                          type="number"
                          min="0"
                          value={item.damaged}
                          onChange={(e) => handleDamagedChange(index, e.target.value)}
                          className="w-14 px-2 py-1 text-center text-dark bg-[#F5F5F5] border border-gray-300 rounded-lg focus:bg-white focus:border-red-400 focus:outline-none"
                        />
                      </td>
                      <td className="py-2.5 px-3 align-top">
                        <div className="space-y-1.5">
                          {item.batches.map((batch, bIdx) => (
                            <div key={bIdx} className="h-8 flex items-center">
                              <input
                                type="date"
                                value={batch.mfgDate || item.mfgDate || ''}
                                onChange={(e) => handleBatchFieldChange(index, bIdx, 'mfgDate', e.target.value)}
                                className="w-32 px-2 py-1 text-xs text-dark bg-[#F5F5F5] border border-gray-300 rounded-lg focus:bg-white focus:border-green focus:outline-none"
                                title={`Batch ${batch.batchNo} Mfg Date`}
                              />
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 align-top">
                        <div className="space-y-1.5">
                          {item.batches.map((batch, bIdx) => (
                            <div key={bIdx} className="h-8 flex items-center">
                              <input
                                type="date"
                                value={batch.expiryDate || item.expiryDate || ''}
                                onChange={(e) => handleBatchFieldChange(index, bIdx, 'expiryDate', e.target.value)}
                                className="w-32 px-2 py-1 text-xs text-dark bg-[#F5F5F5] border border-gray-300 rounded-lg focus:bg-white focus:border-green focus:outline-none"
                                title={`Batch ${batch.batchNo} Expiry Date`}
                              />
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 align-top">
                        <div className="space-y-1.5 min-w-[210px]">
                          {item.batches.map((batch, bIdx) => (
                            <div key={bIdx} className="h-8 flex items-center gap-1.5">
                              <input
                                type="text"
                                value={batch.batchNo}
                                onChange={(e) => handleBatchFieldChange(index, bIdx, 'batchNo', e.target.value)}
                                className="w-28 px-2 py-1 text-xs text-dark bg-[#F5F5F5] border border-gray-300 rounded-lg focus:bg-white focus:border-green focus:outline-none font-mono"
                                placeholder="Batch #"
                              />
                              <div className="flex items-center gap-1">
                                <input
                                  type="number"
                                  min="0"
                                  value={batch.quantity}
                                  onChange={(e) => handleBatchFieldChange(index, bIdx, 'quantity', e.target.value)}
                                  className="w-14 px-1.5 py-1 text-xs text-center text-dark bg-[#F5F5F5] border border-gray-300 rounded-lg focus:bg-white focus:border-green focus:outline-none"
                                  placeholder="Qty"
                                  title="Batch quantity"
                                />
                                <span className="text-[10px] text-gray-500">{item.unit}</span>
                              </div>
                              {item.batches.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveBatch(index, bIdx)}
                                  title="Remove batch"
                                  className="p-1 text-gray-400 hover:text-red-500 rounded transition-colors cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => handleAddBatch(index)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-green hover:text-green/80 transition-colors cursor-pointer pt-0.5"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Add Batch</span>
                          </button>
                        </div>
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
            <label className="block text-xs font-medium text-dark mb-1">{hideSupplier ? 'Invoice Number' : 'Supplier Invoice Number'}</label>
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

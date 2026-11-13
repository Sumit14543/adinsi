import React from 'react'
import { useNavigate } from 'react-router-dom'
import Dialog from '../../../components/DeshBoardComponents/common/Dialog'
import { PrinterIcon, XIcon, FileIcon } from '../../../assets/SvgIcons/SvgIcons'

const PODetails = ({ isOpen = true, onClose, poData, embedded = false, isCentralHubAdmin: propIsCentralHubAdmin, title: propTitle }) => {
  const navigate = useNavigate();
  if (!poData) return null;

  let storedUserType = '';
  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    storedUserType = u?.user_type || u?.role || u?.role_name || '';
  } catch {}
  const rawRole = String(storedUserType || localStorage.getItem('role') || localStorage.getItem('userRole') || '').toUpperCase();
  const isCentralHubAdmin = propIsCentralHubAdmin ?? (['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER', 'CENTRAL_HUB'].some(r => rawRole.includes(r)) && !rawRole.includes('INVENTORY'));

  const displayId = isCentralHubAdmin && poData.poNumber?.startsWith('PO-')
    ? poData.poNumber.replace(/^PO-/, 'RO-')
    : (poData.poNumber || (isCentralHubAdmin ? `RO-${poData.id}` : `PO-${poData.id}`));

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  const handlePrint = () => {
    window.print();
  };

  // Create a delivered date (for demo purposes, using expectedDelivery + 2 days)
  const deliveredDate = poData.status === 'delivered'
    ? new Date(new Date(poData.expectedDelivery).setDate(new Date(poData.expectedDelivery).getDate() + 2)).toISOString().split('T')[0]
    : null;

  const linkedGrnNumber = poData.grnNumber || poData.poNumber?.replace('PO-', 'GRN-') || 'GRN-2024-001';

  const content = (
      <div className={`${embedded ? 'bg-white rounded-2xl border border-[#E9E9E9] p-4 shadow-sm' : 'p-2'}`}>
        {/* Header with PO Number, Status, Supplier, and Action Buttons */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <p className="text-2xl leading-8 font-bold text-dark">{displayId}</p>
              <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block
                ${poData.status === 'delivered' ? 'bg-[#DCFCE7] text-[#008236]' :
                  poData.status === 'in_transit' || poData.status === 'shipped' ? 'bg-[#F3E8FF] text-[#8200DB]' :
                    poData.status === 'partially_received' || poData.status === 'partial' ? 'bg-[#FEF3C7] text-[#D97706]' :
                      poData.status === 'pending' ? 'bg-[#FEF9C3] text-[#854D0E]' :
                        poData.status === 'confirmed' ? 'bg-[#DBEAFE] text-[#1447E6]' :
                          poData.status === 'block' ? 'bg-[#FEE2E2] text-[#991B1B]' :
                            'bg-[#F3F4F6] text-[#364153]'}`}
              >
                {poData.status === 'in_transit' || poData.status === 'shipped' ? 'Shipped' :
                  poData.status === 'partially_received' || poData.status === 'partial' ? 'Partially Received' :
                    poData.status.charAt(0).toUpperCase() + poData.status.slice(1)}
              </span>
            </div>
            <p className="text-sm font-normal leading-5 text-[#6B7280] mt-1">{poData.supplier}</p>
          </div>

          {/* Linked GRN Quick Info & Action - Excluded for Central Hub Admin */}
          {!isCentralHubAdmin && (
            <div className="flex items-center gap-3 bg-[#F0FDF4] border border-[#BBF7D0] px-3.5 py-2 rounded-xl">
              <FileIcon width={16} height={16} stroke="#00A63E" />
              <div>
                <p className="text-[11px] font-medium text-[#166534] leading-3 uppercase">Linked GRN</p>
                <p className="text-xs font-semibold text-dark leading-4 mt-0.5">{linkedGrnNumber}</p>
              </div>
              <button
                onClick={() => {
                  if (onClose) onClose();
                  navigate('/dashboard/grn-details', {
                    state: {
                      grnData: {
                        id: poData.id,
                        grnNumber: linkedGrnNumber,
                        poNumber: poData.poNumber,
                        store: poData.store,
                        supplier: poData.supplier,
                        date: poData.createdDate || '12 Feb 2026',
                        items: poData.itemsCount || 4,
                        amount: formatCurrency(poData.totalAmount),
                        status: poData.status === 'delivered' ? 'Completed' : poData.status === 'shipped' || poData.status === 'confirmed' ? 'Partial' : 'Pending',
                        itemsList: poData.itemsList
                      },
                      storeName: poData.store
                    }
                  });
                }}
                className="ml-2 px-2.5 py-1 bg-green text-white text-xs font-medium rounded-lg hover:bg-green/90 transition-colors cursor-pointer"
              >
                View GRN
              </button>
            </div>
          )}
        </div>

        {/* Date Grid */}
        <div className="grid grid-cols-3 gap-4 mb-8 bg-[#F5F5F5] p-4 rounded-xl">
          <div className="text-left">
            <p className="text-xs font-inter text-[#6B7280] leading-4 font-medium mb-1">CREATED</p>
            <p className="font-medium font-inter text-sm leading-5 text-dark">{formatDate(poData.createdDate)}</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-inter text-[#6B7280] leading-4 font-medium mb-1">EXPECTED DELIVERY</p>
            <p className="font-medium font-inter text-sm leading-5 text-dark">{formatDate(poData.expectedDelivery)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-inter text-[#6B7280] leading-4 font-medium mb-1">DELIVERED</p>
            <p className="font-medium font-inter text-sm leading-5 text-dark">
              {poData.status === 'delivered' ? formatDate(deliveredDate) : '-'}
            </p>
          </div>
        </div>

        <div className="mb-6 border border-bordrColor rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/50">
                <th className="text-left py-3 px-4 text-sm font-medium text-[#7E6F67]">PRODUCT</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[#7E6F67]">SKU</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-[#7E6F67]">ORDERED QTY</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-[#7E6F67]">RECEIVED QTY</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-[#7E6F67]">UNIT PRICE</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-[#7E6F67]">TOTAL</th>
              </tr>
            </thead>
            <tbody>
              {(poData.itemsList || (Array.isArray(poData.items) ? poData.items.map((item, idx) => {
                const ordered = 20;
                const received = poData.status === 'delivered' ? 20 : poData.status === 'shipped' ? 18 : 0;
                return {
                  name: item,
                  sku: `${item.substring(0, 3).toUpperCase()}${idx + 1}`,
                  orderedQty: ordered,
                  receivedQty: received,
                  unit: 'pcs',
                  price: Math.round(poData.totalAmount / (poData.items.length * ordered || 1))
                };
              }) : [])).map((item, index) => {
                const orderedQty = item.orderedQty ?? item.quantity ?? 10;
                const receivedQty = item.receivedQty ?? (poData.status === 'delivered' ? orderedQty : 0);
                const isShort = receivedQty < orderedQty && receivedQty > 0;

                return (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50/40 transition-colors">
                    <td className="py-3 px-4 text-dark font-medium">{item.name}</td>
                    <td className="py-3 px-4 text-[#7E6F67]">
                      {item.sku || `${item.name.substring(0, 3).toUpperCase()}${index + 1}`}
                    </td>
                    <td className="py-3 px-4 text-right text-dark font-medium">
                      {orderedQty} {item.unit || 'pcs'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        receivedQty === 0
                          ? 'bg-gray-100 text-[#6B7280]'
                          : isShort
                            ? 'bg-[#FEF3C7] text-[#D97706]'
                            : 'bg-[#DCFCE7] text-[#008236]'
                      }`}>
                        {receivedQty} {item.unit || 'pcs'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-dark">{formatCurrency(item.price)}</td>
                    <td className="py-3 px-4 text-right font-medium text-dark">
                      {formatCurrency(orderedQty * item.price)}
                    </td>
                  </tr>
                );
              })}
              {/* Total Row */}
              <tr className="bg-[#F5F5F5]">
                <td colSpan="5" className="py-4 px-4 text-right font-semibold text-dark">
                  Total Amount:
                </td>
                <td className="py-4 px-4 text-right font-bold text-xl text-[#00C900]">
                  {formatCurrency(poData.totalAmount)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer with buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#00A63E] text-white font-medium text-sm rounded-xl hover:bg-green-700 transition-colors cursor-pointer"
          >
            <PrinterIcon width={18} height={18} stroke={'#fff'} />
            Print
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-5 py-2.5 border border-gray-300 text-dark font-medium text-sm rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Close
            </button>
          )}
        </div>
      </div>
  );

  if (embedded) return content;

  return (
    <Dialog
      isOpen={isOpen}
      title={propTitle || (isCentralHubAdmin ? 'Restock Order Details' : 'Purchase Order Details')}
      onClose={onClose}
      size="xl"
      showCloseButton={true}
    >
      {content}
    </Dialog>
   )
 }

export default PODetails
import React from 'react'
import Dialog from '../../../components/DeshBoardComponents/common/Dialog'
import { PrinterIcon, XIcon } from '../../../assets/SvgIcons/SvgIcons'

const PODetails = ({ isOpen = true, onClose, poData, embedded = false }) => {
  if (!poData) return null;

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

  const content = (
      <div className={`${embedded ? 'bg-white rounded-2xl border border-[#E9E9E9] p-4 shadow-sm' : 'p-2'}`}>
        {/* Header with PO Number, Status, Supplier, and Action Buttons */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <p className="text-2xl leading-8 font-bold text-dark">{poData.poNumber}</p>
              <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block
                ${poData.status === 'delivered' ? 'bg-[#DCFCE7] text-[#008236]' :
                  poData.status === 'in_transit' || poData.status === 'shipped' ? 'bg-[#F3E8FF] text-[#8200DB]' :
                    poData.status === 'pending' ? 'bg-[#FEF9C3] text-[#854D0E]' :
                      poData.status === 'confirmed' ? 'bg-[#DBEAFE] text-[#1447E6]' :
                        poData.status === 'block' ? 'bg-[#FEE2E2] text-[#991B1B]' :
                          'bg-[#F3F4F6] text-[#364153]'}`}
              >
                {poData.status === 'in_transit' || poData.status === 'shipped' ? 'Shipped' :
                  poData.status.charAt(0).toUpperCase() + poData.status.slice(1)}
              </span>
            </div>
            <p className="text-sm font-normal leading-5 text-[#6B7280] mt-1">{poData.supplier}</p>
          </div>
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
              <tr className="border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-[#7E6F67]">PRODUCT</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[#7E6F67]">SKU</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-[#7E6F67]">QTY</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-[#7E6F67]">UNIT PRICE</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-[#7E6F67]">TOTAL</th>
              </tr>
            </thead>
            <tbody>
              {(poData.itemsList || (Array.isArray(poData.items) ? poData.items.map((item, idx) => ({ name: item, quantity: 10, unit: 'pcs', price: Math.round(poData.totalAmount / (poData.items.length * 10 || 1)) })) : [])).map((item, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-dark">{item.name}</td>
                  <td className="py-3 px-4 text-[#7E6F67]">
                    {item.name.substring(0, 3).toUpperCase()}{index + 1}
                  </td>
                  <td className="py-3 px-4 text-right text-dark">
                    {item.quantity} {item.unit}
                  </td>
                  <td className="py-3 px-4 text-right text-dark">{formatCurrency(item.price)}</td>
                  <td className="py-3 px-4 text-right font-medium text-dark">
                    {formatCurrency(item.quantity * item.price)}
                  </td>
                </tr>
              ))}
              {/* Total Row */}
              <tr className="bg-[#F5F5F5]">
                <td colSpan="4" className="py-4 px-4 text-right font-semibold text-dark">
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
            className="flex items-center gap-2 px-5 py-2.5 bg-[#00A63E] text-white font-medium text-sm rounded-xl hover:bg-green-700 transition-colors"
          >
            <PrinterIcon width={18} height={18} stroke={'#fff'} />
            Print
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-5 py-2.5 border border-gray-300 text-dark font-medium text-sm rounded-xl hover:bg-gray-50 transition-colors"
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
      title={'Purchase Order Details'}
      onClose={onClose}
      size="xl"
      showCloseButton={true}
    >
      {content}
    </Dialog>
   )
 }

export default PODetails
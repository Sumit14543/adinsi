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
      <div className={`${embedded ? 'bg-white rounded-2xl border border-[#E9E9E9] p-4' : 'p-2'}`}>
        {embedded && (
          <div className="flex items-center justify-between mb-3">
            <p className="font-inter font-medium text-[14px] text-dark">Purchase Order Details — inline view of <span className="text-[#155DFC]">/dashboard/purchase-order-details</span></p>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]">embedded under tab</span>
          </div>
        )}
        {/* Header with PO Number and Supplier */}
        <div className="mb-6">
          {/* <h2 className="text-2xl font-semibold text-dark">Purchase Order Details</h2> */}
          <div className="flex items-center justify-between mt-2">
            <div>
              <p className="text-2xl leading-8 font-bold text-dark">{poData.poNumber}</p>
              <p className="text-sm font-normal leading-5 text-[#6B7280] mt-1">{poData.supplier}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block
              ${poData.status === 'delivered' ? 'bg-[#DCFCE7] text-[#008236]' :
                poData.status === 'in_transit' ? 'bg-[#F3E8FF] text-[#8200DB]' :
                  poData.status === 'pending' ? 'bg-[#FEF9C3] text-[#854D0E]' :
                    poData.status === 'block' ? 'bg-[#FEE2E2] text-[#991B1B]' :
                      'bg-[#F3F4F6] text-[#364153]'}`}
            >
              {poData.status === 'in_transit' ? 'In Transit' :
                poData.status.charAt(0).toUpperCase() + poData.status.slice(1)}
            </span>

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
            <thead className=''>
              <tr className="border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-[#7E6F67]">PRODUCT</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[#7E6F67]">SKU</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-[#7E6F67]">QTY</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-[#7E6F67]">UNIT PRICE</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-[#7E6F67]">TOTAL</th>
              </tr>
            </thead>
            <tbody>
              {poData.itemsList.map((item, index) => (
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
        <div className="flex justify-end gap-3 ">
          {!embedded && (
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-6 py-2.5 bg-[#8FC640] text-white rounded-xl hover:bg-green-600 transition-colors"
            >
              <PrinterIcon width={18} height={18} stroke={'#fff'} />
              Print
            </button>
          )}
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-6 py-2.5 border border-gray-300 text-dark rounded-xl hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
        </div>
        {embedded && (
          <p className="text-[11px] text-[#7E6F67] text-center mt-3 border-t pt-3">Embedded view from <span className="font-medium">/dashboard/purchase-order-details</span> — view-only inside StoreDetails → Purchase Orders tab. Supplier column removed from list, no Create PO / Status change.</p>
        )}
      </div>
  );

  if (embedded) return content;

  return (
    <Dialog
      isOpen={isOpen}
      title={'Purchase Order Details'}
      onClose={onClose}
      size="lg"
      showCloseButton={true}
    >
      {content}
    </Dialog>
   )
 }

export default PODetails
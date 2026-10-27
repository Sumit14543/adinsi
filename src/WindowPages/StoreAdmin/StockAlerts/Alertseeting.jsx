// Alertseeting.jsx
import React, { useState, useEffect } from 'react'
import Dialog from '../../../components/DeshBoardComponents/common/Dialog'
import { toast } from 'sonner'

const Alertseeting = ({
  isOpen,
  onClose,
  productData = null,
  onSave,
  thresholdsReadOnly = false, // Editable for Store Admin; view-only for Store Inventory Manager when passed true
  readOnly = false,
}) => {
  // Default product data if none provided
  const defaultProduct = {
    id: 0,
    product: '',
    sku: '',
    minThreshold: 0,
    maxThreshold: 0,
    reorderQty: 40,
    unit: '',
    alerts: true
  };

  const [formData, setFormData] = useState(defaultProduct);
  const [isSaving, setIsSaving] = useState(false);

  // Update form data when productData changes
  useEffect(() => {
    if (productData) {
      const reorderNum = parseInt(productData.reorderQty) || (productData.minStock ? productData.minStock * 2 : 40);
      setFormData({
        id: productData.id,
        product: productData.product,
        sku: productData.sku,
        minThreshold: productData.minStock ?? productData.minThreshold ?? 0,
        maxThreshold: productData.maxStock ?? productData.maxThreshold ?? 0,
        reorderQty: reorderNum,
        unit: productData.unit || productData.stockUnit || '',
        alerts: productData.alerts !== undefined ? productData.alerts : true
      });
    } else {
      setFormData(defaultProduct);
    }
  }, [productData]);

  const handleInputChange = (e) => {
    if (readOnly) return;
    const { name, value, type, checked } = e.target;
    // Disallow editing thresholds when thresholdsReadOnly is active
    if (thresholdsReadOnly && (name === 'minThreshold' || name === 'maxThreshold')) {
      return;
    }
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSave = () => {
    if (readOnly) return;
    setIsSaving(true);
    
    setTimeout(() => {
      if (onSave) {
        onSave(formData);
      } else {
        toast.success(`Alert settings saved for ${formData.product}`);
      }
      
      setIsSaving(false);
      onClose();
    }, 600);
  };

  const handleCancel = () => {
    onClose();
  };

  const footer = readOnly ? (
    <div className="flex justify-end gap-3">
      <button
        type="button"
        onClick={handleCancel}
        className="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
      >
        Close
      </button>
    </div>
  ) : (
    <div className="flex justify-end gap-3">
      <button
        type="button"
        onClick={handleCancel}
        disabled={isSaving}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        Cancel
      </button>
      <button
        type="button"
        onClick={handleSave}
        disabled={isSaving}
        className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-[#008236] transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-35 flex items-center justify-center cursor-pointer shadow-xs"
      >
        {isSaving ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Saving...
          </>
        ) : (
          'Save Changes'
        )}
      </button>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={readOnly ? "View Alert Thresholds" : "Edit Alert Thresholds"}
      size="md"
      footer={footer}
      showCloseButton={true}
      closeOnClickOutside={!isSaving}
      closeOnEsc={!isSaving}
    >
      <div className="space-y-6">
        {/* Product Info */}
        <div className='bg-[#F6F5F44D] p-5 rounded-xl flex items-center justify-between'>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{formData.product || 'Select a product'}</h3>
            <p className="text-sm text-gray-500">{formData.sku}</p>
          </div>
          {readOnly && (
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 border border-gray-200">
              View Only
            </span>
          )}
        </div>

        {/* Thresholds Row (Minimum and Maximum Threshold - View Only) */}
        <div className='flex items-center gap-4'>
          {/* Minimum Threshold */}
          <div className='w-full'>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Minimum Threshold {formData.unit ? `(${formData.unit})` : ''}
            </label>
            <input
              type="number"
              name="minThreshold"
              value={formData.minThreshold}
              onChange={handleInputChange}
              min="0"
              disabled={isSaving || thresholdsReadOnly || readOnly}
              readOnly={thresholdsReadOnly || readOnly}
              className={`w-full px-3 py-2 border rounded-2xl focus:outline-none transition-colors ${
                (thresholdsReadOnly || readOnly)
                  ? 'bg-gray-100 text-gray-600 border-gray-200 cursor-not-allowed select-none'
                  : 'border-[#eeebe8] focus:ring-2 focus:ring-green-300 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed'
              }`}
            />
            <p className="text-xs text-gray-500 mt-1">Alert when stock falls below this level</p>
          </div>

          {/* Maximum Threshold */}
          <div className='w-full'>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Maximum Threshold {formData.unit ? `(${formData.unit})` : ''}
            </label>
            <input
              type="number"
              name="maxThreshold"
              value={formData.maxThreshold}
              onChange={handleInputChange}
              min="0"
              disabled={isSaving || thresholdsReadOnly || readOnly}
              readOnly={thresholdsReadOnly || readOnly}
              className={`w-full px-3 py-2 border rounded-2xl focus:outline-none transition-colors ${
                (thresholdsReadOnly || readOnly)
                  ? 'bg-gray-100 text-gray-600 border-gray-200 cursor-not-allowed select-none'
                  : 'border-[#eeebe8] focus:ring-2 focus:ring-green-300 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed'
              }`}
            />
            <p className="text-xs text-gray-500 mt-1">Alert when stock exceeds this level</p>
          </div>
        </div>

        {/* Reorder Quantity */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Reorder Quantity {formData.unit ? `(${formData.unit})` : ''}
          </label>
          <input
            type="number"
            name="reorderQty"
            value={formData.reorderQty}
            onChange={handleInputChange}
            min="0"
            disabled={isSaving || readOnly}
            readOnly={readOnly}
            className={`w-full px-3 py-2 border rounded-2xl focus:outline-none transition-colors ${
              readOnly
                ? 'bg-gray-100 text-gray-600 border-gray-200 cursor-not-allowed select-none'
                : 'border-[#eeebe8] focus:ring-2 focus:ring-green-300 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed'
            }`}
          />
          <p className="text-xs text-gray-500 mt-1">Suggested quantity for purchase orders</p>
        </div>

        {/* Enable Alerts Toggle */}
        <div className="flex items-center justify-between pt-2 bg-[#F6F5F44D] p-5 rounded-xl">
          <div>
            <span className="text-sm font-medium text-gray-700">Enable Alerts</span>
            <p className="text-xs text-gray-500">Receive notifications for this item</p>
          </div>
          <label className={`relative inline-flex items-center ${readOnly ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
            <input
              type="checkbox"
              name="alerts"
              checked={formData.alerts}
              onChange={handleInputChange}
              disabled={isSaving || readOnly}
              className="sr-only peer"
            />
            <div className={`w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#00A63E] ${readOnly ? 'opacity-60 cursor-not-allowed' : 'peer-disabled:opacity-50 peer-disabled:cursor-not-allowed'}`}></div>
          </label>
        </div>
      </div>
    </Dialog>
  );
};

export default Alertseeting;

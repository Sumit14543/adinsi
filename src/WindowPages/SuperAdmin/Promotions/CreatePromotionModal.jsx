// CreatePromotionModal.jsx
import React, { useState, useEffect } from 'react';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { toast } from 'sonner';
import {
  UserIcon,
  RupeeIcon,
  CalenderIcon,
  NotesIcon,
} from '../../../assets/SvgIcons/SvgIcons';

const CreatePromotionModal = ({ isOpen, onClose, promotion, onSave }) => {
  const isEditing = Boolean(promotion); // determine mode

  // Initialize form state
  const [formData, setFormData] = useState({
    promotionName: '',
    promoCode: '',
    discountType: 'percentage',
    discountValue: 0,
    minOrder: 0,
    maxDiscount: 0,
    startDate: '',
    endDate: '',
    usageLimit: 0,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Populate form when editing and promotion changes
  useEffect(() => {
    if (promotion) {
      setFormData({
        promotionName: promotion.promotionName || '',
        promoCode: promotion.promoCode || '',
        discountType: promotion.discountType || 'percentage',
        discountValue: promotion.discountValue || 0,
        minOrder: promotion.minOrder || 0,
        maxDiscount: promotion.maxDiscount || 0,
        startDate: promotion.startDate || '',
        endDate: promotion.endDate || '',
        usageLimit: promotion.usageLimit || 0,
      });
    } else {
      // Reset to defaults for create mode
      setFormData({
        promotionName: '',
        promoCode: '',
        discountType: 'percentage',
        discountValue: 0,
        minOrder: 0,
        maxDiscount: 0,
        startDate: '',
        endDate: '',
        usageLimit: 0,
      });
    }
    setErrors({});
  }, [promotion]);

  // Helper to generate a random promo code
  const generatePromoCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData(prev => ({ ...prev, promoCode: result }));
    if (errors.promoCode) {
      setErrors(prev => ({ ...prev, promoCode: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.promotionName.trim()) {
      newErrors.promotionName = 'Promotion name is required';
    }

    if (!formData.promoCode.trim()) {
      newErrors.promoCode = 'Promo code is required';
    }

    if (formData.discountValue <= 0) {
      newErrors.discountValue = 'Discount value must be greater than 0';
    }
    if (formData.discountType === 'percentage' && formData.discountValue > 100) {
      newErrors.discountValue = 'Percentage cannot exceed 100';
    }

    if (formData.minOrder < 0) {
      newErrors.minOrder = 'Min order cannot be negative';
    }

    if (formData.maxDiscount < 0) {
      newErrors.maxDiscount = 'Max discount cannot be negative';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    } else if (!isEditing) {
      // For new promotions, start date cannot be in the past
      const start = new Date(formData.startDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (start < today) {
        newErrors.startDate = 'Start date cannot be in the past';
      }
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    } else if (formData.startDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      if (end <= start) {
        newErrors.endDate = 'End date must be after start date';
      }
    }

    if (formData.usageLimit < 1) {
      newErrors.usageLimit = 'Usage limit must be at least 1';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    if (type === 'number') {
      setFormData(prev => ({
        ...prev,
        [name]: value === '' ? 0 : Number(value),
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);

      // Simulate API call
      setTimeout(() => {
        const savedPromotion = {
          id: isEditing ? promotion.id : Date.now(),
          ...formData,
          status: isEditing ? promotion.status : 'Active',
          updatedAt: new Date().toISOString(),
        };

        console.log('Promotion saved:', savedPromotion);

        toast.success(
          isEditing
            ? `Promotion "${formData.promotionName}" updated successfully!`
            : `Promotion "${formData.promotionName}" created successfully!`,
          { duration: 3000, position: 'top-right' }
        );

        if (onSave) {
          onSave(formData, isEditing ? promotion.id : null);
        }

        setIsSubmitting(false);
        onClose();
      }, 2000);
    }
  };

  const footer = (
    <div className="flex justify-end gap-3">
      <button
        type="button"
        onClick={onClose}
        disabled={isSubmitting}
        className={`px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium transition-colors ${
          isSubmitting ? 'opacity-50 cursor-not-allowed bg-gray-100' : 'hover:bg-gray-50'
        }`}
      >
        Cancel
      </button>
      <button
        type="submit"
        form="promotionForm"
        disabled={isSubmitting}
        className={`px-6 py-2.5 bg-[#00A63E] text-white rounded-lg font-medium transition-colors flex items-center gap-2 ${
          isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-green-700'
        }`}
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>{isEditing ? 'Updating...' : 'Creating...'}</span>
          </>
        ) : (
          isEditing ? 'Update Promotion' : 'Create Promotion'
        )}
      </button>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={isSubmitting ? null : onClose}
      title={isEditing ? 'Edit Promotion' : 'Create New Promotion'}
      size="lg"
      footer={footer}
    >
      <form id="promotionForm" onSubmit={handleSubmit} className="space-y-5">
        {/* Promotion Name */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Promotion Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <UserIcon width={18} height={18} stroke="#9CA3AF" />
            </div>
            <input
              type="text"
              name="promotionName"
              value={formData.promotionName}
              onChange={handleChange}
              placeholder="e.g., Summer Sale"
              disabled={isSubmitting}
              className={`w-full pl-10 pr-4 py-2.5 border ${
                errors.promotionName ? 'border-red-500' : 'border-gray-300'
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
          {errors.promotionName && (
            <p className="text-sm text-red-500 mt-1">{errors.promotionName}</p>
          )}
        </div>

        {/* Promo Code with generate button */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Promo Code <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <NotesIcon width={18} height={18} stroke="#9CA3AF" />
              </div>
              <input
                type="text"
                name="promoCode"
                value={formData.promoCode}
                onChange={handleChange}
                placeholder="e.g., SUMMER25"
                disabled={isSubmitting}
                className={`w-full pl-10 pr-4 py-2.5 border ${
                  errors.promoCode ? 'border-red-500' : 'border-gray-300'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            <button
              type="button"
              onClick={generatePromoCode}
              disabled={isSubmitting}
              className="px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-200 transition-colors text-sm font-medium"
            >
              Generate
            </button>
          </div>
          {errors.promoCode && (
            <p className="text-sm text-red-500 mt-1">{errors.promoCode}</p>
          )}
        </div>

        {/* Discount Type and Value */}
        <div className="grid grid-cols-2 gap-4">
          {/* Discount Type */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Type <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-4 items-center h-10">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="discountType"
                  value="percentage"
                  checked={formData.discountType === 'percentage'}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-4 h-4 text-[#00A63E]"
                />
                Percentage Off
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="discountType"
                  value="fixed"
                  checked={formData.discountType === 'fixed'}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-4 h-4 text-[#00A63E]"
                />
                Value (Fixed)
              </label>
            </div>
          </div>

          {/* Discount Value */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {formData.discountType === 'percentage' ? 'Percentage %' : 'Amount (¥)'} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <RupeeIcon width={18} height={18} stroke="#9CA3AF" />
              </div>
              <input
                type="number"
                name="discountValue"
                value={formData.discountValue}
                onChange={handleChange}
                placeholder={formData.discountType === 'percentage' ? '25' : '500'}
                disabled={isSubmitting}
                min="0"
                max={formData.discountType === 'percentage' ? 100 : undefined}
                step="0.01"
                className={`w-full pl-10 pr-4 py-2.5 border ${
                  errors.discountValue ? 'border-red-500' : 'border-gray-300'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            {errors.discountValue && (
              <p className="text-sm text-red-500 mt-1">{errors.discountValue}</p>
            )}
          </div>
        </div>

        {/* Min Order and Max Discount */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Min Order (¥) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <RupeeIcon width={18} height={18} stroke="#9CA3AF" />
              </div>
              <input
                type="number"
                name="minOrder"
                value={formData.minOrder}
                onChange={handleChange}
                placeholder="299"
                disabled={isSubmitting}
                min="0"
                step="0.01"
                className={`w-full pl-10 pr-4 py-2.5 border ${
                  errors.minOrder ? 'border-red-500' : 'border-gray-300'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            {errors.minOrder && (
              <p className="text-sm text-red-500 mt-1">{errors.minOrder}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Max Discount (¥) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <RupeeIcon width={18} height={18} stroke="#9CA3AF" />
              </div>
              <input
                type="number"
                name="maxDiscount"
                value={formData.maxDiscount}
                onChange={handleChange}
                placeholder="100"
                disabled={isSubmitting}
                min="0"
                step="0.01"
                className={`w-full pl-10 pr-4 py-2.5 border ${
                  errors.maxDiscount ? 'border-red-500' : 'border-gray-300'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            {errors.maxDiscount && (
              <p className="text-sm text-red-500 mt-1">{errors.maxDiscount}</p>
            )}
          </div>
        </div>

        {/* Start Date and End Date */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Start Date <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CalenderIcon width={18} height={18} stroke="#9CA3AF" />
              </div>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                disabled={isSubmitting}
                min={!isEditing ? new Date().toISOString().split('T')[0] : undefined}
                className={`w-full pl-10 pr-4 py-2.5 border ${
                  errors.startDate ? 'border-red-500' : 'border-gray-300'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            {errors.startDate && (
              <p className="text-sm text-red-500 mt-1">{errors.startDate}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              End Date <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CalenderIcon width={18} height={18} stroke="#9CA3AF" />
              </div>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                disabled={isSubmitting}
                min={formData.startDate || new Date().toISOString().split('T')[0]}
                className={`w-full pl-10 pr-4 py-2.5 border ${
                  errors.endDate ? 'border-red-500' : 'border-gray-300'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            {errors.endDate && (
              <p className="text-sm text-red-500 mt-1">{errors.endDate}</p>
            )}
          </div>
        </div>

        {/* Usage Limit */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Usage Limit <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <NotesIcon width={18} height={18} stroke="#9CA3AF" />
            </div>
            <input
              type="number"
              name="usageLimit"
              value={formData.usageLimit}
              onChange={handleChange}
              placeholder="1000"
              disabled={isSubmitting}
              min="1"
              step="1"
              className={`w-full pl-10 pr-4 py-2.5 border ${
                errors.usageLimit ? 'border-red-500' : 'border-gray-300'
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
          {errors.usageLimit && (
            <p className="text-sm text-red-500 mt-1">{errors.usageLimit}</p>
          )}
        </div>

        {/* Preview Section (optional) */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="text-sm font-medium text-blue-800 mb-2">Promotion Preview</h4>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Name: {formData.promotionName || '—'}
            </span>
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Code: {formData.promoCode || '—'}
            </span>
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Type: {formData.discountType === 'percentage' ? `${formData.discountValue}% off` : `¥${formData.discountValue} off`}
            </span>
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Min Order: ¥{formData.minOrder}
            </span>
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Max Discount: ¥{formData.maxDiscount}
            </span>
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Valid: {formData.startDate} to {formData.endDate}
            </span>
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Usage Limit: {formData.usageLimit}
            </span>
          </div>
        </div>
      </form>
    </Dialog>
  );
};

export default CreatePromotionModal;
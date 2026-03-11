// CreateWalletRuleModal.jsx
import React, { useState } from 'react';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { toast } from 'sonner';
import { UserIcon, StoreIcon, TruckIcon, SuperAdminicon, SupportIcon, RupeeIcon, PercentageIcon, CalenderIcon, NotesIcon } from '../../../assets/SvgIcons/SvgIcons';

const CreateWalletRuleModal = ({ isOpen, onClose, onRuleCreated }) => {
  const [formData, setFormData] = useState({
    ruleName: '',
    type: 'Customer',
    valueType: 'Percentage',
    percentage: 0,
    minOrder: 299,
    maxCashback: 50,
    expiry: 30,
    description: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const ruleTypes = [
    { value: 'Customer', label: 'Customer', icon: <UserIcon width={18} height={18} stroke={'#000'} /> },
    { value: 'Store Admin', label: 'Store Admin', icon: <StoreIcon width={18} height={18} stroke={'#1E40AF'} /> },
    { value: 'Delivery Partner', label: 'Delivery Partner', icon: <TruckIcon width={18} height={18} stroke={'#166534'} /> },
    { value: 'Super Admin', label: 'Super Admin', icon: <SuperAdminicon width={18} height={18} stroke={'#6B21A8'} /> },
    { value: 'Executive', label: 'Executive', icon: <SupportIcon width={18} height={18} stroke={'#7E6F67'} /> }
  ];

  const valueTypes = [
    { value: 'Percentage', label: 'Percentage' },
    { value: 'Fixed', label: 'Fixed Amount' }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.ruleName.trim()) {
      newErrors.ruleName = 'Rule name is required';
    }

    if (formData.valueType === 'Percentage' && formData.percentage <= 0) {
      newErrors.percentage = 'Percentage must be greater than 0';
    }

    if (formData.valueType === 'Percentage' && formData.percentage > 100) {
      newErrors.percentage = 'Percentage cannot exceed 100%';
    }

    if (formData.minOrder < 0) {
      newErrors.minOrder = 'Min order cannot be negative';
    }

    if (formData.maxCashback < 0) {
      newErrors.maxCashback = 'Max cashback cannot be negative';
    }

    if (formData.expiry <= 0) {
      newErrors.expiry = 'Expiry days must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    
    // Handle number inputs
    if (type === 'number') {
      setFormData(prev => ({
        ...prev,
        [name]: value === '' ? 0 : Number(value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate API call with 2 second delay
      setTimeout(() => {
        // Create new rule object
        const newRule = {
          id: Date.now(),
          ruleName: formData.ruleName,
          type: formData.type.toUpperCase().replace(' ', '_'),
          value: formData.valueType === 'Percentage' 
            ? `${formData.percentage}% (max ₹${formData.maxCashback})` 
            : `₹${formData.maxCashback}`,
          minOrder: formData.minOrder ? `₹${formData.minOrder}` : '-',
          expiry: `${formData.expiry} days`,
          used: 0,
          totalCredited: 0,
          status: 'Active',
          active: true
        };

        console.log('New rule created:', newRule);
        
        toast.success(`Rule "${formData.ruleName}" created successfully!`, {
          duration: 3000,
          position: 'top-right',
        });
        
        // Call the callback if provided
        if (onRuleCreated) {
          onRuleCreated(newRule);
        }
        
        // Reset form
        setFormData({
          ruleName: '',
          type: 'Customer',
          valueType: 'Percentage',
          percentage: 0,
          minOrder: 299,
          maxCashback: 50,
          expiry: 30,
          description: ''
        });
        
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
          isSubmitting 
            ? 'opacity-50 cursor-not-allowed bg-gray-100' 
            : 'hover:bg-gray-50'
        }`}
      >
        Cancel
      </button>
      <button
        type="submit"
        form="createRuleForm"
        disabled={isSubmitting}
        className={`px-6 py-2.5 bg-[#00A63E] text-white rounded-lg font-medium transition-colors flex items-center gap-2 ${
          isSubmitting 
            ? 'opacity-70 cursor-not-allowed' 
            : 'hover:bg-green-700'
        }`}
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Creating...</span>
          </>
        ) : (
          'Create Rule'
        )}
      </button>
    </div>
  );

  // Get type color for preview
  const getTypeColor = (typeValue) => {
    switch(typeValue) {
      case 'Super Admin':
        return 'bg-[#E9D5FF] text-[#6B21A8]';
      case 'Store Admin':
        return 'bg-[#DBEAFE] text-[#1E40AF]';
      case 'Delivery Partner':
        return 'bg-[#DCFCE7] text-[#166534]';
      case 'Executive':
        return 'bg-[#F3F4F6] text-[#1F2937]';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={isSubmitting ? null : onClose}
      title="Create Wallet Rule"
      size="lg"
      footer={footer}
    >
      <form id="createRuleForm" onSubmit={handleSubmit} className="space-y-5">
        {/* Rule Name Field */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Rule Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="ruleName"
            value={formData.ruleName}
            onChange={handleChange}
            placeholder="e.g., Weekend Cashback"
            disabled={isSubmitting}
            className={`w-full px-4 py-2.5 border ${errors.ruleName ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
              isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
            }`}
          />
          {errors.ruleName && (
            <p className="text-sm text-red-500 mt-1">{errors.ruleName}</p>
          )}
        </div>

        {/* Type Field */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Type
          </label>
          <div className="relative">
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              disabled={isSubmitting}
              className={`w-full appearance-none px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all bg-white ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            >
              {ruleTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
          
          {/* Type preview badge */}
          <div className="mt-2 flex items-center gap-2">
            <span className="text-xs text-gray-500">Selected:</span>
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border ${getTypeColor(formData.type)}`}>
              {ruleTypes.find(t => t.value === formData.type)?.icon}
              <span className="text-xs font-medium">{formData.type}</span>
            </div>
          </div>
        </div>

        {/* Value Type and Value in two columns */}
        <div className="grid grid-cols-2 gap-4">
          {/* Value Type */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Value Type
            </label>
            <select
              name="valueType"
              value={formData.valueType}
              onChange={handleChange}
              disabled={isSubmitting}
              className={`w-full appearance-none px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all bg-white ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            >
              {valueTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Value (Percentage or Fixed) */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Value <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                {formData.valueType === 'Percentage' ? (
                  <PercentageIcon width={18} height={18} stroke="#9CA3AF" />
                ) : (
                  <RupeeIcon width={18} height={18} stroke="#9CA3AF" />
                )}
              </div>
              <input
                type="number"
                name="percentage"
                value={formData.percentage}
                onChange={handleChange}
                placeholder={formData.valueType === 'Percentage' ? '0' : 'Amount'}
                disabled={isSubmitting}
                min="0"
                max={formData.valueType === 'Percentage' ? 100 : undefined}
                className={`w-full pl-10 pr-4 py-2.5 border ${errors.percentage ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            {errors.percentage && (
              <p className="text-sm text-red-500 mt-1">{errors.percentage}</p>
            )}
          </div>
        </div>

        {/* Min Order and Max Cashback in two columns */}
        <div className="grid grid-cols-2 gap-4">
          {/* Min Order */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Min Order (₹)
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
                className={`w-full pl-10 pr-4 py-2.5 border ${errors.minOrder ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            {errors.minOrder && (
              <p className="text-sm text-red-500 mt-1">{errors.minOrder}</p>
            )}
          </div>

          {/* Max Cashback */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Max Cashback (₹)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <RupeeIcon width={18} height={18} stroke="#9CA3AF" />
              </div>
              <input
                type="number"
                name="maxCashback"
                value={formData.maxCashback}
                onChange={handleChange}
                placeholder="50"
                disabled={isSubmitting}
                min="0"
                className={`w-full pl-10 pr-4 py-2.5 border ${errors.maxCashback ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            {errors.maxCashback && (
              <p className="text-sm text-red-500 mt-1">{errors.maxCashback}</p>
            )}
          </div>
        </div>

        {/* Expiry Days */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Expiry (Days)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <CalenderIcon width={18} height={18} stroke="#9CA3AF" />
            </div>
            <input
              type="number"
              name="expiry"
              value={formData.expiry}
              onChange={handleChange}
              placeholder="30"
              disabled={isSubmitting}
              min="1"
              className={`w-full pl-10 pr-4 py-2.5 border ${errors.expiry ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
          {errors.expiry && (
            <p className="text-sm text-red-500 mt-1">{errors.expiry}</p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <div className="relative">
            <div className="absolute top-3 left-3 pl-0 flex items-start pointer-events-none">
              <NotesIcon width={18} height={18} stroke="#9CA3AF" />
            </div>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description of the rule"
              disabled={isSubmitting}
              rows="3"
              className={`w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
        </div>

        {/* Preview Section */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="text-sm font-medium text-blue-800 mb-2">Rule Preview</h4>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Type: {formData.type}
            </span>
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Value: {formData.valueType === 'Percentage' ? `${formData.percentage}%` : `₹${formData.percentage}`}
            </span>
            {formData.maxCashback > 0 && formData.valueType === 'Percentage' && (
              <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
                Max: ₹{formData.maxCashback}
              </span>
            )}
            {formData.minOrder > 0 && (
              <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
                Min Order: ₹{formData.minOrder}
              </span>
            )}
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Expires: {formData.expiry} days
            </span>
          </div>
        </div>
      </form>
    </Dialog>
  );
};

export default CreateWalletRuleModal;
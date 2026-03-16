import React, { useState, useEffect } from 'react';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { toast } from 'sonner';
import { 
  UserIcon,
  RupeeIcon,
  CalenderIcon,
  NotesIcon
} from '../../../assets/SvgIcons/SvgIcons';

const CreateBundleModal = ({ isOpen, onClose, onSave, initialData = null, mode = 'create' }) => {
  const [formData, setFormData] = useState({
    bundleName: '',
    products: '',
    originalPrice: 0,
    bundlePrice: 0,
    validTill: '',
    description: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (initialData && mode === 'edit') {
      setFormData({
        bundleName: initialData.bundleName || '',
        products: initialData.products || '',
        originalPrice: initialData.originalPrice || 0,
        bundlePrice: initialData.bundlePrice || 0,
        validTill: initialData.validTill || '',
        description: initialData.description || ''
      });
    } else {
      // Reset form when opening for create
      setFormData({
        bundleName: '',
        products: '',
        originalPrice: 0,
        bundlePrice: 0,
        validTill: '',
        description: ''
      });
    }
    setErrors({});
  }, [initialData, mode, isOpen]); // Re-run when modal opens or initialData changes

  const validateForm = () => {
    const newErrors = {};

    if (!formData.bundleName.trim()) {
      newErrors.bundleName = 'Bundle name is required';
    }

    if (!formData.products.trim()) {
      newErrors.products = 'Products are required';
    }

    if (formData.originalPrice <= 0) {
      newErrors.originalPrice = 'Original price must be greater than 0';
    }

    if (formData.bundlePrice <= 0) {
      newErrors.bundlePrice = 'Bundle price must be greater than 0';
    }

    if (formData.bundlePrice >= formData.originalPrice) {
      newErrors.bundlePrice = 'Bundle price should be less than original price';
    }

    if (!formData.validTill) {
      newErrors.validTill = 'Valid till date is required';
    } else {
      const selectedDate = new Date(formData.validTill);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.validTill = 'Valid till date cannot be in the past';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;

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
        const savedBundle = {
          id: initialData?.id || Date.now(), // keep existing id if editing
          bundleName: formData.bundleName,
          products: formData.products.split(',').map(p => p.trim()),
          originalPrice: formData.originalPrice,
          bundlePrice: formData.bundlePrice,
          validTill: formData.validTill,
          description: formData.description,
          status: 'Active',
          updatedAt: new Date().toISOString()
        };

        console.log('Bundle saved:', savedBundle);

        // Call the onSave callback with the saved data
        if (onSave) {
          onSave(savedBundle);
        }

        setIsSubmitting(false);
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
        form="bundleForm"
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
            <span>{mode === 'edit' ? 'Updating...' : 'Creating...'}</span>
          </>
        ) : (
          mode === 'edit' ? 'Update Bundle' : 'Create Bundle'
        )}
      </button>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={isSubmitting ? null : onClose}
      title={mode === 'edit' ? 'Edit Bundle' : 'Create New Bundle'}
      size="lg"
      footer={footer}
    >
      <form id="bundleForm" onSubmit={handleSubmit} className="space-y-5">
        {/* Bundle Name */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Bundle Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <UserIcon width={18} height={18} stroke="#9CA3AF" />
            </div>
            <input
              type="text"
              name="bundleName"
              value={formData.bundleName}
              onChange={handleChange}
              placeholder="e.g., Breakfast Essentials"
              disabled={isSubmitting}
              className={`w-full pl-10 pr-4 py-2.5 border ${
                errors.bundleName ? 'border-red-500' : 'border-gray-300'
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
          {errors.bundleName && (
            <p className="text-sm text-red-500 mt-1">{errors.bundleName}</p>
          )}
        </div>

        {/* Products (comma separated) */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Products (comma separated) <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <NotesIcon width={18} height={18} stroke="#9CA3AF" />
            </div>
            <input
              type="text"
              name="products"
              value={formData.products}
              onChange={handleChange}
              placeholder="Milk 1L, Bread, Eggs"
              disabled={isSubmitting}
              className={`w-full pl-10 pr-4 py-2.5 border ${
                errors.products ? 'border-red-500' : 'border-gray-300'
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
          {errors.products && (
            <p className="text-sm text-red-500 mt-1">{errors.products}</p>
          )}
        </div>

        {/* Original Price and Bundle Price in two columns */}
        <div className="grid grid-cols-2 gap-4">
          {/* Original Price */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Original Price (£) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <RupeeIcon width={18} height={18} stroke="#9CA3AF" />
              </div>
              <input
                type="number"
                name="originalPrice"
                value={formData.originalPrice}
                onChange={handleChange}
                placeholder="320"
                disabled={isSubmitting}
                min="0"
                step="0.01"
                className={`w-full pl-10 pr-4 py-2.5 border ${
                  errors.originalPrice ? 'border-red-500' : 'border-gray-300'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            {errors.originalPrice && (
              <p className="text-sm text-red-500 mt-1">{errors.originalPrice}</p>
            )}
          </div>

          {/* Bundle Price */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Bundle Price (£) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <RupeeIcon width={18} height={18} stroke="#9CA3AF" />
              </div>
              <input
                type="number"
                name="bundlePrice"
                value={formData.bundlePrice}
                onChange={handleChange}
                placeholder="249"
                disabled={isSubmitting}
                min="0"
                step="0.01"
                className={`w-full pl-10 pr-4 py-2.5 border ${
                  errors.bundlePrice ? 'border-red-500' : 'border-gray-300'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            {errors.bundlePrice && (
              <p className="text-sm text-red-500 mt-1">{errors.bundlePrice}</p>
            )}
          </div>
        </div>

        {/* Valid Till */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Valid Till <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <CalenderIcon width={18} height={18} stroke="#9CA3AF" />
            </div>
            <input
              type="date"
              name="validTill"
              value={formData.validTill}
              onChange={handleChange}
              disabled={isSubmitting}
              min={new Date().toISOString().split('T')[0]}
              className={`w-full pl-10 pr-4 py-2.5 border ${
                errors.validTill ? 'border-red-500' : 'border-gray-300'
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
          {errors.validTill && (
            <p className="text-sm text-red-500 mt-1">{errors.validTill}</p>
          )}
        </div>

        {/* Description (optional) */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Description (optional)
          </label>
          <div className="relative">
            <div className="absolute top-3 left-3 pl-0 flex items-start pointer-events-none">
              <NotesIcon width={18} height={18} stroke="#9CA3AF" />
            </div>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Additional details about the bundle"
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
          <h4 className="text-sm font-medium text-blue-800 mb-2">Bundle Preview</h4>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Name: {formData.bundleName || '—'}
            </span>
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Products: {formData.products ? formData.products.split(',').length : 0} item(s)
            </span>
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Original: £{formData.originalPrice}
            </span>
            <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
              Bundle: £{formData.bundlePrice}
            </span>
            {formData.originalPrice > 0 && (
              <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
                Save: £{(formData.originalPrice - formData.bundlePrice).toFixed(2)}
              </span>
            )}
            {formData.validTill && (
              <span className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
                Valid till: {new Date(formData.validTill).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      </form>
    </Dialog>
  );
};

export default CreateBundleModal;
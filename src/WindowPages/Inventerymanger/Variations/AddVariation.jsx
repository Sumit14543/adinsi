import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import { FiLoader } from 'react-icons/fi';
import { XIcon, SaveIcon } from '../../../assets/SvgIcons/SvgIcons';
import { getApiError } from '../../../lib/error';
import { addBrand, updateBrand } from '../../../lib/dummyData';

const COMMON_VARIATIONS = [
  'Size',
  'Color',
  'Weight',
  'Pack Size',
  'Flavor',
  'Material',
  'Volume',
  'Dimension'
];

const REQUIRED_FIELDS = {
  name: 'Variation Name'
};

const AddVariation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const editingVariation = location.state?.variation || location.state?.brand;
  const mode = editingVariation ? 'edit' : 'add';

  // Form State
  const [name, setName] = useState('');
  const [customName, setCustomName] = useState('');
  const [isCustom, setIsCustom] = useState(false);

  // Validation Errors state
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Helper validation methods
  const clearFieldError = (fieldName) => {
    if (errors[fieldName]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[fieldName];
        return next;
      });
    }
  };

  const setFieldError = (fieldName, message) => {
    setErrors(prev => ({ ...prev, [fieldName]: message }));
  };

  const validateField = (fieldName, value) => {
    const label = REQUIRED_FIELDS[fieldName];
    if (label && (!value || !value.toString().trim())) {
      const msg = `${label} is required`;
      setFieldError(fieldName, msg);
      toast.error(msg);
      return false;
    }
    clearFieldError(fieldName);
    return true;
  };

  const getInputClass = (fieldName, extraClasses = '') => {
    const hasError = Boolean(errors[fieldName]);
    return `w-full border ${
      hasError ? 'border-red-500 bg-red-50/20' : 'border-gray-200 focus:border-[#00A63E]'
    } rounded-xl px-4 py-3 text-sm text-gray-700 outline-none transition ${extraClasses}`;
  };

  // Populate form if edit mode
  useEffect(() => {
    if (editingVariation) {
      const val = editingVariation.brand_name || editingVariation.name || '';
      if (COMMON_VARIATIONS.includes(val)) {
        setName(val);
        setIsCustom(false);
      } else {
        setName('CUSTOM');
        setCustomName(val);
        setIsCustom(true);
      }
    }
  }, [editingVariation]);

  // Enter key handling
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const finalValue = isCustom ? customName : name;
      const isValid = validateField('name', finalValue);
      if (isValid && !loading) {
        handleSubmit(e);
      }
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    const finalValue = isCustom ? customName.trim() : name.trim();

    if (!finalValue) {
      setFieldError('name', 'Variation Name is required');
      toast.error('Variation Name is required');
      return;
    }

    setLoading(true);
    const payload = {
      brand_name: finalValue,
      name: finalValue
    };

    try {
      if (mode === 'edit' && editingVariation?.id) {
        await updateBrand(editingVariation.id, payload);
        toast.success('Variation updated successfully');
      } else {
        await addBrand(payload);
        toast.success('Variation added successfully');
      }
      navigate(-1);
    } catch (error) {
      console.error('Save error:', error);
      toast.error(getApiError(error, 'Failed to save variation'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 md:px-8 py-6 w-full h-full overflow-y-auto bg-[#F8F9FA] text-[#1A1D1F]">
      <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} className="w-full space-y-6">
        {/* Header Bar */}
        <div className="flex items-center gap-3 mb-6">
          <BackButton />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {mode === 'add' ? 'Add Variations' : 'Edit Variation'}
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {mode === 'add' ? 'Add a new variation to your inventory' : 'Update variation details'}
            </p>
          </div>
        </div>

        {/* Basic Information Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-5">Basic Information</h2>

          <div className="space-y-5">
            {/* Variation Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Variation Name <span className="text-red-500">*</span>
              </label>
              
              <select
                name="name"
                value={isCustom ? 'CUSTOM' : name}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === 'CUSTOM') {
                    setIsCustom(true);
                    setName('CUSTOM');
                  } else {
                    setIsCustom(false);
                    setName(val);
                    setCustomName('');
                    if (val) clearFieldError('name');
                  }
                }}
                className={getInputClass('name', 'bg-white cursor-pointer')}
              >
                <option value="">Enter Variation Name</option>
                {COMMON_VARIATIONS.map((opt, idx) => (
                  <option key={idx} value={opt}>
                    {opt}
                  </option>
                ))}
                <option value="CUSTOM">+ Custom Variation...</option>
              </select>

              {isCustom && (
                <div className="mt-3">
                  <input
                    type="text"
                    placeholder="Enter Custom Variation Name"
                    value={customName}
                    onChange={(e) => {
                      setCustomName(e.target.value);
                      if (e.target.value.trim()) clearFieldError('name');
                    }}
                    className={getInputClass('name')}
                    autoFocus
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 pb-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            disabled={loading}
            className="px-6 py-2.5 border bg-white border-gray-300 rounded-lg text-sm text-gray-700 font-medium hover:bg-gray-50 flex items-center gap-2 transition cursor-pointer disabled:opacity-50"
          >
            <XIcon width={16} height={16} stroke={'#4B5563'} />
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-[#00A63E] hover:bg-green-700 text-white text-sm font-medium rounded-lg transition flex items-center gap-2 cursor-pointer shadow-sm disabled:opacity-50 min-w-[140px] justify-center"
          >
            {loading ? (
              <FiLoader className="w-4 h-4 animate-spin text-white" />
            ) : (
              <>
                <SaveIcon width={16} height={16} stroke={'#fff'} />
                {mode === 'add' ? 'Add Variation' : 'Update Variation'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddVariation;

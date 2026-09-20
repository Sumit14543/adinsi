import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import { FiX, FiLoader } from 'react-icons/fi';
import { XIcon, SaveIcon } from '../../../assets/SvgIcons/SvgIcons';
import { getApiError } from '../../../lib/error';
import { 
  S3_Uplaod_Photo, 
  addCategory, 
  updateCategory,
  getSubcategories,
  getSuggestion
} from '../../../lib/dummyData';

const REQUIRED_FIELDS = {
  name: 'Category',
  subcategory: 'Sub Category',
  description: 'Category Description',
  priority: 'Sorting Priority Number'
};

const AddCategory = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);

  const editingCategory = location.state?.category;
  const mode = editingCategory ? 'edit' : 'add';

  // Form State
  const [name, setName] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('');
  const [images, setImages] = useState([]);

  // Subcategories List from API
  const [subcategoriesList, setSubcategoriesList] = useState([]);

  // Validation Errors state
  const [errors, setErrors] = useState({});

  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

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
    if (editingCategory) {
      setName(editingCategory.category_name || editingCategory.name || '');
      setSubcategory(editingCategory.subcategory?.toString() || editingCategory.category__id?.toString() || '');
      setDescription(editingCategory.description || '');
      setPriority(editingCategory.priority?.toString() || '');
      if (editingCategory.image || editingCategory.image_url) {
        setImages([{
          uploaded: true,
          key: editingCategory.image || null,
          url: editingCategory.image_url || null,
          loading: false
        }]);
      }
    }
  }, [editingCategory]);

  // Fetch subcategories for dropdown
  useEffect(() => {
    const fetchSubcategoriesData = async () => {
      try {
        const res = await getSuggestion({ params: { length: 100 } });
        if (res?.status === 200 && res.data?.subcategories) {
          setSubcategoriesList(res.data.subcategories);
        } else {
          const subRes = await getSubcategories({ length: 100 });
          if (subRes?.status === 200) {
            setSubcategoriesList(subRes.data?.data || subRes.data || []);
          }
        }
      } catch (err) {
        console.error('Error fetching subcategories:', err);
      }
    };
    fetchSubcategoriesData();
  }, []);

  // Enter key press: Focus next form input/select field with validation check
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();

      const fieldName = e.target.name || e.target.getAttribute('data-field');
      if (fieldName && REQUIRED_FIELDS[fieldName]) {
        const isValid = validateField(fieldName, e.target.value);
        if (!isValid) return; // Prevent focus transition if required field is invalid
      }

      const form = e.target.form;
      if (!form) return;
      const focusable = Array.from(
        form.querySelectorAll('input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled])')
      );
      const index = focusable.indexOf(e.target);
      if (index > -1 && index < focusable.length - 1) {
        focusable[index + 1].focus();
      }
    }
  };

  // Image upload handling
  const uploadFile = async (file, index) => {
    setImages(prev => prev.map((img, i) => i === index ? { ...img, loading: true } : img));
    try {
      const response = await S3_Uplaod_Photo(file);
      const { key, presigned_url } = response.data;
      setImages(prev => prev.map((img, i) => i === index ? { file, uploaded: true, key, url: presigned_url, loading: false } : img));
      toast.success('Image uploaded successfully');
    } catch (error) {
      console.error('Upload failed:', error);
      toast.error('Failed to upload image');
      setImages(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    const newImages = files.map(file => ({ file, uploaded: false, key: null, url: URL.createObjectURL(file), loading: false }));
    setImages(prev => [...prev, ...newImages]);
    newImages.forEach((img) => {
      setTimeout(() => {
        setImages(prev => {
          const idx = prev.findIndex(i => i.file === img.file);
          if (idx !== -1) uploadFile(img.file, idx);
          return prev;
        });
      }, 0);
    });
  };

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files);
      const newImages = files.map(file => ({ file, uploaded: false, key: null, url: URL.createObjectURL(file), loading: false }));
      setImages(prev => [...prev, ...newImages]);
      newImages.forEach((img) => {
        setTimeout(() => {
          setImages(prev => {
            const idx = prev.findIndex(i => i.file === img.file);
            if (idx !== -1) uploadFile(img.file, idx);
            return prev;
          });
        }, 0);
      });
    }
  }, []);

  const removeImage = (index, e) => {
    e.stopPropagation();
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all required fields
    const newErrors = {};
    let firstInvalidField = null;

    const values = { name, subcategory, description, priority };
    Object.entries(REQUIRED_FIELDS).forEach(([fieldName, label]) => {
      const val = values[fieldName];
      if (!val || !val.toString().trim()) {
        newErrors[fieldName] = `${label} is required`;
        if (!firstInvalidField) firstInvalidField = fieldName;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const firstErrorMsg = Object.values(newErrors)[0];
      toast.error(firstErrorMsg);
      const el = document.querySelector(`[name="${firstInvalidField}"]`);
      if (el) el.focus();
      return;
    }

    setLoading(true);
    const imageKeys = images.filter(img => img.uploaded && img.key).map(img => img.key);
    
    const payload = {
      category_name: name.trim(),
      subcategory: subcategory ? parseInt(subcategory) : null,
      description: description.trim(),
      priority: priority ? parseInt(priority) : 1,
      image: imageKeys[0] || null
    };

    try {
      if (mode === 'edit' && editingCategory?.id) {
        await updateCategory(editingCategory.id, payload);
        toast.success('Category updated successfully');
      } else {
        await addCategory(payload);
        toast.success('Category added successfully');
      }
      navigate(-1);
    } catch (error) {
      console.error('Save error:', error);
      toast.error(getApiError(error, 'Failed to save category'));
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
              {mode === 'add' ? 'Add Category' : 'Edit Category'}
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {mode === 'add' ? 'Add a new category to your inventory' : 'Update category details'}
            </p>
          </div>
        </div>

        {/* Basic Information Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-5">Basic Information</h2>
          
          <div className="space-y-5">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter Category"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (e.target.value.trim()) clearFieldError('name');
                }}
                className={getInputClass('name')}
              />
            </div>

            {/* Sub Category Select */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sub Category <span className="text-red-500">*</span>
              </label>
              <select
                name="subcategory"
                value={subcategory}
                onChange={(e) => {
                  setSubcategory(e.target.value);
                  if (e.target.value) clearFieldError('subcategory');
                }}
                className={getInputClass('subcategory', 'bg-white cursor-pointer')}
              >
                <option value="">Select Sub Category</option>
                {subcategoriesList.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.sub_category_name || sub.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category Description <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={4}
                name="description"
                placeholder="Enter Category Description"
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (e.target.value.trim()) clearFieldError('description');
                }}
                className={getInputClass('description', 'resize-none')}
              />
            </div>

            {/* Sorting Priority Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sorting Priority Number <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="priority"
                placeholder="Enter Sorting Priority Number"
                value={priority}
                onChange={(e) => {
                  setPriority(e.target.value);
                  if (e.target.value.trim()) clearFieldError('priority');
                }}
                className={getInputClass('priority')}
              />
            </div>
          </div>
        </div>

        {/* Images Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Images</h2>
          
          <div>
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition ${
                dragActive ? 'border-[#00A63E] bg-green-50/50' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                multiple
                onChange={handleImageChange}
                className="hidden"
              />
              <p className="text-sm text-gray-400 cursor-pointer">Drop or Select File</p>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Please upload a file of type JPG, PNG, or PDF and size less than 10MB.
            </p>

            {/* Uploaded Images Preview */}
            {images.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-4">
                {images.map((img, idx) => (
                  <div key={idx} className="relative w-20 h-20 rounded-lg border border-gray-200 overflow-hidden bg-gray-50">
                    {img.url ? (
                      <img src={img.url} alt="preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <FiLoader className="w-5 h-5 animate-spin text-gray-400" />
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={(e) => removeImage(idx, e)}
                      className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition cursor-pointer"
                    >
                      <FiX className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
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
                {mode === 'add' ? 'Add Category' : 'Update Category'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCategory;

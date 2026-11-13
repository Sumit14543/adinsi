import React, {useState, useEffect, useMemo} from 'react'
import Dialog from '../../../components/DeshBoardComponents/common/Dialog'
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown'
import { toast } from 'sonner'
import { CubeIcon } from '../../../assets/SvgIcons/SvgIcons'
import { getApiError } from '../../../lib/error'
import { useAuth } from '../../../hooks/useAuth'

const AddProduct = ({ isOpen, onClose, product, mode, onSuccess, isCentralHubAdmin: propIsCentralHubAdmin }) => {
  const { user } = useAuth();
  const normalizedRole = String(user?.user_type || user?.role || user?.role_name || '').toUpperCase();
  const isCentralHubAdmin = propIsCentralHubAdmin !== undefined 
    ? Boolean(propIsCentralHubAdmin)
    : (['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER', 'CENTRAL_HUB'].includes(normalizedRole) || normalizedRole.includes('CENTRAL_HUB'));

  const isCentralHubEdit = isCentralHubAdmin && mode === 'edit';
  const isViewOnly = mode === 'view';

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    sku: '',
    price: '',
    stock: '',
    unit: 'units',
    reorderLevel: '',
    status: 'in_stock',
    productStatus: 'Available',
    images: [], // Changed from single image to array
    description: ''
  });

  // Units options
  const unitOptions = [
    { value: 'units', label: 'Units' },
    { value: 'pieces', label: 'Pieces' },
    { value: 'kg', label: 'Kilograms (kg)' },
    { value: 'bags', label: 'Bags' },
    { value: 'liters', label: 'Liters' },
    { value: 'dozen', label: 'Dozen' },
    { value: 'sets', label: 'Sets' }
  ];

  // Category options
  const categoryOptions = [
    'Electronics', 'Apparel', 'Accessories', 'Fitness', 'Groceries',
    'Construction', 'Automotive', 'Cleaning', 'Furniture', 'Kitchenware',
    'Health', 'Garden', 'Pet Supplies', 'Art Supplies', 'Electrical',
    'Tools', 'Home Textile'
  ];

  // Status badge styling and text helper
  const getStockStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'in_stock':
        return 'text-[#008236] bg-[#DCFCE7] border border-[#86EFAC]';
      case 'low_stock':
        return 'text-[#F54900] bg-[#FEF3C7] border border-[#FDE68A]';
      case 'critical':
        return 'text-[#E7000B] bg-[#FEE2E2] border border-[#FECACA]';
      case 'out_of_stock':
        return 'text-[#6B7280] bg-[#F3F4F6] border border-[#E5E7EB]';
      default:
        return 'text-[#364153] bg-[#F3F4F6] border border-[#E5E7EB]';
    }
  };

  const getStockStatusText = (status) => {
    switch (status?.toLowerCase()) {
      case 'in_stock':
        return 'In Stock';
      case 'low_stock':
        return 'Low Stock';
      case 'critical':
        return 'Critical';
      case 'out_of_stock':
        return 'Out of Stock';
      default:
        return status ? status.replace(/_/g, ' ') : 'In Stock';
    }
  };

  // Auto-calculate stock status based on stock quantity and reorder level
  const computedStockStatus = React.useMemo(() => {
    const stockVal = formData.stock;
    const reorderVal = formData.reorderLevel;

    if (stockVal !== '' && stockVal !== null && stockVal !== undefined) {
      const stockNum = Number(stockVal);
      const reorderNum = Number(reorderVal);

      if (!isNaN(stockNum)) {
        if (stockNum <= 0) return 'out_of_stock';
        if (!isNaN(reorderNum) && reorderNum > 0) {
          if (stockNum <= Math.max(1, Math.floor(reorderNum * 0.5))) return 'critical';
          if (stockNum <= reorderNum) return 'low_stock';
        }
        return 'in_stock';
      }
    }
    return formData.status || product?.status || 'in_stock';
  }, [formData.stock, formData.reorderLevel, formData.status, product?.status]);

  // Load product data when in edit or view mode
  useEffect(() => {
    if ((mode === 'edit' || mode === 'view') && product) {
      setFormData({
        name: product.name || '',
        category: product.category || '',
        sku: product.sku || '',
        price: product.price !== undefined ? product.price : '',
        stock: product.stock !== undefined ? product.stock : '',
        unit: product.unit || 'units',
        reorderLevel: product.reorderLevel !== undefined ? product.reorderLevel : '',
        status: product.status || 'in_stock',
        productStatus: product.productStatus || (product.isAvailable === false ? 'Not Available' : 'Available'),
        images: product.images || (product.image ? [product.image] : []), // Handle both formats
        description: product.description || ''
      });
    } else {
      // Reset form when in add mode
      setFormData({
        name: '',
        category: '',
        sku: '',
        price: '',
        stock: '',
        unit: 'units',
        reorderLevel: '',
        status: 'in_stock',
        productStatus: 'Available',
        images: [],
        description: ''
      });
    }
  }, [mode, product, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    
    files.forEach(file => {
      if (file) {
        const imageUrl = URL.createObjectURL(file);
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, imageUrl]
        }));
      }
    });
  };

  const removeImage = (indexToRemove) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, index) => index !== indexToRemove)
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error('Product name is required');
      return false;
    }
    if (!formData.category) {
      toast.error('Category is required');
      return false;
    }
    if (!formData.sku.trim()) {
      toast.error('SKU is required');
      return false;
    }
    if (!formData.price || formData.price <= 0) {
      toast.error('Valid price is required');
      return false;
    }
    if (formData.stock === '' || formData.stock < 0) {
      toast.error('Valid stock quantity is required');
      return false;
    }
    if (!formData.reorderLevel || formData.reorderLevel < 0) {
      toast.error('Valid reorder level is required');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const productData = {
        id: mode === 'edit' ? product.id : `PRD-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
        ...formData,
        status: computedStockStatus,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        reorderLevel: parseInt(formData.reorderLevel),
        productStatus: formData.productStatus || 'Available',
        isAvailable: formData.productStatus !== 'Not Available',
        lastUpdated: new Date().toISOString().split('T')[0],
        image: formData.images.length > 0 ? formData.images[0] : null // Keep first image as main for backward compatibility
      };

      toast.success(
        mode === 'edit' 
          ? 'Product updated successfully!' 
          : 'Product added successfully!',
        {
          description: `${productData.name} has been ${mode === 'edit' ? 'updated' : 'added'} to inventory.`,
          duration: 4000,
        }
      );

      if (onSuccess) {
        onSuccess(productData);
      }

      onClose();
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error(getApiError(error, `Failed to ${mode === 'edit' ? 'update' : 'add'} product. Please try again.`));
    } finally {
      setIsLoading(false);
    }
  };

  const footer = isViewOnly ? (
    <div className="flex justify-end gap-3">
      <button
        type="button"
        onClick={onClose}
        className="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
      >
        Close
      </button>
    </div>
  ) : (
    <div className="flex justify-end gap-3">
      <button
        type="button"
        onClick={onClose}
        disabled={isLoading}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
      >
        Cancel
      </button>
      <button
        type="submit"
        form="productForm"
        disabled={isLoading}
        className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-green-700 disabled:opacity-50 min-w-[120px] flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {mode === 'edit' ? 'Updating...' : 'Adding...'}
          </>
        ) : (
          mode === 'edit' ? 'Update Product' : 'Add Product'
        )}
      </button>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={isLoading ? undefined : onClose}
      title={
        <div className="flex items-center gap-3">
          <span className="text-xl font-semibold text-dark">
            {isViewOnly ? 'Product Details' : mode === 'edit' ? 'Edit Product' : 'Add New Product'}
          </span>
          {(mode === 'edit' || isViewOnly) && (
            <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-xs ${getStockStatusColor(computedStockStatus)}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              {getStockStatusText(computedStockStatus)}
            </span>
          )}
        </div>
      }
      size="lg"
      footer={footer}
    >
      <form id="productForm" onSubmit={handleSubmit} className="space-y-5">
        {/* Image Upload - Multiple Images with Larger Size */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Images
          </label>
          
          {/* Image Grid */}
          <div className="grid grid-cols-4 gap-3 mb-3">
            {/* Display uploaded images */}
            {formData.images.map((image, index) => (
              <div key={index} className="relative group">
                <div className="w-full aspect-square rounded-xl bg-[#DCFCE7] overflow-hidden border-2 border-gray-200 hover:border-green-500 transition-all">
                  <img 
                    src={image} 
                    alt={`Product ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </div>
                {!isCentralHubEdit && !isViewOnly && (
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                {index === 0 && (
                  <span className="absolute bottom-1 left-1 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    Main
                  </span>
                )}
              </div>
            ))}

            {/* Upload placeholder - Show if less than 8 images and not restricted */}
            {!isCentralHubEdit && !isViewOnly && formData.images.length < 8 && (
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                  id="imageUpload"
                />
                <label
                  htmlFor="imageUpload"
                  className="w-full aspect-square rounded-xl border-2 border-dashed border-gray-300 hover:border-green-500 bg-gray-50 hover:bg-gray-100 cursor-pointer flex flex-col items-center justify-center gap-2 transition-all"
                >
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="text-xs text-gray-500 text-center px-1">
                    Upload Image
                  </span>
                </label>
              </div>
            )}
          </div>

          {/* Image Upload Info */}
          {!isCentralHubEdit && !isViewOnly && (
            <div className="flex items-center justify-between text-xs text-gray-500">
              <p>Supported formats: JPG, PNG, GIF (Max 5MB each)</p>
              <p>{formData.images.length} / 8 images uploaded</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Product Name */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name {!isCentralHubEdit && !isViewOnly && <span className="text-red-500">*</span>}
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={isCentralHubEdit || isViewOnly}
              readOnly={isCentralHubEdit || isViewOnly}
              placeholder="Enter product name"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none transition-colors ${
                (isCentralHubEdit || isViewOnly)
                  ? 'bg-gray-100 text-gray-600 border-gray-200 cursor-not-allowed select-none' 
                  : 'border-gray-300 focus:ring-2 focus:ring-green-500'
              }`}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category {!isCentralHubEdit && !isViewOnly && <span className="text-red-500">*</span>}
            </label>
            <CustomDropdown
              value={formData.category}
              onChange={(val) => setFormData(prev => ({ ...prev, category: val }))}
              disabled={isCentralHubEdit || isViewOnly}
              placeholder="Select Category"
              className="w-full"
              triggerClassName={`w-full !rounded-lg !py-2 !px-3 font-normal ${
                (isCentralHubEdit || isViewOnly)
                  ? '!bg-gray-100 !text-gray-600 !border-gray-200 cursor-not-allowed select-none' 
                  : 'border-gray-300'
              }`}
              options={categoryOptions}
            />
          </div>

          {/* SKU */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              SKU {!isCentralHubEdit && !isViewOnly && <span className="text-red-500">*</span>}
            </label>
            <input
              type="text"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              disabled={isCentralHubEdit || isViewOnly}
              readOnly={isCentralHubEdit || isViewOnly}
              placeholder="Enter SKU"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none transition-colors ${
                (isCentralHubEdit || isViewOnly)
                  ? 'bg-gray-100 text-gray-600 border-gray-200 cursor-not-allowed select-none' 
                  : 'border-gray-300 focus:ring-2 focus:ring-green-500'
              }`}
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price (₹) {!isCentralHubEdit && !isViewOnly && <span className="text-red-500">*</span>}
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              disabled={isCentralHubEdit || isViewOnly}
              readOnly={isCentralHubEdit || isViewOnly}
              placeholder="0.00"
              min="0"
              step="0.01"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none transition-colors ${
                (isCentralHubEdit || isViewOnly)
                  ? 'bg-gray-100 text-gray-600 border-gray-200 cursor-not-allowed select-none' 
                  : 'border-gray-300 focus:ring-2 focus:ring-green-500'
              }`}
            />
          </div>

          {/* Unit */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unit {!isCentralHubEdit && !isViewOnly && <span className="text-red-500">*</span>}
            </label>
            <CustomDropdown
              value={formData.unit}
              onChange={(val) => setFormData(prev => ({ ...prev, unit: val }))}
              disabled={isCentralHubEdit || isViewOnly}
              placeholder="Select Unit"
              className="w-full"
              triggerClassName={`w-full !rounded-lg !py-2 !px-3 font-normal ${
                (isCentralHubEdit || isViewOnly)
                  ? '!bg-gray-100 !text-gray-600 !border-gray-200 cursor-not-allowed select-none' 
                  : 'border-gray-300'
              }`}
              options={unitOptions}
            />
          </div>

          {/* Stock Quantity */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stock Quantity {!isViewOnly && <span className="text-red-500">*</span>}
            </label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              disabled={isViewOnly}
              readOnly={isViewOnly}
              placeholder="0"
              min="0"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none transition-colors ${
                isViewOnly 
                  ? 'bg-gray-100 text-gray-600 border-gray-200 cursor-not-allowed select-none' 
                  : 'border-gray-300 focus:ring-2 focus:ring-green-500'
              }`}
            />
          </div>

          {/* Reorder Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reorder Level {!isViewOnly && <span className="text-red-500">*</span>}
            </label>
            <input
              type="number"
              name="reorderLevel"
              value={formData.reorderLevel}
              onChange={handleChange}
              disabled={isViewOnly}
              readOnly={isViewOnly}
              placeholder="0"
              min="0"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none transition-colors ${
                isViewOnly 
                  ? 'bg-gray-100 text-gray-600 border-gray-200 cursor-not-allowed select-none' 
                  : 'border-gray-300 focus:ring-2 focus:ring-green-500'
              }`}
            />
          </div>

          {/* Product Status (Available / Not Available) */}
          {(isCentralHubEdit || isViewOnly || mode === 'edit') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product Status
              </label>
              <CustomDropdown
                value={formData.productStatus || 'Available'}
                onChange={(val) => setFormData(prev => ({ ...prev, productStatus: val }))}
                disabled={isViewOnly}
                placeholder="Select Status"
                className="w-full"
                triggerClassName={`w-full !rounded-lg !py-2 !px-3 font-normal ${
                  isViewOnly 
                    ? '!bg-gray-100 !text-gray-600 !border-gray-200 cursor-not-allowed select-none' 
                    : 'border-gray-300'
                }`}
                options={['Available', 'Not Available']}
              />
            </div>
          )}

          {/* Description */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              disabled={isViewOnly}
              readOnly={isViewOnly}
              placeholder="Enter product description..."
              rows="3"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none resize-none transition-colors ${
                isViewOnly 
                  ? 'bg-gray-100 text-gray-600 border-gray-200 cursor-not-allowed select-none' 
                  : 'border-gray-300 focus:ring-2 focus:ring-green-500'
              }`}
            />
          </div>
        </div>

        {/* Form Note */}
        {!isViewOnly && (
          <p className="text-xs text-gray-500">
            <span className="text-red-500">*</span> Required fields
          </p>
        )}
      </form>
    </Dialog>
  );
};

export default AddProduct;
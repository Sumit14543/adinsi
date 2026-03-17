import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import Title from '../../../components/DeshBoardComponents/common/Title';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import { FiUploadCloud, FiX, FiPlus } from 'react-icons/fi';

const AddProduct = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);

  // Get product data from location state (if editing)
  const editingProduct = location.state?.product;

  // Form state
  const [productId, setProductId] = useState('');
  const [productName, setProductName] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [brand, setBrand] = useState('');
  const [unit, setUnit] = useState('');
  const [tags, setTags] = useState('');
  const [images, setImages] = useState([]);

  // UI state
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Determine mode
  const mode = editingProduct ? 'edit' : 'add';

  // Dummy options
  const categories = ['Electronics', 'Clothing', 'Books', 'Home'];
  const subcategories = {
    Electronics: ['Headphones', 'Laptops', 'Mobiles'],
    Clothing: ['Men', 'Women', 'Kids'],
    Books: ['Fiction', 'Non-fiction', 'Educational'],
    Home: ['Furniture', 'Decor', 'Kitchen'],
  };
  const brands = ['Brand A', 'Brand B', 'Brand C'];
  const units = ['Piece', 'Kg', 'Liter', 'Box'];

  // Populate form when editing
  useEffect(() => {
    if (editingProduct) {
      setProductId(editingProduct.id || '');
      setProductName(editingProduct.name || '');
      setSku(editingProduct.sku || '');
      setPrice(editingProduct.price || 0);
      setQuantity(editingProduct.stock || 0);
      setCategory(editingProduct.category || '');
      setSubcategory(editingProduct.subcategory || '');
      setBrand(editingProduct.brand || '');
      setUnit(editingProduct.unit || '');
      // Convert tags array to comma-separated string
      setTags(editingProduct.tags ? editingProduct.tags.join(', ') : '');
      // Images are not in sample data, so we leave them empty
    }
  }, [editingProduct]);

  // Drag & Drop handlers (unchanged)
  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files).filter(file =>
        file.type.startsWith('image/')
      );
      setImages((prev) => [...prev, ...files]);
    }
  }, []);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages((prev) => [...prev, ...files]);
    e.target.value = '';
  };

  const removeImage = (index, e) => {
    e.stopPropagation();
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (mode === 'add') {
        toast.success('Product added successfully!');
      } else {
        toast.success('Product updated successfully!');
      }
      setTimeout(() => {
        navigate(-1);
      }, 2000);
    }, 2000);
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-background-color">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <BackButton />
        <Title title={mode === 'add' ? 'Add Product' : 'Edit Product'} />
      </div>

      {/* Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-light rounded-xl shadow-lg p-6 md:p-8 border border-bordrColor"
      >
        {/* Basic Information */}
        <div className="mb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-dark mb-1">
                Product Name <span className="text-orange">*</span>
              </label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                required
                disabled={loading}
                className={`w-full border border-bordrColor rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-[#00A63E] outline-none transition ${
                  loading ? 'opacity-50 cursor-not-allowed bg-gray-100' : 'bg-light'
                }`}
                placeholder="e.g. Wireless Headset"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark mb-1">
                SKU <span className="text-orange">*</span>
              </label>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                required
                disabled={loading}
                className={`w-full border border-bordrColor rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-[#00A63E] outline-none transition ${
                  loading ? 'opacity-50 cursor-not-allowed bg-gray-100' : 'bg-light'
                }`}
                placeholder="e.g. SKU-001"
              />
            </div>
          </div>
        </div>

        {/* Pricing & Stock */}
        <div className="mb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-dark mb-1">Price</label>
              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(parseFloat(e.target.value))}
                disabled={loading}
                className={`w-full border border-bordrColor rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-[#00A63E] outline-none transition ${
                  loading ? 'opacity-50 cursor-not-allowed bg-gray-100' : 'bg-light'
                }`}
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark mb-1">Quantity</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                disabled={loading}
                className={`w-full border border-bordrColor rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-[#00A63E] outline-none transition ${
                  loading ? 'opacity-50 cursor-not-allowed bg-gray-100' : 'bg-light'
                }`}
                placeholder="0"
              />
            </div>
          </div>
        </div>

        {/* Category & Brand */}
        <div className="mb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-dark mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setSubcategory('');
                }}
                disabled={loading}
                className={`w-full border border-bordrColor rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-[#00A63E] outline-none transition ${
                  loading ? 'opacity-50 cursor-not-allowed bg-gray-100' : 'bg-light'
                }`}
              >
                <option value="">-Select-</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark mb-1">Subcategory</label>
              <select
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                disabled={loading || !category}
                className={`w-full border border-bordrColor rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-[#00A63E] outline-none transition ${
                  loading || !category ? 'opacity-50 cursor-not-allowed bg-gray-100' : 'bg-light'
                }`}
              >
                <option value="">-Select-</option>
                {category &&
                  subcategories[category]?.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark mb-1">Brand</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                disabled={loading}
                className={`w-full border border-bordrColor rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-[#00A63E] outline-none transition ${
                  loading ? 'opacity-50 cursor-not-allowed bg-gray-100' : 'bg-light'
                }`}
              >
                <option value="">-Select-</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark mb-1">Unit</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                disabled={loading}
                className={`w-full border border-bordrColor rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-[#00A63E] outline-none transition ${
                  loading ? 'opacity-50 cursor-not-allowed bg-gray-100' : 'bg-light'
                }`}
              >
                <option value="">-Select-</option>
                {units.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tags & Media */}
        <div className="mb-5">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-dark mb-1">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                disabled={loading}
                className={`w-full border border-bordrColor rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-[#00A63E] outline-none transition ${
                  loading ? 'opacity-50 cursor-not-allowed bg-gray-100' : 'bg-light'
                }`}
                placeholder="electronics, sale, new"
              />
              <p className="text-xs text-gray mt-1">Separate multiple tags with commas</p>
            </div>

            {/* Image Upload with Drop Zone */}
            <div>
              <label className="block text-sm font-medium text-dark mb-2">
                Product Images
              </label>
              <div
                className={`relative border-2 border-dashed rounded-xl p-6 transition-colors ${
                  dragActive
                    ? 'border-[#00A63E] bg-[#00A63E]/5'
                    : 'border-bordrColor hover:border-[#00A63E]/50'
                } ${loading ? 'opacity-50 pointer-events-none' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  disabled={loading}
                  className="hidden"
                />

                {/* Upload prompt - shown only when no images */}
                {images.length === 0 && (
                  <div
                    className="text-center cursor-pointer"
                    onClick={openFileDialog}
                  >
                    <FiUploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                    <p className="mt-2 text-sm text-gray-600">
                      <span className="font-semibold text-[#00A63E]">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      PNG, JPG, GIF up to 10MB each
                    </p>
                  </div>
                )}

                {/* Image Previews - shown when images exist */}
                {images.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 mt-4">
                    {images.map((file, index) => (
                      <div
                        key={index}
                        className="relative group aspect-square rounded-lg border border-bordrColor overflow-hidden bg-gray-50"
                      >
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`preview-${index}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={(e) => removeImage(index, e)}
                          disabled={loading}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 disabled:opacity-30"
                        >
                          <FiX className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    {/* Add more tile */}
                    <button
                      type="button"
                      onClick={openFileDialog}
                      disabled={loading}
                      className="aspect-square rounded-lg border-2 border-dashed border-bordrColor hover:border-[#00A63E]/50 transition-colors flex flex-col items-center justify-center text-gray-400 hover:text-[#00A63E]/70"
                    >
                      <FiPlus className="w-6 h-6" />
                      <span className="text-xs mt-1">Add more</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end gap-3 mt-5">
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className={`px-6 py-2.5 border border-bordrColor rounded-lg text-dark font-medium hover:bg-gray-50 transition ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`px-6 py-2.5 bg-[#00A63E] text-light font-medium rounded-lg hover:bg-green-700 transition flex items-center gap-2 ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {loading && (
              <svg
                className="animate-spin h-5 w-5 text-light"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            )}
            {mode === 'add' ? 'Save Product' : 'Update Product'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
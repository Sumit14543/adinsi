import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import Title from '../../../components/DeshBoardComponents/common/Title';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import { FiUploadCloud, FiX, FiPlus, FiLoader } from 'react-icons/fi';
import { S3_Uplaod_Photo } from '../../../lib/Im_Api'; // adjust import path
import { 
  Info, 
  Package, 
  DollarSign, 
  User, 
  Shield, 
  Image as ImageIcon,
} from 'lucide-react';

const AddProduct = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);

  // Get product data from location state (if editing)
  const editingProduct = location.state?.product;

  // Form state
  const [productId, setProductId] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [highlights, setHighlights] = useState('');
  const [tags, setTags] = useState('');
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [unit, setUnit] = useState('');
  const [brand, setBrand] = useState('');
  const [expireDate, setExpireDate] = useState('');
  const [originalPrice, setOriginalPrice] = useState(0);
  const [sellingPrice, setSellingPrice] = useState(0);
  const [stock, setStock] = useState(0);
  const [sellerName, setSellerName] = useState('');
  const [sellerEmail, setSellerEmail] = useState('');
  const [dietaryPreference, setDietaryPreference] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [allergens, setAllergens] = useState('');
  const [nutritionInfo, setNutritionInfo] = useState('');
  const [manufacturerName, setManufacturerName] = useState('');
  const [countryOfOrigin, setCountryOfOrigin] = useState('');
  const [shelfLifeMonths, setShelfLifeMonths] = useState(0);

  const [images, setImages] = useState([]); // { file, uploaded, key, url, loading }

  // UI state
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const mode = editingProduct ? 'edit' : 'add';

  // Dummy options (replace with actual API calls)
  const categories = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Clothing' },
    { id: 3, name: 'Books' },
    { id: 4, name: 'Home' },
  ];
  const subcategories = {
    1: ['Headphones', 'Laptops', 'Mobiles'],
    2: ['Men', 'Women', 'Kids'],
    3: ['Fiction', 'Non-fiction', 'Educational'],
    4: ['Furniture', 'Decor', 'Kitchen'],
  };
  const units = [
    { id: 1, name: 'Piece' },
    { id: 2, name: 'Kg' },
    { id: 3, name: 'Liter' },
    { id: 4, name: 'Box' },
  ];
  const brandsList = [
    { id: 1, name: 'Brand A' },
    { id: 2, name: 'Brand B' },
    { id: 3, name: 'Brand C' },
  ];
  const dietaryOptions = ['Veg', 'Non-Veg', 'Vegan', 'Gluten-Free'];

  // Populate form when editing
  useEffect(() => {
    if (editingProduct) {
      setProductId(editingProduct.id || '');
      setName(editingProduct.name || '');
      setDescription(editingProduct.description || '');
      setHighlights(editingProduct.highlights ? editingProduct.highlights.join(', ') : '');
      setTags(editingProduct.tags ? editingProduct.tags.join(', ') : '');
      setCategory(editingProduct.category || '');
      setSubcategory(editingProduct.subcategory || '');
      setUnit(editingProduct.unit || '');
      setBrand(editingProduct.brand || '');
      setExpireDate(editingProduct.expire_date || '');
      setOriginalPrice(editingProduct.original_price || 0);
      setSellingPrice(editingProduct.selling_price || 0);
      setStock(editingProduct.stock || 0);
      setSellerName(editingProduct.seller_name || '');
      setSellerEmail(editingProduct.seller_email || '');
      setDietaryPreference(editingProduct.dietary_preference || '');
      setIngredients(editingProduct.ingredients ? editingProduct.ingredients.join(', ') : '');
      setAllergens(editingProduct.allergens ? editingProduct.allergens.join(', ') : '');
      setNutritionInfo(editingProduct.nutrition_info ? editingProduct.nutrition_info.join(', ') : '');
      setManufacturerName(editingProduct.manufacturer_name || '');
      setCountryOfOrigin(editingProduct.country_of_origin || '');
      setShelfLifeMonths(editingProduct.shelf_life_months || 0);

      if (editingProduct.images && editingProduct.images.length) {
        const existingImages = editingProduct.images.map((img) => ({
          file: null,
          uploaded: true,
          key: img.key,
          url: img.url,
          loading: false,
        }));
        setImages(existingImages);
      }
    }
  }, [editingProduct]);

  // Upload a single file to S3
  const uploadFile = async (file, index) => {
    setImages((prev) =>
      prev.map((img, i) => (i === index ? { ...img, loading: true } : img))
    );

    try {
      const response = await S3_Uplaod_Photo(file);
      const { key, presigned_url } = response.data;

      setImages((prev) =>
        prev.map((img, i) =>
          i === index
            ? { ...img, file, uploaded: true, key, url: presigned_url, loading: false }
            : img
        )
      );

      toast.success(`Image uploaded: ${file.name}`);
    } catch (error) {
      console.error('Upload failed:', error);
      toast.error(`Failed to upload ${file.name}`);
      setImages((prev) => prev.filter((_, i) => i !== index));
    }
  };

  // Handle file selection (add new images)
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files).filter((file) =>
      file.type.startsWith('image/')
    );

    const newImages = files.map((file) => ({
      file,
      uploaded: false,
      key: null,
      url: null,
      loading: false,
    }));

    setImages((prev) => [...prev, ...newImages]);

    // Upload each new image
    newImages.forEach((img, idx) => {
      const actualIndex = images.length + idx;
      setTimeout(() => {
        setImages((prev) => {
          const imgIndex = prev.findIndex((i) => i.file === img.file);
          if (imgIndex !== -1) uploadFile(img.file, imgIndex);
          return prev;
        });
      }, 0);
    });
  };

  // Drag & Drop handlers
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
      const files = Array.from(e.dataTransfer.files).filter((file) =>
        file.type.startsWith('image/')
      );
      const newImages = files.map((file) => ({
        file,
        uploaded: false,
        key: null,
        url: null,
        loading: false,
      }));
      setImages((prev) => [...prev, ...newImages]);

      newImages.forEach((img, idx) => {
        setTimeout(() => {
          setImages((prev) => {
            const actualIndex = prev.findIndex((i) => i.file === img.file);
            if (actualIndex !== -1) uploadFile(img.file, actualIndex);
            return prev;
          });
        }, 0);
      });
    }
  }, []);

  // Remove image
  const removeImage = (index, e) => {
    e.stopPropagation();
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Open file dialog
  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  // Form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const imageKeys = images
      .filter((img) => img.uploaded && img.key)
      .map((img) => img.key);

    const productData = {
      name,
      description,
      highlights: highlights.split(',').map((h) => h.trim()).filter(Boolean),
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      category: parseInt(category),
      subcategory: parseInt(subcategory),
      unit: parseInt(unit),
      brand: parseInt(brand),
      expire_date: expireDate,
      original_price: parseFloat(originalPrice),
      selling_price: parseFloat(sellingPrice),
      stock: parseInt(stock),
      images: imageKeys,
      seller_name: sellerName,
      seller_email: sellerEmail,
      dietary_preference: dietaryPreference,
      ingredients: ingredients.split(',').map((i) => i.trim()).filter(Boolean),
      allergens: allergens.split(',').map((a) => a.trim()).filter(Boolean),
      nutrition_info: nutritionInfo.split(',').map((n) => n.trim()).filter(Boolean),
      manufacturer_name: manufacturerName,
      country_of_origin: countryOfOrigin,
      shelf_life_months: parseInt(shelfLifeMonths),
    };

    if (mode === 'edit') {
      productData.id = productId;
    }

    // Simulate API call (replace with actual API)
    setTimeout(() => {
      console.log('Submitting product:', productData);
      toast.success(mode === 'add' ? 'Product added successfully!' : 'Product updated successfully!');
      setTimeout(() => {
        navigate(-1);
      }, 2000);
    }, 1000);
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const SectionHeader = ({ icon: Icon, title, description }) => (
    <div className="flex items-start gap-3 mb-6 pb-3 border-b border-gray-200">
      <div className="p-2 bg-green-50 rounded-lg">
        <Icon className="w-5 h-5 text-green-600" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {description && <p className="text-sm text-gray-500">{description}</p>}
      </div>
    </div>
  );

  return (
    <div className="px-4 md:px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-50">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <BackButton />
        <Title title={mode === 'add' ? 'Add New Product' : 'Edit Product'} />
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="w-full mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
      >
        <div className="p-6 md:p-8 space-y-8">
          {/* Basic Information */}
          <div>
            <SectionHeader icon={Info} title="Basic Information" description="Provide the essential details about your product" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="e.g. Cheese Cubes"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  disabled={loading}
                  rows={2}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="Soft and creamy processed cheese cubes..."
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Highlights (comma-separated)
                </label>
                <input
                  type="text"
                  value={highlights}
                  onChange={(e) => setHighlights(e.target.value)}
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="Creamy Taste, Ready to Eat, High Calcium"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="cheese, snack, dairy"
                />
              </div>
            </div>
          </div>

          {/* Categorization */}
          <div>
            <SectionHeader icon={Package} title="Categorization" description="Select category, subcategory, brand, and unit" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setSubcategory('');
                  }}
                  required
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                >
                  <option value="">-Select-</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subcategory <span className="text-red-500">*</span>
                </label>
                <select
                  value={subcategory}
                  onChange={(e) => setSubcategory(e.target.value)}
                  required
                  disabled={loading || !category}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                >
                  <option value="">-Select-</option>
                  {category &&
                    subcategories[category]?.map((sub, idx) => (
                      <option key={idx} value={idx + 1}>
                        {sub}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Unit <span className="text-red-500">*</span>
                </label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                >
                  <option value="">-Select-</option>
                  {units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Brand <span className="text-red-500">*</span>
                </label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                >
                  <option value="">-Select-</option>
                  {brandsList.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div>
            <SectionHeader icon={DollarSign} title="Pricing & Inventory" description="Set price, stock, and expiry details" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Original Price <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(parseFloat(e.target.value))}
                  required
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Selling Price <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(parseFloat(e.target.value))}
                  required
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Stock <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(parseInt(e.target.value))}
                  required
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="0"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={expireDate}
                  onChange={(e) => setExpireDate(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Shelf Life (months)
                </label>
                <input
                  type="number"
                  value={shelfLifeMonths}
                  onChange={(e) => setShelfLifeMonths(parseInt(e.target.value))}
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="9"
                />
              </div>
            </div>
          </div>

          {/* Seller Information */}
          <div>
            <SectionHeader icon={User} title="Seller Information" description="Details about the seller and manufacturer" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Seller Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="Dairy Best Suppliers"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Seller Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={sellerEmail}
                  onChange={(e) => setSellerEmail(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="contact@dairybest.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Manufacturer Name
                </label>
                <input
                  type="text"
                  value={manufacturerName}
                  onChange={(e) => setManufacturerName(e.target.value)}
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="Dairy Best Industries"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Country of Origin
                </label>
                <input
                  type="text"
                  value={countryOfOrigin}
                  onChange={(e) => setCountryOfOrigin(e.target.value)}
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="India"
                />
              </div>
            </div>
          </div>

          {/* Dietary & Allergen Information */}
          <div>
            <SectionHeader icon={Shield} title="Dietary & Allergen Information" description="Specify dietary preferences and allergen details" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Dietary Preference <span className="text-red-500">*</span>
                </label>
                <select
                  value={dietaryPreference}
                  onChange={(e) => setDietaryPreference(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                >
                  <option value="">-Select-</option>
                  {dietaryOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ingredients (comma-separated)
                </label>
                <textarea
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  disabled={loading}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="milk solids, salt, emulsifiers, stabilizers"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Allergens (comma-separated)
                </label>
                <textarea
                  value={allergens}
                  onChange={(e) => setAllergens(e.target.value)}
                  disabled={loading}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="milk"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nutrition Info (comma-separated)
                </label>
                <textarea
                  value={nutritionInfo}
                  onChange={(e) => setNutritionInfo(e.target.value)}
                  disabled={loading}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                  placeholder="Protein: 15g, Fat: 22g, Calories: 280"
                />
              </div>
            </div>
          </div>

          {/* Media */}
          <div>
            <SectionHeader icon={ImageIcon} title="Product Images" description="Upload product photos (max 5, drag & drop supported)" />
            <div
              className={`relative border-2 border-dashed rounded-xl p-6 transition-colors ${
                dragActive
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-300 hover:border-green-400'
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

              {images.length === 0 && (
                <div
                  className="text-center cursor-pointer"
                  onClick={openFileDialog}
                >
                  <FiUploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-600">
                    <span className="font-semibold text-green-600">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PNG, JPG, GIF up to 10MB each
                  </p>
                </div>
              )}

              {images.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 mt-4">
                  {images.map((img, index) => (
                    <div
                      key={index}
                      className="relative group aspect-square rounded-lg border border-gray-200 overflow-hidden bg-gray-50"
                    >
                      <img
                        src={img.file ? URL.createObjectURL(img.file) : img.url}
                        alt={`preview-${index}`}
                        className="w-full h-full object-cover"
                      />
                      {img.loading && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <FiLoader className="w-6 h-6 text-white animate-spin" />
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={(e) => removeImage(index, e)}
                        disabled={loading || img.loading}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 disabled:opacity-30"
                      >
                        <FiX className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={openFileDialog}
                    disabled={loading}
                    className="aspect-square rounded-lg border-2 border-dashed border-gray-300 hover:border-green-400 transition-colors flex flex-col items-center justify-center text-gray-400 hover:text-green-500"
                  >
                    <FiPlus className="w-6 h-6" />
                    <span className="text-xs mt-1">Add more</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-200">
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition flex items-center gap-2"
          >
            {loading && (
              <svg
                className="animate-spin h-5 w-5 text-white"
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
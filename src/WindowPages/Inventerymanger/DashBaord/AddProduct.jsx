import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import Title from '../../../components/DeshBoardComponents/common/Title';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import { FiUploadCloud, FiX, FiPlus, FiLoader } from 'react-icons/fi';
import { 
  Info, 
  Package, 
  DollarSign, 
  User, 
  Shield, 
  Image as ImageIcon,
  Building2,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';
import { 
  S3_Uplaod_Photo, 
  addProduct, 
  updateProduct,
  getSuggestion,
  getProductByIdAndSlug,
  getProductBySlug
} from '../../../lib/Im_Api';

const AddProduct = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);

  // Get product data from location state (if editing)
  const editingProductSlug = location.state?.productSlug || location.state?.product?.slug;
  const editingProductId = location.state?.productId || location.state?.product?.id;
  const editingProductData = location.state?.product;
  
  const [isLoadingProduct, setIsLoadingProduct] = useState(false);

  // Form state
  const [productId, setProductId] = useState('');
  const [productSlug, setProductSlug] = useState('');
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

  const [images, setImages] = useState([]);

  // Dropdown options state
  const [categories, setCategories] = useState([]);
  const [subcategoriesList, setSubcategoriesList] = useState([]);
  const [unitsList, setUnitsList] = useState([]);
  const [brandsList, setBrandsList] = useState([]);
  const [suppliersList, setSuppliersList] = useState([]);
  const [dietaryOptions] = useState(['Veg', 'Non-Veg', 'Vegan', 'Gluten-Free']);
  
  // Supplier selection state
  const [selectedSupplier, setSelectedSupplier] = useState(null);

  // Loading states
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const mode = editingProductSlug || editingProductId || editingProductData ? 'edit' : 'add';

  // Fetch product data if editing
  useEffect(() => {
    const fetchProductData = async () => {
      if (mode === 'edit') {
        setIsLoadingProduct(true);
        try {
          let response;
          
          // Try to fetch using both ID and slug first
          if (editingProductId && editingProductSlug) {
            console.log(`Fetching product with ID: ${editingProductId} and slug: ${editingProductSlug}`);
            response = await getProductByIdAndSlug(editingProductId, editingProductSlug);
          } 
          // If only slug is available, try that
          else if (editingProductSlug) {
            console.log(`Fetching product with slug: ${editingProductSlug}`);
            response = await getProductBySlug(editingProductSlug);
          }
          // If we have product data directly
          else if (editingProductData) {
            populateFormWithProductData(editingProductData);
            setIsLoadingProduct(false);
            return;
          }
          
          // Check if response is successful
          if (response?.status === 200) {
            // Handle both response structures
            const product = response.data?.data || response.data;
            populateFormWithProductData(product);
          } else {
            toast.error('Failed to load product data');
          }
        } catch (error) {
          console.error('Error fetching product:', error);
          toast.error(error.response?.data?.message || 'Failed to load product data');
        } finally {
          setIsLoadingProduct(false);
        }
      }
    };

    fetchProductData();
  }, [editingProductId, editingProductSlug, editingProductData, mode]);

  // Fetch all dropdown data on mount
  useEffect(() => {
    const fetchDropdownData = async () => {
      setLoadingData(true);
      try {
        const response = await getSuggestion({ 
          params: { 
            length: 100, 
            page: 1
          } 
        });
        
        if (response?.status === 200) {
          const data = response.data;
          
          if (data.categories && Array.isArray(data.categories)) {
            setCategories(data.categories);
          }
          
          if (data.subcategories && Array.isArray(data.subcategories)) {
            setSubcategoriesList(data.subcategories);
          }
          
          if (data.units && Array.isArray(data.units)) {
            setUnitsList(data.units);
          }
          
          if (data.brands && Array.isArray(data.brands)) {
            setBrandsList(data.brands);
          }
          
          if (data.suppliers && Array.isArray(data.suppliers)) {
            setSuppliersList(data.suppliers);
          }
        }
      } catch (error) {
        console.error('Failed to load dropdown data', error);
        toast.error('Failed to load form data');
      } finally {
        setLoadingData(false);
      }
    };

    fetchDropdownData();
  }, []);

  // Populate form with product data
  const populateFormWithProductData = (product) => {
    console.log('Populating form with product:', product);
    
    setProductId(product.id || '');
    setProductSlug(product.slug || '');
    setName(product.name || '');
    setDescription(product.description || '');
    
    // Handle highlights
    if (product.highlights) {
      if (Array.isArray(product.highlights)) {
        setHighlights(product.highlights.join(', '));
      } else {
        setHighlights(product.highlights);
      }
    }
    
    // Handle tags
    if (product.tags) {
      if (Array.isArray(product.tags)) {
        setTags(product.tags.join(', '));
      } else {
        setTags(product.tags);
      }
    }
    
    // Set IDs directly from API response
    setCategory(product.category?.toString() || '');
    setSubcategory(product.subcategory?.toString() || '');
    setUnit(product.unit?.toString() || '');
    setBrand(product.brand?.toString() || '');
    
    setExpireDate(product.expire_date || '');
    setOriginalPrice(product.original_price || 0);
    setSellingPrice(product.selling_price || 0);
    setStock(product.stock || 0);
    setSellerName(product.seller_name || '');
    setSellerEmail(product.seller_email || '');
    setDietaryPreference(product.dietary_preference || '');
    
    // Handle ingredients
    if (product.ingredients) {
      if (Array.isArray(product.ingredients)) {
        setIngredients(product.ingredients.join(', '));
      } else {
        setIngredients(product.ingredients);
      }
    }
    
    // Handle allergens
    if (product.allergens) {
      if (Array.isArray(product.allergens)) {
        setAllergens(product.allergens.join(', '));
      } else {
        setAllergens(product.allergens);
      }
    }
    
    // Handle nutrition info
    if (product.nutrition_info) {
      if (Array.isArray(product.nutrition_info)) {
        setNutritionInfo(product.nutrition_info.join(', '));
      } else {
        setNutritionInfo(product.nutrition_info);
      }
    }
    
    setManufacturerName(product.manufacturer_name || '');
    setCountryOfOrigin(product.country_of_origin || '');
    setShelfLifeMonths(product.shelf_life_months || 0);

    // Handle supplier selection - Match by supplier name
    if (product.seller_name && suppliersList.length > 0) {
      // Try to find supplier by name matching seller_name
      const matchedSupplier = suppliersList.find(
        supplier => supplier.supp_name.toLowerCase() === product.seller_name.toLowerCase()
      );
      
      if (matchedSupplier) {
        setSelectedSupplier(matchedSupplier);
        console.log('Supplier matched by name:', matchedSupplier.supp_name);
      } else {
        setSelectedSupplier(null);
        console.log('No supplier match found for:', product.seller_name);
      }
    }

    // Handle images - Use image_urls for display and store S3 keys
    if (product.image_urls && product.image_urls.length > 0) {
      const existingImages = product.image_urls
        .filter(url => url)
        .map((url, index) => ({
          file: null,
          uploaded: true,
          key: product.images && product.images[index] ? product.images[index] : null,
          url: url,
          loading: false,
        }));
      setImages(existingImages);
    } else if (product.images && product.images.length > 0 && !product.image_urls) {
      // Fallback if only images array is provided (S3 keys)
      const existingImages = product.images
        .filter(key => key)
        .map((key) => ({
          file: null,
          uploaded: true,
          key: key,
          url: null,
          loading: false,
        }));
      setImages(existingImages);
    }
  };

  // Filter subcategories based on selected category
  const getFilteredSubcategories = () => {
    if (!category) return [];
    return subcategoriesList.filter(sub => sub.category__id === parseInt(category));
  };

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

  // Handle supplier selection - Match by supplier name
  const handleSupplierChange = (e) => {
    const supplierId = e.target.value;
    if (supplierId) {
      const supplier = suppliersList.find(s => s.id === parseInt(supplierId));
      if (supplier) {
        setSelectedSupplier(supplier);
        // Auto-fill seller name and email from selected supplier
        setSellerName(supplier.supp_name);
        setSellerEmail(supplier.supp_email);
        toast.success(`Supplier "${supplier.supp_name}" selected as seller`);
      }
    } else {
      setSelectedSupplier(null);
      setSellerName('');
      setSellerEmail('');
    }
  };

  // Handle manual seller info change - Clear supplier selection when manually editing
  const handleManualSellerChange = (field, value) => {
    if (field === 'name') {
      setSellerName(value);
    } else if (field === 'email') {
      setSellerEmail(value);
    }
    
    // Clear supplier selection if user manually changes seller info
    if (selectedSupplier) {
      setSelectedSupplier(null);
      const supplierSelect = document.getElementById('supplier-select');
      if (supplierSelect) supplierSelect.value = '';
      toast.info('Supplier selection cleared. Using manual seller information.');
    }
  };

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const imageKeys = images
      .filter((img) => img.uploaded && img.key)
      .map((img) => img.key);

    const payload = {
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
      ...(selectedSupplier && { supplier_id: selectedSupplier.id })
    };

    try {
      if (mode === 'edit') {
        await updateProduct(productId, payload);
        toast.success('Product updated successfully!');
      } else {
        await addProduct(payload);
        toast.success('Product added successfully!');
      }
      navigate(-1);
    } catch (error) {
      console.error('Save error:', error);
      toast.error(error.response?.data?.message || 'Failed to save product');
    } finally {
      setLoading(false);
    }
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

  if (isLoadingProduct) {
    return (
      <div className="px-4 md:px-6 py-3 w-full h-full flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <FiLoader className="w-8 h-8 animate-spin mx-auto text-green-600" />
          <p className="mt-2 text-gray-600">Loading product data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-50">
      <div className="flex items-center gap-3 mb-6">
        <BackButton />
        <Title title={mode === 'add' ? 'Add New Product' : 'Edit Product'} />
      </div>

      <form onSubmit={handleSubmit} className="w-full mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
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
                  disabled={loadingData || loading || categories.length === 0}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                >
                  <option value="">-Select Category-</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.category_name}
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
                  disabled={loadingData || loading || !category || getFilteredSubcategories().length === 0}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                >
                  <option value="">-Select Subcategory-</option>
                  {getFilteredSubcategories().map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.sub_category_name}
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
                  disabled={loadingData || loading || unitsList.length === 0}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                >
                  <option value="">-Select Unit-</option>
                  {unitsList.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.unit_name}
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
                  disabled={loadingData || loading || brandsList.length === 0}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                >
                  <option value="">-Select Brand-</option>
                  {brandsList.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.brand_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {loadingData && (
              <div className="mt-2 text-sm text-gray-500 flex items-center gap-2">
                <FiLoader className="animate-spin" />
                Loading dropdown data...
              </div>
            )}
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

          {/* Supplier Information */}
          <div>
            <SectionHeader icon={Building2} title="Supplier Information" description="Select a supplier or enter seller information manually" />
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Supplier
              </label>
              <select
                id="supplier-select"
                value={selectedSupplier?.id || ''}
                onChange={handleSupplierChange}
                disabled={loading || loadingData || suppliersList.length === 0}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
              >
                <option value="">-Select Supplier-</option>
                {suppliersList.map((supplier) => (
                  <option key={supplier.id} value={supplier.id}>
                    {supplier.supp_name} - {supplier.supp_email}
                  </option>
                ))}
              </select>
              {suppliersList.length === 0 && !loadingData && (
                <p className="mt-1 text-xs text-gray-500">No suppliers available</p>
              )}
              {selectedSupplier && (
                <p className="mt-2 text-xs text-green-600 flex items-center gap-1">
                  <span className="font-semibold">✓ Selected:</span> {selectedSupplier.supp_name} will be used as seller
                </p>
              )}
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-px flex-1 bg-gray-200"></div>
                <span className="text-xs text-gray-500">OR Enter Manually</span>
                <div className="h-px flex-1 bg-gray-200"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Seller Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={sellerName}
                    onChange={(e) => handleManualSellerChange('name', e.target.value)}
                    required
                    disabled={loading}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                    placeholder="Dairy Best Suppliers"
                  />
                  {selectedSupplier && (
                    <p className="mt-1 text-xs text-amber-600">
                      Currently using supplier name. Edit manually to override.
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Seller Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={sellerEmail}
                    onChange={(e) => handleManualSellerChange('email', e.target.value)}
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
            <SectionHeader icon={ImageIcon} title="Product Images" description="Upload product photos (drag & drop supported)" />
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
                <div className="text-center cursor-pointer" onClick={openFileDialog}>
                  <FiUploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-600">
                    <span className="font-semibold text-green-600">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB each</p>
                </div>
              )}

              {images.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 mt-4">
                  {images.map((img, index) => (
                    <div key={index} className="relative group aspect-square rounded-lg border border-gray-200 overflow-hidden bg-gray-50">
                      {img.url && (
                        <img
                          src={img.url}
                          alt={`preview-${index}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center"><svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg></div>';
                          }}
                        />
                      )}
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
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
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
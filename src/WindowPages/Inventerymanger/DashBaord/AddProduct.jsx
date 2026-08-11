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
import { getApiError } from '../../../lib/error';
import { 
  S3_Uplaod_Photo, 
  addProduct, 
  updateProduct,
  getSuggestion,
  getProductByIdAndSlug,
  getProductBySlug
} from '../../../lib/dummyData';
import { gmtToIst, istToGmt } from '../../../utils/dateTimeUtils';

const EMOJI_REGEX = /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2702}-\u{27B0}\u{24C2}-\u{1F251}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{200D}\u{20E3}\u{E0020}-\u{E007F}]/gu;
const EMOJI_TEST_REGEX = /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2702}-\u{27B0}\u{24C2}-\u{1F251}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{200D}\u{20E3}\u{E0020}-\u{E007F}]/u;
const INVALID_CHARS_REGEX = /[^A-Za-z\s,.\-()\/&':]/g;
const INVALID_CHARS_TEST_REGEX = /[^A-Za-z\s,.\-()\/&':]/;
const MULTI_SPACE_REGEX = / {2,}/g;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const COUNTRIES = [
  'Afghanistan','Albania','Algeria','Argentina','Australia','Austria','Bangladesh','Belgium',
  'Brazil','Canada','China','Colombia','Czech Republic','Denmark','Egypt','Finland','France',
  'Germany','Ghana','Greece','Hungary','India','Indonesia','Iran','Iraq','Ireland','Israel',
  'Italy','Japan','Jordan','Kenya','Kuwait','Lebanon','Malaysia','Mexico','Morocco','Nepal',
  'Netherlands','New Zealand','Nigeria','Norway','Oman','Pakistan','Philippines','Poland',
  'Portugal','Qatar','Romania','Russia','Saudi Arabia','Singapore','South Africa','South Korea',
  'Spain','Sri Lanka','Sweden','Switzerland','Taiwan','Thailand','Turkey','UAE',
  'United Kingdom','United States','Vietnam','Zimbabwe'
];

const sanitizeText = (value) => {
  return value
    .replace(EMOJI_REGEX, '')
    .replace(INVALID_CHARS_REGEX, '')
    .replace(MULTI_SPACE_REGEX, ' ');
};

const hasInvalidChars = (str) => EMOJI_TEST_REGEX.test(str) || INVALID_CHARS_TEST_REGEX.test(str);

const FieldError = ({ message }) => {
  if (!message) return null;
  return <p className="text-xs text-red-500 mt-1">{message}</p>;
};

const inputClass = (hasError) =>
  `w-full border rounded-lg px-4 py-2.5 outline-none transition ${
    hasError
      ? 'border-red-400 focus:ring-2 focus:ring-red-500/20 focus:border-red-500'
      : 'border-gray-300 focus:ring-2 focus:ring-green-500/20 focus:border-green-500'
  }`;

const selectClass = (hasError) =>
  `w-full border rounded-lg px-4 py-2.5 outline-none transition ${
    hasError
      ? 'border-red-400 focus:ring-2 focus:ring-red-500/20 focus:border-red-500'
      : 'border-gray-300 focus:ring-2 focus:ring-green-500/20 focus:border-green-500'
  }`;

const AddProduct = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);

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
  const [brand, setBrand] = useState('');
  const [unit, setUnit] = useState('');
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

  // Validation errors
  const [errors, setErrors] = useState({});

  // Dropdown options state
  const [categories, setCategories] = useState([]);
  const [subcategoriesList, setSubcategoriesList] = useState([]);
  const [brandsList, setBrandsList] = useState([]);
  const [unitsList, setUnitsList] = useState([]);
  const [suppliersList, setSuppliersList] = useState([]);
  const [dietaryOptions, setDietaryOptions] = useState([]);
  
  const [selectedSupplier, setSelectedSupplier] = useState(null);

  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const mode = editingProductSlug || editingProductId || editingProductData ? 'edit' : 'add';

  // Helper to convert UTC date string to local IST date string (YYYY-MM-DD)
  const utcDateToLocalDate = (utcDateStr) => {
    if (!utcDateStr) return '';
    const istDatetime = gmtToIst(utcDateStr);
    return istDatetime.split('T')[0];
  };

  // Helper to convert local date string (YYYY-MM-DD) to UTC date string (YYYY-MM-DD)
  const localDateToUtcDate = (localDateStr) => {
    if (!localDateStr) return null;
    const istDatetime = `${localDateStr}T12:00`;
    const utcIso = istToGmt(istDatetime);
    return utcIso.split('T')[0];
  };

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Product name is required';
    } else if (hasInvalidChars(name)) {
      newErrors.name = 'Product name cannot contain numbers, emojis, or special characters';
    } else if (/\s{2,}/.test(name)) {
      newErrors.name = 'Product name cannot have multiple consecutive spaces';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Product name must be at least 2 characters';
    }

    if (!description.trim()) {
      newErrors.description = 'Description is required';
    } else if (hasInvalidChars(description)) {
      newErrors.description = 'Description cannot contain numbers, emojis, or special characters';
    } else if (/\s{2,}/.test(description)) {
      newErrors.description = 'Description cannot have multiple consecutive spaces';
    }

    if (highlights && hasInvalidChars(highlights)) {
      newErrors.highlights = 'Highlights cannot contain numbers, emojis, or special characters';
    } else if (highlights && /\s{2,}/.test(highlights)) {
      newErrors.highlights = 'Highlights cannot have multiple consecutive spaces';
    }

    if (tags && hasInvalidChars(tags)) {
      newErrors.tags = 'Tags cannot contain numbers, emojis, or special characters';
    } else if (tags && /\s{2,}/.test(tags)) {
      newErrors.tags = 'Tags cannot have multiple consecutive spaces';
    }

    if (!category) {
      newErrors.category = 'Category is required';
    }
    if (!subcategory) {
      newErrors.subcategory = 'Subcategory is required';
    }
    if (!brand) {
      newErrors.brand = 'Brand is required';
    }
    if (!unit) {
      newErrors.unit = 'Unit is required';
    }

    if (originalPrice === '' || originalPrice === null || originalPrice === undefined) {
      newErrors.originalPrice = 'Original price is required';
    } else if (parseFloat(originalPrice) <= 0) {
      newErrors.originalPrice = 'Original price must be greater than zero';
    }

    if (sellingPrice === '' || sellingPrice === null || sellingPrice === undefined) {
      newErrors.sellingPrice = 'Selling price is required';
    } else if (parseFloat(sellingPrice) <= 0) {
      newErrors.sellingPrice = 'Selling price must be greater than zero';
    }

    if (parseFloat(sellingPrice) > 0 && parseFloat(originalPrice) > 0 && parseFloat(sellingPrice) > parseFloat(originalPrice)) {
      newErrors.sellingPrice = 'Selling price cannot be greater than original price';
    }

    if (stock === '' || stock === null || stock === undefined) {
      newErrors.stock = 'Stock is required';
    } else if (parseInt(stock) < 0) {
      newErrors.stock = 'Stock cannot be negative';
    }

    if (!expireDate) {
      newErrors.expireDate = 'Expiry date is required';
    }

    if (shelfLifeMonths !== '' && shelfLifeMonths !== 0 && parseInt(shelfLifeMonths) < 0) {
      newErrors.shelfLifeMonths = 'Shelf life cannot be negative';
    }

    if (!sellerName.trim()) {
      newErrors.sellerName = 'Seller name is required';
    } else if (hasInvalidChars(sellerName)) {
      newErrors.sellerName = 'Seller name cannot contain numbers, emojis, or special characters';
    } else if (!/^[A-Za-z\s]+$/.test(sellerName.trim())) {
      newErrors.sellerName = 'Seller name must contain alphabets only';
    } else if (/\s{2,}/.test(sellerName)) {
      newErrors.sellerName = 'Seller name cannot have multiple consecutive spaces';
    }

    if (!sellerEmail.trim()) {
      newErrors.sellerEmail = 'Seller email is required';
    } else if (!EMAIL_REGEX.test(sellerEmail.trim())) {
      newErrors.sellerEmail = 'Please enter a valid email address';
    }

    if (manufacturerName && hasInvalidChars(manufacturerName)) {
      newErrors.manufacturerName = 'Manufacturer name cannot contain numbers, emojis, or special characters';
    } else if (manufacturerName && /\s{2,}/.test(manufacturerName)) {
      newErrors.manufacturerName = 'Manufacturer name cannot have multiple consecutive spaces';
    }

    if (countryOfOrigin && !COUNTRIES.includes(countryOfOrigin)) {
      newErrors.countryOfOrigin = 'Please select a valid country';
    }

    if (ingredients && hasInvalidChars(ingredients)) {
      newErrors.ingredients = 'Ingredients cannot contain emojis or special characters';
    } else if (ingredients && /\s{2,}/.test(ingredients)) {
      newErrors.ingredients = 'Ingredients cannot have multiple consecutive spaces';
    }

    if (allergens && hasInvalidChars(allergens)) {
      newErrors.allergens = 'Allergens cannot contain emojis or special characters';
    } else if (allergens && /\s{2,}/.test(allergens)) {
      newErrors.allergens = 'Allergens cannot have multiple consecutive spaces';
    }

    if (nutritionInfo && hasInvalidChars(nutritionInfo)) {
      newErrors.nutritionInfo = 'Nutrition info cannot contain emojis or special characters';
    } else if (nutritionInfo && /\s{2,}/.test(nutritionInfo)) {
      newErrors.nutritionInfo = 'Nutrition info cannot have multiple consecutive spaces';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Fetch product data if editing
  useEffect(() => {
    const fetchProductData = async () => {
      if (mode === 'edit') {
        setIsLoadingProduct(true);
        try {
          let response;
          if (editingProductId && editingProductSlug) {
            response = await getProductByIdAndSlug(editingProductId, editingProductSlug);
          } else if (editingProductSlug) {
            response = await getProductBySlug(editingProductSlug);
          } else if (editingProductData) {
            populateFormWithProductData(editingProductData);
            setIsLoadingProduct(false);
            return;
          }
          
          if (response?.status === 200) {
            const product = response.data?.data || response.data;
            populateFormWithProductData(product);
          } else {
            toast.error(getApiError(response, 'Failed to load product data'));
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

  // Fetch dropdown data
  useEffect(() => {
    const fetchDropdownData = async () => {
      setLoadingData(true);
      try {
        const response = await getSuggestion({ params: { length: 100, page: 1 } });
        if (response?.status === 200) {
          const data = response.data;
          if (data.categories) setCategories(data.categories);
          if (data.subcategories) setSubcategoriesList(data.subcategories);
          if (data.brands) setBrandsList(data.brands);
          if (data.units) setUnitsList(data.units);
          if (data.suppliers) setSuppliersList(data.suppliers);
          if (data.dietary && Array.isArray(data.dietary)) {
            const options = data.dietary.map(item => item[0]).filter(Boolean);
            setDietaryOptions(options);
          }
        }
      } catch (error) {
        console.error('Failed to load dropdown data', error);
        toast.error(getApiError(error, 'Failed to load form data'));
      } finally {
        setLoadingData(false);
      }
    };
    fetchDropdownData();
  }, []);

  const populateFormWithProductData = (product) => {
    console.log('Populating form with product:', product);
    setProductId(product.id || '');
    setProductSlug(product.slug || '');
    setName(product.name || '');
    setDescription(product.description || '');
    if (product.highlights) {
      setHighlights(Array.isArray(product.highlights) ? product.highlights.join(', ') : product.highlights);
    }
    if (product.tags) {
      setTags(Array.isArray(product.tags) ? product.tags.join(', ') : product.tags);
    }
    setCategory(product.category?.toString() || '');
    setSubcategory(product.subcategory?.toString() || '');
    setBrand(product.brand?.toString() || '');
    setUnit(product.unit?.toString() || '');
    setExpireDate(utcDateToLocalDate(product.expire_date) || '');
    setOriginalPrice(product.original_price || 0);
    setSellingPrice(product.selling_price || 0);
    setStock(product.stock || 0);
    setSellerName(product.seller_name || '');
    setSellerEmail(product.seller_email || '');
    setDietaryPreference(product.dietary_preference || '');
    if (product.ingredients) {
      setIngredients(Array.isArray(product.ingredients) ? product.ingredients.join(', ') : product.ingredients);
    }
    if (product.allergens) {
      setAllergens(Array.isArray(product.allergens) ? product.allergens.join(', ') : product.allergens);
    }
    if (product.nutrition_info) {
      setNutritionInfo(Array.isArray(product.nutrition_info) ? product.nutrition_info.join(', ') : product.nutrition_info);
    }
    setManufacturerName(product.manufacturer_name || '');
    setCountryOfOrigin(product.country_of_origin || '');
    setShelfLifeMonths(product.shelf_life_months || 0);

    if (product.seller_name && suppliersList.length > 0) {
      const matchedSupplier = suppliersList.find(
        supplier => supplier.supp_name.toLowerCase() === product.seller_name.toLowerCase()
      );
      setSelectedSupplier(matchedSupplier || null);
    }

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
      const existingImages = product.images
        .filter(key => key)
        .map(key => ({
          file: null,
          uploaded: true,
          key: key,
          url: null,
          loading: false,
        }));
      setImages(existingImages);
    }
  };

  const filteredSubcategories = category
    ? subcategoriesList.filter(sub => sub.category__id === parseInt(category))
    : [];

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
      toast.error(getApiError(error, `Failed to upload ${file.name}`));
      setImages((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files).filter(file => file.type.startsWith('image/'));
    const newImages = files.map(file => ({
      file,
      uploaded: false,
      key: null,
      url: null,
      loading: false,
    }));
    setImages(prev => [...prev, ...newImages]);
    newImages.forEach((img, idx) => {
      setTimeout(() => {
        setImages(prev => {
          const imgIndex = prev.findIndex(i => i.file === img.file);
          if (imgIndex !== -1) uploadFile(img.file, imgIndex);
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
      const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
      const newImages = files.map(file => ({
        file,
        uploaded: false,
        key: null,
        url: null,
        loading: false,
      }));
      setImages(prev => [...prev, ...newImages]);
      newImages.forEach((img, idx) => {
        setTimeout(() => {
          setImages(prev => {
            const actualIndex = prev.findIndex(i => i.file === img.file);
            if (actualIndex !== -1) uploadFile(img.file, actualIndex);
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

  const openFileDialog = () => fileInputRef.current?.click();

  const handleSupplierChange = (e) => {
    const supplierId = e.target.value;
    if (supplierId) {
      const supplier = suppliersList.find(s => s.id === parseInt(supplierId));
      if (supplier) {
        setSelectedSupplier(supplier);
        setSellerName(supplier.supp_name);
        setSellerEmail(supplier.supp_email);
        setErrors(prev => ({ ...prev, sellerName: '', sellerEmail: '' }));
        toast.success(`Supplier "${supplier.supp_name}" selected as seller`);
      }
    } else {
      setSelectedSupplier(null);
      setSellerName('');
      setSellerEmail('');
    }
  };

  const handleManualSellerChange = (field, value) => {
    if (field === 'name') {
      setSellerName(sanitizeText(value));
    }
    else if (field === 'email') setSellerEmail(value);
    if (selectedSupplier) {
      setSelectedSupplier(null);
      const supplierSelect = document.getElementById('supplier-select');
      if (supplierSelect) supplierSelect.value = '';
      toast.info('Supplier selection cleared. Using manual seller information.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fix the validation errors before submitting');
      return;
    }
    setLoading(true);
    const imageKeys = images.filter(img => img.uploaded && img.key).map(img => img.key);
    const payload = {
      name: name.trim(),
      description: description.trim(),
      highlights: highlights.split(',').map(h => h.trim()).filter(Boolean),
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      category: parseInt(category),
      subcategory: parseInt(subcategory),
      brand: parseInt(brand),
      unit: parseInt(unit),
      expire_date: localDateToUtcDate(expireDate),
      original_price: parseFloat(originalPrice),
      selling_price: parseFloat(sellingPrice),
      stock: parseInt(stock),
      images: imageKeys,
      seller_name: sellerName.trim(),
      seller_email: sellerEmail.trim(),
      dietary_preference: dietaryPreference,
      ingredients: ingredients.split(',').map(i => i.trim()).filter(Boolean),
      allergens: allergens.split(',').map(a => a.trim()).filter(Boolean),
      nutrition_info: nutritionInfo.split(',').map(n => n.trim()).filter(Boolean),
      manufacturer_name: manufacturerName.trim(),
      country_of_origin: countryOfOrigin,
      shelf_life_months: parseInt(shelfLifeMonths),
      ...(selectedSupplier && { supplier_id: selectedSupplier.id })
    };
    try {
      if (mode === 'edit') {
        await updateProduct(productId, payload, productSlug);
        toast.success('Product updated successfully!');
      } else {
        await addProduct(payload);
        toast.success('Product added successfully!');
      }
      navigate(-1);
    } catch (error) {
      console.error('Save error:', error);
      toast.error(getApiError(error, 'Failed to save product'));
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => navigate(-1);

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

      <form onSubmit={handleSubmit} className="w-full mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden" noValidate>
        <div className="p-6 md:p-8 space-y-8">
          {/* Basic Information */}
          <div>
            <SectionHeader icon={Info} title="Basic Information" description="Provide the essential details about your product" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name <span className="text-red-500">*</span></label>
                <input type="text" value={name} onChange={(e) => { const v = sanitizeText(e.target.value); if (v.length <= 50) setName(v); }} disabled={loading} maxLength={50} className={inputClass(errors.name)} placeholder="e.g. Cheese Cubes" />
                <div className="flex justify-between items-center mt-1">
                  <FieldError message={errors.name} />
                  <p className="text-xs text-gray-400 ml-auto">{name.length}/50</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description <span className="text-red-500">*</span></label>
                <textarea value={description} onChange={(e) => setDescription(sanitizeText(e.target.value))} disabled={loading} rows={2} className={inputClass(errors.description)} placeholder="Soft and creamy processed cheese cubes..." />
                <FieldError message={errors.description} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Highlights (comma-separated)</label>
                <input type="text" value={highlights} onChange={(e) => setHighlights(sanitizeText(e.target.value))} disabled={loading} className={inputClass(errors.highlights)} placeholder="Creamy Taste, Ready to Eat, High Calcium" />
                <FieldError message={errors.highlights} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma-separated)</label>
                <input type="text" value={tags} onChange={(e) => setTags(sanitizeText(e.target.value))} disabled={loading} className={inputClass(errors.tags)} placeholder="cheese, snack, dairy" />
                <FieldError message={errors.tags} />
              </div>
            </div>
          </div>

          {/* Categorization */}
          <div>
            <SectionHeader icon={Package} title="Categorization" description="Select category, subcategory, brand, and unit" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category <span className="text-red-500">*</span></label>
                <select value={category} onChange={(e) => { setCategory(e.target.value); setSubcategory(''); setErrors(prev => ({ ...prev, category: '', subcategory: '' })); }} disabled={loadingData || loading || categories.length === 0} className={selectClass(errors.category)}>
                  <option value="">-Select Category-</option>
                  {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.category_name}</option>)}
                </select>
                <FieldError message={errors.category} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subcategory <span className="text-red-500">*</span></label>
                <select value={subcategory} onChange={(e) => { setSubcategory(e.target.value); setErrors(prev => ({ ...prev, subcategory: '' })); }} disabled={loadingData || loading || !category} className={selectClass(errors.subcategory)}>
                  <option value="">-Select Subcategory-</option>
                  {filteredSubcategories.map(sub => <option key={sub.id} value={sub.id}>{sub.sub_category_name}</option>)}
                </select>
                <FieldError message={errors.subcategory} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Brand <span className="text-red-500">*</span></label>
                <select value={brand} onChange={(e) => { setBrand(e.target.value); setErrors(prev => ({ ...prev, brand: '' })); }} disabled={loadingData || loading || brandsList.length === 0} className={selectClass(errors.brand)}>
                  <option value="">-Select Brand-</option>
                  {brandsList.map(b => <option key={b.id} value={b.id}>{b.brand_name}</option>)}
                </select>
                <FieldError message={errors.brand} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Unit <span className="text-red-500">*</span></label>
                <select value={unit} onChange={(e) => { setUnit(e.target.value); setErrors(prev => ({ ...prev, unit: '' })); }} disabled={loadingData || loading || unitsList.length === 0} className={selectClass(errors.unit)}>
                  <option value="">-Select Unit-</option>
                  {unitsList.map(u => <option key={u.id} value={u.id}>{u.unit_name}</option>)}
                </select>
                <FieldError message={errors.unit} />
              </div>
            </div>
            {loadingData && <div className="mt-2 text-sm text-gray-500 flex items-center gap-2"><FiLoader className="animate-spin" /> Loading dropdown data...</div>}
          </div>

          {/* Pricing & Inventory */}
          <div>
            <SectionHeader icon={DollarSign} title="Pricing & Inventory" description="Set price, stock, and expiry details" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Original Price <span className="text-red-500">*</span></label>
                <input type="number" step="0.01" min="0.01" value={originalPrice} onChange={(e) => { setOriginalPrice(e.target.value); setErrors(prev => ({ ...prev, originalPrice: '' })); }} disabled={loading} className={inputClass(errors.originalPrice)} placeholder="0.00" />
                <FieldError message={errors.originalPrice} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Selling Price <span className="text-red-500">*</span></label>
                <input type="number" step="0.01" min="0.01" value={sellingPrice} onChange={(e) => { setSellingPrice(e.target.value); setErrors(prev => ({ ...prev, sellingPrice: '' })); }} disabled={loading} className={inputClass(errors.sellingPrice)} placeholder="0.00" />
                <FieldError message={errors.sellingPrice} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Stock <span className="text-red-500">*</span></label>
                <input type="number" min="0" value={stock} onChange={(e) => { setStock(e.target.value); setErrors(prev => ({ ...prev, stock: '' })); }} disabled={loading} className={inputClass(errors.stock)} placeholder="0" />
                <FieldError message={errors.stock} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date <span className="text-red-500">*</span></label>
                <input type="date" value={expireDate} onChange={(e) => { setExpireDate(e.target.value); setErrors(prev => ({ ...prev, expireDate: '' })); }} disabled={loading} min={new Date().toISOString().split('T')[0]} className={inputClass(errors.expireDate)} />
                <FieldError message={errors.expireDate} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Shelf Life (months)</label>
                <input type="number" min="0" value={shelfLifeMonths} onChange={(e) => { setShelfLifeMonths(e.target.value); setErrors(prev => ({ ...prev, shelfLifeMonths: '' })); }} disabled={loading} className={inputClass(errors.shelfLifeMonths)} placeholder="9" />
                <FieldError message={errors.shelfLifeMonths} />
              </div>
            </div>
          </div>

          {/* Supplier Information */}
          <div>
            <SectionHeader icon={Building2} title="Supplier Information" description="Select a supplier or enter seller information manually" />
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Supplier</label>
              <select id="supplier-select" value={selectedSupplier?.id || ''} onChange={handleSupplierChange} disabled={loading || loadingData || suppliersList.length === 0} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition">
                <option value="">-Select Supplier-</option>
                {suppliersList.map(supplier => <option key={supplier.id} value={supplier.id}>{supplier.supp_name} - {supplier.supp_email}</option>)}
              </select>
              {suppliersList.length === 0 && !loadingData && <p className="mt-1 text-xs text-gray-500">No suppliers available</p>}
              {selectedSupplier && <p className="mt-2 text-xs text-green-600 flex items-center gap-1"><span className="font-semibold">Selected:</span> {selectedSupplier.supp_name} will be used as seller</p>}
            </div>
            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-center gap-2 mb-3"><div className="h-px flex-1 bg-gray-200"></div><span className="text-xs text-gray-500">OR Enter Manually</span><div className="h-px flex-1 bg-gray-200"></div></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Seller Name <span className="text-red-500">*</span></label>
                  <input type="text" value={sellerName} onChange={(e) => handleManualSellerChange('name', e.target.value)} disabled={loading} className={inputClass(errors.sellerName)} placeholder="Dairy Best Suppliers" />
                  {selectedSupplier && <p className="mt-1 text-xs text-amber-600">Currently using supplier name. Edit manually to override.</p>}
                  <FieldError message={errors.sellerName} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Seller Email <span className="text-red-500">*</span></label>
                  <input type="email" value={sellerEmail} onChange={(e) => handleManualSellerChange('email', e.target.value)} disabled={loading} className={inputClass(errors.sellerEmail)} placeholder="contact@dairybest.com" />
                  <FieldError message={errors.sellerEmail} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Manufacturer Name</label>
                  <input type="text" value={manufacturerName} onChange={(e) => setManufacturerName(sanitizeText(e.target.value))} disabled={loading} className={inputClass(errors.manufacturerName)} placeholder="Dairy Best Industries" />
                  <FieldError message={errors.manufacturerName} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Country of Origin</label>
                  <select value={countryOfOrigin} onChange={(e) => { setCountryOfOrigin(e.target.value); setErrors(prev => ({ ...prev, countryOfOrigin: '' })); }} disabled={loading} className={selectClass(errors.countryOfOrigin)}>
                    <option value="">-Select Country-</option>
                    {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <FieldError message={errors.countryOfOrigin} />
                </div>
              </div>
            </div>
          </div>

          {/* Dietary & Allergen Information */}
          <div>
            <SectionHeader icon={Shield} title="Dietary & Allergen Information" description="Specify dietary preferences and allergen details" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dietary Preference <span className="text-red-500">*</span></label>
                <select value={dietaryPreference} onChange={(e) => setDietaryPreference(e.target.value)} required disabled={loading || dietaryOptions.length === 0} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition">
                  <option value="">-Select-</option>
                  {dietaryOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                {dietaryOptions.length === 0 && !loadingData && <p className="mt-1 text-xs text-amber-600">No dietary options loaded from API</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ingredients (comma-separated)</label>
                <textarea value={ingredients} onChange={(e) => setIngredients(sanitizeText(e.target.value))} disabled={loading} rows={3} className={inputClass(errors.ingredients)} placeholder="milk solids, salt, emulsifiers, stabilizers" />
                <FieldError message={errors.ingredients} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Allergens (comma-separated)</label>
                <textarea value={allergens} onChange={(e) => setAllergens(sanitizeText(e.target.value))} disabled={loading} rows={3} className={inputClass(errors.allergens)} placeholder="milk" />
                <FieldError message={errors.allergens} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nutrition Info (comma-separated)</label>
                <textarea value={nutritionInfo} onChange={(e) => setNutritionInfo(sanitizeText(e.target.value))} disabled={loading} rows={3} className={inputClass(errors.nutritionInfo)} placeholder="Protein: 15g, Fat: 22g, Calories: 280" />
                <FieldError message={errors.nutritionInfo} />
              </div>
            </div>
          </div>

          {/* Media */}
          <div>
            <SectionHeader icon={ImageIcon} title="Product Images" description="Upload product photos (drag & drop supported)" />
            <div className={`relative border-2 border-dashed rounded-xl p-6 transition-colors ${dragActive ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-green-400'} ${loading ? 'opacity-50 pointer-events-none' : ''}`} onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}>
              <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handleImageChange} disabled={loading} className="hidden" />
              {images.length === 0 && (
                <div className="text-center cursor-pointer" onClick={openFileDialog}>
                  <FiUploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-600"><span className="font-semibold text-green-600">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB each</p>
                </div>
              )}
              {images.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 mt-4">
                  {images.map((img, index) => (
                    <div key={index} className="relative group aspect-square rounded-lg border border-gray-200 overflow-hidden bg-gray-50">
                      {img.url && <img src={img.url} alt={`preview-${index}`} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center"><svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg></div>'; }} />}
                      {img.loading && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><FiLoader className="w-6 h-6 text-white animate-spin" /></div>}
                      <button type="button" onClick={(e) => removeImage(index, e)} disabled={loading || img.loading} className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 disabled:opacity-30"><FiX className="w-3 h-3" /></button>
                    </div>
                  ))}
                  <button type="button" onClick={openFileDialog} disabled={loading} className="aspect-square rounded-lg border-2 border-dashed border-gray-300 hover:border-green-400 transition-colors flex flex-col items-center justify-center text-gray-400 hover:text-green-500"><FiPlus className="w-6 h-6" /><span className="text-xs mt-1">Add more</span></button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-200">
          <button type="button" onClick={handleCancel} disabled={loading} className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition">Cancel</button>
          <button type="submit" disabled={loading} className="px-6 py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition flex items-center gap-2">
            {loading && <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>}
            {mode === 'add' ? 'Save Product' : 'Update Product'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import { FiX, FiLoader } from 'react-icons/fi';
import { XIcon, SaveIcon } from '../../../assets/SvgIcons/SvgIcons';
import { getApiError } from '../../../lib/error';
import { 
  S3_Uplaod_Photo, 
  addProduct, 
  updateProduct,
  getSuggestion,
  getProductByIdAndSlug,
  getProductBySlug
} from '../../../lib/dummyData';
import { GetSuppliers } from '../../../lib/CS_Api';
import { getStoredRegionalSuppliers } from '../../SuperAdmin/Suppliers/regionalSupplierData';
import { useAuth } from '../../../hooks/useAuth';
import { getSupplierMaterialTypeMap } from '../../SuperAdmin/Suppliers/Add_Edit';
import { getStoredLooseProducts, saveStoredLooseProducts } from '../../SuperAdmin/LooseProducts/looseProductData';
import { Package, ChevronDown } from 'lucide-react';

const MultiSupplierSelect = ({
  suppliersList = [],
  selectedSuppliers = [],
  onChange,
  disabled = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isOpen]);

  const handleToggle = (idVal) => {
    if (disabled) return;
    const strId = String(idVal);
    if (selectedSuppliers.includes(strId)) {
      onChange(selectedSuppliers.filter(id => id !== strId));
    } else {
      onChange([...selectedSuppliers, strId]);
    }
  };

  const handleRemove = (idVal) => {
    if (disabled) return;
    const strId = String(idVal);
    onChange(selectedSuppliers.filter(id => id !== strId));
  };

  const filtered = suppliersList.filter(s => {
    const name = (s.supp_name || s.name || s.supplier_name || '').toLowerCase();
    const city = (s.supp_city || s.city || '').toLowerCase();
    const q = searchQuery.toLowerCase().trim();
    return !q || name.includes(q) || city.includes(q);
  });

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => {
          e.stopPropagation();
          if (!disabled) setIsOpen(prev => !prev);
        }}
        className={`w-full min-h-[46px] flex items-center justify-between gap-2 bg-white border border-gray-200 rounded-xl px-3.5 py-2 text-sm text-gray-700 hover:border-gray-300 focus:outline-none transition ${
          isOpen ? 'border-[#00A63E] ring-1 ring-[#00A63E]/20' : ''
        } ${disabled ? 'opacity-50 cursor-not-allowed bg-gray-50' : 'cursor-pointer'}`}
      >
        <div className="flex flex-wrap gap-1.5 items-center flex-1 min-w-0 text-left">
          {selectedSuppliers.length === 0 ? (
            <span className="text-gray-400 text-sm">Select Suppliers</span>
          ) : (
            selectedSuppliers.map(idVal => {
              const supp = suppliersList.find(s => String(s.id || s.supp_slug || s.supp_name) === String(idVal));
              const displayName = supp?.supp_name || supp?.name || supp?.supplier_name || `Supplier #${idVal}`;
              return (
                <span
                  key={idVal}
                  className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-900 border border-emerald-200/90 px-2.5 py-1 rounded-lg text-xs font-medium shadow-2xs max-w-full"
                >
                  <span className="break-all [word-break:break-word] [overflow-wrap:anywhere] whitespace-normal leading-tight flex-1 min-w-0">
                    {displayName}
                  </span>
                  {!disabled && (
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemove(idVal);
                      }}
                      className="text-emerald-700 hover:text-red-700 cursor-pointer p-0.5 rounded hover:bg-emerald-100 shrink-0"
                      title="Remove"
                    >
                      <FiX className="w-3.5 h-3.5" />
                    </span>
                  )}
                </span>
              );
            })
          )}
        </div>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#00A63E]' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && !disabled && (
        <div className="absolute z-50 top-full left-0 mt-1.5 w-full bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden py-2 animate-in fade-in duration-150">
          {/* Search bar inside dropdown if there are multiple suppliers */}
          {suppliersList.length > 3 && (
            <div className="px-3 pb-2 border-b border-gray-100">
              <input
                type="text"
                placeholder="Search suppliers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg outline-none focus:border-[#00A63E] focus:ring-1 focus:ring-[#00A63E] bg-gray-50/50"
              />
            </div>
          )}

          {/* Supplier Checkbox Options */}
          <div className="max-h-56 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <div className="px-4 py-3 text-xs text-gray-400 text-center">
                No suppliers found
              </div>
            ) : (
              filtered.map((s, idx) => {
                const idVal = String(s.id || s.supp_slug || s.supp_name || idx);
                const displayName = s.supp_name || s.name || s.supplier_name || `Supplier #${s.id}`;
                const isSelected = selectedSuppliers.includes(idVal);
                const city = s.supp_city || s.city || '';

                return (
                  <div
                    key={`${idVal}-${idx}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggle(idVal);
                    }}
                    className={`px-3.5 py-2 text-xs cursor-pointer flex items-center justify-between gap-2.5 transition-colors select-none ${
                      isSelected
                        ? 'bg-emerald-50/70 text-emerald-900 font-semibold'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        readOnly
                        className="w-4 h-4 rounded text-[#00A63E] border-gray-300 focus:ring-0 cursor-pointer accent-[#00A63E] shrink-0"
                      />
                      <div className="truncate">
                        <span className="block truncate">{displayName}</span>
                        {city && (
                          <span className="text-[11px] text-gray-400 font-normal block truncate">
                            {city}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const DEFAULT_VARIATIONS = ['Standard', 'Small', 'Medium', 'Large', 'Pack of 1', 'Pack of 2', 'Pack of 6', '100g', '250g', '500g', '1kg'];
const DEFAULT_TAGS = ['Bestseller', 'New Arrival', 'Organic', 'Featured', 'On Sale', 'Fresh', 'Popular'];

const REQUIRED_FIELDS = {
  sku: 'SKU Number',
  name: 'Product Name',
  category: 'Product Category',
  subcategory: 'Sub Category',
  variation: 'Variations',
  price: 'MRP',
  unit: 'Product Unit'
};

const AddProduct = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);

  const { user } = useAuth();
  const rawRole = String(user?.user_type || user?.role || '').trim().toUpperCase();
  const isSuperAdmin = ['SA', 'SUPER_ADMIN'].includes(rawRole);
  const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER', 'HUB_INVENTORY_MANAGER', 'HUB_MANAGER', 'CENTRAL_HUB'].includes(rawRole) ||
    Boolean(user?.hub_id || user?.hub_name);

  // Supplier pre-assigned from specific supplier's page
  const defaultSupplierId = location.state?.supplier_id || location.state?.supplierId || location.state?.supplier?.id || location.state?.supplier?.supp_slug || '';
  const defaultSupplierName = location.state?.supplier_name || location.state?.supplier?.supp_name || location.state?.supplier?.name || '';
  const isFromSpecificSupplier = Boolean(defaultSupplierId);
  const canSelectSupplier = isSuperAdmin || isCentralHubAdmin || isFromSpecificSupplier;

  const editingProductSlug = location.state?.productSlug || location.state?.product?.slug;
  const editingProductId = location.state?.productId || location.state?.product?.id;
  const editingProductData = location.state?.product;

  const mode = editingProductSlug || editingProductId || editingProductData ? 'edit' : 'add';

  // Form State
  const [productId, setProductId] = useState('');
  const [productSlug, setProductSlug] = useState('');
  const [gtin, setGtin] = useState('');
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState([]);
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [variation, setVariation] = useState('');
  const [productTag, setProductTag] = useState('');
  const [dispositionStatus, setDispositionStatus] = useState('Returned');
  const [selectedSuppliers, setSelectedSuppliers] = useState([]);
  const [suppliersList, setSuppliersList] = useState([]);
  const supplier = selectedSuppliers.join(', ');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [discountAmount, setDiscountAmount] = useState('');
  const [discountType, setDiscountType] = useState('');

  // Raw Material Classification State
  const [isRawMaterialProduct, setIsRawMaterialProduct] = useState(() => {
    return Boolean(location.state?.isRawMaterial);
  });

  // Dropdown options from API
  const [categories, setCategories] = useState([]);
  const [subcategoriesList, setSubcategoriesList] = useState([]);
  const [variationsList, setVariationsList] = useState([]);
  const [tagsList, setTagsList] = useState([]);
  const [unitsList, setUnitsList] = useState([]);

  // Validation Errors state
  const [errors, setErrors] = useState({});

  const [loading, setLoading] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(false);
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

  // Fetch product details for edit mode
  useEffect(() => {
    const fetchProductData = async () => {
      if (mode === 'edit') {
        setLoadingProduct(true);
        try {
          let response;
          if (editingProductId && editingProductSlug) {
            response = await getProductByIdAndSlug(editingProductId, editingProductSlug);
          } else if (editingProductSlug) {
            response = await getProductBySlug(editingProductSlug);
          } else if (editingProductData) {
            populateForm(editingProductData);
            setLoadingProduct(false);
            return;
          }

          if (response?.status === 200) {
            const product = response.data?.data || response.data;
            populateForm(product);
          }
        } catch (error) {
          console.error('Error loading product:', error);
          toast.error(getApiError(error, 'Failed to load product details'));
        } finally {
          setLoadingProduct(false);
        }
      }
    };
    fetchProductData();
  }, [mode, editingProductId, editingProductSlug, editingProductData]);

  // Fetch categories, subcategories, units, tags, variations
  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const response = await getSuggestion({ params: { length: 100, page: 1 } });
        if (response?.status === 200) {
          const data = response.data;
          if (data.categories) setCategories(data.categories);
          if (data.subcategories) setSubcategoriesList(data.subcategories);
          if (data.variations && data.variations.length > 0) {
            setVariationsList(data.variations);
          } else {
            setVariationsList(DEFAULT_VARIATIONS);
          }
          if (data.tags && data.tags.length > 0) {
            setTagsList(data.tags);
          } else {
            setTagsList(DEFAULT_TAGS);
          }
          if (data.units) setUnitsList(data.units);
        }
      } catch (error) {
        console.error('Error loading dropdown data:', error);
        setVariationsList(DEFAULT_VARIATIONS);
        setTagsList(DEFAULT_TAGS);
      }
    };
    fetchSuggestions();
  }, []);

  // Default supplier object from navigation state
  const defaultSupplierObj = location.state?.supplier || null;

  useEffect(() => {
    if (isSuperAdmin && mode === 'add' && defaultSupplierId) {
      setSelectedSuppliers([String(defaultSupplierId)]);
    }
  }, [isSuperAdmin, mode, defaultSupplierId]);

  // Auto-detect if any selected supplier is classified as Raw Material
  useEffect(() => {
    if (!selectedSuppliers.length) return;
    try {
      const map = getSupplierMaterialTypeMap();
      const hasRaw = selectedSuppliers.some(suppId => {
        const sType = map[String(suppId).toLowerCase()] || '';
        return sType.toUpperCase().includes('RAW') || sType.toUpperCase().includes('BOTH');
      });
      if (hasRaw) {
        setIsRawMaterialProduct(true);
      }
    } catch (e) {
      console.error(e);
    }
  }, [selectedSuppliers]);

  // Fetch suppliers list
  useEffect(() => {
    if (!canSelectSupplier) return;
    const fetchSuppliers = async () => {
      try {
        const response = await GetSuppliers({ page: 1, length: 50, is_active: true });
        const list = response?.data?.data || [];
        const regional = getStoredRegionalSuppliers() || [];
        const combined = [...list];
        regional.forEach(r => {
          if (!combined.some(s => s.id === r.id || s.supp_name === r.supp_name)) {
            combined.push(r);
          }
        });

        // If a default supplier is passed from Supplier Details and not in list, include it
        if (defaultSupplierId) {
          const match = combined.find(s => String(s.id) === String(defaultSupplierId) || s.supp_slug === defaultSupplierId || s.supp_name === defaultSupplierId);
          if (match) {
            if (!combined.some(s => String(s.id) === String(match.id) || s.supp_slug === match.supp_slug)) {
              combined.unshift(match);
            }
          } else if (defaultSupplierObj) {
            combined.unshift(defaultSupplierObj);
          }
        }

        setSuppliersList(combined);
      } catch (error) {
        console.error('Error fetching suppliers:', error);
        const regional = getStoredRegionalSuppliers() || [];
        if (defaultSupplierObj && !regional.some(s => s.id === defaultSupplierObj.id)) {
          regional.unshift(defaultSupplierObj);
        }
        setSuppliersList(regional);
      }
    };
    fetchSuppliers();
  }, [isSuperAdmin, defaultSupplierId, defaultSupplierObj]);

  const populateForm = (product) => {
    setProductId(product.id || '');
    setProductSlug(product.slug || '');
    setGtin(product.gtin_number || product.gtin || product.barcode || '');
    setSku(product.product_sku || product.sku || '');
    setName(product.name || '');
    setDescription(product.description || '');
    setCategory(product.category?.toString() || '');
    setSubcategory(product.subcategory?.toString() || '');
    setVariation(product.variation?.toString() || '');
    setProductTag(product.tag?.toString() || '');
    setPrice(product.selling_price || product.price || '');
    setUnit(product.unit?.toString() || '');

    // Supplier population (Super Admin only - supports single or multiple)
    if (isSuperAdmin) {
      try {
        const suppMap = JSON.parse(localStorage.getItem('product_suppliers_map') || '{}');
        const key = (product.product_sku || product.sku || product.slug || product.name || '').toLowerCase();
        const mapped = suppMap[key];
        if (mapped) {
          const arr = Array.isArray(mapped) ? mapped : String(mapped).split(',').map(s => s.trim()).filter(Boolean);
          setSelectedSuppliers(arr.map(String));
        } else if (product.supplier_ids || product.suppliers) {
          const raw = product.supplier_ids || product.suppliers;
          const arr = Array.isArray(raw) ? raw : String(raw).split(',').map(s => s.trim()).filter(Boolean);
          setSelectedSuppliers(arr.map(String));
        } else if (product.supplier_id || product.supplier || product.supplier_slug) {
          setSelectedSuppliers([String(product.supplier_id || product.supplier || product.supplier_slug)]);
        }
      } catch {
        if (product.supplier_id || product.supplier) {
          setSelectedSuppliers([String(product.supplier_id || product.supplier)]);
        }
      }
    }

    try {
      const dispMap = JSON.parse(localStorage.getItem('product_disposition_status') || '{}');
      const key = (product.product_sku || product.sku || product.slug || product.name || '').toLowerCase();
      if (dispMap[key]) {
        setDispositionStatus(dispMap[key]);
      } else if (product.disposition_status || product.return_or_disposed) {
        setDispositionStatus(product.disposition_status || product.return_or_disposed);
      }
    } catch {}
    
    // Parse date range if present
    const rawDateRange = product.date_range || '';
    if (rawDateRange.includes('to')) {
      const parts = rawDateRange.split('to').map(p => p.trim());
      setStartDate(parts[0] || '');
      setEndDate(parts[1] || '');
    } else if (rawDateRange.includes(' - ')) {
      const parts = rawDateRange.split(' - ').map(p => p.trim());
      setStartDate(parts[0] || '');
      setEndDate(parts[1] || '');
    } else {
      setStartDate(rawDateRange);
    }

    setDiscountAmount(product.discount_amount || '');
    setDiscountType(product.discount_type || '');

    // Detect if this product was onboarded as loose/raw material
    try {
      const looseList = getStoredLooseProducts();
      const matched = looseList.find(p => 
        (product.product_sku && p.sku === product.product_sku) || 
        (product.sku && p.sku === product.sku) || 
        (product.slug && p.slug === product.slug)
      );
      if (matched) {
        setIsRawMaterialProduct(true);
      }
    } catch (e) {
      console.error(e);
    }

    if (product.image_urls && product.image_urls.length > 0) {
      setImages(product.image_urls.map((url, index) => ({
        uploaded: true,
        key: product.images?.[index] || null,
        url,
        loading: false
      })));
    }
  };

  const filteredSubcategories = category
    ? subcategoriesList.filter(sub => sub.category__id === parseInt(category))
    : subcategoriesList;

  // GTIN Details Instant Auto-fill Handler
  const handleGtinChange = (e) => {
    const val = e.target.value;
    setGtin(val);

    const trimmed = val.trim();
    if (!trimmed) return;

    const sampleCatalog = {
      '8901234567890': {
        name: 'Amul Cheese Cubes 200g',
        sku: 'AMUL-CHS-200',
        description: 'Delicious processed cheese cubes made from wholesome milk.',
        price: '135',
        category: '1',
        subcategory: '1',
        variation: '200g',
        tag: 'Bestseller',
        unit: '1'
      },
      '8909876543210': {
        name: 'Fresh Dairy Milk 1L',
        sku: 'MLK-1L-001',
        description: 'Fresh pasteurized double toned milk, rich in calcium.',
        price: '68',
        category: '1',
        subcategory: '1',
        variation: '1L',
        tag: 'Fresh',
        unit: '1'
      }
    };

    const found = sampleCatalog[trimmed];
    if (found) {
      if (found.name) { setName(found.name); clearFieldError('name'); }
      if (found.sku) { setSku(found.sku); clearFieldError('sku'); }
      if (found.description) setDescription(found.description);
      if (found.price) { setPrice(found.price); clearFieldError('price'); }
      if (found.category) { setCategory(found.category); clearFieldError('category'); }
      if (found.subcategory) { setSubcategory(found.subcategory); clearFieldError('subcategory'); }
      if (found.variation) { setVariation(found.variation); clearFieldError('variation'); }
      if (found.tag) setProductTag(found.tag);
      if (found.unit) { setUnit(found.unit); clearFieldError('unit'); }
      toast.success(`Details auto-filled for GTIN ${trimmed}`);
    }
  };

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
    const files = Array.from(e.target.files).filter(f => f.type.startsWith('image/'));
    const newImages = files.map(file => ({ file, uploaded: false, key: null, url: null, loading: false }));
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
      const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
      const newImages = files.map(file => ({ file, uploaded: false, key: null, url: null, loading: false }));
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

    const values = { sku, name, category, subcategory, variation, price, unit };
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
    
    const formattedDateRange = startDate && endDate ? `${startDate} to ${endDate}` : (startDate || endDate || '');

    const payload = {
      gtin_number: gtin.trim(),
      product_sku: sku.trim(),
      name: name.trim(),
      description: description.trim(),
      category: category ? parseInt(category) : null,
      subcategory: subcategory ? parseInt(subcategory) : null,
      variation: variation || null,
      tag: productTag || null,
      selling_price: price ? parseFloat(price) : 0,
      unit: unit ? parseInt(unit) : null,
      date_range: isSuperAdmin ? '' : formattedDateRange,
      start_date: isSuperAdmin ? null : (startDate || null),
      end_date: isSuperAdmin ? null : (endDate || null),
      discount_amount: isSuperAdmin ? 0 : (discountAmount ? parseFloat(discountAmount) : 0),
      discount_type: isSuperAdmin ? '' : discountType,
      images: imageKeys,
      ...((canSelectSupplier && selectedSuppliers.length > 0) ? {
        supplier_ids: selectedSuppliers,
        suppliers: selectedSuppliers,
        supplier_id: selectedSuppliers[0],
        supplier: selectedSuppliers.join(', ')
      } : {})
    };

    try {
      if (mode === 'edit') {
        await updateProduct(productId, payload, productSlug);
        toast.success('Product updated successfully');
      } else {
        await addProduct(payload);
        toast.success('Product added successfully');
        try {
          const catObj = categories.find(c => String(c.id) === String(selectedCategory));
          const unitObj = units.find(u => String(u.id) === String(selectedUnit));
          const firstImg = images && images.length > 0 ? (typeof images[0] === 'string' ? images[0] : images[0]?.url) : null;
          const prodName = name || payload.name || 'New Product';
          const prodSku = sku || payload.product_sku || '';
          const prodCat = catObj?.category_name || 'General';
          const formattedTime = new Date().toLocaleString('en-GB', {
            day: '2-digit',
            month: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          }).toLowerCase();
          const newNotif = {
            id: Date.now(),
            title: prodName,
            product: prodName,
            sku: prodSku,
            message: `New product added to catalog: ${prodName} (${prodCat}). Selling price: ₹${sellingPrice || payload.selling_price || 0}. Available for store ordering.`,
            status: 'Low',
            time: formattedTime,
            read: false,
          };
          const existingNotifs = JSON.parse(localStorage.getItem('store_product_notifications') || '[]');
          existingNotifs.unshift(newNotif);
          localStorage.setItem('store_product_notifications', JSON.stringify(existingNotifs));
          window.dispatchEvent(new CustomEvent('store_product_notification_added', { detail: newNotif }));
        } catch (notifErr) {
          console.error('Failed to dispatch new product notification:', notifErr);
        }
      }

      try {
        if (isSuperAdmin) {
          if (sku || name) {
            const dispMap = JSON.parse(localStorage.getItem('product_disposition_status') || '{}');
            if (sku) dispMap[sku.trim().toLowerCase()] = dispositionStatus;
            if (name) dispMap[name.trim().toLowerCase()] = dispositionStatus;
            if (productSlug) dispMap[productSlug.trim().toLowerCase()] = dispositionStatus;
            localStorage.setItem('product_disposition_status', JSON.stringify(dispMap));
          }

          if (selectedSuppliers.length > 0 && (sku || name)) {
            const suppMap = JSON.parse(localStorage.getItem('product_suppliers_map') || '{}');
            const suppVal = selectedSuppliers.join(', ');
            if (sku) suppMap[sku.trim().toLowerCase()] = suppVal;
            if (name) suppMap[name.trim().toLowerCase()] = suppVal;
            if (productSlug) suppMap[productSlug.trim().toLowerCase()] = suppVal;
            localStorage.setItem('product_suppliers_map', JSON.stringify(suppMap));
          }
        }

        // Auto-reflect in Central Hub Loose Inventory if marked as Raw Material
        if (isRawMaterialProduct) {
          try {
            const stored = getStoredLooseProducts();
            const existingIdx = stored.findIndex(p => 
              (sku && p.sku.toLowerCase() === sku.trim().toLowerCase()) || 
              (productSlug && p.slug === productSlug) || 
              (name && p.name.toLowerCase() === name.trim().toLowerCase())
            );
            
            const selectedSupplierObj = suppliersList.find(s => selectedSuppliers.includes(String(s.id || s.supp_slug || s.supp_name)));
            const selectedCategoryObj = categories.find(c => String(c.id) === String(category));
            const selectedUnitObj = unitsList.find(u => String(u.id) === String(unit));

            const looseItem = {
              id: existingIdx !== -1 ? stored[existingIdx].id : Date.now(),
              slug: productSlug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              name: name.trim(),
              sku: sku.trim(),
              barcode: gtin.trim() || (existingIdx !== -1 ? stored[existingIdx].barcode : ('890' + Math.floor(1000000000 + Math.random() * 9000000000))),
              category: selectedCategoryObj?.category_name || (existingIdx !== -1 ? stored[existingIdx].category : 'Fresh Produce'),
              supplier_name: selectedSupplierObj?.supp_name || defaultSupplierName || (existingIdx !== -1 ? stored[existingIdx].supplier_name : 'Raw Material Vendor'),
              supplier_type: 'Raw Material',
              supplier_city: selectedSupplierObj?.supp_city || 'Central Operations',
              base_unit: selectedUnitObj?.unit_name || (existingIdx !== -1 ? stored[existingIdx].base_unit : 'Kg'),
              loose_stock: existingIdx !== -1 ? stored[existingIdx].loose_stock : 500,
              central_hub: 'Bengaluru Central Hub',
              hub_id: 'CH-BLR-01',
              total_packed_units: existingIdx !== -1 ? stored[existingIdx].total_packed_units : 0,
              last_packed_date: new Date().toISOString().split('T')[0],
              status: 'Active'
            };

            if (existingIdx !== -1) {
              stored[existingIdx] = { ...stored[existingIdx], ...looseItem };
            } else {
              stored.unshift(looseItem);
            }
            saveStoredLooseProducts(stored);
          } catch (e) {
            console.error('Error saving loose product:', e);
          }
        }
      } catch {}

      navigate(-1);
    } catch (error) {
      console.error('Save error:', error);
      toast.error(getApiError(error, 'Failed to save product'));
    } finally {
      setLoading(false);
    }
  };

  if (loadingProduct) {
    return (
      <div className="w-full h-64 flex items-center justify-center">
        <FiLoader className="w-8 h-8 animate-spin text-[#00A63E]" />
      </div>
    );
  }

  return (
    <div className="px-4 md:px-8 py-6 w-full h-full overflow-y-auto bg-[#F8F9FA] text-[#1A1D1F]">
      <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} className="w-full space-y-6">
        {/* Header Bar */}
        <div className="flex items-center gap-3 mb-6">
          <BackButton />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {mode === 'add' ? 'Add Product' : 'Edit Product'}
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {mode === 'add' 
                ? (isFromSpecificSupplier && defaultSupplierName ? `Add a new product for ${defaultSupplierName}` : 'Add a new product to your inventory')
                : 'Update product details'}
            </p>
          </div>
        </div>

        {/* Basic Information */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-5">Basic Information</h2>
          
          <div className="space-y-5">
            {/* GTIN Number & Return / Disposal Status Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className={isSuperAdmin ? "md:col-span-8" : "md:col-span-12"}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GTIN Number <span className="text-xs text-gray-400 font-normal ml-1">(Enter GTIN to auto-fill details)</span>
                </label>
                <input
                  type="text"
                  name="gtin"
                  placeholder="Enter GTIN Number"
                  value={gtin}
                  onChange={handleGtinChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#00A63E] transition"
                />
              </div>

              {/* Return / Disposal Status (Super Admin Only) */}
              {isSuperAdmin && (
                <div className="md:col-span-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Return / Disposal Status
                  </label>
                  <select
                    name="dispositionStatus"
                    value={dispositionStatus}
                    onChange={(e) => setDispositionStatus(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#00A63E] transition bg-white cursor-pointer"
                  >
                    <option value="Returned">Returned</option>
                    <option value="Disposed">Disposed</option>
                  </select>
                </div>
              )}
            </div>

            {/* SKU Number & Product Name Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* SKU Number */}
              <div className="md:col-span-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  SKU Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="sku"
                  placeholder="Enter SKU Number"
                  value={sku}
                  onChange={(e) => {
                    setSku(e.target.value);
                    if (e.target.value.trim()) clearFieldError('sku');
                  }}
                  className={getInputClass('sku')}
                />
              </div>

              {/* Product Name */}
              <div className={(isSuperAdmin && !isFromSpecificSupplier) ? "md:col-span-4" : "md:col-span-8"}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter Product Name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (e.target.value.trim()) clearFieldError('name');
                  }}
                  className={getInputClass('name')}
                />
              </div>

              {/* Supplier Selection - Supports Multiple Suppliers */}
              {canSelectSupplier && (
                <div className="md:col-span-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Supplier
                  </label>
                  <MultiSupplierSelect
                    suppliersList={suppliersList}
                    selectedSuppliers={selectedSuppliers}
                    onChange={(newList) => setSelectedSuppliers(newList)}
                  />
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                rows={4}
                name="description"
                placeholder="Enter Product Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#00A63E] transition resize-none"
              />
            </div>

            {/* Product Image */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Image <span className="text-red-500">*</span>
              </label>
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
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="hidden"
                />
                <p className="text-sm text-gray-400 cursor-pointer">Drop or Select File</p>
              </div>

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
        </div>

        {/* Category & Sub Category */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Product Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Category <span className="text-red-500">*</span>
              </label>
              <select
                name="category"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setSubcategory('');
                  if (e.target.value) clearFieldError('category');
                }}
                className={getInputClass('category', 'bg-white cursor-pointer')}
              >
                <option value="">Select Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.category_name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sub Category */}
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
                <option value="">Select Sub Categories</option>
                {filteredSubcategories.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.sub_category_name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Variations & Product Tags */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Variations */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Variations <span className="text-red-500">*</span>
              </label>
              <select
                name="variation"
                value={variation}
                onChange={(e) => {
                  setVariation(e.target.value);
                  if (e.target.value) clearFieldError('variation');
                }}
                className={getInputClass('variation', 'bg-white cursor-pointer')}
              >
                <option value="">Select Variations</option>
                {variationsList.map((v, i) => {
                  const val = typeof v === 'object' ? (v.id || v.name || v.variation_name) : v;
                  const label = typeof v === 'object' ? (v.name || v.variation_name || v.title) : v;
                  return (
                    <option key={val || i} value={val}>
                      {label}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Product Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Tags</label>
              <select
                name="productTag"
                value={productTag}
                onChange={(e) => setProductTag(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#00A63E] transition bg-white cursor-pointer"
              >
                <option value="">Select Tags</option>
                {tagsList.map((t, i) => {
                  const val = typeof t === 'object' ? (t.id || t.name || t.tag_name) : t;
                  const label = typeof t === 'object' ? (t.name || t.tag_name || t.title) : t;
                  return (
                    <option key={val || i} value={val}>
                      {label}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
        </div>

        {/* Pricing & Unit */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                MRP <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="price"
                placeholder="Enter MRP"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  if (e.target.value.trim()) clearFieldError('price');
                }}
                className={getInputClass('price')}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Unit <span className="text-red-500">*</span>
              </label>
              <select
                name="unit"
                value={unit}
                onChange={(e) => {
                  setUnit(e.target.value);
                  if (e.target.value) clearFieldError('unit');
                }}
                className={getInputClass('unit', 'bg-white cursor-pointer')}
              >
                <option value="">Select Unit</option>
                {unitsList.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.unit_name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Raw Material / Loose Stock Classification */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm font-inter">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-[#00A63E]" />
                <h2 className="text-lg font-semibold text-gray-900">Raw Material / Loose Stock</h2>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Mark this product as bulk raw material. Bulk stock will be tracked in Central Hub inventory and packed manually when required.
              </p>
            </div>
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isRawMaterialProduct}
                onChange={(e) => setIsRawMaterialProduct(e.target.checked)}
                className="w-4 h-4 text-[#00A63E] rounded border-gray-300 focus:ring-[#00A63E]"
              />
              <span className="text-sm font-medium text-gray-700">Raw Material / Loose Product</span>
            </label>
          </div>
          {isRawMaterialProduct && (
            <div className="mt-4 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#00A63E] shrink-0"></span>
              <span>This product is classified as <strong>Raw Material</strong>. It will be available under <strong>Raw Material Packing</strong> for manual stock packing and tracking.</span>
            </div>
          )}
        </div>

        {/* Product Discount (Hidden for Super Admin) */}
        {!isSuperAdmin && (
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-5">Product Discount</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Start Date Calendar Picker */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#00A63E] transition cursor-pointer bg-white"
                />
              </div>

              {/* End Date Calendar Picker */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <input
                  type="date"
                  name="endDate"
                  value={endDate}
                  min={startDate || undefined}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#00A63E] transition cursor-pointer bg-white"
                />
              </div>

              {/* Discount Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Discount Amount</label>
                <input
                  type="number"
                  name="discountAmount"
                  placeholder="Enter Amount"
                  value={discountAmount}
                  onChange={(e) => setDiscountAmount(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#00A63E] transition"
                />
              </div>

              {/* Discount Type (Percent or Fixed) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Percent or Fixed</label>
                <select
                  name="discountType"
                  value={discountType}
                  onChange={(e) => setDiscountType(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#00A63E] transition bg-white cursor-pointer"
                >
                  <option value="">Percent or Fixed</option>
                  <option value="Percent">Percent</option>
                  <option value="Fixed">Fixed</option>
                </select>
              </div>
            </div>
          </div>
        )}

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
                {mode === 'add' ? 'Add Product' : 'Update Product'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;

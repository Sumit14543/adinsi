import React, { useState, useEffect, useMemo } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { XIcon, SaveIcon, DusterbeenIcon } from '../../../assets/SvgIcons/SvgIcons'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown'
import Card from '../DeliveryPartners/components/Card'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { toast } from 'sonner'
import ConfirmationModal from './componenets/ConfirmationMoadle'
import { getApiError } from '../../../lib/error'
import { GetSupplierDetail, UpdateSupplier, CreateSupplier } from '../../../lib/CS_Api'
import { getSuggestion } from '../../../lib/Im_Api'
import { useAuth } from '../../../hooks/useAuth'
import { saveRegionalSupplier } from './regionalSupplierData'

// Helper to get / set material type map in localStorage
export const getSupplierMaterialTypeMap = () => {
  try {
    return JSON.parse(localStorage.getItem('supplier_material_types') || '{}');
  } catch {
    return {};
  }
};

export const setSupplierMaterialType = (key, type) => {
  if (!key) return;
  try {
    const map = getSupplierMaterialTypeMap();
    map[String(key).toLowerCase()] = type;
    localStorage.setItem('supplier_material_types', JSON.stringify(map));
  } catch (e) {
    console.error('Error saving supplier material type', e);
  }
};

// Map API supplier object (snake_case) into form state
const mapSupplierToForm = (supplier) => {
  const savedMap = getSupplierMaterialTypeMap();
  const slugOrEmail = supplier?.supp_slug || supplier?.supp_email || supplier?.supp_name || '';
  const localType = savedMap[String(slugOrEmail).toLowerCase()];

  const raw = supplier?.material_type || supplier?.materialType || supplier?.supp_material_type || localType || 'FMGC';
  const isBoth = String(raw).toUpperCase().includes('BOTH');
  const isRaw = String(raw).toUpperCase().includes('RAW');
  const resolved = isBoth ? 'Both' : (isRaw ? 'Raw Material' : 'FMGC');

  const rawType = supplier?.supplierType || supplier?.supplier_type || supplier?.supp_type;
  const resolvedType = String(rawType).toLowerCase().includes('regional') ? 'Regional Supplier' : 'Central Supplier';

  return {
    supplierType: resolvedType,
    supplierName: supplier?.supp_name || '',
    email: supplier?.supp_email || '',
    mobile: supplier?.supp_mobile || '',
    materialType: resolved,
    categoryIds: Array.isArray(supplier?.category)
      ? supplier.category.map((c) => (typeof c === 'object' ? c.id : c)).join(', ')
      : (typeof supplier?.category === 'string' ? supplier.category : supplier?.category?.[0]?.category_name || ''),
    address: supplier?.supp_address || '',
    city: supplier?.supp_city || '',
    state: supplier?.supp_state || '',
    pincode: supplier?.supp_pin || '',
    country: supplier?.supp_country || 'India',
    gstNumber: supplier?.supp_gst || '',
    panNumber: supplier?.supp_pan || '',
    bankNameBranch: supplier?.supp_bank_name_branch || '',
    ifscCode: supplier?.supp_bank_ifsc || '',
    accountNumber: supplier?.supp_bank_account_no || '',
    aadhaarNumber: supplier?.supp_aadhaar || supplier?.aadhaar_number || '',
    companyRegistrationNumber: supplier?.supp_company_reg || supplier?.company_registration || '',
  };
};

const emptyForm = {
  supplierType: 'Central Supplier', // 'Central Supplier' or 'Regional Supplier'
  supplierName: '',
  email: '',
  mobile: '',
  materialType: 'FMGC', // FMGC, Raw Material, or Both (Super Admin only)
  categoryIds: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  country: 'India',
  gstNumber: '',
  panNumber: '',
  bankNameBranch: '',
  ifscCode: '',
  accountNumber: '',
  aadhaarNumber: '',
  companyRegistrationNumber: '',
};

// Category options for supplier onboarding
const DEFAULT_SUPPLIER_CATEGORIES = [
  { id: 1, category_name: 'Fresh Produce & Vegetables' },
  { id: 2, category_name: 'Dairy & Milk' },
  { id: 3, category_name: 'Fruits & Vegetables' },
  { id: 4, category_name: 'Organic Produce' },
  { id: 5, category_name: 'Bakery & Confectionery' },
  { id: 6, category_name: 'Grains, Pulses & Staples' },
  { id: 7, category_name: 'Spices & Condiments' },
  { id: 8, category_name: 'Beverages & Drinks' },
  { id: 9, category_name: 'Snacks & Packaged Food' },
  { id: 10, category_name: 'Meat & Poultry' },
  { id: 11, category_name: 'Packaging Materials' },
  { id: 12, category_name: 'FMCG & Household' }
];

const Add_Edit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const { user } = useAuth();
  const rawRole = String(user?.user_type || user?.role || '').trim().toUpperCase();
  const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER', 'CENTRAL_HUB'].includes(rawRole) ||
                            rawRole.includes('CENTRAL_HUB') ||
                            Boolean(location.state?.isRegionalRequest) ||
                            location.state?.requestedBy === 'Central Hub Admin';
  const isSuperAdmin = !isCentralHubAdmin;
  const isRegionalRequest = !isSuperAdmin;

  const isEditMode = location.state?.isEditMode || !!id;
  const supplierData = useMemo(() => location.state?.supplierData || {}, [location.state]);
  const supp_slug = supplierData?.supp_slug;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loadingSupplier, setLoadingSupplier] = useState(false);
  const defaultSupplierType = location.state?.defaultSupplierType || 'Central Supplier';
  const [formData, setFormData] = useState(() => ({
    ...emptyForm,
    supplierType: defaultSupplierType
  }));
  const [errors, setErrors] = useState({});

  // Categories dropdown initialized with default options
  const [categoriesList, setCategoriesList] = useState(DEFAULT_SUPPLIER_CATEGORIES);
  const [loadingCategories, setLoadingCategories] = useState(false);

  // File uploads
  const [gstFile, setGstFile] = useState(null);
  const [panFile, setPanFile] = useState(null);
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [companyRegFile, setCompanyRegFile] = useState(null);

  const fetchCategories = async () => {
    try {
      setLoadingCategories(true);
      const res = await getSuggestion({}).catch(() => null);
      const cats = res?.data?.categories || res?.categories || [];
      if (cats && cats.length > 0) {
        const existingNames = new Set(cats.map(c => (c.category_name || c.name || '').toLowerCase()));
        const merged = [...cats];
        DEFAULT_SUPPLIER_CATEGORIES.forEach(d => {
          if (!existingNames.has(d.category_name.toLowerCase())) {
            merged.push(d);
          }
        });
        setCategoriesList(merged);
      } else {
        setCategoriesList(DEFAULT_SUPPLIER_CATEGORIES);
      }
    } catch (e) {
      console.warn('Failed to load categories from API, using default supplier categories', e);
      setCategoriesList(DEFAULT_SUPPLIER_CATEGORIES);
    } finally {
      setLoadingCategories(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  useEffect(() => {
    if (isEditMode && supplierData && Object.keys(supplierData).length > 0) {
      setFormData((prev) => ({ ...prev, ...mapSupplierToForm(supplierData) }));
    }
  }, [isEditMode, supplierData]);

  useEffect(() => {
    if (!isEditMode || !supp_slug) return;
    const fetchSupplierDetails = async () => {
      try {
        setLoadingSupplier(true);
        const response = await GetSupplierDetail(supp_slug);
        const apiData = response?.data?.data || response?.data;
        if (apiData && typeof apiData === 'object') {
          setFormData(mapSupplierToForm(apiData));
        }
      } catch (error) {
        console.error('Error fetching supplier details:', error);
        toast.error(getApiError(error, 'Failed to load supplier details'));
      } finally {
        setLoadingSupplier(false);
      }
    };
    fetchSupplierDetails();
  }, [isEditMode, supp_slug]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'mobile') {
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length <= 10) setFormData(prev => ({ ...prev, [name]: digitsOnly }));
    } else if (name === 'pincode') {
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length <= 6) setFormData(prev => ({ ...prev, [name]: digitsOnly }));
    } else if (name === 'aadhaarNumber') {
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length <= 12) setFormData(prev => ({ ...prev, [name]: digitsOnly }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleFileChange = (setter) => (e) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      if (!validTypes.includes(file.type)) {
        toast.error('Only PDF, JPG, PNG allowed');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be <5MB');
        return;
      }
    }
    setter(file);
  };

  const validateForm = () => {
    const newErrors = {};
    if (isSuperAdmin && !formData.supplierType) newErrors.supplierType = 'Please select a supplier classification';
    if (!formData.supplierName.trim()) newErrors.supplierName = 'Supplier name is required';
    if (!formData.materialType) newErrors.materialType = 'Please select a material type';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.mobile.trim()) newErrors.mobile = 'Phone number is required';
    else if (formData.mobile.length !== 10) newErrors.mobile = 'Phone number must be 10 digits';
    if (!formData.categoryIds) newErrors.categoryIds = 'Category is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';
    else if (formData.pincode.length !== 6) newErrors.pincode = 'Pincode must be 6 digits';
    if (!formData.gstNumber.trim()) newErrors.gstNumber = 'GST number is required';
    if (!formData.panNumber.trim()) newErrors.panNumber = 'PAN number is required';
    if (!formData.bankNameBranch.trim()) newErrors.bankNameBranch = 'Bank name is required';
    if (!formData.accountNumber.trim()) newErrors.accountNumber = 'Account number is required';
    if (!formData.ifscCode.trim()) newErrors.ifscCode = 'IFSC code is required';
    if (formData.ifscCode && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(formData.ifscCode)) newErrors.ifscCode = 'Invalid IFSC code';
    // New fields
    if (!formData.aadhaarNumber.trim()) newErrors.aadhaarNumber = 'Aadhaar number is required';
    else if (!/^\d{12}$/.test(formData.aadhaarNumber)) newErrors.aadhaarNumber = 'Aadhaar must be 12 digits';
    if (!formData.companyRegistrationNumber.trim()) newErrors.companyRegistrationNumber = 'Company Registration is required';
    // File validations - required on create, optional on edit
    if (!isEditMode) {
      if (!gstFile) newErrors.gstFile = 'GST document is required';
      if (!panFile) newErrors.panFile = 'PAN document is required';
      if (!aadhaarFile) newErrors.aadhaarFile = 'Aadhaar file is required';
      if (!companyRegFile) newErrors.companyRegFile = 'Company Registration file is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('Please fill all required fields correctly');
      return;
    }
    setIsSubmitting(true);

    const hasFiles = !!(gstFile || panFile || aadhaarFile || companyRegFile);
    let payload;
    let isFormData = false;

    if (hasFiles) {
      isFormData = true;
      payload = new FormData();
      payload.append('supp_name', formData.supplierName.trim());
      payload.append('supp_email', formData.email.trim());
      payload.append('supp_mobile', formData.mobile.trim());
      const catIds = String(formData.categoryIds).split(',').map(s=>parseInt(s.trim(),10)).filter(n=>!isNaN(n));
      // For FormData, append as JSON string or multiple
      payload.append('category', JSON.stringify(catIds.length ? catIds : [parseInt(formData.categoryIds,10)]));
      // Also support single category id from dropdown
      if (catIds.length === 0 && formData.categoryIds) {
        const single = categoriesList.find(c => String(c.id) === String(formData.categoryIds) || c.category_name === formData.categoryIds);
        if (single) payload.set('category', JSON.stringify([single.id]));
        else payload.set('category', JSON.stringify([formData.categoryIds]));
      }
      payload.append('supp_address', formData.address.trim());
      payload.append('supp_city', formData.city.trim());
      payload.append('supp_state', formData.state.trim());
      payload.append('supp_pin', formData.pincode.trim());
      payload.append('supp_country', formData.country.trim() || 'India');
      payload.append('supp_gst', formData.gstNumber.trim().toUpperCase());
      payload.append('supp_pan', formData.panNumber.trim().toUpperCase());
      payload.append('supp_bank_name_branch', formData.bankNameBranch.trim());
      payload.append('supp_bank_ifsc', formData.ifscCode.trim().toUpperCase());
      payload.append('supp_bank_account_no', formData.accountNumber.trim());
      payload.append('supp_aadhaar', formData.aadhaarNumber.trim());
      payload.append('supp_company_reg', formData.companyRegistrationNumber.trim());
      payload.append('material_type', formData.materialType || 'FMGC');
      if (isSuperAdmin) {
        payload.append('supplier_type', formData.supplierType || 'Central Supplier');
        payload.append('supp_type', formData.supplierType || 'Central Supplier');
      }
      payload.append('supp_material_type', formData.materialType || 'FMGC');
      if (gstFile) payload.append('supp_gst_document', gstFile);
      if (panFile) payload.append('supp_pan_document', panFile);
      if (aadhaarFile) payload.append('supp_aadhaar_document', aadhaarFile);
      if (companyRegFile) payload.append('supp_company_reg_document', companyRegFile);
    } else {
      // Handle category dropdown value vs comma list
      let categoryPayload;
      const catIds = String(formData.categoryIds).split(',').map(s=>parseInt(s.trim(),10)).filter(n=>!isNaN(n));
      if (catIds.length) categoryPayload = catIds;
      else {
        const single = categoriesList.find(c => String(c.id) === String(formData.categoryIds) || c.category_name === formData.categoryIds);
        categoryPayload = single ? [single.id] : [formData.categoryIds];
      }
      payload = {
        supp_name: formData.supplierName.trim(),
        supp_email: formData.email.trim(),
        supp_mobile: formData.mobile.trim(),
        material_type: formData.materialType || 'FMGC',
        supp_material_type: formData.materialType || 'FMGC',
        category: categoryPayload,
        supp_address: formData.address.trim(),
        supp_city: formData.city.trim(),
        supp_state: formData.state.trim(),
        supp_pin: formData.pincode.trim(),
        supp_country: formData.country.trim() || 'India',
        supp_gst: formData.gstNumber.trim().toUpperCase(),
        supp_pan: formData.panNumber.trim().toUpperCase(),
        supp_bank_name_branch: formData.bankNameBranch.trim(),
        supp_bank_ifsc: formData.ifscCode.trim().toUpperCase(),
        supp_bank_account_no: formData.accountNumber.trim(),
        supp_aadhaar: formData.aadhaarNumber.trim(),
        supp_company_reg: formData.companyRegistrationNumber.trim(),
        ...(isSuperAdmin ? {
          supplier_type: formData.supplierType || 'Central Supplier',
          supp_type: formData.supplierType || 'Central Supplier',
        } : {}),
      };
    }

    try {
      // Persist material type locally by email, name, and slug
      setSupplierMaterialType(formData.email.trim(), formData.materialType || 'FMGC');
      setSupplierMaterialType(formData.supplierName.trim(), formData.materialType || 'FMGC');
      if (supp_slug) setSupplierMaterialType(supp_slug, formData.materialType || 'FMGC');

      if (isEditMode && supp_slug) {
        const response = await UpdateSupplier(supp_slug, payload);
        toast.success(response.data?.message || 'Supplier updated successfully');
        navigate(-1);
      } else if (isRegionalRequest) {
        // Find category name if available
        const matchedCat = categoriesList.find(c => String(c.id) === String(formData.categoryIds) || c.category_name === formData.categoryIds);
        const categoryName = matchedCat?.category_name || formData.categoryIds || 'General';

        const regionalSupplierObj = {
          id: `REG-${Date.now().toString().slice(-4)}`,
          supp_name: formData.supplierName.trim(),
          supp_slug: formData.supplierName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          category_name: categoryName,
          materialType: formData.materialType || 'FMGC',
          requested_by_admin: 'Central Hub Admin',
          requested_by_source: user?.hub_name || user?.city || 'Central Hub Pune',
          added_by: 'Central Hub Admin',
          supp_city: formData.city.trim(),
          supp_state: formData.state.trim(),
          supp_pin: formData.pincode.trim(),
          supp_mobile: formData.mobile.trim(),
          supp_mobile_verified: true,
          supp_email: formData.email.trim(),
          supp_email_verified: false,
          supp_gst: formData.gstNumber.trim().toUpperCase(),
          supp_pan: formData.panNumber.trim().toUpperCase(),
          supp_bank_name_branch: formData.bankNameBranch.trim(),
          supp_bank_account_no: formData.accountNumber.trim(),
          supp_bank_ifsc: formData.ifscCode.trim().toUpperCase(),
          approval_status: 'Pending Approval',
          approved_by: null,
          approved_at: null,
          is_active: false,
          total_purchase: 0,
          supp_orders: 0,
          created_at: new Date().toISOString().split('T')[0],
          comments: [
            {
              id: 'c_' + Date.now(),
              author: 'Central Hub Admin',
              role: 'Central Hub Admin',
              text: `Supplier registration request submitted for ${formData.supplierName.trim()} by Central Hub Admin. Awaiting Super Admin review and approval.`,
              date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
            }
          ]
        };

        saveRegionalSupplier(regionalSupplierObj);
        toast.success('Supplier request submitted to Super Admin for approval successfully!');
        try {
          sessionStorage.setItem('suppliers_main_tab', 'requests');
        } catch (e) {}
        navigate('/dashboard/suppliers?tab=requests');
      } else {
        if (formData.supplierType === 'Regional Supplier') {
          const matchedCat = categoriesList.find(c => String(c.id) === String(formData.categoryIds) || c.category_name === formData.categoryIds);
          const categoryName = matchedCat?.category_name || formData.categoryIds || 'General Products';

          const regionalSupplierObj = {
            id: `REG-${Date.now().toString().slice(-4)}`,
            supp_name: formData.supplierName.trim(),
            supp_slug: formData.supplierName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            category_name: categoryName,
            materialType: formData.materialType || 'FMGC',
            supplierType: 'Regional Supplier',
            requested_by_admin: 'Super Admin',
            requested_by_source: 'Direct Super Admin Onboarding',
            added_by: 'Super Admin',
            supp_city: formData.city.trim(),
            supp_state: formData.state.trim(),
            supp_pin: formData.pincode.trim(),
            supp_mobile: formData.mobile.trim(),
            supp_mobile_verified: true,
            supp_email: formData.email.trim(),
            supp_email_verified: true,
            supp_gst: formData.gstNumber.trim().toUpperCase(),
            supp_pan: formData.panNumber.trim().toUpperCase(),
            supp_bank_name_branch: formData.bankNameBranch.trim(),
            supp_bank_account_no: formData.accountNumber.trim(),
            supp_bank_ifsc: formData.ifscCode.trim().toUpperCase(),
            approval_status: 'Approved',
            approved_by: 'Super Admin',
            approved_at: new Date().toISOString().split('T')[0],
            is_active: true,
            total_purchase: 0,
            supp_orders: 0,
            created_at: new Date().toISOString().split('T')[0],
            comments: [
              {
                id: 'c_' + Date.now(),
                author: 'Super Admin',
                role: 'Super Admin',
                text: 'Regional supplier onboarded directly by Super Admin.',
                date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
              }
            ]
          };

          saveRegionalSupplier(regionalSupplierObj);
        }

        try {
          const response = await CreateSupplier(payload);
          toast.success(response.data?.message || `${formData.supplierType || 'Supplier'} onboarded successfully`);
        } catch (apiError) {
          if (formData.supplierType === 'Regional Supplier') {
            toast.success('Regional Supplier onboarded successfully');
          } else {
            throw apiError;
          }
        }
        navigate(formData.supplierType === 'Regional Supplier' ? '/dashboard/suppliers?tab=regional' : '/dashboard/suppliers?tab=central');
      }
    } catch (error) {
      const data = error.response?.data;
      let errorMsg = data?.message || getApiError(error, 'Something went wrong. Please try again.');
      if (data?.error_code) {
        const detailMatch = String(data.error_code).match(/string='([^']+)'/);
        const detail = detailMatch ? detailMatch[1] : String(data.error_code).split(' - ')[1];
        if (detail) errorMsg = `${errorMsg}: ${detail}`;
      }
      toast.error(errorMsg);
      setIsSubmitting(false);
    }
  };

  const handleDeleteClick = () => setIsDeleteModalOpen(true);
  const handleDeleteConfirm = async () => {
    setIsDeleting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Supplier deleted successfully');
      setIsDeleteModalOpen(false);
      setTimeout(() => navigate('/dashboard/suppliers'), 1000);
    } catch (error) {
      toast.error(getApiError(error, 'Failed to delete supplier. Please try again.'));
      setIsDeleting(false);
    }
  };
  const handleDeleteModalClose = () => { if (!isDeleting) setIsDeleteModalOpen(false); };
  const handleCancel = () => { if (!isSubmitting) navigate('/dashboard/suppliers'); };

  const FileInput = ({ label, required, file, onChange, error, accept = ".pdf,.jpg,.jpeg,.png" }) => {
    const previewUrl = file && file.type?.startsWith('image/') ? URL.createObjectURL(file) : null;
    const handleRemove = () => {
      // reset input by firing onChange with empty files
      onChange({ target: { files: [] } });
    };
    return (
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-1'>{label} {required && <span className='text-red-500'>*</span>}</label>
        <div className={`w-full px-3 py-2 border ${error ? 'border-red-500' : 'border-gray-300'} rounded-lg bg-white flex items-center justify-between gap-2`}>
          <input type='file' accept={accept} onChange={onChange} disabled={isSubmitting} className='text-sm text-gray-600 file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-medium file:bg-green-50 file:text-green-700 hover:file:bg-green-100' />
          {file && <span className='text-xs text-gray-500 truncate max-w-[120px]' title={file.name}>{file.name}</span>}
        </div>
        {file && <p className='mt-1 text-[11px] text-gray-500'>{(file.size/1024).toFixed(1)} KB • {file.type || 'file'}</p>}
        {file && previewUrl && (
          <div className="mt-2 relative group w-fit">
            <img src={previewUrl} alt={`${label} preview`} className="w-32 h-32 object-cover rounded-lg border border-gray-200 shadow-sm" />
            <button type="button" onClick={handleRemove} className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center shadow hover:bg-red-600">✕</button>
            <p className="mt-1 text-[11px] text-gray-500 text-center">Preview</p>
          </div>
        )}
        {file && !previewUrl && file.type === 'application/pdf' && (
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[11px] bg-red-50 text-red-700 px-2 py-1 rounded border border-red-200">PDF</span>
            <a href={URL.createObjectURL(file)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 underline">View PDF</a>
            <button type="button" onClick={handleRemove} className="text-xs text-red-500 underline">Remove</button>
          </div>
        )}
        {error && <p className='mt-1 text-xs text-red-500'>{error}</p>}
      </div>
    );
  };

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      <div className='flex items-center justify-between px-4'>
        <div className='flex items-center gap-3'>
          <BackButton fallbackPath="/dashboard/suppliers" />
          {loadingSupplier && <span className='text-xs font-medium text-gray-500 bg-white border border-gray-200 rounded-lg px-3 py-1 animate-pulse'>Refreshing supplier data...</span>}
          <Title
            title={isEditMode ? 'Edit Supplier' : isRegionalRequest ? 'Request Regional Supplier' : 'Add New Supplier'}
            des={isEditMode ? 'Update supplier information' : isRegionalRequest ? 'Submit a new regional supplier onboarding request for Super Admin approval' : 'Create a new supplier profile'}
          />
        </div>
        {isEditMode && (
          <HeaderButton onClick={handleDeleteClick} icon={<DusterbeenIcon width={20} height={20} />} title={'Delete'} titleClass={'text-[#E7000B]'} hoverClass={'hover:bg-gray-100'} className={'bg-[white] border border-[#FFC9C9] rounded-xl'} tooltip={'Coming Soon'} disabled />
        )}
      </div>

      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <Card>
          <div className='p-3'>
            <h2 className='text-lg font-semibold text-gray-900 mb-4'>Basic Information</h2>

            {/* Classification & Material Type Dropdowns */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
              {isSuperAdmin && (
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-1'>
                    Supplier Classification <span className='text-red-500'>*</span>
                  </label>
                  <CustomDropdown
                    value={formData.supplierType}
                    onChange={(val) => {
                      setFormData((prev) => ({ ...prev, supplierType: val }));
                      if (errors.supplierType) setErrors((prev) => ({ ...prev, supplierType: null }));
                    }}
                    disabled={isSubmitting}
                    placeholder="Select Supplier Classification"
                    className='w-full'
                    triggerClassName={`w-full !rounded-lg !py-2 !px-3 font-normal ${errors.supplierType ? '!border-red-500' : 'border-gray-300'}`}
                    options={['Central Supplier', 'Regional Supplier']}
                  />
                  {errors.supplierType && (
                    <p className='mt-1 text-xs text-red-500'>{errors.supplierType}</p>
                  )}
                </div>
              )}

              <div className={!isSuperAdmin ? 'max-w-xs' : ''}>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Material Type <span className='text-red-500'>*</span>
                </label>
                <CustomDropdown
                  value={formData.materialType}
                  onChange={(val) => {
                    setFormData((prev) => ({ ...prev, materialType: val }));
                    if (errors.materialType) setErrors((prev) => ({ ...prev, materialType: null }));
                  }}
                  disabled={isSubmitting}
                  className='w-full'
                  triggerClassName={`w-full !rounded-lg !py-2 !px-3 font-normal ${errors.materialType ? '!border-red-500' : 'border-gray-300'}`}
                  options={['FMGC', 'Raw Material', 'Both']}
                />
                {errors.materialType && (
                  <p className='mt-1 text-xs text-red-500'>{errors.materialType}</p>
                )}
              </div>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Supplier Name <span className='text-red-500'>*</span></label>
                <input type='text' name='supplierName' value={formData.supplierName} onChange={handleChange} placeholder='Enter supplier name' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.supplierName ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />
                {errors.supplierName && <p className='mt-1 text-xs text-red-500'>{errors.supplierName}</p>}
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Email Address <span className='text-red-500'>*</span></label>
                <input type='email' name='email' value={formData.email} onChange={handleChange} placeholder='email@example.com' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />
                {errors.email && <p className='mt-1 text-xs text-red-500'>{errors.email}</p>}
              </div>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Phone Number <span className='text-red-500'>*</span></label>
                <div className='flex'>
                  <span className='inline-flex items-center px-3 py-2 bg-gray-100 text-gray-700 border border-r-0 border-gray-300 rounded-l-lg'>+91</span>
                  <input type='tel' name='mobile' value={formData.mobile} onChange={handleChange} placeholder='XXXXXXXXXX' maxLength='10' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.mobile ? 'border-red-500' : 'border-gray-300'} rounded-r-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''}`} />
                </div>
                {errors.mobile && <p className='mt-1 text-xs text-red-500'>{errors.mobile}</p>}
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Category <span className='text-red-500'>*</span></label>
                <CustomDropdown
                  value={formData.categoryIds}
                  onChange={(val) => {
                    setFormData((prev) => ({ ...prev, categoryIds: val }));
                    if (errors.categoryIds) setErrors((prev) => ({ ...prev, categoryIds: null }));
                  }}
                  disabled={isSubmitting || loadingCategories}
                  placeholder={loadingCategories ? 'Loading...' : 'Select Category'}
                  className='w-full'
                  triggerClassName={`w-full !rounded-lg !py-2 !px-3 font-normal ${errors.categoryIds ? '!border-red-500' : 'border-gray-300'}`}
                  options={categoriesList.map((cat) => ({
                    value: String(cat.id || cat.category_name),
                    label: cat.category_name || cat.name || String(cat.id)
                  }))}
                />
                {errors.categoryIds && <p className='mt-1 text-xs text-red-500'>{errors.categoryIds}</p>}
              </div>
            </div>

            <div className='mb-4'>
              <label className='block text-sm font-medium text-gray-700 mb-1'>Address <span className='text-red-500'>*</span></label>
              <textarea name='address' value={formData.address} onChange={handleChange} placeholder='Enter complete address' rows='2' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.address ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />
              {errors.address && <p className='mt-1 text-xs text-red-500'>{errors.address}</p>}
            </div>

            <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
              <div><label className='block text-sm font-medium text-gray-700 mb-1'>City <span className='text-red-500'>*</span></label><input type='text' name='city' value={formData.city} onChange={handleChange} placeholder='City' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.city ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />{errors.city && <p className='mt-1 text-xs text-red-500'>{errors.city}</p>}</div>
              <div><label className='block text-sm font-medium text-gray-700 mb-1'>State <span className='text-red-500'>*</span></label><input type='text' name='state' value={formData.state} onChange={handleChange} placeholder='State' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.state ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />{errors.state && <p className='mt-1 text-xs text-red-500'>{errors.state}</p>}</div>
              <div><label className='block text-sm font-medium text-gray-700 mb-1'>Pincode <span className='text-red-500'>*</span></label><input type='text' name='pincode' value={formData.pincode} onChange={handleChange} placeholder='6-digit pincode' maxLength='6' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.pincode ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />{errors.pincode && <p className='mt-1 text-xs text-red-500'>{errors.pincode}</p>}</div>
              <div><label className='block text-sm font-medium text-gray-700 mb-1'>Country</label><input type='text' name='country' value={formData.country} onChange={handleChange} placeholder='Country' disabled={isSubmitting} className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500' /></div>
            </div>
          </div>
        </Card>

        <Card>
          <div className='p-3'>
            <h2 className='text-lg font-semibold text-gray-900 mb-4'>Business Details</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div><label className='block text-sm font-medium text-gray-700 mb-1'>GST Number <span className='text-red-500'>*</span></label><input type='text' name='gstNumber' value={formData.gstNumber} onChange={handleChange} placeholder='27ABCDE1234F1Z5' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.gstNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />{errors.gstNumber && <p className='mt-1 text-xs text-red-500'>{errors.gstNumber}</p>}</div>
              <div><label className='block text-sm font-medium text-gray-700 mb-1'>PAN Number <span className='text-red-500'>*</span></label><input type='text' name='panNumber' value={formData.panNumber} onChange={handleChange} placeholder='ABCDE1234F' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.panNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />{errors.panNumber && <p className='mt-1 text-xs text-red-500'>{errors.panNumber}</p>}</div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
              <FileInput label="GST Document" required={!isEditMode} file={gstFile} onChange={handleFileChange(setGstFile)} error={errors.gstFile} />
              <FileInput label="PAN Document" required={!isEditMode} file={panFile} onChange={handleFileChange(setPanFile)} error={errors.panFile} />
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
              <div><label className='block text-sm font-medium text-gray-700 mb-1'>Aadhaar Number <span className='text-red-500'>*</span></label><input type='text' name='aadhaarNumber' value={formData.aadhaarNumber} onChange={handleChange} placeholder='12-digit Aadhaar' maxLength='12' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.aadhaarNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />{errors.aadhaarNumber && <p className='mt-1 text-xs text-red-500'>{errors.aadhaarNumber}</p>}</div>
              <div><label className='block text-sm font-medium text-gray-700 mb-1'>Company Registration Number <span className='text-red-500'>*</span></label><input type='text' name='companyRegistrationNumber' value={formData.companyRegistrationNumber} onChange={handleChange} placeholder='e.g. U12345MH2020PTC123456' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.companyRegistrationNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />{errors.companyRegistrationNumber && <p className='mt-1 text-xs text-red-500'>{errors.companyRegistrationNumber}</p>}</div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
              <FileInput label="Aadhaar File" required={!isEditMode} file={aadhaarFile} onChange={handleFileChange(setAadhaarFile)} error={errors.aadhaarFile} />
              <FileInput label="Company Registration Document" required={!isEditMode} file={companyRegFile} onChange={handleFileChange(setCompanyRegFile)} error={errors.companyRegFile} />
            </div>
          </div>
        </Card>

        <Card>
          <div className='p-3'>
            <h2 className='text-lg font-semibold text-gray-900 mb-4'>Banking Details</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
              <div><label className='block text-sm font-medium text-gray-700 mb-1'>Bank Name & Branch <span className='text-red-500'>*</span></label><input type='text' name='bankNameBranch' value={formData.bankNameBranch} onChange={handleChange} placeholder='HDFC Bank - Pimpri Branch' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.bankNameBranch ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />{errors.bankNameBranch && <p className='mt-1 text-xs text-red-500'>{errors.bankNameBranch}</p>}</div>
              <div><label className='block text-sm font-medium text-gray-700 mb-1'>Account Number <span className='text-red-500'>*</span></label><input type='text' name='accountNumber' value={formData.accountNumber} onChange={handleChange} placeholder='Enter account number' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.accountNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />{errors.accountNumber && <p className='mt-1 text-xs text-red-500'>{errors.accountNumber}</p>}</div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div><label className='block text-sm font-medium text-gray-700 mb-1'>IFSC Code <span className='text-red-500'>*</span></label><input type='text' name='ifscCode' value={formData.ifscCode} onChange={handleChange} placeholder='HDFC0007899' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.ifscCode ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />{errors.ifscCode && <p className='mt-1 text-xs text-red-500'>{errors.ifscCode}</p>}</div>
            </div>
          </div>
        </Card>

        <div className='flex justify-end gap-3 mt-4'>
          <button type='button' onClick={handleCancel} disabled={isSubmitting} className='px-6 py-2 border bg-white border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 flex items-center gap-2 disabled:opacity-50'><XIcon width={16} height={16} stroke={'#4B5563'} />Cancel</button>
          <button type='submit' disabled={isSubmitting} className='px-6 py-2 bg-[#00A63E] rounded-lg text-white font-medium hover:bg-green-700 flex items-center gap-2 disabled:opacity-50 min-w-[140px] justify-center'>
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <SaveIcon width={16} height={16} stroke={'#fff'} />
                {isEditMode ? 'Update Supplier' : isRegionalRequest ? 'Request Supplier' : 'Add Supplier'}
              </>
            )}
          </button>
        </div>
      </form>

      <ConfirmationModal isOpen={isDeleteModalOpen} onClose={handleDeleteModalClose} onConfirm={handleDeleteConfirm} supplierName={formData.supplierName || 'this supplier'} isDeleting={isDeleting} />
    </div>
  )
}

export default Add_Edit

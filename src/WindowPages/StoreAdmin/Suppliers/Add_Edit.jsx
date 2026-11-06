import React, { useState, useEffect, useMemo } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { PlusIcon, StarIcon, XIcon, SaveIcon, DusterbeenIcon } from '../../../assets/SvgIcons/SvgIcons'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown'
import Card from '../DeliveryPartners/components/Card'
import { useNavigate, useLocation } from 'react-router-dom'
import { toast } from 'sonner'
import ConfirmationModal from './componenets/ConfirmationMoadle'
import { addSupplier, updateSupplier, deleteSupplier, dummyCategories } from '../../../lib/dummyData'
import { getSuggestion } from '../../../lib/Im_Api'
import { getApiError } from '../../../lib/error'
import { GetSupplierDetail } from '../../../lib/CS_Api'
import { saveRegionalSupplier } from '../../SuperAdmin/Suppliers/regionalSupplierData'
import { useAuth } from '../../../hooks/useAuth'

// Map API supplier object into form state - removed contact_person and payment_terms
const mapSupplierToForm = (supplier) => {
  const phoneNumber = supplier?.supp_mobile?.replace('+91', '')?.trim() || '';
  return {
    supp_name: supplier?.supp_name || '',
    supp_mobile: phoneNumber,
    supp_email: supplier?.supp_email || '',
    supp_address: supplier?.supp_address || '',
    supp_city: supplier?.supp_city || '',
    supp_state: supplier?.supp_state || '',
    supp_pin: supplier?.supp_pin || '',
    supp_country: supplier?.supp_country || 'India',
    category: supplier?.category?.[0]?.category_name ||
      (typeof supplier?.category === 'string' ? supplier.category : ''),
    initial_rating: supplier?.initial_rating || supplier?.rating || '4.0',
    supp_gst: supplier?.supp_gst || '',
    supp_pan: supplier?.supp_pan || '',
    supp_bank_name_branch: supplier?.supp_bank_name_branch || '',
    supp_bank_account_no: supplier?.supp_bank_account_no || '',
    supp_bank_ifsc: supplier?.supp_bank_ifsc || '',
    supp_aadhaar: supplier?.supp_aadhaar || supplier?.aadhaar_number || '',
    supp_company_reg: supplier?.supp_company_reg || supplier?.company_registration || '',
  };
};

const Add_Edit = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  // Check if we're in edit mode from navigation state or URL param
  const isEditMode = location.state?.isEditMode;
  const supplierData = useMemo(() => location.state?.supplier || location.state?.supplierData || {}, [location.state]);
  console.log('Navigation state:', supplierData?.supp_slug);
  const supp_slug = supplierData?.supp_slug || location.state?.supplier?.supp_slug;

  // Loading state for submit button only
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Categories state
  const [categoriesList, setCategoriesList] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Supplier detail loading state
  const [loadingSupplier, setLoadingSupplier] = useState(false);

  // Form state - removed contact_person and payment_terms
  const [formData, setFormData] = useState({
    supp_name: '',
    supp_mobile: '',
    supp_email: '',
    supp_address: '',
    supp_city: '',
    supp_state: '',
    supp_pin: '',
    supp_country: 'India',
    category: '',
    initial_rating: '4.0',
    supp_gst: '',
    supp_pan: '',
    supp_bank_name_branch: '',
    supp_bank_account_no: '',
    supp_bank_ifsc: '',
    supp_aadhaar: '',
    supp_company_reg: '',
  });

  // File uploads
  const [gstFile, setGstFile] = useState(null);
  const [panFile, setPanFile] = useState(null);
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [companyRegFile, setCompanyRegFile] = useState(null);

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

  const [errors, setErrors] = useState({});

  // Load categories on component mount
  useEffect(() => {
    fetchCategoriesAndData();
  }, []); // Empty dependency array - runs only once

  // Load data if in edit mode - removed contact_person and payment_terms
  useEffect(() => {
    if (isEditMode && supplierData && Object.keys(supplierData).length > 0) {
      // Remove +91 prefix if it exists in the phone number
      const phoneNumber = supplierData.supp_mobile?.replace('+91', '').trim() ||
        supplierData.supp_mobile?.replace('+91', '').trim() || '';

      setFormData({
        supp_name: supplierData.supp_name || '',
        supp_mobile: phoneNumber,
        supp_email: supplierData.supp_email || '',
        supp_address: supplierData.supp_address || '',
        supp_city: supplierData.supp_city || '',
        supp_state: supplierData.supp_state || '',
        supp_pin: supplierData.supp_pin || '',
        supp_country: supplierData.supp_country || 'India',
        category: supplierData.category?.[0]?.category_name ||
          (typeof supplierData.category === 'string' ? supplierData.category : ''),
        initial_rating: supplierData.initial_rating || supplierData.rating || '4.0',
        supp_gst: supplierData.supp_gst || '',
        supp_pan: supplierData.supp_pan || '',
        supp_bank_name_branch: supplierData.supp_bank_name_branch || '',
        supp_bank_account_no: supplierData.supp_bank_account_no || '',
        supp_bank_ifsc: supplierData.supp_bank_ifsc || '',
      });
    }
  }, [isEditMode, supplierData]);

  // Fetch fresh supplier details from API when in edit mode
  useEffect(() => {
    if (!isEditMode || !supp_slug) return;

    const fetchSupplierDetails = async () => {
      try {
        setLoadingSupplier(true);
        const response = await GetSupplierDetail(supp_slug);
        const apiData = response?.data?.data || response?.data;

        if (apiData && typeof apiData === 'object') {
          setFormData((prev) => ({ ...prev, ...mapSupplierToForm(apiData) }));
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

  // Fetch categories using getSuggestion API
  const fallbackCategoriesList = useMemo(() => [
    { id: 1, category_name: 'Fresh Produce & Vegetables' },
    { id: 2, category_name: 'Dairy & Milk' },
    { id: 3, category_name: 'Fruits & Vegetables' },
    { id: 4, category_name: 'Organic Produce' },
    { id: 5, category_name: 'Organic Vegetables' },
    { id: 6, category_name: 'Bakery & Confectionery' },
    { id: 7, category_name: 'Grains, Pulses & Staples' },
    { id: 8, category_name: 'Spices & Condiments' },
    { id: 9, category_name: 'Beverages & Drinks' },
    { id: 10, category_name: 'Snacks & Packaged Food' },
    { id: 11, category_name: 'Meat & Poultry' },
    { id: 12, category_name: 'Packaging Materials' },
    { id: 13, category_name: 'FMCG & Household' },
    ...(Array.isArray(dummyCategories) ? dummyCategories : [])
  ], []);

  // Fetch categories safely with fallback to prevent 404 toast popup
  const fetchCategoriesAndData = async () => {
    try {
      setLoadingCategories(true);
      const response = await getSuggestion({}).catch(() => null);

      if (response?.data?.categories && response.data.categories.length > 0) {
        setCategoriesList(response.data.categories);
      } else if (response?.categories && response.categories.length > 0) {
        setCategoriesList(response.categories);
      } else {
        setCategoriesList(fallbackCategoriesList);
      }
    } catch (error) {
      console.warn('Backend suggestion API not available, using fallback categories');
      setCategoriesList(fallbackCategoriesList);
    } finally {
      setLoadingCategories(false);
    }
  };

  // Generate slug from supplier name
  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'supp_mobile') {
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length <= 10) {
        setFormData(prev => ({ ...prev, [name]: digitsOnly }));
      }
    } else if (name === 'supp_pin') {
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length <= 6) {
        setFormData(prev => ({ ...prev, [name]: digitsOnly }));
      }
    } else if (name === 'supp_aadhaar') {
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length <= 12) setFormData(prev => ({ ...prev, [name]: digitsOnly }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  // Validate form - removed contact_person and payment_terms validation
  const validateForm = () => {
    const newErrors = {};

    // Required fields validation
    if (!formData.supp_name?.trim()) newErrors.supp_name = 'Supplier name is required';
    if (!formData.supp_mobile?.trim()) {
      newErrors.supp_mobile = 'Phone number is required';
    } else if (formData.supp_mobile.length !== 10) {
      newErrors.supp_mobile = 'Phone number must be 10 digits';
    }
    if (!formData.supp_email?.trim()) newErrors.supp_email = 'Email is required';
    if (!formData.supp_address?.trim()) newErrors.supp_address = 'Address is required';
    if (!formData.supp_city?.trim()) newErrors.supp_city = 'City is required';
    if (!formData.supp_state?.trim()) newErrors.supp_state = 'State is required';
    if (!formData.supp_pin?.trim()) {
      newErrors.supp_pin = 'PIN code is required';
    } else if (formData.supp_pin.length !== 6) {
      newErrors.supp_pin = 'PIN code must be 6 digits';
    }
    if (!formData.supp_country?.trim()) newErrors.supp_country = 'Country is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.supp_gst?.trim()) newErrors.supp_gst = 'GST number is required';
    if (!formData.supp_pan?.trim()) newErrors.supp_pan = 'PAN number is required';
    if (!formData.supp_bank_name_branch?.trim()) newErrors.supp_bank_name_branch = 'Bank name is required';
    if (!formData.supp_bank_account_no?.trim()) newErrors.supp_bank_account_no = 'Account number is required';
    if (!formData.supp_bank_ifsc?.trim()) newErrors.supp_bank_ifsc = 'IFSC code is required';
    if (!formData.supp_aadhaar?.trim()) newErrors.supp_aadhaar = 'Aadhaar number is required';
    else if (!/^\d{12}$/.test(formData.supp_aadhaar)) newErrors.supp_aadhaar = 'Aadhaar must be 12 digits';
    if (!formData.supp_company_reg?.trim()) newErrors.supp_company_reg = 'Company Registration is required';
    if (!isEditMode) {
      if (!gstFile) newErrors.gstFile = 'GST document required';
      if (!panFile) newErrors.panFile = 'PAN document required';
      if (!aadhaarFile) newErrors.aadhaarFile = 'Aadhaar file required';
      if (!companyRegFile) newErrors.companyRegFile = 'Company Registration file required';
    }

    // Rating validation
    if (formData.initial_rating) {
      const rating = parseFloat(formData.initial_rating);
      if (isNaN(rating) || rating < 0 || rating > 5) {
        newErrors.initial_rating = 'Rating must be between 0 and 5';
      }
    }

    // Email validation
    if (formData.supp_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.supp_email)) {
      newErrors.supp_email = 'Invalid email format';
    }

    // GST validation
    if (formData.supp_gst && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/.test(formData.supp_gst)) {
      newErrors.supp_gst = 'Invalid GST format';
    }

    // PAN validation
    if (formData.supp_pan && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.supp_pan)) {
      newErrors.supp_pan = 'Invalid PAN format';
    }

    // IFSC validation
    if (formData.supp_bank_ifsc && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(formData.supp_bank_ifsc)) {
      newErrors.supp_bank_ifsc = 'Invalid IFSC code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const preparePayload = () => {
    const selectedCategory = categoriesList.find(
      cat => cat.category_name === formData.category || cat.name === formData.category
    );
    const hasFiles = !!(gstFile || panFile || aadhaarFile || companyRegFile);
    if (hasFiles) {
      const fd = new FormData();
      fd.append('supp_name', formData.supp_name);
      fd.append('supp_slug', generateSlug(formData.supp_name));
      fd.append('supp_email', formData.supp_email);
      fd.append('supp_mobile', formData.supp_mobile);
      fd.append('category', JSON.stringify([{ id: selectedCategory?.id || 1, category_name: formData.category }]));
      fd.append('supp_address', formData.supp_address);
      fd.append('supp_city', formData.supp_city);
      fd.append('supp_state', formData.supp_state);
      fd.append('supp_pin', formData.supp_pin);
      fd.append('supp_country', formData.supp_country);
      fd.append('supp_gst', formData.supp_gst);
      fd.append('supp_pan', formData.supp_pan);
      fd.append('supp_bank_name_branch', formData.supp_bank_name_branch);
      fd.append('supp_bank_ifsc', formData.supp_bank_ifsc);
      fd.append('supp_bank_account_no', formData.supp_bank_account_no);
      fd.append('initial_rating', String(parseFloat(formData.initial_rating) || 4.0));
      fd.append('supp_aadhaar', formData.supp_aadhaar);
      fd.append('supp_company_reg', formData.supp_company_reg);
      if (gstFile) fd.append('supp_gst_document', gstFile);
      if (panFile) fd.append('supp_pan_document', panFile);
      if (aadhaarFile) fd.append('supp_aadhaar_document', aadhaarFile);
      if (companyRegFile) fd.append('supp_company_reg_document', companyRegFile);
      return fd;
    }
    return {
      supp_name: formData.supp_name,
      supp_slug: generateSlug(formData.supp_name),
      supp_email: formData.supp_email,
      supp_mobile: formData.supp_mobile,
      category: [{ id: selectedCategory?.id || 1, category_name: formData.category }],
      supp_address: formData.supp_address,
      supp_city: formData.supp_city,
      supp_state: formData.supp_state,
      supp_pin: formData.supp_pin,
      supp_country: formData.supp_country,
      supp_gst: formData.supp_gst,
      supp_pan: formData.supp_pan,
      supp_bank_name_branch: formData.supp_bank_name_branch,
      supp_bank_ifsc: formData.supp_bank_ifsc,
      supp_bank_account_no: formData.supp_bank_account_no,
      initial_rating: parseFloat(formData.initial_rating),
      supp_aadhaar: formData.supp_aadhaar,
      supp_company_reg: formData.supp_company_reg,
    };
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fill all required fields correctly');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = preparePayload();
      console.log('Submitting payload:', payload);

      if (isEditMode) {
        const response = await updateSupplier(supp_slug, payload);
        if (response.status === 200) {
          toast.success(response.data?.message || 'Supplier updated successfully', { duration: 4000, dismissible: true });
        } else {
          toast.error(response.data?.message || 'Failed to update supplier. Please try again.');
        }
      } else {
        const response = await addSupplier(payload);
        if (response.status === 200) {
          // Sync into regional_suppliers_list so Super Admin sees it under Regional Suppliers Pending Approval
          try {
            const currentStoreName = user?.store_name || user?.store || 'Koramangala Store #105';
            const newRegional = {
              id: `REG-${Date.now().toString().slice(-4)}`,
              supp_name: payload.supp_name,
              supp_slug: String(payload.supp_name).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              category_name: payload.category?.[0]?.category_name || 'General Products',
              materialType: 'FMCG',
              requested_by_store: currentStoreName,
              requested_by_source: currentStoreName,
              requested_by_admin: 'Store Admin',
              supp_city: payload.supp_city || 'Bengaluru',
              supp_state: payload.supp_state || 'Karnataka',
              supp_pin: payload.supp_pin || '',
              supp_mobile: payload.supp_mobile || '',
              supp_mobile_verified: true,
              supp_email: payload.supp_email || '',
              supp_email_verified: false,
              supp_gst: payload.supp_gst || '',
              supp_pan: payload.supp_pan || '',
              supp_bank_name_branch: payload.supp_bank_name_branch || '',
              supp_bank_account_no: payload.supp_bank_account_no || '',
              supp_bank_ifsc: payload.supp_bank_ifsc || '',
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
                  author: 'Store Admin',
                  role: 'Store Admin',
                  text: `Onboarding request for ${payload.supp_name} submitted by ${currentStoreName}.`,
                  date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
                }
              ]
            };
            saveRegionalSupplier(newRegional);
          } catch (syncErr) {
            console.error('Failed to sync regional supplier:', syncErr);
          }

          toast.success(response.data?.message || 'Supplier request submitted successfully');
        } else {
          toast.error(response.data?.message || 'Failed to add supplier. Please try again.');
        }
      }

      setTimeout(() => {
        navigate('/dashboard/suppliers');
      }, 1000);

    } catch (error) {
      console.error('Submission error:', error);
      // Show detailed error from API response
      if (error.response?.data) {
        const errorData = error.response.data;
        const errorMessages = Object.values(errorData).flat().join(', ');
        toast.error(getApiError(error, errorMessages || 'Something went wrong. Please try again.'));
      } else {
        toast.error(getApiError(error, 'Something went wrong. Please try again.'));
      }
      setIsSubmitting(false);
    }
  };

  // Handle delete confirmation
  const handleDeleteConfirm = async () => {
    setIsDeleting(true);

    try {
      const response = await deleteSupplier(supp_slug);
      if (response.status === 200) {
        toast.success(response.data?.message || 'Supplier deleted successfully');
      } else {
        toast.error(response.data?.message || 'Failed to delete supplier. Please try again.');
      }
      setIsDeleteModalOpen(false);

      setTimeout(() => {
        navigate('/dashboard/suppliers');
      }, 1000);

    } catch (error) {
      console.error('Delete error:', error);
      toast.error(getApiError(error, 'Failed to delete supplier. Please try again.'));
      setIsDeleting(false);
    }
  };

  // Handle delete modal close
  const handleDeleteModalClose = () => {
    if (!isDeleting) {
      setIsDeleteModalOpen(false);
    }
  };

  // Handle delete click
  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  // Handle cancel
  const handleCancel = () => {
    if (!isSubmitting) {
      navigate('/dashboard/suppliers');
    }
  };

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      {/* Header */}
      <div className='flex items-center justify-between px-4'>
        <div className='flex items-center gap-3'>
          <BackButton fallbackPath="/dashboard/suppliers" />
          {loadingSupplier && (
            <span className='text-xs font-medium text-gray-500 bg-white border border-gray-200 rounded-lg px-3 py-1 animate-pulse'>
              Refreshing supplier data...
            </span>
          )}
          <Title
            title={isEditMode ? 'Edit Supplier' : 'Supplier Request'}
            des={isEditMode ? 'Update supplier information' : 'Submit a new regional supplier onboarding request for approval'}
          />
        </div>

        {isEditMode && (
          <HeaderButton
            onClick={handleDeleteClick}
            icon={<DusterbeenIcon width={20} height={20} />}
            title={'Delete'}
            titleClass={'text-[#E7000B]'}
            hoverClass={'hover:bg-gray-100'}
            className={'bg-[white] border border-[#FFC9C9] rounded-xl'}
            disabled={isSubmitting}
          />
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        {/* Basic Information Card */}
        <Card>
          <div className='p-3'>
            <h2 className='text-lg font-semibold text-gray-900 mb-4'>Basic Information</h2>

            {/* Row 1: Supplier Name and Phone Number */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Supplier Name <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='supp_name'
                  value={formData.supp_name}
                  onChange={handleChange}
                  placeholder='Enter supplier name'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.supp_name ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.supp_name && <p className='mt-1 text-xs text-red-500'>{errors.supp_name}</p>}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Phone Number <span className='text-red-500'>*</span>
                </label>
                <div className='flex'>
                  <span className='inline-flex items-center px-3 py-2 bg-gray-100 text-gray-700 border border-r-0 border-gray-300 rounded-l-lg'>
                    +91
                  </span>
                  <input
                    type='tel'
                    name='supp_mobile'
                    value={formData.supp_mobile}
                    onChange={handleChange}
                    placeholder='XXXXXXXXXX'
                    maxLength='10'
                    disabled={isSubmitting}
                    className={`w-full px-3 py-2 border ${errors.supp_mobile ? 'border-red-500' : 'border-gray-300'} rounded-r-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                  />
                </div>
                {errors.supp_mobile && <p className='mt-1 text-xs text-red-500'>{errors.supp_mobile}</p>}
              </div>
            </div>

            {/* Row 2: Email Address */}
            <div className='grid grid-cols-1 md:grid-cols-1 gap-4 mb-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Email Address <span className='text-red-500'>*</span>
                </label>
                <input
                  type='email'
                  name='supp_email'
                  value={formData.supp_email}
                  onChange={handleChange}
                  placeholder='email@example.com'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.supp_email ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.supp_email && <p className='mt-1 text-xs text-red-500'>{errors.supp_email}</p>}
              </div>
            </div>

            {/* Row 3: Address */}
            <div className='mb-4'>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Address <span className='text-red-500'>*</span>
              </label>
              <textarea
                name='supp_address'
                value={formData.supp_address}
                onChange={handleChange}
                placeholder='Enter complete address'
                rows='2'
                disabled={isSubmitting}
                className={`w-full px-3 py-2 border ${errors.supp_address ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
              />
              {errors.supp_address && <p className='mt-1 text-xs text-red-500'>{errors.supp_address}</p>}
            </div>

            {/* Row 4: City, State, PIN Code */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  City <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='supp_city'
                  value={formData.supp_city}
                  onChange={handleChange}
                  placeholder='Enter city'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.supp_city ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.supp_city && <p className='mt-1 text-xs text-red-500'>{errors.supp_city}</p>}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  State <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='supp_state'
                  value={formData.supp_state}
                  onChange={handleChange}
                  placeholder='Enter state'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.supp_state ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.supp_state && <p className='mt-1 text-xs text-red-500'>{errors.supp_state}</p>}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  PIN Code <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='supp_pin'
                  value={formData.supp_pin}
                  onChange={handleChange}
                  placeholder='Enter PIN code'
                  maxLength='6'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.supp_pin ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.supp_pin && <p className='mt-1 text-xs text-red-500'>{errors.supp_pin}</p>}
              </div>
            </div>

            {/* Row 5: Country and Category */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Country <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='supp_country'
                  value={formData.supp_country}
                  onChange={handleChange}
                  placeholder='Country'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.supp_country ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.supp_country && <p className='mt-1 text-xs text-red-500'>{errors.supp_country}</p>}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Category <span className='text-red-500'>*</span>
                </label>
                <CustomDropdown
                  value={formData.category}
                  onChange={(val) => {
                    setFormData((prev) => ({ ...prev, category: val }));
                    if (errors.category) setErrors((prev) => ({ ...prev, category: null }));
                  }}
                  disabled={isSubmitting || loadingCategories}
                  placeholder={loadingCategories ? 'Loading...' : 'Select Category'}
                  className='w-full'
                  triggerClassName={`w-full !rounded-lg !py-2 !px-3 font-normal ${errors.category ? '!border-red-500' : 'border-gray-300'}`}
                  options={categoriesList.map((cat) => ({
                    value: cat.category_name || cat.name,
                    label: cat.category_name || cat.name
                  }))}
                />
                {errors.category && <p className='mt-1 text-xs text-red-500'>{errors.category}</p>}
              </div>
            </div>

            {/* Row 6: Initial Rating */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Initial Rating
                </label>
                <input
                  type='number'
                  name='initial_rating'
                  value={formData.initial_rating}
                  onChange={handleChange}
                  placeholder='4.0'
                  min='0'
                  max='5'
                  step='0.1'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.initial_rating ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.initial_rating && <p className='mt-1 text-xs text-red-500'>{errors.initial_rating}</p>}
              </div>
            </div>
          </div>
        </Card>

        {/* Business Details Card */}
        <Card>
          <div className='p-3'>
            <h2 className='text-lg font-semibold text-gray-900 mb-4'>Business Details</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>GST Number <span className='text-red-500'>*</span></label>
                <input type='text' name='supp_gst' value={formData.supp_gst} onChange={handleChange} placeholder='27ABCDE1234F1Z5' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.supp_gst ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />
                {errors.supp_gst && <p className='mt-1 text-xs text-red-500'>{errors.supp_gst}</p>}
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>PAN Number <span className='text-red-500'>*</span></label>
                <input type='text' name='supp_pan' value={formData.supp_pan} onChange={handleChange} placeholder='ABCDE1234F' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.supp_pan ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />
                {errors.supp_pan && <p className='mt-1 text-xs text-red-500'>{errors.supp_pan}</p>}
              </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>GST Document { !isEditMode && <span className='text-red-500'>*</span>}</label>
                <div className={`w-full px-3 py-2 border ${errors.gstFile ? 'border-red-500' : 'border-gray-300'} rounded-lg bg-white flex items-center justify-between gap-2`}>
                  <input type='file' accept='.pdf,.jpg,.jpeg,.png' onChange={handleFileChange(setGstFile)} disabled={isSubmitting} className='text-sm text-gray-600 file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-medium file:bg-green-50 file:text-green-700' />
                  {gstFile && <span className='text-xs text-gray-500 truncate max-w-[120px]'>{gstFile.name}</span>}
                </div>
                {gstFile && gstFile.type?.startsWith('image/') && (
                  <div className="mt-2 relative w-fit">
                    <img src={URL.createObjectURL(gstFile)} alt="GST preview" className="w-32 h-32 object-cover rounded-lg border border-gray-200 shadow-sm" />
                    <button type="button" onClick={()=>setGstFile(null)} className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center shadow">✕</button>
                  </div>
                )}
                {gstFile && gstFile.type === 'application/pdf' && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[11px] bg-red-50 text-red-700 px-2 py-1 rounded border">PDF</span>
                    <a href={URL.createObjectURL(gstFile)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 underline">View PDF</a>
                    <button type="button" onClick={()=>setGstFile(null)} className="text-xs text-red-500 underline">Remove</button>
                  </div>
                )}
                {errors.gstFile && <p className='mt-1 text-xs text-red-500'>{errors.gstFile}</p>}
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>PAN Document { !isEditMode && <span className='text-red-500'>*</span>}</label>
                <div className={`w-full px-3 py-2 border ${errors.panFile ? 'border-red-500' : 'border-gray-300'} rounded-lg bg-white flex items-center justify-between gap-2`}>
                  <input type='file' accept='.pdf,.jpg,.jpeg,.png' onChange={handleFileChange(setPanFile)} disabled={isSubmitting} className='text-sm text-gray-600 file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-medium file:bg-green-50 file:text-green-700' />
                  {panFile && <span className='text-xs text-gray-500 truncate max-w-[120px]'>{panFile.name}</span>}
                </div>
                {panFile && panFile.type?.startsWith('image/') && (
                  <div className="mt-2 relative w-fit">
                    <img src={URL.createObjectURL(panFile)} alt="PAN preview" className="w-32 h-32 object-cover rounded-lg border border-gray-200 shadow-sm" />
                    <button type="button" onClick={()=>setPanFile(null)} className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center shadow">✕</button>
                  </div>
                )}
                {panFile && panFile.type === 'application/pdf' && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[11px] bg-red-50 text-red-700 px-2 py-1 rounded border">PDF</span>
                    <a href={URL.createObjectURL(panFile)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 underline">View PDF</a>
                    <button type="button" onClick={()=>setPanFile(null)} className="text-xs text-red-500 underline">Remove</button>
                  </div>
                )}
                {errors.panFile && <p className='mt-1 text-xs text-red-500'>{errors.panFile}</p>}
              </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Aadhaar Number <span className='text-red-500'>*</span></label>
                <input type='text' name='supp_aadhaar' value={formData.supp_aadhaar} onChange={handleChange} placeholder='12-digit Aadhaar' maxLength='12' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.supp_aadhaar ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />
                {errors.supp_aadhaar && <p className='mt-1 text-xs text-red-500'>{errors.supp_aadhaar}</p>}
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Company Registration Number <span className='text-red-500'>*</span></label>
                <input type='text' name='supp_company_reg' value={formData.supp_company_reg} onChange={handleChange} placeholder='U12345MH2020PTC123456' disabled={isSubmitting} className={`w-full px-3 py-2 border ${errors.supp_company_reg ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500`} />
                {errors.supp_company_reg && <p className='mt-1 text-xs text-red-500'>{errors.supp_company_reg}</p>}
              </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Aadhaar File { !isEditMode && <span className='text-red-500'>*</span>}</label>
                <div className={`w-full px-3 py-2 border ${errors.aadhaarFile ? 'border-red-500' : 'border-gray-300'} rounded-lg bg-white flex items-center justify-between gap-2`}>
                  <input type='file' accept='.pdf,.jpg,.jpeg,.png' onChange={handleFileChange(setAadhaarFile)} disabled={isSubmitting} className='text-sm text-gray-600 file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-medium file:bg-green-50 file:text-green-700' />
                  {aadhaarFile && <span className='text-xs text-gray-500 truncate max-w-[120px]'>{aadhaarFile.name}</span>}
                </div>
                {aadhaarFile && aadhaarFile.type?.startsWith('image/') && (
                  <div className="mt-2 relative w-fit">
                    <img src={URL.createObjectURL(aadhaarFile)} alt="Aadhaar preview" className="w-32 h-32 object-cover rounded-lg border border-gray-200 shadow-sm" />
                    <button type="button" onClick={()=>setAadhaarFile(null)} className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center shadow">✕</button>
                  </div>
                )}
                {aadhaarFile && aadhaarFile.type === 'application/pdf' && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[11px] bg-red-50 text-red-700 px-2 py-1 rounded border">PDF</span>
                    <a href={URL.createObjectURL(aadhaarFile)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 underline">View PDF</a>
                    <button type="button" onClick={()=>setAadhaarFile(null)} className="text-xs text-red-500 underline">Remove</button>
                  </div>
                )}
                {errors.aadhaarFile && <p className='mt-1 text-xs text-red-500'>{errors.aadhaarFile}</p>}
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Company Registration Document { !isEditMode && <span className='text-red-500'>*</span>}</label>
                <div className={`w-full px-3 py-2 border ${errors.companyRegFile ? 'border-red-500' : 'border-gray-300'} rounded-lg bg-white flex items-center justify-between gap-2`}>
                  <input type='file' accept='.pdf,.jpg,.jpeg,.png' onChange={handleFileChange(setCompanyRegFile)} disabled={isSubmitting} className='text-sm text-gray-600 file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-medium file:bg-green-50 file:text-green-700' />
                  {companyRegFile && <span className='text-xs text-gray-500 truncate max-w-[120px]'>{companyRegFile.name}</span>}
                </div>
                {companyRegFile && companyRegFile.type?.startsWith('image/') && (
                  <div className="mt-2 relative w-fit">
                    <img src={URL.createObjectURL(companyRegFile)} alt="Company preview" className="w-32 h-32 object-cover rounded-lg border border-gray-200 shadow-sm" />
                    <button type="button" onClick={()=>setCompanyRegFile(null)} className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center shadow">✕</button>
                  </div>
                )}
                {companyRegFile && companyRegFile.type === 'application/pdf' && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[11px] bg-red-50 text-red-700 px-2 py-1 rounded border">PDF</span>
                    <a href={URL.createObjectURL(companyRegFile)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 underline">View PDF</a>
                    <button type="button" onClick={()=>setCompanyRegFile(null)} className="text-xs text-red-500 underline">Remove</button>
                  </div>
                )}
                {errors.companyRegFile && <p className='mt-1 text-xs text-red-500'>{errors.companyRegFile}</p>}
              </div>
            </div>
          </div>
        </Card>

        {/* Banking Details Card */}
        <Card>
          <div className='p-3'>
            <h2 className='text-lg font-semibold text-gray-900 mb-4'>Banking Details</h2>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Bank Name <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='supp_bank_name_branch'
                  value={formData.supp_bank_name_branch}
                  onChange={handleChange}
                  placeholder='Enter bank name'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.supp_bank_name_branch ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.supp_bank_name_branch && <p className='mt-1 text-xs text-red-500'>{errors.supp_bank_name_branch}</p>}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Account Number <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='supp_bank_account_no'
                  value={formData.supp_bank_account_no}
                  onChange={handleChange}
                  placeholder='Enter account number'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.supp_bank_account_no ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.supp_bank_account_no && <p className='mt-1 text-xs text-red-500'>{errors.supp_bank_account_no}</p>}
              </div>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-1 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  IFSC Code <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='supp_bank_ifsc'
                  value={formData.supp_bank_ifsc}
                  onChange={handleChange}
                  placeholder='HDFC0001234'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.supp_bank_ifsc ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.supp_bank_ifsc && <p className='mt-1 text-xs text-red-500'>{errors.supp_bank_ifsc}</p>}
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className='flex justify-end gap-3 mt-4'>
          <button
            type='button'
            onClick={handleCancel}
            disabled={isSubmitting}
            className='px-6 py-2 border bg-white border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'
          >
            <XIcon width={16} height={16} stroke={'#4B5563'} />
            Cancel
          </button>
          <button
            type='submit'
            disabled={isSubmitting}
            className='px-6 py-2 bg-[#00A63E] rounded-lg text-white font-medium hover:bg-green-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed min-w-[140px] justify-center'
          >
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
                {isEditMode ? 'Update Supplier' : 'Submit Supplier Request'}
              </>
            )}
          </button>
        </div>
      </form>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={handleDeleteModalClose}
        onConfirm={handleDeleteConfirm}
        supplierName={formData.supp_name || 'this supplier'}
        isDeleting={isDeleting}
      />
    </div>
  )
}

export default Add_Edit
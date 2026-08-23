import React, { useState, useEffect, useMemo } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { XIcon, SaveIcon, DusterbeenIcon } from '../../../assets/SvgIcons/SvgIcons'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Card from '../DeliveryPartners/components/Card'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { toast } from 'sonner'
import ConfirmationModal from './componenets/ConfirmationMoadle'
import { getApiError } from '../../../lib/error'
import { GetSupplierDetail, UpdateSupplier, CreateSupplier } from '../../../lib/CS_Api'

// Map API supplier object (snake_case) into form state
const mapSupplierToForm = (supplier) => ({
  supplierName: supplier?.supp_name || '',
  email: supplier?.supp_email || '',
  mobile: supplier?.supp_mobile || '',
  categoryIds: Array.isArray(supplier?.category)
    ? supplier.category.map((c) => (typeof c === 'object' ? c.id : c)).join(', ')
    : '',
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
});

const emptyForm = {
  supplierName: '',
  email: '',
  mobile: '',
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
};

const Add_Edit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  // Check if we're in edit mode from navigation state or URL param
  const isEditMode = location.state?.isEditMode || !!id;
  const supplierData = useMemo(() => location.state?.supplierData || {}, [location.state]);
  const supp_slug = supplierData?.supp_slug;

  // Loading state for submit button only
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Supplier detail loading state
  const [loadingSupplier, setLoadingSupplier] = useState(false);

  // Form state
  const [formData, setFormData] = useState(emptyForm);

  const [errors, setErrors] = useState({});

  // Hydrate form in edit mode from navigation state
  useEffect(() => {
    if (isEditMode && supplierData && Object.keys(supplierData).length > 0) {
      setFormData((prev) => ({ ...prev, ...mapSupplierToForm(supplierData) }));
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

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'mobile') {
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length <= 10) {
        setFormData(prev => ({
          ...prev,
          [name]: digitsOnly
        }));
      }
    } else if (name === 'pincode') {
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length <= 6) {
        setFormData(prev => ({
          ...prev,
          [name]: digitsOnly
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.supplierName.trim()) newErrors.supplierName = 'Supplier name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.mobile.trim()) newErrors.mobile = 'Phone number is required';
    else if (formData.mobile.length !== 10) newErrors.mobile = 'Phone number must be 10 digits';
    if (!formData.categoryIds.trim()) newErrors.categoryIds = 'Category is required';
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

    if (formData.ifscCode && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(formData.ifscCode)) {
      newErrors.ifscCode = 'Invalid IFSC code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fill all required fields correctly');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      supp_name: formData.supplierName.trim(),
      supp_email: formData.email.trim(),
      supp_mobile: formData.mobile.trim(),
      category: formData.categoryIds
        .split(',')
        .map((s) => parseInt(s.trim(), 10))
        .filter((n) => !Number.isNaN(n)),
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
    };

    try {
      if (isEditMode && supp_slug) {
        const response = await UpdateSupplier(supp_slug, payload);
        toast.success(response.data?.message || 'Supplier updated successfully');
        navigate(-1);
      } else {
        const response = await CreateSupplier(payload);
        toast.success(response.data?.message || 'Supplier added successfully');
        navigate('/dashboard/suppliers');
      }
    } catch (error) {
      const data = error.response?.data;
      let errorMsg = data?.message || getApiError(error, 'Something went wrong. Please try again.');
      if (data?.error_code) {
        const detailMatch = String(data.error_code).match(/string='([^']+)'/);
        const detail = detailMatch
          ? detailMatch[1]
          : String(data.error_code).split(' - ')[1];
        if (detail) errorMsg = `${errorMsg}: ${detail}`;
      }
      toast.error(errorMsg);
      setIsSubmitting(false);
    }
  };

  // Handle delete - open modal
  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  // Handle delete confirmation
  const handleDeleteConfirm = async () => {
    setIsDeleting(true);

    try {
      // Simulate delete API call with 2 second delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      toast.success('Supplier deleted successfully');

      setIsDeleteModalOpen(false);

      setTimeout(() => {
        navigate('/dashboard/suppliers');
      }, 1000);

    } catch (error) {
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
            title={isEditMode ? 'Edit Supplier' : 'Add New Supplier'} 
            des={isEditMode ? 'Update supplier information' : 'Create a new supplier profile'} 
          />
        </div>
        
        {/* Show delete button only in edit mode */}
        {isEditMode && (
          <HeaderButton
            onClick={handleDeleteClick}
            icon={<DusterbeenIcon width={20} height={20} />}
            title={'Delete'}
            titleClass={'text-[#E7000B]'}
            hoverClass={'hover:bg-gray-100'}
            className={'bg-[white] border border-[#FFC9C9] rounded-xl'}
            tooltip={'Coming Soon'}
            disabled
          />
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        {/* Basic Information Card */}
        <Card>
          <div className='p-3'>
            <h2 className='text-lg font-semibold text-gray-900 mb-4'>Basic Information</h2>
            
            {/* Row 1: Supplier Name and Email */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Supplier Name <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='supplierName'
                  value={formData.supplierName}
                  onChange={handleChange}
                  placeholder='Enter supplier name'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.supplierName ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.supplierName && <p className='mt-1 text-xs text-red-500'>{errors.supplierName}</p>}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Email Address <span className='text-red-500'>*</span>
                </label>
                <input
                  type='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  placeholder='email@example.com'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.email && <p className='mt-1 text-xs text-red-500'>{errors.email}</p>}
              </div>
            </div>

            {/* Row 2: Phone Number and Category IDs */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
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
                    name='mobile'
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder='XXXXXXXXXX'
                    maxLength='10'
                    disabled={isSubmitting}
                    className={`w-full px-3 py-2 border ${errors.mobile ? 'border-red-500' : 'border-gray-300'} rounded-r-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                  />
                </div>
                {errors.mobile && <p className='mt-1 text-xs text-red-500'>{errors.mobile}</p>}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Category IDs <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='categoryIds'
                  value={formData.categoryIds}
                  onChange={handleChange}
                  placeholder='e.g. 9, 3'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.categoryIds ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.categoryIds && <p className='mt-1 text-xs text-red-500'>{errors.categoryIds}</p>}
              </div>
            </div>

            {/* Row 3: Address */}
            <div className='mb-4'>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Address <span className='text-red-500'>*</span>
              </label>
              <textarea
                name='address'
                value={formData.address}
                onChange={handleChange}
                placeholder='Enter complete address'
                rows='2'
                disabled={isSubmitting}
                className={`w-full px-3 py-2 border ${errors.address ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
              />
              {errors.address && <p className='mt-1 text-xs text-red-500'>{errors.address}</p>}
            </div>

            {/* Row 4: City, State, Pincode, Country */}
            <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  City <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='city'
                  value={formData.city}
                  onChange={handleChange}
                  placeholder='City'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.city ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.city && <p className='mt-1 text-xs text-red-500'>{errors.city}</p>}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  State <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='state'
                  value={formData.state}
                  onChange={handleChange}
                  placeholder='State'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.state ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.state && <p className='mt-1 text-xs text-red-500'>{errors.state}</p>}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Pincode <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='pincode'
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder='6-digit pincode'
                  maxLength='6'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.pincode ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.pincode && <p className='mt-1 text-xs text-red-500'>{errors.pincode}</p>}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Country
                </label>
                <input
                  type='text'
                  name='country'
                  value={formData.country}
                  onChange={handleChange}
                  placeholder='Country'
                  disabled={isSubmitting}
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Business Details Card */}
        <Card>
          <div className='p-3'>
            <h2 className='text-lg font-semibold text-gray-900 mb-4'>Business Details</h2>
            
            {/* Row 1: GST Number and PAN Number */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  GST Number <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='gstNumber'
                  value={formData.gstNumber}
                  onChange={handleChange}
                  placeholder='27ABCDE1234F1Z5'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.gstNumber ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.gstNumber && <p className='mt-1 text-xs text-red-500'>{errors.gstNumber}</p>}
              </div>
              
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  PAN Number <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='panNumber'
                  value={formData.panNumber}
                  onChange={handleChange}
                  placeholder='ABCDE1234F'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.panNumber ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.panNumber && <p className='mt-1 text-xs text-red-500'>{errors.panNumber}</p>}
              </div>
            </div>
          </div>
        </Card>

        {/* Banking Details Card */}
        <Card>
          <div className='p-3'>
            <h2 className='text-lg font-semibold text-gray-900 mb-4'>Banking Details</h2>
            
            {/* Row 1: Bank Name & Branch and Account Number */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Bank Name & Branch <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='bankNameBranch'
                  value={formData.bankNameBranch}
                  onChange={handleChange}
                  placeholder='HDFC Bank - Pimpri Branch'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.bankNameBranch ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.bankNameBranch && <p className='mt-1 text-xs text-red-500'>{errors.bankNameBranch}</p>}
              </div>
              
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Account Number <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='accountNumber'
                  value={formData.accountNumber}
                  onChange={handleChange}
                  placeholder='Enter account number'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.accountNumber ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.accountNumber && <p className='mt-1 text-xs text-red-500'>{errors.accountNumber}</p>}
              </div>
            </div>

            {/* Row 2: IFSC Code */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  IFSC Code <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='ifscCode'
                  value={formData.ifscCode}
                  onChange={handleChange}
                  placeholder='HDFC0007899'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.ifscCode ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.ifscCode && <p className='mt-1 text-xs text-red-500'>{errors.ifscCode}</p>}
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
                {isEditMode ? 'Update Supplier' : 'Add Supplier'}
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
        supplierName={formData.supplierName || 'this supplier'}
        isDeleting={isDeleting}
      />
    </div>
  )
}

export default Add_Edit

import React, { useState, useEffect } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { PlusIcon, StarIcon, XIcon, SaveIcon, DusterbeenIcon } from '../../../assets/SvgIcons/SvgIcons'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Card from '../DeliveryPartners/components/Card'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { toast } from 'sonner'
import ConfirmationModal from './componenets/ConfirmationMoadle'
import { getApiError } from '../../../lib/error'

const Add_Edit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  // Check if we're in edit mode from navigation state or URL param
  const isEditMode = location.state?.isEditMode || !!id;
  const supplierData = location.state?.supplierData || {};

  // Loading state for submit button only
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    // Basic Information
    supplierName: '',
    contactPerson: '',
    phoneNumber: '', // Store only the 10-digit number without +91
    email: '',
    address: '',
    category: '',
    initialRating: '4.0',
    
    // Business Details
    gstNumber: '',
    panNumber: '',
    
    // Banking Details
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    paymentTerms: '',
  });

  // Load data if in edit mode
  useEffect(() => {
    if (isEditMode && supplierData) {
      // Remove +91 prefix if it exists in the phone number
      const phoneNumber = supplierData.phoneNumber?.replace('+91', '').trim() || '';
      
      setFormData({
        supplierName: supplierData.supplierName || '',
        contactPerson: supplierData.contactPerson || '',
        phoneNumber: phoneNumber,
        email: supplierData.email || '',
        address: supplierData.address || '',
        category: supplierData.category || '',
        initialRating: supplierData.initialRating || '4.0',
        gstNumber: supplierData.gstNumber || '',
        panNumber: supplierData.panNumber || '',
        bankName: supplierData.bankName || '',
        accountNumber: supplierData.accountNumber || '',
        ifscCode: supplierData.ifscCode || '',
        paymentTerms: supplierData.paymentTerms || '',
      });
    }
  }, [isEditMode, supplierData]);

  const [errors, setErrors] = useState({});

  // Categories options
  const categories = [
    'Fruits & Vegetables',
    'Dairy Products',
    'Grains & Cereals',
    'Spices & Condiments',
    'Beverages',
    'Organic Products',
    'Meat & Poultry',
    'Seafood',
    'Bakery Items',
    'Frozen Foods',
    'Snacks & Packaged Foods',
    'Oils & Ghee',
    'Confectionery',
    'Health Supplements',
    'Baby Products',
    'Household Items',
    'Pet Products',
    'Personal Care',
    'Cleaning Products',
    'Disposables'
  ];

  // Payment terms options
  const paymentTermsOptions = [
    'Net 7',
    'Net 15', 
    'Net 30',
    'Net 45',
    'Net 60',
    'Due on Receipt',
    '2/10 Net 30'
  ];

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // For phone number, only allow digits and limit to 10 characters
    if (name === 'phoneNumber') {
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length <= 10) {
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

    // Required fields validation
    if (!formData.supplierName.trim()) newErrors.supplierName = 'Supplier name is required';
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact person is required';
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (formData.phoneNumber.length !== 10) {
      newErrors.phoneNumber = 'Phone number must be 10 digits';
    }
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.gstNumber.trim()) newErrors.gstNumber = 'GST number is required';
    if (!formData.panNumber.trim()) newErrors.panNumber = 'PAN number is required';
    if (!formData.bankName.trim()) newErrors.bankName = 'Bank name is required';
    if (!formData.accountNumber.trim()) newErrors.accountNumber = 'Account number is required';
    if (!formData.ifscCode.trim()) newErrors.ifscCode = 'IFSC code is required';
    if (!formData.paymentTerms) newErrors.paymentTerms = 'Payment terms are required';

    // Rating validation (if provided)
    if (formData.initialRating) {
      const rating = parseFloat(formData.initialRating);
      if (isNaN(rating) || rating < 0 || rating > 5) {
        newErrors.initialRating = 'Rating must be between 0 and 5';
      }
    }

    // Email validation
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    // GST validation
    if (formData.gstNumber && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/.test(formData.gstNumber)) {
      newErrors.gstNumber = 'Invalid GST format';
    }

    // PAN validation
    if (formData.panNumber && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNumber)) {
      newErrors.panNumber = 'Invalid PAN format';
    }

    // IFSC validation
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

    // Set loading state only on button
    setIsSubmitting(true);

    try {
      // Combine +91 with phone number for API submission
      const fullPhoneNumber = `+91 ${formData.phoneNumber}`;
      const submissionData = {
        ...formData,
        phoneNumber: fullPhoneNumber
      };
      
      console.log('Submitting data:', submissionData); // For debugging
      
      // Simulate API call with delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show success toast
      toast.success(isEditMode ? 'Supplier updated successfully' : 'Supplier added successfully');
      
      // Navigate back to suppliers list
      setTimeout(() => {
        navigate('/dashboard/suppliers');
      }, 1000);
      
    } catch (error) {
      toast.error(getApiError(error, 'Something went wrong. Please try again.'));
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
      
      // Show success toast
      toast.success('Supplier deleted successfully');
      
      // Close modal
      setIsDeleteModalOpen(false);
      
      // Navigate back to suppliers list after a short delay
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
            
            {/* Row 1: Supplier Name and Contact Person */}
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
                  Contact Person <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='contactPerson'
                  value={formData.contactPerson}
                  onChange={handleChange}
                  placeholder='Enter contact person name'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.contactPerson ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.contactPerson && <p className='mt-1 text-xs text-red-500'>{errors.contactPerson}</p>}
              </div>
            </div>

            {/* Row 2: Phone Number with +91 prefix and Email */}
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
                    name='phoneNumber'
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder='XXXXXXXXXX'
                    maxLength='10'
                    disabled={isSubmitting}
                    className={`w-full px-3 py-2 border ${errors.phoneNumber ? 'border-red-500' : 'border-gray-300'} rounded-r-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                  />
                </div>
                {errors.phoneNumber && <p className='mt-1 text-xs text-red-500'>{errors.phoneNumber}</p>}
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

            {/* Row 4: Category and Initial Rating */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Category <span className='text-red-500'>*</span>
                </label>
                <select
                  name='category'
                  value={formData.category}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.category ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                >
                  <option value=''>Select Category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {errors.category && <p className='mt-1 text-xs text-red-500'>{errors.category}</p>}
              </div>
              
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Initial Rating
                </label>
                <input
                  type='number'
                  name='initialRating'
                  value={formData.initialRating}
                  onChange={handleChange}
                  placeholder='4.0'
                  min='0'
                  max='5'
                  step='0.1'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.initialRating ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.initialRating && <p className='mt-1 text-xs text-red-500'>{errors.initialRating}</p>}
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
                  placeholder='29ABCDE1234F1Z5'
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
            
            {/* Row 1: Bank Name and Account Number */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Bank Name <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  name='bankName'
                  value={formData.bankName}
                  onChange={handleChange}
                  placeholder='Enter bank name'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.bankName ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.bankName && <p className='mt-1 text-xs text-red-500'>{errors.bankName}</p>}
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

            {/* Row 2: IFSC Code and Payment Terms */}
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
                  placeholder='Enter IFSC code'
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.ifscCode ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                />
                {errors.ifscCode && <p className='mt-1 text-xs text-red-500'>{errors.ifscCode}</p>}
              </div>
              
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Payment Terms <span className='text-red-500'>*</span>
                </label>
                <select
                  name='paymentTerms'
                  value={formData.paymentTerms}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`w-full px-3 py-2 border ${errors.paymentTerms ? 'border-red-500' : 'border-gray-300'} ${isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                >
                  <option value=''>Select Payment Terms</option>
                  {paymentTermsOptions.map(term => (
                    <option key={term} value={term}>{term}</option>
                  ))}
                </select>
                {errors.paymentTerms && <p className='mt-1 text-xs text-red-500'>{errors.paymentTerms}</p>}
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
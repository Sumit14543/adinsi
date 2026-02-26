import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { BlockIcon, SaveIcon, UserIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import Card from '../DeliveryPartners/components/Card'

const CustomerEdit = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const customerData = location.state?.customerData;

  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    pincode: '',
    landmark: ''
  });

  // Error state for validation
  const [errors, setErrors] = useState({});

  // Load customer data when component mounts
  useEffect(() => {
    if (customerData) {
      // Split full name into first and last name
      const nameParts = customerData.fullName?.split(' ') || ['', ''];
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';

      setFormData({
        firstName: firstName,
        lastName: lastName,
        phoneNumber: customerData.phoneNumber?.replace(/\D/g, '') || '',
        email: customerData.email || '',
        address1: customerData.address1 || '',
        address2: customerData.address2 || '',
        city: customerData.city || '',
        state: customerData.state || '',
        pincode: customerData.pincode || '',
        landmark: customerData.landmark || ''
      });
    }
  }, [customerData]);

  const handleBlock = () => {
    toast.success("Customer blocked successfully");
    // You can add API call here
  };

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Function to determine input background color
  const getInputBgColor = (fieldName) => {
    return formData[fieldName] ? 'bg-gray-100' : 'bg-white';
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Required fields validation
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNumber.replace(/\D/g, ''))) {
      newErrors.phoneNumber = 'Invalid phone number';
    }
    if (!formData.address1.trim()) newErrors.address1 = 'Address line 1 is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Invalid pincode';
    }

    // Email validation (if provided)
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle save
  const handleSave = () => {
    if (validateForm()) {
      // Log form data to console
      console.log('=== Customer Edit Form Data ===');
      console.log('Form Data:', formData);
      console.log('Personal Information:', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber: formData.phoneNumber,
        email: formData.email
      });
      console.log('Address Information:', {
        address1: formData.address1,
        address2: formData.address2,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        landmark: formData.landmark
      });
      console.log('==============================');

      toast.success('Customer information saved successfully!');

      // Navigate back to details page after save
      setTimeout(() => {
        navigate('/dashboard/customers-details', {
          state: {
            customerData: {
              ...customerData,
              fullName: `${formData.firstName} ${formData.lastName}`,
              email: formData.email,
              phoneNumber: formData.phoneNumber,
              address1: formData.address1,
              address2: formData.address2,
              city: formData.city,
              state: formData.state,
              pincode: formData.pincode,
              landmark: formData.landmark
            }
          }
        });
      }, 1500);
    } else {
      toast.error('Please fill in all required fields correctly');
    }
  };

  // Handle cancel
  const handleCancel = () => {
    if (customerData) {
      // Reset to original data
      const nameParts = customerData.fullName?.split(' ') || ['', ''];
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';

      setFormData({
        firstName: firstName,
        lastName: lastName,
        phoneNumber: customerData.phoneNumber?.replace(/\D/g, '') || '',
        email: customerData.email || '',
        address1: customerData.address1 || '',
        address2: customerData.address2 || '',
        city: customerData.city || '',
        state: customerData.state || '',
        pincode: customerData.pincode || '',
        landmark: customerData.landmark || ''
      });
    } else {
      // Clear all fields
      setFormData({
        firstName: '',
        lastName: '',
        phoneNumber: '',
        email: '',
        address1: '',
        address2: '',
        city: '',
        state: '',
        pincode: '',
        landmark: ''
      });
    }
    setErrors({});
    toast.info('Changes discarded');
  };

  // Handle go back
  const handleGoBack = () => {
    navigate(-1); // Go back to previous page
  };

  return (
    <div className='w-full h-full px-5 py-3 pb-30 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-background-color'>
      {/* Header  */}
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-3'>
          <BackButton onClick={handleGoBack} />
          <div className='flex items-center gap-3'>
            <div className='bg-[#dbeafe] w-10 h-10 flex rounded-full justify-center items-center'>
              <UserIcon width={20} height={20} stroke={'#155DFC'} />
            </div>
            <Title title={'Edit Customer'} />
            <div className='bg-[#DCFCE7] px-3 py-1 rounded-full'>
              <p className='font-normal text-xs text-[#008236] leading-4'>
                {customerData?.status === 'active' ? 'Active' : 'Inactive'}
              </p>
            </div>
            <span className='font-normal text-sm text-[#6A7282] leading-5'>
              Update customer information for {customerData?.fullName || 'Customer'}
            </span>
          </div>
        </div>
        <div className='inline-flex gap-3'>
          <HeaderButton
            onClick={handleBlock}
            icon={<BlockIcon />}
            title={ true ? 'Block' :'Unblock'}
            titleClass={'text-[#E7000B]'}
            hoverClass={'hover:bg-gray-100'}
            className={'bg-[white] border border-[#FFC9C9] rounded-xl'}
          />
        </div>
      </div>

      {/* Personal information */}
      <Card title={'Personal Information'}>
        <div className='grid grid-cols-2 gap-6 p-6'>
          {/* First Name */}
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-gray-700'>
              First Name <span className='text-red-500'>*</span>
            </label>
            <input
              type='text'
              name='firstName'
              value={formData.firstName}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border ${errors.firstName ? 'border-red-500' : 'border-gray-200'} ${getInputBgColor('firstName')} rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-colors`}
              placeholder='Enter first name'
            />
            {errors.firstName && (
              <span className='text-xs text-red-500'>{errors.firstName}</span>
            )}
          </div>

          {/* Last Name */}
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-gray-700'>
              Last Name <span className='text-red-500'>*</span>
            </label>
            <input
              type='text'
              name='lastName'
              value={formData.lastName}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border ${errors.lastName ? 'border-red-500' : 'border-gray-200'} ${getInputBgColor('lastName')} rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-colors`}
              placeholder='Enter last name'
            />
            {errors.lastName && (
              <span className='text-xs text-red-500'>{errors.lastName}</span>
            )}
          </div>

          {/* Phone Number */}
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-gray-700'>
              Phone Number <span className='text-red-500'>*</span>
            </label>
            <input
              type='tel'
              name='phoneNumber'
              value={formData.phoneNumber}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border ${errors.phoneNumber ? 'border-red-500' : 'border-gray-200'} ${getInputBgColor('phoneNumber')} rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-colors`}
              placeholder='Enter 10-digit phone number'
              maxLength="10"
            />
            {errors.phoneNumber && (
              <span className='text-xs text-red-500'>{errors.phoneNumber}</span>
            )}
          </div>

          {/* Email */}
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-gray-700'>
              Email Address
            </label>
            <input
              type='email'
              name='email'
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-200'} ${getInputBgColor('email')} rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-colors`}
              placeholder='Enter email address'
            />
            {errors.email && (
              <span className='text-xs text-red-500'>{errors.email}</span>
            )}
          </div>
        </div>
      </Card>

      {/* Address Information */}
      <Card title={'Address Information'}>
        <div className='grid grid-cols-2 gap-6 p-6'>
          {/* Address Line 1 */}
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-gray-700'>
              Address Line 1 <span className='text-red-500'>*</span>
            </label>
            <input
              type='text'
              name='address1'
              value={formData.address1}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border ${errors.address1 ? 'border-red-500' : 'border-gray-200'} ${getInputBgColor('address1')} rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-colors`}
              placeholder='Enter address line 1'
            />
            {errors.address1 && (
              <span className='text-xs text-red-500'>{errors.address1}</span>
            )}
          </div>

          {/* Address Line 2 */}
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-gray-700'>
              Address Line 2
            </label>
            <input
              type='text'
              name='address2'
              value={formData.address2}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border border-gray-200 ${getInputBgColor('address2')} rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-colors`}
              placeholder='Enter address line 2 (optional)'
            />
          </div>

          {/* City */}
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-gray-700'>
              City <span className='text-red-500'>*</span>
            </label>
            <input
              type='text'
              name='city'
              value={formData.city}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border ${errors.city ? 'border-red-500' : 'border-gray-200'} ${getInputBgColor('city')} rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-colors`}
              placeholder='Enter city'
            />
            {errors.city && (
              <span className='text-xs text-red-500'>{errors.city}</span>
            )}
          </div>

          {/* State */}
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-gray-700'>
              State <span className='text-red-500'>*</span>
            </label>
            <input
              type='text'
              name='state'
              value={formData.state}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border ${errors.state ? 'border-red-500' : 'border-gray-200'} ${getInputBgColor('state')} rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-colors`}
              placeholder='Enter state'
            />
            {errors.state && (
              <span className='text-xs text-red-500'>{errors.state}</span>
            )}
          </div>

          {/* Pincode */}
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-gray-700'>
              Pincode <span className='text-red-500'>*</span>
            </label>
            <input
              type='text'
              name='pincode'
              value={formData.pincode}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border ${errors.pincode ? 'border-red-500' : 'border-gray-200'} ${getInputBgColor('pincode')} rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-colors`}
              placeholder='Enter 6-digit pincode'
              maxLength="6"
            />
            {errors.pincode && (
              <span className='text-xs text-red-500'>{errors.pincode}</span>
            )}
          </div>

          {/* Landmark */}
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-gray-700'>
              Landmark
            </label>
            <input
              type='text'
              name='landmark'
              value={formData.landmark}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border border-gray-200 ${getInputBgColor('landmark')} rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-colors`}
              placeholder='Enter landmark (optional)'
            />
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className='flex gap-3 justify-end'>
        <HeaderButton
          onClick={handleCancel}
          icon={<SaveIcon />}
          title={'Cancel'}
          titleClass={'text-dark'}
          hoverClass={'hover:bg-gray-100'}
          className={'bg-white border border-bordrColor px-20 rounded-xl'}
        />
        <HeaderButton
          onClick={handleSave}
          icon={<SaveIcon />}
          title={'Save Changes'}
          titleClass={'text-white'}
          hoverClass={'hover:bg-green-700'}
          className={'bg-[#00A63E] px-20 rounded-xl'}
        />
      </div>
    </div>
  )
}

export default CustomerEdit
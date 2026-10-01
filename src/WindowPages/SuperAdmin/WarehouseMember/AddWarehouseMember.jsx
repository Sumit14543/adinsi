import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { CreateL1User } from '../../../lib/CS_Api';

const AddWarehouseMember = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    first_name: '',
    last_name: '',
    mobile: '',
    email: '',
    user_type: 'OPERATIONS_MANAGER'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const userTypes = [
    { value: 'OPERATIONS_MANAGER', label: 'Central Hub Manager' },
    { value: 'INVENTORY_MANAGER', label: 'CH-Inventory Manager' },
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.first_name.trim()) {
      newErrors.first_name = 'First name is required';
    }

    if (!formData.last_name.trim()) {
      newErrors.last_name = 'Last name is required';
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (formData.mobile.length < 10) {
      newErrors.mobile = 'Mobile number must be at least 10 digits';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const payload = {
        username: formData.username,
        password: formData.password,
        first_name: formData.first_name,
        last_name: formData.last_name,
        mobile: formData.mobile,
        email: formData.email,
        user_type: formData.user_type
      };

      await CreateL1User(payload);

      toast.success('Warehouse member added successfully!');
      navigate('/dashboard/warehouse-member');
    } catch (error) {
      console.error('Full error response:', error.response);
      let errorMsg = 'Failed to add member. Please try again.';
      
      if (error.response?.data) {
        const data = error.response.data;
        console.log('Error data:', data);
        
        // Check for field-specific validation errors (e.g., {"email": ["Email already exists."]})
        if (typeof data === 'object' && !data.message && !data.detail) {
          const fieldErrors = Object.entries(data)
            .filter(([_, messages]) => Array.isArray(messages) && messages.length > 0)
            .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
            .join('; ');
          
          if (fieldErrors) {
            errorMsg = fieldErrors;
          }
        } else if (data.message) {
          errorMsg = data.message;
        } else if (data.detail) {
          errorMsg = data.detail;
        } else if (data.non_field_errors) {
          errorMsg = Array.isArray(data.non_field_errors) ? data.non_field_errors.join(', ') : data.non_field_errors;
        }
      }
      
      toast.error(errorMsg);
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/dashboard/warehouse-member');
  };

  return (
    <div className='flex flex-col w-full px-4 py-2 pb-30 bg-gray-100'>

      {/* Header */}
      <div>
        <div className='inline-flex w-full mb-4 flex-row justify-between items-center h-16'>
          <div className='flex flex-row justify-center items-center gap-5'>
            <BackButton fallbackPath="/dashboard/warehouse-member" />
            <Title title={'Add Warehouse Member'} des={'Create a new warehouse member account'} />
          </div>
          <div className='flex gap-3'>
            <HeaderButton
              title={'Cancel'}
              onClick={handleCancel}
              disabled={isSubmitting}
              className={'bg-white border border-bordrColor rounded-lg'}
              titleClass={'text-dark'}
              hoverClass={'hover:bg-gray-200'}
            />
            <HeaderButton
              title={isSubmitting ? 'Adding...' : 'Add Member'}
              onClick={handleSubmit}
              className={'bg-green border border-bordrColor rounded-lg'}
              disabled={isSubmitting}
            />
          </div>
        </div>
      </div>

      <div className="w-full bg-white rounded-2xl border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Username Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Username <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter username"
              disabled={isSubmitting}
              className={`w-full px-4 py-2.5 border ${errors.username ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
            {errors.username && (
              <p className="text-sm text-red-500 mt-1">{errors.username}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password (min 6 characters)"
              disabled={isSubmitting}
              className={`w-full px-4 py-2.5 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">{errors.password}</p>
            )}
          </div>

          {/* Name Fields Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* First Name Field */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                placeholder="Enter first name"
                disabled={isSubmitting}
                className={`w-full px-4 py-2.5 border ${errors.first_name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
              {errors.first_name && (
                <p className="text-sm text-red-500 mt-1">{errors.first_name}</p>
              )}
            </div>

            {/* Last Name Field */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                placeholder="Enter last name"
                disabled={isSubmitting}
                className={`w-full px-4 py-2.5 border ${errors.last_name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
              {errors.last_name && (
                <p className="text-sm text-red-500 mt-1">{errors.last_name}</p>
              )}
            </div>
          </div>

          {/* Mobile & Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mobile Field */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Mobile <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter mobile number"
                disabled={isSubmitting}
                className={`w-full px-4 py-2.5 border ${errors.mobile ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
              {errors.mobile && (
                <p className="text-sm text-red-500 mt-1">{errors.mobile}</p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                disabled={isSubmitting}
                className={`w-full px-4 py-2.5 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          {/* User Type Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Role <span className="text-red-500">*</span>
            </label>
            <select
              name="user_type"
              value={formData.user_type}
              onChange={handleChange}
              disabled={isSubmitting}
              className={`w-full appearance-none px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all bg-white ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            >
              {userTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddWarehouseMember;
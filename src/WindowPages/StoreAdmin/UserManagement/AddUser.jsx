import React, { useState, useEffect } from 'react'
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { toast } from 'sonner';
import { CsUserReg } from '../../../lib/CS_Api';

const AddUser = ({ isOpen, onClose, user = null, mode = 'add', onUserCreated }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  // Map role text to user_type code
  const getRoleCode = (role) => {
    switch (role) {
      case 'sub admin':
        return 'AD';
      case 'inventory manager':
        return 'IM';
      default:
        return '';
    }
  };

  // Validate email format
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validate mobile number (10 digits, numeric only)
  const isValidMobile = (mobile) => {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(mobile);
  };

  // Restrict input to numbers only
  const handleNumericInput = (e) => {
    const charCode = e.which ? e.which : e.keyCode;
    if (charCode < 48 || charCode > 57) {
      e.preventDefault();
    }
  };

  // Load user data when in edit mode
  useEffect(() => {
    if (user && mode === 'edit') {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        role: user.role || ''
      });
    } else {
      // Reset form when in add mode or when modal closes
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        role: ''
      });
    }
    // Reset loading state when modal opens/closes
    setIsLoading(false);
  }, [user, mode, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.role || !formData.email) {
      toast.error('Please fill all required fields');
      return;
    }

    // Validate email format
    if (!isValidEmail(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    // Validate mobile number (10 digits)
    if (!isValidMobile(formData.phone)) {
      toast.error('Mobile number must be exactly 10 digits');
      return;
    }

    // Set loading state
    setIsLoading(true);

    try {
      // Map role to user_type code
      const userType = getRoleCode(formData.role);
      if (!userType) {
        toast.error('Invalid role selected');
        setIsLoading(false);
        return;
      }
      console.log("data", formData, userType);

      // Call the actual API
      const response = await CsUserReg(
        formData.firstName,
        formData.lastName,
        formData.email,
        formData.phone,
        userType
      );

      // If API call is successful
      if (response?.status === 200 || response?.status === 201) {
        toast.success(mode === 'edit' ? 'User updated successfully' : 'User created successfully');
        // Optionally trigger a refresh of the user list
        if (onUserCreated) onUserCreated();
        onClose();
      } else {
        throw new Error(response?.data?.message || 'Failed to create user');
      }
    } catch (error) {
      console.error('Error creating/updating user:', error);
      toast.error(error?.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const footer = (
    <div className="flex justify-end gap-3">
      <button
        type="button"
        onClick={onClose}
        disabled={isLoading}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
      >
        Cancel
      </button>
      <button
        type="submit"
        form="userForm"
        disabled={isLoading}
        className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 min-w-[120px] flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {mode === 'edit' ? 'Updating...' : 'Adding...'}
          </>
        ) : (
          mode === 'edit' ? 'Update User' : 'Create User'
        )}
      </button>
    </div>
  );

  const dialogTitle = mode === 'edit' ? 'Edit User' : 'Add New User';
  const dialogDescription = mode === 'edit'
    ? 'Update user account details, roles and permissions'
    : 'Create a new admin user account with roles and permissions';

  return (
    <Dialog
      isOpen={isOpen}
      onClose={isLoading ? undefined : onClose}
      title={dialogTitle}
      size="md"
      footer={footer}
    >
      <form id="userForm" onSubmit={handleSubmit} className="space-y-4">
        <p className="text-sm text-gray-600 mb-4">
          {dialogDescription}
        </p>

        {/* First Name and Last Name - Same Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter first name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200"
              required
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Enter last name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200"
              required
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Mobile and Role - Same Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onKeyPress={handleNumericInput}
              placeholder="9876543210"
              maxLength="10"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200"
              required
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role <span className="text-red-500">*</span>
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200"
              required
              disabled={isLoading}
            >
              <option value="">Select Role</option>
              <option value="sub admin">Sub Admin</option>
              <option value="inventory manager">Inventory Manager</option>
            </select>
          </div>
        </div>

        {/* Email - Full Width */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="user@example.com"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200"
            required
            disabled={mode === 'edit' || isLoading}
          />
        </div>
      </form>
    </Dialog>
  );
};

export default AddUser;
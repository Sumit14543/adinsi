// components/DeliveryPartners/components/AddDeliveryPartner.jsx
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { CsUserReg, CSupdateUser } from '../../../../lib/dummyData';
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';

const AddDeliveryPartner = ({ isOpen, onClose, onSuccess, mode = 'add', partnerData = null }) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    mobile: '',
    email: '',
    user_type: 'DM'
  });
  const [isLoading, setIsLoading] = useState(false);

  // Reset form or populate when dialog opens
  useEffect(() => {
    if (isOpen) {
      if (mode === 'edit' && partnerData) {
        // Populate form with existing data for edit mode
        setFormData({
          first_name: partnerData.first_name || '',
          last_name: partnerData.last_name || '',
          mobile: partnerData.mobile || '',
          email: partnerData.email || '',
          user_type: partnerData.user_type || 'DM'
        });
      } else {
        // Reset form for add mode
        setFormData({
          first_name: '',
          last_name: '',
          mobile: '',
          email: '',
          user_type: 'DM'
        });
      }
      setIsLoading(false);
    }
  }, [isOpen, mode, partnerData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNumericInput = (e) => {
    const charCode = e.which ? e.which : e.keyCode;
    if (charCode < 48 || charCode > 57) e.preventDefault();
  };

  // Validations
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidMobile = (mobile) => {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(mobile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.first_name || !formData.last_name || !formData.mobile || !formData.email) {
      toast.error('Please fill all required fields');
      return;
    }

    // Validate email
    if (!isValidEmail(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    // Validate mobile number (10 digits)
    if (!isValidMobile(formData.mobile)) {
      toast.error('Mobile number must be exactly 10 digits');
      return;
    }

    setIsLoading(true);
    
    try {
      let response;
      
      if (mode === 'edit') {
        // Update existing user
        response = await CSupdateUser({
          id: partnerData.id,
          first_name: formData.first_name,
          last_name: formData.last_name,
          user_type: formData.user_type,
          // Don't send mobile and email if they shouldn't be updated
          // If you need to update them, add them to the payload
        });
        
        if (response?.status === 200) {
          toast.success('Delivery partner updated successfully!');
          
          // Call onSuccess callback if provided
          if (onSuccess) {
            onSuccess();
          }
          
          // Close the dialog
          onClose();
          
          
        } else {
          throw new Error(response?.data?.message || 'Failed to update delivery partner');
        }
      } else {
        // Create new user
        response = await CsUserReg(
          formData.first_name,
          formData.last_name,
          formData.email,
          formData.mobile,
          formData.user_type
        );
        
        if (response?.status === 200 || response?.status === 201) {
          toast.success('Delivery partner added successfully!');
          
          // Call onSuccess callback if provided
          if (onSuccess) {
            onSuccess();
          }
          
          // Close the dialog
          onClose();
          
          // Refresh the page after a short delay
          // Refresh the page after a short delay
          setTimeout(() => {
            window.location.reload();
          }, 100);
         
        } else {
          throw new Error(response?.data?.message || 'Failed to add delivery partner');
        }
      }
    } catch (error) {
      console.error('Error:', error);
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
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Cancel
      </button>
      <button
        type="submit"
        form="addDeliveryPartnerForm"
        disabled={isLoading}
        className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px] flex items-center justify-center"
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
          mode === 'edit' ? 'Update Partner' : 'Add Partner'
        )}
      </button>
    </div>
  );

  const dialogTitle = mode === 'edit' ? 'Edit Delivery Partner' : 'Add Delivery Partner';
  const dialogDescription = mode === 'edit'
    ? 'Update delivery partner account details'
    : 'Create a new delivery partner account with necessary details';

  return (
    <Dialog
      isOpen={isOpen}
      onClose={isLoading ? undefined : onClose}
      title={dialogTitle}
      size="md"
      footer={footer}
    >
      <form id="addDeliveryPartnerForm" onSubmit={handleSubmit} className="space-y-4">
        <p className="text-sm text-gray-600 mb-2">{dialogDescription}</p>

        {/* First Name & Last Name */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              placeholder="Enter first name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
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
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              placeholder="Enter last name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Mobile Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Mobile Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            onKeyPress={handleNumericInput}
            placeholder="9876543210"
            maxLength="10"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
            required
            disabled={mode === 'edit' || isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">
            {mode === 'edit' ? 'Mobile number cannot be edited' : 'Enter 10-digit mobile number'}
          </p>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="partner@example.com"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
            required
            disabled={mode === 'edit' || isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">
            {mode === 'edit' ? 'Email cannot be edited' : ''}
          </p>
        </div>

        {/* User Type - Dropdown with only Delivery Partner option */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            User Type <span className="text-red-500">*</span>
          </label>
          <select
            name="user_type"
            value={formData.user_type}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
            required
            disabled={isLoading}
          >
            <option value="DM">Delivery Partner</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">User type is set to Delivery Partner by default</p>
        </div>

        {/* Info Note */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs text-blue-700">
            <span className="font-semibold">Note:</span> 
            {mode === 'edit' 
              ? ' Updating partner details will reflect immediately in the system.'
              : ' The delivery partner will receive a welcome email with login credentials. They can access the delivery partner portal after account activation.'}
          </p>
        </div>
      </form>
    </Dialog>
  );
};

export default AddDeliveryPartner;
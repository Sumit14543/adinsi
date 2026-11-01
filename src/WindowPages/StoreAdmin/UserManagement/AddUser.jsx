import React, { useState, useEffect } from 'react';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import { toast } from 'sonner';
import { CsUserReg, CSupdateUser } from '../../../lib/dummyData';

const AddUser = ({ isOpen, onClose, user = null, mode = 'add', onUserCreated }) => {
  const [formData, setFormData] = useState({
    id: null,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'Store Admin',
    department: '',
    location: '',
    joinDate: new Date().toISOString().slice(0, 10),
  });
  const [isLoading, setIsLoading] = useState(false);

  // Map role text (dropdown) to user_type code (API)
  const getRoleCode = (role) => {
    const r = (role || '').toLowerCase();
    if (r.includes('admin')) {
      return 'SA';
    }
    return 'IM';
  };

  // Map user_type code (API) to role text (dropdown)
  const getRoleText = (userType) => {
    const u = String(userType || '').toUpperCase();
    if (u === 'SA' || u === 'STORE_ADMIN' || u.includes('ADMIN')) {
      return 'Store Admin';
    }
    return 'Store Inventory Manager';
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

  const handleNumericInput = (e) => {
    const charCode = e.which ? e.which : e.keyCode;
    if (charCode < 48 || charCode > 57) e.preventDefault();
  };

  // Populate form when editing or reset for add mode
  useEffect(() => {
    if (user && mode === 'edit') {
      setFormData({
        id: user.id || null,
        firstName: user.first_name || user.firstName || '',
        lastName: user.last_name || user.lastName || '',
        email: user.email || '',
        phone: user.mobile || user.phone || '',
        role: getRoleText(user.user_type || user.role),
        department: user.department || '',
        location: user.location || user.address || '',
        joinDate: user.joinDate || user.join_date || (user.created_at ? user.created_at.slice(0, 10) : new Date().toISOString().slice(0, 10)),
      });
    } else {
      // Reset for add mode
      setFormData({
        id: null,
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        role: 'Store Admin',
        department: '',
        location: '',
        joinDate: new Date().toISOString().slice(0, 10),
      });
    }
    setIsLoading(false);
  }, [user, mode, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Function to reload the page
  const reloadPage = () => {
    window.location.reload();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (mode === 'add') {
      // --- Create new user ---
      if (!formData.firstName || !formData.lastName || !formData.phone || !formData.role || !formData.email) {
        toast.error('Please fill all required fields');
        return;
      }
      if (!isValidEmail(formData.email)) {
        toast.error('Please enter a valid email address');
        return;
      }
      if (!isValidMobile(formData.phone)) {
        toast.error('Mobile number must be exactly 10 digits');
        return;
      }

      const userType = getRoleCode(formData.role);
      if (!userType) {
        toast.error('Invalid role selected');
        return;
      }

      setIsLoading(true);
      try {
        const response = await CsUserReg(
          formData.firstName,
          formData.lastName,
          formData.email,
          formData.phone,
          userType,
          formData.department,
          formData.location,
          formData.joinDate,
          true
        );
        if (response?.status === 200 || response?.status === 201) {
          toast.success(`${formData.role} created successfully`);
          if (onUserCreated) onUserCreated();
          onClose();
          // Reload the page after a short delay to ensure toast is visible
          setTimeout(() => {
            reloadPage();
          }, 1500);
        } else {
          throw new Error(response?.data?.message || 'Failed to create user');
        }
      } catch (error) {
        console.error('Error creating user:', error);
        toast.error(error?.response?.data?.message || 'Something went wrong. Please try again.');
      } finally {
        setIsLoading(false);
      }
    } else {
      // --- Update existing user ---
      if (!formData.firstName || !formData.lastName || !formData.role) {
        toast.error('Please fill all required fields');
        return;
      }

      const userType = getRoleCode(formData.role);
      if (!userType) {
        toast.error('Invalid role selected');
        return;
      }

      setIsLoading(true);
      try {
        const response = await CSupdateUser({
          id: formData.id,
          first_name: formData.firstName,
          last_name: formData.lastName,
          user_type: userType,
          email: formData.email,
          mobile: formData.phone,
          department: formData.department,
          location: formData.location,
          join_date: formData.joinDate,
        });
        if (response?.status === 200) {
          toast.success('User updated successfully');
          if (onUserCreated) onUserCreated();
          onClose();
          // Reload the page after a short delay to ensure toast is visible
          setTimeout(() => {
            reloadPage();
          }, 1500);
        } else {
          throw new Error(response?.data?.message || 'Failed to update user');
        }
      } catch (error) {
        console.error('Error updating user:', error);
        toast.error(error?.response?.data?.message || 'Something went wrong. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const footer = (
    <div className="flex justify-end gap-3">
      <button
        type="button"
        onClick={onClose}
        disabled={isLoading}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        Cancel
      </button>
      <button
        type="submit"
        form="userForm"
        disabled={isLoading}
        className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px] flex items-center justify-center cursor-pointer shadow-xs"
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

  return (
    <Dialog
      isOpen={isOpen}
      onClose={isLoading ? undefined : onClose}
      title={dialogTitle}
      size="lg"
      footer={footer}
    >
      <form id="userForm" onSubmit={handleSubmit} className="space-y-4 font-inter">
        {/* First Name & Last Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="e.g. Rahul"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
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
              placeholder="e.g. Sharma"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              required
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Email & Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="user@example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm disabled:bg-gray-100"
              required
              disabled={mode === 'edit' || isLoading}
            />
          </div>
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
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm disabled:bg-gray-100"
              required
              disabled={mode === 'edit' || isLoading}
            />
          </div>
        </div>

        {/* Role & Department */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role <span className="text-red-500">*</span>
            </label>
            <CustomDropdown
              value={formData.role}
              onChange={(val) => {
                setFormData((prev) => ({ ...prev, role: val }));
              }}
              options={[
                { value: 'Store Admin', label: 'Store Admin' },
                { value: 'Store Inventory Manager', label: 'Store Inventory Manager' },
              ]}
              placeholder="Select Role"
              showCheckmark={true}
              disabled={isLoading}
              className="w-full"
              triggerClassName="w-full py-2 px-3 rounded-lg border border-gray-300 text-sm font-medium focus:border-green-500 bg-white"
              menuClassName="border-gray-200 shadow-xl rounded-xl z-50 py-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Department
            </label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="e.g. Inventory Management, Store Operations"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Location & Join Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location / Address
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Mumbai Central Store, Unit 4"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              disabled={isLoading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Join Date
            </label>
            <input
              type="date"
              name="joinDate"
              value={formData.joinDate}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              disabled={isLoading}
            />
          </div>
        </div>
      </form>
    </Dialog>
  );
};

export default AddUser;

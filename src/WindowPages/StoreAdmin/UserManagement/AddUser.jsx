import React, { useState, useEffect } from 'react'
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { toast } from 'sonner';

const AddUser = ({ isOpen, onClose, user = null, mode = 'add' }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    department: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  // Load user data when in edit mode
  useEffect(() => {
    if (user && mode === 'edit') {
      setFormData({
        fullName: user.fullName || user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        role: user.role || '',
        department: user.department || ''
      });
    } else {
      // Reset form when in add mode or when modal closes
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        role: '',
        department: ''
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
    
    // Set loading state
    setIsLoading(true);

    try {
      // Simulate API call with 3 second delay
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Handle form submission here
      if (mode === 'edit') {
        console.log('Updating User:', formData);
        toast.success('User updated successfully');
        // Add your update logic here
      } else {
        console.log('Creating New User:', formData);
        toast.success('New user created successfully');
        // Add your create logic here
      }
      
      // Close dialog after successful submission
      onClose();
    } catch (error) {
      console.error('Error:', error);
      toast.error('Something went wrong. Please try again.');
      setIsLoading(false); // Reset loading on error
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
      onClose={isLoading ? undefined : onClose} // Prevent closing while loading
      title={dialogTitle}
      size="md"
      footer={footer}
    >
      <form id="userForm" onSubmit={handleSubmit} className="space-y-4">
        <p className="text-sm text-gray-600 mb-4">
          {dialogDescription}
        </p>

        {/* Full Name and Email - Same Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200"
              required
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="user@grocery.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200"
              required
              disabled={mode === 'edit' || isLoading}
            />
          </div>
        </div>

        {/* Phone Number and Role - Same Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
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
              <option value="Manager">Manager</option>
              <option value="Admin">Admin</option>
              <option value="Inventory Manager">Inventory Manager</option>
              <option value="Delivery Boy">Delivery Boy</option>
            </select>
          </div>
        </div>

        {/* Department - Full Width */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Department
          </label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="e.g., Operations, Inventory, Customer Support"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200"
            disabled={isLoading}
          />
        </div>
      </form>
    </Dialog>
  );
};

export default AddUser;

// UsersRoles/components/AddUserModal.jsx
import React, { useState } from 'react';
import { EmailIcon, PhoneIcon, UserIcon, StoreIcon, TruckIcon, SuperAdminicon, SupportIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';

const AddUserModal = ({ isOpen, onClose, onUserAdded }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '+91 ',
    role: 'Super Admin'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const roles = [
    { value: 'Super Admin', label: 'Super Admin', icon: <SuperAdminicon width={18} height={18} stroke={'#6B21A8'} /> },
    { value: 'Executive', label: 'Executive', icon: <SupportIcon width={18} height={18} stroke={'#7E6F67'} /> },
    { value: 'Central Hub Inventory Manager', label: 'Central Hub Inventory Manager', icon: <StoreIcon width={18} height={18} stroke={'#1E40AF'} /> },
    { value: 'Warehouse Manager', label: 'Warehouse Manager', icon: <StoreIcon width={18} height={18} stroke={'#D97706'} /> }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phone.trim() || formData.phone === '+91 ') {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = 'Phone number must be 10 digits';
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
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handlePhoneChange = (e) => {
    let value = e.target.value;
    // Ensure phone starts with +91
    if (!value.startsWith('+91 ')) {
      value = '+91 ' + value.replace(/^\+91\s*/, '');
    }
    setFormData(prev => ({
      ...prev,
      phone: value
    }));
    if (errors.phone) {
      setErrors(prev => ({
        ...prev,
        phone: null
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Set submitting state to disable all fields and show loader
      setIsSubmitting(true);
      
      // Simulate API call with 2 second delay
      setTimeout(() => {
        // Generate initials from name
        const nameParts = formData.fullName.split(' ');
        const initials = nameParts.map(part => part[0]).join('').toUpperCase().substring(0, 2);
        
        // Create new user object
        const newUser = {
          id: Date.now(), // temporary ID
          initials: initials,
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          role: formData.role,
          assignedStore: '—',
          status: 'Active',
          lastActive: 'Just now'
        };

        // Here you would typically make an API call
        // If user is created with Executive role, sync to executives_list for Executive section
        if (formData.role === 'Executive') {
          try {
            const stored = JSON.parse(localStorage.getItem('executives_list') || 'null') || [];
            const newExec = {
              id: `EX-${Date.now().toString().slice(-4)}`,
              initials,
              name: formData.fullName,
              email: formData.email,
              phone: formData.phone,
              status: 'Active',
              assignedStore: 'Koramangala Store',
              joinedDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
              callOrders: [],
              totalCallsToday: 0,
              totalCalls: 0
            };
            localStorage.setItem('executives_list', JSON.stringify([newExec, ...stored]));
          } catch (e) {}
        }

        // Show success toast
        toast.success(`User ${formData.fullName} added successfully!`, {
          duration: 3000,
        });
        
        // Call the callback if provided
        if (onUserAdded) {
          onUserAdded(newUser);
        }
        
        // Reset form
        setFormData({
          fullName: '',
          email: '',
          phone: '+91 ',
          role: 'Super Admin'
        });
        
        // Reset submitting state
        setIsSubmitting(false);
        
        // Close modal
        onClose();
      }, 2000); // 2 second delay
    }
  };

  const getRoleColor = (roleValue) => {
    switch(roleValue) {
      case 'Super Admin':
        return 'bg-[#E9D5FF] text-[#6B21A8]';
      case 'Executive':
        return 'bg-[#F3F4F6] text-[#1F2937]';
      case 'Central Hub Inventory Manager':
        return 'bg-[#DBEAFE] text-[#1E40AF]';
      case 'Warehouse Manager':
        return 'bg-[#FEF3C7] text-[#D97706]';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const footer = (
    <div className="flex justify-end gap-3">
      <button
        type="button"
        onClick={onClose}
        disabled={isSubmitting}
        className={`px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium transition-colors ${
          isSubmitting 
            ? 'opacity-50 cursor-not-allowed bg-gray-100' 
            : 'hover:bg-gray-50'
        }`}
      >
        Cancel
      </button>
      <button
        type="submit"
        form="addUserForm"
        disabled={isSubmitting}
        className={`px-6 py-2.5 bg-[#00A63E] text-white rounded-lg font-medium transition-colors flex items-center gap-2 ${
          isSubmitting 
            ? 'opacity-70 cursor-not-allowed' 
            : 'hover:bg-green-700'
        }`}
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Adding...</span>
          </>
        ) : (
          'Add User'
        )}
      </button>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={isSubmitting ? null : onClose} // Prevent closing while submitting
      title="Add New User"
      size="md"
      footer={footer}
    >
      <form id="addUserForm" onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name Field */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Full Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <UserIcon width={18} height={18} stroke="#9CA3AF" />
            </div>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
              disabled={isSubmitting}
              className={`w-full pl-10 pr-4 py-2.5 border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
          {errors.fullName && (
            <p className="text-sm text-red-500 mt-1">{errors.fullName}</p>
          )}
          <p className="text-xs text-gray-400">Enter the user's complete name</p>
        </div>

        {/* Email Field */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Email <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <EmailIcon width={18} height={18} stroke="#9CA3AF" />
            </div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email address"
              disabled={isSubmitting}
              className={`w-full pl-10 pr-4 py-2.5 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
          {errors.email && (
            <p className="text-sm text-red-500 mt-1">{errors.email}</p>
          )}
          <p className="text-xs text-gray-400">We'll send verification email to this address</p>
        </div>

        {/* Phone Field */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Phone <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <PhoneIcon width={18} height={18} stroke="#9CA3AF" />
            </div>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handlePhoneChange}
              placeholder="+91 98765 43210"
              disabled={isSubmitting}
              className={`w-full pl-10 pr-4 py-2.5 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
          {errors.phone && (
            <p className="text-sm text-red-500 mt-1">{errors.phone}</p>
          )}
          <p className="text-xs text-gray-400">Include country code (e.g., +91 for India)</p>
        </div>

        {/* Role Field */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Role
          </label>
          <div className="relative">
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              disabled={isSubmitting}
              className={`w-full appearance-none px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all bg-white ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            >
              {roles.map((role) => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
          
          {/* Role preview badge */}
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs text-gray-500">Selected role:</span>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${getRoleColor(formData.role)} ${isSubmitting ? 'opacity-50' : ''}`}>
              {roles.find(r => r.value === formData.role)?.icon}
              <span className="text-xs font-medium">{formData.role}</span>
            </div>
          </div>
        </div>

        {/* Optional: Store assignment (shown only for Store Admins and Delivery Partners) */}
        {(formData.role === 'Store Admin' || formData.role === 'Delivery Partner') && (
          <div className="space-y-2 mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800 font-medium">Store Assignment</p>
            <p className="text-xs text-blue-600">Store assignment can be done after user creation</p>
          </div>
        )}

        {/* Info message */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-xs text-gray-500 flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-gray-300 flex items-center justify-center text-white text-[10px]">i</span>
            New users will receive an email with login instructions and temporary password
          </p>
        </div>
      </form>
    </Dialog>
  );
};

export default AddUserModal;
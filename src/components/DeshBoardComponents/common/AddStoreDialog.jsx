import React, { useState } from 'react';
import Dialog from './Dialog';

const AddStoreDialog = ({ isOpen, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        storeName: '',
        storeCode: '',
        address: '',
        city: '',
        pincode: '',
        phone: '',
        email: '',
        userRole: '',
        managerName: '',
        radius: 5 // Default radius set to 5km (as number)
    });

    const userRoleOptions = ['Store Manager', 'Inventery Manager', 'Executive'];

    // Handle form input changes
    const handleInputChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'range' ? parseFloat(value) : value
        }));
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        resetForm();
    };

    // Reset form fields
    const resetForm = () => {
        setFormData({
            storeName: '',
            storeCode: '',
            address: '',
            city: '',
            pincode: '',
            phone: '',
            email: '',
            userRole: '',
            managerName: '',
            radius: 5
        });
    };

    // Handle cancel
    const handleCancel = () => {
        resetForm();
        onClose();
    };

    // Modal footer with Cancel and Create buttons
    const modalFooter = (
        <div className="flex justify-end gap-3">
            <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
                Cancel
            </button>
            <button
                type="submit"
                form="addStoreForm"
                className="px-4 py-2 text-sm font-medium text-white bg-[#12BC12] border border-transparent rounded-lg hover:bg-[#118911] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
                Create Store
            </button>
        </div>
    );

    return (
        <Dialog
            isOpen={isOpen}
            onClose={handleCancel}
            title="Add New Store"
            size="lg"
            footer={modalFooter}
        >
            <p className="text-sm text-gray-600 mb-4">Create a new store location in the platform</p>

            <form id="addStoreForm" onSubmit={handleSubmit} className="space-y-4">
                {/* Store Name and Store Code */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Store Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="storeName"
                            value={formData.storeName}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="Enter store name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Store Code <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="storeCode"
                            value={formData.storeCode}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="e.g., BLR-HSR2"
                        />
                    </div>
                </div>

                {/* Address */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Address <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Enter street address"
                    />
                </div>

                {/* City and Pincode */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            City <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="Enter city"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Pincode <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="pincode"
                            value={formData.pincode}
                            onChange={handleInputChange}
                            required
                            pattern="[0-9]{6}"
                            maxLength="6"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="6-digit pincode"
                        />
                    </div>
                </div>

                {/* Phone and Email */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                            pattern="[0-9]{10}"
                            maxLength="10"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="10-digit mobile number"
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
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="Enter email address"
                        />
                    </div>
                </div>

                {/* User Role and Manager Name */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            User Role <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="userRole"
                            value={formData.userRole}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                            <option value="">Select role</option>
                            {userRoleOptions.map(role => (
                                <option key={role} value={role}>{role}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Manager Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="managerName"
                            value={formData.managerName}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="Enter manager name"
                        />
                    </div>
                </div>

                {/* Radius Selection - Smooth Range Slider */}
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <label className="block text-sm font-medium text-gray-700">
                            Delivery Radius <span className="text-red-500">*</span>
                        </label>
                        <span className="text-sm font-semibold text-green-600">
                            {formData.radius} km
                        </span>
                    </div>
                    
                    {/* Smooth Range Slider */}
                    <input
                        type="range"
                        name="radius"
                        min="1"
                        max="10"
                        step="0.1"
                        value={formData.radius}
                        onChange={handleInputChange}
                        className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                        style={{
                            background: `linear-gradient(to right, #10b981 0%, #10b981 ${(formData.radius - 1) * 11.11}%, #e5e7eb ${(formData.radius - 1) * 11.11}%, #e5e7eb 100%)`
                        }}
                    />
                    
                    {/* Min/Max Labels */}
                    <div className="flex justify-between text-xs text-gray-500">
                        <span>1 km</span>
                        <span>5 km</span>
                        <span>10 km</span>
                    </div>
                </div>
            </form>
        </Dialog>
    );
};

export default AddStoreDialog;
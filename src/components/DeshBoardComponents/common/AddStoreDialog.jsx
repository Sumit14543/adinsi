import React, { useState } from 'react';
import Dialog from './Dialog';
import { toast } from 'sonner';
import { AddNewStore } from '../../../lib/api';
import SuccessfullDialog from './SuccessfullDiloag';

const AddStoreDialog = ({ isOpen, onClose, onSubmit }) => {
    const [ShowSuccess, setShowSuccess] = useState(false);
    const [dialogTitle, setdialogTitle] = useState('');
    const [type, setType] = useState('Success');


    const [formData, setFormData] = useState({
        storeName: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        phone: '',
        email: '',
        userRole: '',
        managerFirstName: '',
        managerLastName: '',
        latitude: '',
        longitude: '',
        radius: 5,
        
    });

    const indianStates = [
        "Andhra Pradesh",
        "Arunachal Pradesh",
        "Assam",
        "Bihar",
        "Chhattisgarh",
        "Goa",
        "Gujarat",
        "Haryana",
        "Himachal Pradesh",
        "Jharkhand",
        "Karnataka",
        "Kerala",
        "Madhya Pradesh",
        "Maharashtra",
        "Manipur",
        "Meghalaya",
        "Mizoram",
        "Nagaland",
        "Odisha",
        "Punjab",
        "Rajasthan",
        "Sikkim",
        "Tamil Nadu",
        "Telangana",
        "Tripura",
        "Uttar Pradesh",
        "Uttarakhand",
        "West Bengal",
        "Andaman and Nicobar Islands",
        "Chandigarh",
        "Dadra and Nagar Haveli and Daman and Diu",
        "Delhi",
        "Jammu and Kashmir",
        "Ladakh",
        "Lakshadweep",
        "Puducherry"
    ];
    const userRoleOptions = ['Admin', 'Inventory Manager', 'Customer Executive'];

    // Handle form input changes
    const handleInputChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'range' ? parseFloat(value) : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // const finalData = {
        //     ...formData,
        //     managerFullName: `${formData.managerFirstName} ${formData.managerLastName}`
        // };

        const data = {
            cs_name: formData.storeName,
            cs_email: formData.email,
            cs_addr: formData.address,
            cs_city: formData.city,
            cs_state: formData.state,
            cs_pin: formData.pincode,

            first_name: formData.managerFirstName,
            last_name: formData.managerLastName,
            mobile: formData.phone,
            email: formData.email,
            cs_lat: formData.latitude,
            cs_lon: formData.longitude,
            cs_radius: formData.radius

        }

        try {
            const result = await AddNewStore(data);
            if (result.status) {
                // console.log('responce :', result)
                toast.success("successfully add new store!")
                setShowSuccess(true);
                setdialogTitle(result?.data?.message);
                setType('success');

            }
            else {
                console.log('error dd:', result.error);
                toast.error('Fail to add new store.');
                setShowSuccess(true);
                setdialogTitle(result?.data?.message);
                setType('Error');
            }

        }
        catch (error) {
            console.log('error dd', )
            toast.success(error.response?.data?.non_field_errors[0])
            setShowSuccess(true);
            setdialogTitle(error.response?.data?.non_field_errors[0]);
            setType('error');

        }

        // console.log("Submitted Store Object:", data);

        // onSubmit(data);
        // resetForm();
    };
    // Reset form fields
    const resetForm = () => {
        setFormData({
            storeName: '',
            address: '',
            city: '',
            state: '',
            pincode: '',
            phone: '',
            email: '',
            userRole: '',
            managerFirstName: '',
            managerLastName: '',
            latitude: '',
            longitude: '',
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
                <div className="grid grid-cols-1 gap-4">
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
                <div className="grid grid-cols-3 gap-4">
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
                            State <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="state"
                            value={formData.state}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                            <option value="">Select State</option>
                            {indianStates.map((state) => (
                                <option key={state} value={state}>
                                    {state}
                                </option>
                            ))}
                        </select>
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
                {/* Latitude and Longitude */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Latitude <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            name="latitude"
                            value={formData.latitude}
                            onChange={handleInputChange}
                            required
                            step="any"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="e.g. 28.6139"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Longitude <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            name="longitude"
                            value={formData.longitude}
                            onChange={handleInputChange}
                            required
                            step="any"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="e.g. 77.2090"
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

                {/* User Role and Manager First/Last Name */}
                <div className="grid grid-cols-3 gap-4">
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
                            Manager First Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="managerFirstName"
                            value={formData.managerFirstName}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="Enter first name"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Manager Last Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="managerLastName"
                            value={formData.managerLastName}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="Enter last name"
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
            <SuccessfullDialog
                isOpen={ShowSuccess}
                onClose={() => { onClose(); setShowSuccess(false) }}
                message={dialogTitle}
                title={dialogTitle}
                type={type} // 'success' or 'error'

            />


        </Dialog>
    );
};

export default AddStoreDialog;
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import SuccessfullDialog from '../../../components/DeshBoardComponents/common/SuccessfullDiloag';
import { CreateCloudStore, GetStates } from '../../../lib/CS_Api';

const AddStore = () => {
    const navigate = useNavigate();
    const [ShowSuccess, setShowSuccess] = useState(false);
    const [dialogTitle, setdialogTitle] = useState('');
    const [type, setType] = useState('Success');
    const [statesList, setStatesList] = useState([]);
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        storeName: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        phone: '',
        email: '',
        managerFirstName: '',
        managerLastName: '',
        password: '',
        latitude: '',
        longitude: '',
        radius: 5,
    });

    useEffect(() => {
        GetStates().then(setStatesList);
    }, []);

    const handleInputChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'range' ? parseFloat(value) : value
        }));
    };

    const extractErrorMessages = (error) => {
        const data = error.response?.data;
        if (!data) return 'Something went wrong';

        const errors = data.errors;
        if (errors && typeof errors === 'object') {
            const messages = [];
            Object.entries(errors).forEach(([, msgs]) => {
                const list = Array.isArray(msgs) ? msgs : [msgs];
                list.forEach((m) => messages.push(m));
            });
            if (messages.length) return messages.join(', ');
        }

        return data.non_field_errors?.[0] || data.message || data.detail || 'Something went wrong';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
            cs_name: formData.storeName,
            cs_email: formData.email,
            cs_addr: formData.address,
            cs_city: formData.city,
            cs_state: formData.state,
            cs_pin: formData.pincode,
            cs_country: 'INDIA',
            cs_radius: formData.radius,
            cs_lat: formData.latitude,
            cs_lon: formData.longitude,

            first_name: formData.managerFirstName,
            last_name: formData.managerLastName,
            mobile: formData.phone,
            password: formData.password,
        }

        try {
            const response = await CreateCloudStore(data);
            console.log('Store created:', response.data);
            setShowSuccess(true);
            setdialogTitle('Store Created Successfully!');
            setType('success');
        }
        catch (error) {
            console.log('Error creating store:', error)
            setShowSuccess(true);
            setdialogTitle(extractErrorMessages(error));
            setType('error');
        }
    };

    const handleCancel = () => {
        navigate('/dashboard/store');
    };

    return (
        <div className='flex flex-col w-full px-4 py-2 pb-30'>

            {/* Header */}
            <div className='inline-flex w-full mb-4 flex-row justify-between items-center h-16'>
                <div className='flex flex-row justify-center items-center gap-5'>
                    <BackButton fallbackPath="/dashboard/store" />
                    <Title
                        title={'Add New Store'}
                        des={'Create a new store location in the platform'}
                    />
                </div>
                <div className='flex gap-3'>
                    <HeaderButton
                        title={'Cancel'}
                        onClick={handleCancel}
                        className={'bg-white border border-bordrColor rounded-lg'}
                        titleClass={'text-dark'}
                        hoverClass={'hover:bg-gray-200'}
                    />
                    <HeaderButton
                        title={'Create Store'}
                        className={'bg-green border border-bordrColor rounded-lg'}
                        onClick={() => document.getElementById('addStoreForm')?.requestSubmit()}
                    />
                </div>
            </div>

            <form id="addStoreForm" onSubmit={handleSubmit}>
                {/* Store Information Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl mb-4'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Store Information</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">
                        Store Name <span className="text-red-500">*</span>
                    </h1>
                    <input
                        type="text"
                        name="storeName"
                        value={formData.storeName}
                        onChange={handleInputChange}
                        required
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                        placeholder='Enter store name'
                    />

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mt-4'>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                City <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="text"
                                name="city"
                                value={formData.city}
                                onChange={handleInputChange}
                                required
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='Enter city'
                            />
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                State <span className="text-red-500">*</span>
                            </h1>
                            <select
                                name="state"
                                value={formData.state}
                                onChange={handleInputChange}
                                required
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 bg-light focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                            >
                                <option value="">Select State</option>
                                {statesList.map((state) => (
                                    <option key={state} value={state}>
                                        {state}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Pincode <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="text"
                                name="pincode"
                                value={formData.pincode}
                                onChange={handleInputChange}
                                required
                                pattern="[0-9]{6}"
                                maxLength="6"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='6-digit pincode'
                            />
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Latitude <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="number"
                                name="latitude"
                                value={formData.latitude}
                                onChange={handleInputChange}
                                required
                                step="any"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='e.g. 28.6139'
                            />
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Longitude <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="number"
                                name="longitude"
                                value={formData.longitude}
                                onChange={handleInputChange}
                                required
                                step="any"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='e.g. 77.2090'
                            />
                        </div>
                    </div>

                    <div className='mt-4 space-y-2'>
                        <div className='flex justify-between items-center'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Delivery Radius <span className="text-red-500">*</span>
                            </h1>
                            <span className='font-inter font-semibold text-sm text-green-600'>
                                {formData.radius} km
                            </span>
                        </div>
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
                        <div className='flex justify-between text-xs text-gray-500'>
                            <span>1 km</span>
                            <span>5 km</span>
                            <span>10 km</span>
                        </div>
                    </div>
                </div>

                {/* Manager Information Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Manager Details</h1>

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                First Name <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="text"
                                name="managerFirstName"
                                value={formData.managerFirstName}
                                onChange={handleInputChange}
                                required
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='Enter first name'
                            />
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Last Name <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="text"
                                name="managerLastName"
                                value={formData.managerLastName}
                                onChange={handleInputChange}
                                required
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='Enter last name'
                            />
                        </div>
                        <div className='relative'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Password <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                required
                                minLength="8"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 pr-12 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='Enter password (min 8 characters)'
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 bottom-[15px]"
                            >
                                {showPassword ? (
                                    <EyeOff className="h-5 w-5 text-gray-400" />
                                ) : (
                                    <Eye className="h-5 w-5 text-gray-400" />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Phone Number <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                required
                                pattern="[0-9]{10}"
                                maxLength="10"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='10-digit mobile number'
                            />
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Email <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='Enter email address'
                            />
                        </div>
                    </div>
                </div>
            </form>

            <SuccessfullDialog
                isOpen={ShowSuccess}
                onClose={() => {
                    setShowSuccess(false);
                    if (type === 'success') navigate('/dashboard/store');
                }}
                message={dialogTitle}
                title={dialogTitle}
                type={type}
            />
        </div>
    );
};

export default AddStore;

import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { CubeIcon, CycleIcon, GrowIcon, StarIcon, SwitchIcon, LocationIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Calendar1Icon } from 'lucide-react';
import { Toaster, toast } from 'sonner';

const StoreDetails = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const storeData = location?.state?.storeData;
    console.log("storedata:", storeData);

    // State for editable fields
    const [formData, setFormData] = useState({
        shop_no: storeData?.shop_no || '',
        manager: storeData?.manager || '',
        openTime: storeData?.time ? storeData.time.split('–')[0]?.trim() : '',
        closeTime: storeData?.time ? storeData.time.split('–')[1]?.trim() : '',
        area: storeData?.area || '',
        address: storeData?.address || '',
        city: storeData?.city || '',
        pin_code: storeData?.pin_code || '',
        phone: storeData?.phone || '',
        email: storeData?.email || '',
        radius: storeData?.radius || 5,
        status: storeData?.status || 'Active'
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleRadiusChange = (e) => {
        setFormData(prev => ({
            ...prev,
            radius: parseInt(e.target.value)
        }));
    };

    const handleSave = () => {
        // Combine all form data into a single object
        const updatedStoreData = {
            // Include original store data
            ...storeData,
            // Override with updated form data
            shop_no: formData.shop_no,
            manager: formData.manager,
            time: `${formData.openTime}–${formData.closeTime}`,
            area: formData.area,
            address: formData.address,
            city: formData.city,
            pin_code: formData.pin_code,
            phone: formData.phone,
            email: formData.email,
            radius: formData.radius,
            status: formData.status,
            // Keep track of when it was updated
            lastUpdated: new Date().toISOString()
        };

        // Console all form data in a readable format
        
        console.log(JSON.stringify(updatedStoreData, null, 2));
        console.log("======================================");

        // Here you would typically make an API call to save the data
        // Example: await api.updateStore(storeData.id, updatedStoreData);
        
        // Navigate back to previous page
        navigate(-1);
    };

    const handleCancel = () => {
        navigate(-1);
        toast.error('My first toastdjshfruiehfieruyteruitvrtgrtgerdfefeftgertfertert')

    };

    const handleStatusToggle = () => {
        setFormData(prev => ({
            ...prev,
            status: prev.status === 'Active' ? 'Inactive' : 'Active'
        }));
    };

    // Calculate color based on radius value
    const getSliderColor = () => {
        const percentage = ((formData.radius - 1) / 19) * 100; // Min 1, Max 20
        if (percentage < 25) return 'bg-red-500';
        if (percentage < 50) return 'bg-orange-500';
        if (percentage < 75) return 'bg-yellow-500';
        return 'bg-green-500';
    };

    const badge = [
        {
            title: 'Orders Today',
            value: storeData?.order || 156,
            icon: <CubeIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Revenue',
            value: storeData?.revenue || 1250,
            icon: <GrowIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Avg Rating',
            value: storeData?.rating || 90,
            icon: <StarIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Delivery Partners',
            value: storeData?.facility || 1160,
            icon: <CycleIcon width={16} height={16} stroke={'#7E6F67'} />
        }
    ];

    return (
        <div className='flex flex-col w-full px-4 py-2 pb-30'>
            {/* Header */}
            <div>
                <div className='inline-flex w-full mb-4 flex-row justify-between items-center h-16'>
                    <div className='flex flex-row justify-center items-center gap-5'>
                        <BackButton fallbackPath="/dashboard/orders" />
                        <Title
                            title={'Edit Store Details'}
                            des={`${formData.shop_no} , ${formData.city}`}
                        />
                    </div>
                    <div className='flex gap-3'>
                        <HeaderButton
                            title={'Cancel'}
                            onClick={handleCancel}
                            className={'bg-white border border-bordrColor'}
                            titleClass={'text-dark'}
                            hoverClass={'hover:bg-gray-200'}
                        />
                        <HeaderButton
                            title={'Save Changes'}
                            onClick={handleSave}
                        />
                    </div>
                </div>
            </div>

            {/* Cards */}
            <div className='flex gap-5'>
                {badge.map((item, index) => (
                    <div
                        key={index}
                        className='flex flex-col h-30 bg-light w-full border border-bordrColor rounded-2xl justify-center items-center p-4'
                    >
                        <p className='font-inter font-bold text-3xl text-dark leading-9'>
                            {item.value}
                        </p>
                        <div className='flex items-center gap-2'>
                            {item.icon}
                            <p className='font-inter font-normal text-[16px] text-[#7E6F67]'>
                                {item.title}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* store status */}
            <div className='bg-light border border-bordrColor rounded-2xl mt-3 flex items-center justify-between px-6 py-4'>
                <div className='flex gap-10 items-center'>
                    <p className='font-inter font-medium text-sm text-[#7E6F67] leading-5'>Store Status</p>
                    <div className={`px-3 py-1 rounded-full ${
                        formData.status === 'Active' ? 'bg-[#DCFCE7]' : 'bg-[#FEE2E2]'
                    }`}>
                        <p className={`font-inter font-medium text-[12px] ${
                            formData.status === 'Active' ? 'text-[#166534]' : 'text-[#991B1B]'
                        }`}>
                            {formData.status}
                        </p>
                    </div>
                </div>
                <div 
                    className='flex items-center gap-3 border-2 border-bordrColor hover:bg-gray-200 rounded-2xl px-4 py-2 cursor-pointer'
                    onClick={handleStatusToggle}
                >
                    <SwitchIcon width={20} height={20} />
                    <p className='font-inter font-medium text-sm text-dark leading-5'>
                        {formData.status === 'Active' ? 'Deactivate Store' : 'Activate Store'}
                    </p>
                </div>
            </div>

            <div className='flex flex-row gap-4 mt-4'>
                {/* Store Information Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Store Information</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Store Name</h1>
                    <input
                        name="shop_no"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Store name'
                        value={formData.shop_no}
                        onChange={handleInputChange}
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Store Code</h1>
                    <input
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Store code'
                        value={storeData?.id || ''}
                        disabled
                        readOnly
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Manager</h1>
                    <input
                        name="manager"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Manager name'
                        value={formData.manager}
                        onChange={handleInputChange}
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Operating Hours</h1>
                    <div className='flex items-center gap-3'>
                        <input
                            name="openTime"
                            className='border w-25 rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                            placeholder='7:00'
                            value={formData.openTime}
                            onChange={handleInputChange}
                        />
                        <p className='font-inter font-medium text-sm text-[#7E6F67] leading-6'>to</p>
                        <input
                            name="closeTime"
                            className='border w-25 rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                            placeholder='22:00'
                            value={formData.closeTime}
                            onChange={handleInputChange}
                        />
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Created On</h1>
                    <div className='flex gap-2 items-center'>
                        <Calendar1Icon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                            {storeData?.established || '15 January 2024'}
                        </h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Area</h1>
                    <input
                        name="area"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Store area'
                        value={formData.area}
                        onChange={handleInputChange}
                    />
                </div>

                {/* Contact & Location Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Contact & Location</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Address</h1>
                    <input
                        name="address"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Address'
                        value={formData.address}
                        onChange={handleInputChange}
                    />

                    <div className='flex gap-3'>
                        <div className='w-full'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">City</h1>
                            <input
                                name="city"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                                placeholder='City'
                                value={formData.city}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className='w-full'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Pincode</h1>
                            <input
                                name="pin_code"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                                placeholder='Pincode'
                                value={formData.pin_code}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Phone</h1>
                    <input
                        name="phone"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Phone number'
                        value={formData.phone}
                        onChange={handleInputChange}
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Email</h1>
                    <input
                        name="email"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Email address'
                        value={formData.email}
                        onChange={handleInputChange}
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Delivery Radius</h1>
                    <div className='flex flex-col gap-3'>
                        <div className='flex gap-2 items-center'>
                            <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                                {formData.radius} Km
                            </h1>
                        </div>
                        
                        {/* Enhanced Slider for radius */}
                        <div className='w-full px-2'>
                            <div className='relative'>
                                <input
                                    type="range"
                                    min="1"
                                    max="20"
                                    step="1"
                                    value={formData.radius}
                                    onChange={handleRadiusChange}
                                    className='w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer
                                        [&::-webkit-slider-thumb]:appearance-none
                                        [&::-webkit-slider-thumb]:w-5
                                        [&::-webkit-slider-thumb]:h-5
                                        [&::-webkit-slider-thumb]:rounded-full
                                        [&::-webkit-slider-thumb]:bg-white
                                        [&::-webkit-slider-thumb]:border-2
                                        [&::-webkit-slider-thumb]:border-green-500
                                        [&::-webkit-slider-thumb]:shadow-md
                                        [&::-webkit-slider-thumb]:transition-all
                                        [&::-webkit-slider-thumb]:duration-150
                                        [&::-webkit-slider-thumb]:hover:scale-110
                                        [&::-webkit-slider-thumb]:hover:border-green-600
                                        [&::-webkit-slider-thumb]:cursor-grab
                                        [&::-webkit-slider-thumb]:active:cursor-grabbing
                                        [&::-moz-range-thumb]:w-5
                                        [&::-moz-range-thumb]:h-5
                                        [&::-moz-range-thumb]:rounded-full
                                        [&::-moz-range-thumb]:bg-white
                                        [&::-moz-range-thumb]:border-2
                                        [&::-moz-range-thumb]:border-green-500
                                        [&::-moz-range-thumb]:shadow-md
                                        [&::-moz-range-thumb]:transition-all
                                        [&::-moz-range-thumb]:duration-150
                                        [&::-moz-range-thumb]:hover:scale-110
                                        [&::-moz-range-thumb]:hover:border-green-600
                                        [&::-moz-range-thumb]:cursor-grab
                                        [&::-moz-range-thumb]:active:cursor-grabbing'
                                    style={{
                                        background: `linear-gradient(to right, #10b981 0%, #10b981 ${((formData.radius - 1) / 19) * 100}%, #e5e7eb ${((formData.radius - 1) / 19) * 100}%, #e5e7eb 100%)`
                                    }}
                                />
                                {/* Tooltip showing current value */}
                                <div 
                                    className='absolute -top-8 transform -translate-x-1/2 pointer-events-none'
                                    style={{ 
                                        left: `${((formData.radius - 1) / 19) * 100}%`,
                                        transition: 'left 0.1s ease-out'
                                    }}
                                >
                                    <div className='bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-lg shadow-lg whitespace-nowrap'>
                                        {formData.radius} km
                                        <div className='absolute left-1/2 -bottom-1 transform -translate-x-1/2 w-2 h-2 bg-green-500 rotate-45'></div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Value markers */}
                          

                          
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StoreDetails;
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { CubeIcon, CycleIcon, GrowIcon, StarIcon, SwitchIcon, LocationIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Calendar1Icon } from 'lucide-react';
import { toast } from 'sonner';
import { CloudeStoreById, UpdateCloudeStore } from '../../../lib/api';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import { getApiError } from '../../../lib/error';

const StoreEdit = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const id = location?.state?.id;
    console.log("id", id);

    // console.log('store data from params:',store)
    const [storeData, setStoreData] = useState(null);
    console.log("storedata", storeData);

    // const id = store?.cs__id;

    const [loading, setLoading] = useState(false);

    // State for editable fields - initialize with empty values first
    const [formData, setFormData] = useState({
        shop_no: '',
        managerFirstName: '',
        managerLastName: '',
        openTime: '',
        closeTime: '',
        area: '',
        address: '',
        city: '',
        state: '',
        pin_code: '',
        phone: '',
        email: '',
        radius: 5,
    });

    // Update formData when storeData is fetched
    useEffect(() => {
        if (storeData) {
            // Parse operating hours if they exist
            let openTime = '';
            let closeTime = '';
            if (storeData?.time) {
                const times = storeData.time.split('–');
                openTime = times[0]?.trim() || '';
                closeTime = times[1]?.trim() || '';
            }

            setFormData({
                shop_no: storeData?.cs_name || '',  // Changed from cs__cs_name to cs_name
                managerFirstName: storeData?.first_name || '',
                managerLastName: storeData?.last_name || '',
                openTime: openTime,
                closeTime: closeTime,
                area: storeData?.area || '',
                address: storeData?.cs_addr || '',  // Changed from address to cs_addr
                city: storeData?.cs_city || '',      // Changed from cs__cs_city to cs_city
                state: storeData?.cs_state || '',    // Changed from cs__cs_state to cs_state
                pin_code: storeData?.cs_pin || '',   // Changed from cs__cs_pin to cs_pin
                phone: storeData?.mobile || '',
                email: storeData?.cs_email || '',    // Changed from email to cs_email
                radius: storeData?.radius || 5,
            });
        }
    }, [storeData]);

    const fetchStoreDetails = async () => {
        if (!id) {
            toast.error('Store ID not found');
            return;
        }

        try {
            setLoading(true);
            const result = await CloudeStoreById(id);
            if (result.status) {
                console.log('Fetch data is:', result);
                // Extract the actual store data from the nested structure
                const storeDataFromApi = result.data?.data || result.data;
                setStoreData(storeDataFromApi);
            } else {
                toast.error(getApiError(result, 'Failed to fetch cloud store data'));
                console.error('Fetch store details error:', result.error);
            }
        } catch (err) {
            console.error('Fetch store details error:', err);
            toast.error(getApiError(err, 'Error fetching store details'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStoreDetails();
    }, [id]);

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

    const handleSave = async () => {
        // Map form data to API expected format
        const data = {
            cs_name: formData.shop_no,
            cs_addr: formData.address,
            cs_city: formData.city,
            cs_state: formData.state,
            cs_pin: formData.pin_code,
            first_name: formData.managerFirstName,
            last_name: formData.managerLastName,
            mobile: formData.phone,
            cs_email: formData.email,
            // Include time if both open and close times are provided
            ...(formData.openTime && formData.closeTime && {
                time: `${formData.openTime}–${formData.closeTime}`
            })
        };

        const storeId = storeData?.id || id;  // Changed from cs__id to id

        if (!storeId) {
            toast.error('Store ID not found');
            return;
        }

        try {
            setLoading(true);
            const result = await UpdateCloudeStore(storeId, data);

            if (result.status) {
                console.log(result);
                toast.success('Update Successfully');
            } else {
                console.log('error:', result.error);
                toast.error(getApiError(result, 'Update Failed'));
            }
        } catch (error) {
            console.log('error:', error);
            toast.error(getApiError(error, 'Error updating store'));
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate(-1);
        toast.error('Changes cancelled');
    };

    const handleStatusToggle = async () => {
        if (!storeData?.id) {  // Changed from cs__id to id
            toast.error('Store ID not found');
            return;
        }

        const data = {
            active_status: storeData?.cs_is_active ? 'INACTIVE' : 'ACTIVE'  // Changed from cs__is_active to is_active
        };

        const storeId = storeData?.id;  // Changed from cs__id to id

        try {
            setLoading(true);
            const result = await UpdateCloudeStore(storeId, data);
            if (result.status) {
                console.log(result);
                // Update local state to reflect status change
                setStoreData(prev => ({
                    ...prev,
                    cs_is_active: !prev.cs_is_active  // Changed from cs__is_active to is_active
                }));
                toast.success('Status Updated Successfully');
            } else {
                console.log('error:', result.error);
                toast.error(getApiError(result, 'Status Update Failed'));
            }
        } catch (error) {
            console.log('error:', error);
            toast.error(getApiError(error, 'Error updating status'));
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (isActive) => {
        return isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
    };

    // Update badge data to use correct property names
    const badge = [
        {
            title: 'Orders Today',
            value: storeData?.order_count || 156,  // Adjust based on actual API response
            icon: <CubeIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Revenue',
            value: storeData?.revenue || 1250,  // Adjust based on actual API response
            icon: <GrowIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Avg Rating',
            value: storeData?.rating || 90,  // Adjust based on actual API response
            icon: <StarIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Delivery Partners',
            value: storeData?.delivery_partners || 1160,  // Adjust based on actual API response
            icon: <CycleIcon width={16} height={16} stroke={'#7E6F67'} />
        }
    ];

    if (loading) {
        return <Skeleton />;
    }

    return (
        <div className='flex flex-col w-full px-4 py-2 pb-30'>

            {/* Header */}
            <div>
                <div className='inline-flex w-full mb-4 flex-row justify-between items-center h-16'>
                    <div className='flex flex-row justify-center items-center gap-5'>
                        <BackButton fallbackPath="/dashboard/orders" />
                        <Title
                            title={'Edit Store Details'}
                            des={`${storeData?.cs_code || ''} , ${storeData?.cs_city || ''}`}  // Updated property names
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
                            title={'Save Changes'}
                            className={'bg-green border border-bordrColor rounded-lg'}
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
            {storeData && (
                <div className='bg-light border border-bordrColor rounded-2xl mt-3 flex items-center justify-between px-6 py-4'>
                    <div className='flex gap-10 items-center'>
                        <p className='font-inter font-medium text-sm text-[#7E6F67] leading-5'>Store Status</p>
                        <div className={`px-3 py-1 rounded-full ${getStatusColor(storeData?.cs_is_active)}`}>  {/* Updated property name */}
                            <p className='font-inter font-medium text-[12px]'>
                                {storeData?.cs_is_active ? 'Active' : 'Inactive'}  {/* Updated property name */}
                            </p>
                        </div>
                    </div>
                    <div
                        onClick={handleStatusToggle}
                        className='flex items-center gap-3 border-2 border-bordrColor hover:bg-gray-200 rounded-2xl px-4 py-2 cursor-pointer'
                    >
                        <SwitchIcon width={20} height={20} stroke={storeData?.cs_is_active ? 'red' : 'green'} />  {/* Updated property name */}
                        <p className='font-inter font-medium text-sm text-dark leading-5'>
                            {storeData?.cs_is_active ? 'Deactivate' : 'Activate'} Store  {/* Updated property name */}
                        </p>
                    </div>
                </div>
            )}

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
                        value={storeData?.cs_code || ''}  // Updated property name
                        disabled
                        readOnly
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Manager First Name</h1>
                    <input
                        name="managerFirstName"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='First name'
                        value={formData.managerFirstName}
                        onChange={handleInputChange}
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Manager Last Name</h1>
                    <input
                        name="managerLastName"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Last name'
                        value={formData.managerLastName}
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
                            {storeData?.created_at ? new Date(storeData.created_at).toLocaleDateString() : '15 January 2024'}  {/* Format date properly */}
                        </h1>
                    </div>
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
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">State</h1>
                            <input
                                name="state"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                                placeholder='State'
                                value={formData.state}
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
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StoreEdit;
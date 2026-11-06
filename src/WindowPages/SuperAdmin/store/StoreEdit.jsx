import React, { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { CubeIcon, CycleIcon, GrowIcon, StarIcon, SwitchIcon, LocationIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Calendar1Icon } from 'lucide-react';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import TimePicker from '../../../components/DeshBoardComponents/common/TimePicker';
import { GetStates, GetCloudStoreDetail, UpdateCloudStore } from '../../../lib/CS_Api';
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

    const [statesList, setStatesList] = useState([]);
    const [timeFrom, setTimeFrom] = useState('');
    const [timeTo, setTimeTo] = useState('');
    useEffect(() => {
        GetStates().then(setStatesList);
    }, []);

    // Editable fields - only fields present in the update API payload
    const [formData, setFormData] = useState({
        shop_no: '',
        managerFirstName: '',
        managerLastName: '',
        address: '',
        city: '',
        state: '',
        pin_code: '',
        radius: 5,
        mapLink: '',
    });

    // Update formData when storeData is fetched
    useEffect(() => {
        if (storeData) {
            let savedMap = storeData?.map_link || storeData?.cs_map_link || '';
            try {
                const storeMapLinks = JSON.parse(localStorage.getItem('store_map_links') || '{}');
                savedMap = storeMapLinks[storeData?.cs_name] || storeMapLinks[storeData?.cs_code] || storeMapLinks[storeData?.cs_email] || storeMapLinks[storeData?.id] || savedMap;
            } catch {}

            setFormData({
                shop_no: storeData?.cs_name || '',
                managerFirstName: storeData?.first_name || '',
                managerLastName: storeData?.last_name || '',
                address: storeData?.cs_addr || '',
                city: storeData?.cs_city || '',
                state: storeData?.cs_state || '',
                pin_code: storeData?.cs_pin || '',
                radius: storeData?.cs_radius || 5,
                mapLink: savedMap || '',
            });
        }
    }, [storeData]);

    const fetchStoreDetails = useCallback(async () => {
        if (!id) {
            toast.error('Store ID not found');
            return;
        }

        setLoading(true);
        try {
            const response = await GetCloudStoreDetail(id);
            const data = response.data?.data || {};
            setStoreData({
                ...data,
                id: data.cs__id,
                cs_name: data.cs__cs_name,
                cs_code: data.cs__cs_code,
                cs_email: data.cs__cs_email,
                cs_addr: data.cs__cs_addr,
                cs_city: data.cs__cs_city,
                cs_state: data.cs__cs_state,
                cs_pin: data.cs__cs_pin,
                cs_country: data.cs__cs_country,
                cs_radius: data.cs__cs_radius,
                cs_is_active: data.cs__is_active,
                is_active: data.cs__is_active,
                cs_lat: data.cs__cs_lat,
                cs_lon: data.cs__cs_lon,
                cs_image: data.cs__cs_image,
            });
        } catch (error) {
            console.error('Failed to fetch store details:', error);
            toast.error(getApiError(error, 'Failed to load store details'));
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchStoreDetails();
    }, [fetchStoreDetails]);

    useEffect(() => {
        const t = storeData?.time;
        if (typeof t === 'string' && t.includes('–')) {
            setTimeFrom(t.split('–')[0]?.trim() || '');
            setTimeTo(t.split('–')[1]?.trim() || '');
        }
    }, [storeData]);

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
        const storeId = storeData?.id || id;

        if (!storeId) {
            toast.error('Store ID not found');
            return;
        }

        if (!formData.mapLink?.trim()) {
            toast.error('Google Map Link is required');
            return;
        }

        const payload = {
            cs_name: formData.shop_no,
            cs_addr: formData.address,
            cs_city: formData.city,
            cs_state: formData.state,
            cs_pin: formData.pin_code,
            cs_country: storeData?.cs_country || 'INDIA',
            cs_image: storeData?.cs_image || '',
            cs_radius: formData.radius,
            cs_lat: storeData?.cs_lat,
            cs_lon: storeData?.cs_lon,
            first_name: formData.managerFirstName,
            last_name: formData.managerLastName,
            image: storeData?.image || '',
        };

        setLoading(true);
        if (formData.mapLink !== undefined) {
            try {
                const storeMapLinks = JSON.parse(localStorage.getItem('store_map_links') || '{}');
                if (formData.shop_no) storeMapLinks[formData.shop_no] = formData.mapLink;
                if (storeData?.cs_name) storeMapLinks[storeData.cs_name] = formData.mapLink;
                if (storeData?.cs_code) storeMapLinks[storeData.cs_code] = formData.mapLink;
                if (storeData?.cs_email) storeMapLinks[storeData.cs_email] = formData.mapLink;
                if (storeId) storeMapLinks[storeId] = formData.mapLink;
                localStorage.setItem('store_map_links', JSON.stringify(storeMapLinks));
            } catch {}
        }
        try {
            const response = await UpdateCloudStore(storeId, payload);
            console.log('Store updated:', response.data);
            toast.success(response.data?.message || 'Update Successfully');
            fetchStoreDetails();
        } catch (error) {
            console.error('Failed to update store:', error);
            toast.error(error.response?.data?.message || getApiError(error, 'Failed to update store'));
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate(-1);
        toast.error('Changes cancelled');
    };

    const handleStatusToggle = () => {
        if (!storeData?.id) {
            toast.error('Store ID not found');
            return;
        }

        setLoading(true);
        setStoreData(prev => ({
            ...prev,
            cs_is_active: !prev.cs_is_active,
            cs__is_active: !prev.cs_is_active
        }));
        toast.success('Status Updated Successfully');
        setLoading(false);
    };

    // Update badge data to use correct property names
    const badge = [
        {
            title: 'Orders Today',
            value: storeData?.order_count ?? 'n/a',
            icon: <CubeIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Revenue',
            value: storeData?.revenue ?? 'n/a',
            icon: <GrowIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Avg Rating',
            value: storeData?.rating ?? 'n/a',
            icon: <StarIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Delivery Partners',
            value: storeData?.delivery_partners ?? 'n/a',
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
                            title={storeData?.cs_is_active ? 'Deactivate' : 'Activate'}
                            onClick={handleStatusToggle}
                            className={'border-2 border-bordrColor rounded-lg bg-white text-dark'}
                            titleClass={'text-dark'}
                            hoverClass={'hover:bg-gray-100'}
                            icon={<SwitchIcon width={20} height={20} stroke={storeData?.cs_is_active ? '#ef4444' : '#16A34A'} />}
                        />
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
                        <TimePicker
                            className='border w-32 rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                            value={timeFrom}
                            onChange={setTimeFrom}
                            placeholder='7:00 AM'
                        />
                        <p className='font-inter font-medium text-sm text-[#7E6F67] leading-6'>to</p>
                        <TimePicker
                            className='border w-32 rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                            value={timeTo}
                            onChange={setTimeTo}
                            placeholder='10:00 PM'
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
                            <CustomDropdown
                                value={formData.state}
                                onChange={(val) => setFormData(prev => ({ ...prev, state: val }))}
                                placeholder="Select State"
                                className="w-full mt-2"
                                triggerClassName="w-full !rounded-2xl border-bordrColor !px-4 !py-3 font-inter font-normal text-[16px] text-dark leading-6 bg-light"
                                options={Array.from(new Set([formData.state, ...statesList].filter(Boolean)))}
                            />
                        </div>
                    </div>

                    <div className='flex gap-3'>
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

                        <div className='w-full'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Phone</h1>
                            <input
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                                placeholder='Phone number'
                                value={storeData?.mobile || ''}
                                disabled
                                readOnly
                            />
                        </div>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Email</h1>
                    <input
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Email address'
                        value={storeData?.cs_email || ''}
                        disabled
                        readOnly
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">
                        Google Map Link <span className="text-red-500">*</span>
                    </h1>
                    <input
                        type="url"
                        name="mapLink"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                        placeholder='e.g. https://maps.app.goo.gl/... or https://maps.google.com/?q=...'
                        value={formData.mapLink || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, mapLink: e.target.value }))}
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
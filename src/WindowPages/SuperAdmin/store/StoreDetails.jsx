import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { ClockIcon, CubeIcon, CustomersIcon, CycleIcon, DusterbeenIcon, EditIcon, EmailIcon, GrowIcon, LocationIcon, PhoneIcon, StarIcon, SwitchIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Calendar1Icon } from 'lucide-react';
import { toast } from 'sonner';
import { CloudeStoreById, UpdateCloudeStore, DeleteClodeStore } from '../../../lib/api';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { getApiError } from '../../../lib/error';

const StoreDetails = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const id = location?.state?.store_id;
    const [storeData, setStoreData] = useState(null);
    const [showConfirmation, setShowConfirmation] = useState(false)
    const [loading, setLoading] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);

    console.log("storeData state:", storeData);
    console.log("id:", id);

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
                toast.error(getApiError(result, 'Failed to fetch store details'));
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

    const handleEditClick = () => {
        navigate('/dashboard/store-edit', {
            state: {
                id: id  // Pass the fetched data to edit page
            }
        });
    };

    const handleDelete = async () => {
        if (!storeData?.id) {
            toast.error('Store ID not found');
            return;
        }

        try {
            setDeleteLoading(true);
            const result = await DeleteClodeStore(storeData.id);

            if (result.status === 200 || result.status === 204) {
                toast.success('Store deleted successfully!');
                setShowConfirmation(false);
                // Navigate back to stores list after successful deletion
                navigate(-1)
            } else {
                toast.error(getApiError(result, 'Failed to delete store'));
                console.error('Delete store error:', result.error);
            }
        } catch (err) {
            console.error('Delete store error:', err);
            toast.error(err.response?.data?.message || 'Error deleting store');
        } finally {
            setDeleteLoading(false);
        }
    };

    const handleStatusToggle = async () => {
        if (!storeData?.id) {
            toast.error('Store ID not found');
            return;
        }

        const data = {
            active_status: storeData?.cs_is_active ? 'INACTIVE' : 'ACTIVE'
        };

        const storeId = storeData?.id;

        try {
            setLoading(true);
            const result = await UpdateCloudeStore(storeId, data);
            if (result.status) {
                // Update local state to reflect status change
                setStoreData(prev => ({
                    ...prev,
                    is_active: !prev.is_active,
                    cs_is_active:!prev.cs_is_active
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

    // Status badge color mapping
    const getStatusColor = (isActive) => {
        return isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
    };

    // Format operating hours
    const formatOperatingHours = (timeString) => {
        if (!timeString) return 'Not set';
        return timeString;
    };

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return 'Not set';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Format full address
    const formatAddress = (data) => {
        if (!data) return 'Not set';
        const parts = [];
        if (data.cs_addr) parts.push(data.cs_addr);
        if (data.cs_city) parts.push(data.cs_city);
        if (data.cs_state) parts.push(data.cs_state);
        if (data.cs_pin) parts.push(data.cs_pin);
        return parts.length > 0 ? parts.join(', ') : 'Not set';
    };

    const badge = [
        {
            title: 'Orders Today',
            value: storeData?.order_count || 156,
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
            value: storeData?.delivery_partners || 1160,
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
                            title={storeData?.cs_name || 'Store Details'}
                            des={`${storeData?.cs_code || ''} , ${storeData?.cs_city || ''}`}
                        />
                    </div>
                    <div className='flex items-center gap-4'>
                        <HeaderButton
                            title={'Delete'}
                            onClick={() => setShowConfirmation(true)}
                            className={'bg-red-600 rounded-lg'}
                            hoverClass={'hover:bg-red-500'}
                            icon={<DusterbeenIcon width={20} height={20} fill={'#fff'} />}
                        />
                        <HeaderButton
                            title={'Edit Store'}
                            onClick={handleEditClick}
                            className={'bg-green rounded-lg'}
                            icon={<EditIcon width={20} height={20} fill={'#fff'} />}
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

            {/* Store Status */}
            {storeData && (
                <div className='bg-light border border-bordrColor rounded-2xl mt-3 flex items-center justify-between px-6 py-4'>
                    <div className='flex gap-10 items-center'>
                        <p className='font-inter font-medium text-sm text-[#7E6F67] leading-5'>Store Status</p>
                        <div className={`px-3 py-1 rounded-full ${getStatusColor(storeData?.cs_is_active)}`}>
                            <p className='font-inter font-medium text-[12px]'>
                                {storeData?.cs_is_active ? 'Active' : 'Inactive'}
                            </p>
                        </div>
                    </div>
                    <div
                        onClick={handleStatusToggle}
                        className='flex items-center gap-3 border-2 border-bordrColor hover:bg-gray-200 rounded-2xl px-4 py-2 cursor-pointer'
                    >
                        <SwitchIcon width={20} height={20} stroke={storeData?.is_active ? 'red' : 'green'} />
                        <p className='font-inter font-medium text-sm text-dark leading-5'>
                            {storeData?.cs_is_active ? 'Deactivate' : 'Activate'} Store
                        </p>
                    </div>
                </div>
            )}

            <div className='flex flex-row gap-4 mt-4'>
                {/* Store Information Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Store Information</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Store Name</h1>
                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                        {storeData?.cs_name || 'Not set'}
                    </h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Store Code</h1>
                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                        {storeData?.cs_code || 'Not set'}
                    </h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Manager</h1>
                    <div className='flex gap-2 items-center'>
                        <CustomersIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5 mt-2">
                            {storeData?.first_name && storeData?.last_name
                                ? `${storeData.first_name} ${storeData.last_name}`
                                : storeData?.first_name || storeData?.last_name || 'Not set'}
                            <div className={`w-1.75 h-1.75 ${storeData?.is_active ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>

                        </h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Operating Hours</h1>
                    <div className='flex gap-2 items-center'>
                        <ClockIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                            {formatOperatingHours(storeData?.time)}
                        </h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Created On</h1>
                    <div className='flex gap-2 items-center'>
                        <Calendar1Icon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                            {formatDate(storeData?.created_at)}
                        </h1>
                    </div>
                </div>

                {/* Contact & Location Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Contact & Location</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Address</h1>
                    <div className='flex gap-2 items-start'>
                        <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                            {/* {formatAddress(storeData)} */}
                            {storeData?.cs_addr ?? 'Not Set'}
                        </h1>
                    </div>

                    <div className='flex gap-4 mt-4'>
                        <div className='w-full'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">City</h1>
                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                                {storeData?.cs_city || 'Not set'}
                            </h1>
                        </div>
                        <div className='w-full'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">State</h1>
                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                                {storeData?.cs_state || 'Not set'}
                            </h1>
                        </div>
                        <div className='w-full'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Pincode</h1>
                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                                {storeData?.cs_pin || 'Not set'}
                            </h1>
                        </div>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Phone</h1>
                    <div className='flex gap-2 items-center'>
                        <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5 mt-2">
                            {storeData?.mobile ? `+91 ${storeData.mobile}` : 'Not set'}
                            <div className={`w-1.75 h-1.75 ${storeData?.is_mobile_verified ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>

                        </h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Email</h1>
                    <div className='flex gap-2 items-center'>
                        <EmailIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5 mt-2">
                            {storeData?.cs_email || 'Not set'}
                            <div className={`w-1.75 h-1.75 ${storeData?.is_email_verified ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>

                        </h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Delivery Radius</h1>
                    <div className='flex gap-2 items-center'>
                        <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                            {storeData?.cs_radius ? `${storeData?.cs_radius} km` : 'Not set'}
                        </h1>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Dialog */}
            <Dialog
                isOpen={showConfirmation}
                onClose={() => !deleteLoading && setShowConfirmation(false)}
                title={'Delete Store'}
                size="sm"
                footer={
                    <div className='flex items-center gap-4 justify-end'>
                        <HeaderButton
                            title={'Cancel'}
                            onClick={() => setShowConfirmation(false)}
                            className={'bg-gray-200 rounded-lg text-dark'}
                            hoverClass={'hover:bg-gray-300'}
                            disabled={deleteLoading}
                        />
                        <HeaderButton
                            title={deleteLoading ? 'Deleting...' : 'Delete'}
                            onClick={handleDelete}
                            className={'bg-red-600 rounded-lg'}
                            hoverClass={'hover:bg-red-500'}
                            icon={deleteLoading ? null : <DusterbeenIcon width={20} height={20} fill={'#fff'} />}
                            disabled={deleteLoading}
                        />
                    </div>
                }
            >
                <div className="text-center py-4">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                        <DusterbeenIcon width={24} height={24} fill={'#ef4444'} />
                    </div>
                    <h3 className="text-lg font-medium text-dark mb-2">Are you sure?</h3>
                    <p className="text-sm text-[#7E6F67]">
                        Are you sure you want to delete <span className="font-semibold text-dark">{storeData?.cs_name}</span>?
                        This action cannot be undone.
                    </p>
                </div>
            </Dialog>
        </div>
    );
}

export default StoreDetails;
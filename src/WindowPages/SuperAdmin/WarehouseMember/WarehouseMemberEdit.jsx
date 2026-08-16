import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { SwitchIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import { GetL1UserDetail, UpdateL1User } from '../../../lib/CS_Api';
import { getApiError } from '../../../lib/error';

const WarehouseMemberEdit = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const memberId = location?.state?.member_id;
    console.log("memberId", memberId);

    const [memberData, setMemberData] = useState(null);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        username: '',
        mobile: '',
        email: '',
        user_type: 'OPERATIONS_MANAGER',
    });

    useEffect(() => {
        if (memberData) {
            setFormData({
                first_name: memberData?.first_name || '',
                last_name: memberData?.last_name || '',
                username: memberData?.username || '',
                mobile: memberData?.mobile || '',
                email: memberData?.email || '',
                user_type: memberData?.user_type || 'OPERATIONS_MANAGER',
            });
        }
    }, [memberData]);

    const fetchMemberDetails = async () => {
        if (!memberId) {
            toast.error('Member ID not found');
            return;
        }

        setLoading(true);
        try {
            const response = await GetL1UserDetail(memberId);
            const data = response.data?.data || {};
            setMemberData({
                ...data,
                id: data.user_id,
                user_id: data.user_id,
                first_name: data.first_name,
                last_name: data.last_name,
                username: data.username,
                mobile: data.mobile,
                email: data.email,
                user_type: data.user_type,
                is_active: data.is_active,
                is_cs_admin: data.is_cs_admin,
                image: data.image,
                created_by: data.created_by,
            });
        } catch (error) {
            console.error('Failed to fetch member details:', error);
            toast.error(getApiError(error, 'Failed to load member details'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMemberDetails();
    }, [memberId]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = async () => {
        const memberId = memberData?.user_id;

        if (!memberId) {
            toast.error('Member ID not found');
            return;
        }

        const payload = {
            first_name: formData.first_name,
            last_name: formData.last_name,
            username: formData.username,
            mobile: formData.mobile,
            email: formData.email,
            user_type: formData.user_type,
        };

        setLoading(true);
        try {
            const response = await UpdateL1User(memberId, payload);
            console.log('Member updated:', response.data);
            toast.success(response.data?.message || 'Update Successfully');
            fetchMemberDetails();
        } catch (error) {
            console.error('Failed to update member:', error);
            toast.error(error.response?.data?.message || getApiError(error, 'Failed to update member'));
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate(-1);
        toast.error('Changes cancelled');
    };

    const handleStatusToggle = () => {
        if (!memberData?.user_id) {
            toast.error('Member ID not found');
            return;
        }

        setLoading(true);
        setMemberData(prev => ({
            ...prev,
            is_active: !prev.is_active
        }));
        toast.success('Status Updated Successfully');
        setLoading(false);
    };

    const getStatusColor = (isActive) => {
        return isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
    };

    const getUserTypeDisplay = (type) => {
        const map = {
            OPERATIONS_MANAGER: 'Operations Manager',
            INVENTORY_MANAGER: 'Inventory Manager',
            STORE_ADMIN: 'Store Admin',
            SUPER_ADMIN: 'Super Admin',
            EXECUTIVE: 'Executive',
        };
        return map[type] || type || 'N/A';
    };

    const userTypeOptions = [
        { value: 'OPERATIONS_MANAGER', label: 'Operations Manager' },
        { value: 'INVENTORY_MANAGER', label: 'Inventory Manager' },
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
                        <BackButton fallbackPath="/dashboard/warehouse-member" />
                        <Title
                            title={'Edit Member Details'}
                            des={`${memberData?.username || ''} , ${getUserTypeDisplay(memberData?.user_type)}`}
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

            {/* Member status */}
            {memberData && (
                <div className='bg-light border border-bordrColor rounded-2xl mt-3 flex items-center justify-between px-6 py-4'>
                    <div className='flex gap-10 items-center'>
                        <p className='font-inter font-medium text-sm text-[#7E6F67] leading-5'>Member Status</p>
                        <div className={`px-3 py-1 rounded-full ${getStatusColor(memberData?.is_active)}`}>
                            <p className='font-inter font-medium text-[12px]'>
                                {memberData?.is_active ? 'Active' : 'Inactive'}
                            </p>
                        </div>
                    </div>
                    <div
                        onClick={handleStatusToggle}
                        className='flex items-center gap-3 border-2 border-bordrColor hover:bg-gray-200 rounded-2xl px-4 py-2 cursor-pointer'
                    >
                        <SwitchIcon width={20} height={20} stroke={memberData?.is_active ? 'red' : 'green'} />
                        <p className='font-inter font-medium text-sm text-dark leading-5'>
                            {memberData?.is_active ? 'Deactivate' : 'Activate'} Member
                        </p>
                    </div>
                </div>
            )}

            <div className='flex flex-row gap-4 mt-4'>
                {/* Member Information Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Member Information</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">First Name</h1>
                    <input
                        name="first_name"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='First name'
                        value={formData.first_name}
                        onChange={handleInputChange}
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Last Name</h1>
                    <input
                        name="last_name"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Last name'
                        value={formData.last_name}
                        onChange={handleInputChange}
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Username (Email)</h1>
                    <input
                        name="username"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Email/Username'
                        value={formData.username}
                        onChange={handleInputChange}
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Role</h1>
                    <select
                        name="user_type"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        value={formData.user_type}
                        onChange={handleInputChange}
                    >
                        {userTypeOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Contact Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Contact Details</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Mobile</h1>
                    <input
                        name="mobile"
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Mobile number'
                        value={formData.mobile}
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

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">User ID</h1>
                    <input
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='User ID'
                        value={memberData?.user_id || ''}
                        disabled
                        readOnly
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">CS Admin</h1>
                    <input
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='CS Admin'
                        value={memberData?.is_cs_admin ? 'Yes' : 'No'}
                        disabled
                        readOnly
                    />

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Created By</h1>
                    <input
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6'
                        placeholder='Created By'
                        value={memberData?.created_by ? `User ID: ${memberData.created_by}` : 'Not set'}
                        disabled
                        readOnly
                    />
                </div>
            </div>
        </div>
    );
};

export default WarehouseMemberEdit;
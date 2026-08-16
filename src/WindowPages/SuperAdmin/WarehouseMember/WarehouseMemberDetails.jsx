import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { DusterbeenIcon, EditIcon, EmailIcon, PhoneIcon, SwitchIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Calendar1Icon, UsersIcon } from 'lucide-react';
import { toast } from 'sonner';
import { GetL1UserDetail, UpdateL1UserStatus } from '../../../lib/CS_Api';
import { getApiError } from '../../../lib/error';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';

const WarehouseMemberDetails = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const id = location?.state?.member_id;
    const [memberData, setMemberData] = useState(null);
    const [showConfirmation, setShowConfirmation] = useState(false)
    const [loading, setLoading] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const fetchMemberDetails = async () => {
        console.log('Received member_id from state:', id);
        if (!id) {
            toast.error('Member ID not found');
            return;
        }

        setLoading(true);
        try {
            const response = await GetL1UserDetail(id);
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
    }, [id]);

    const handleEditClick = () => {
        navigate('/dashboard/warehouse-member-edit', {
            state: {
                member_id: id
            }
        });
    };

    const handleDelete = () => {
        if (!memberData?.user_id) {
            toast.error('Member ID not found');
            return;
        }

        setDeleteLoading(true);
        toast.success('Member deleted successfully!');
        setShowConfirmation(false);
        setDeleteLoading(false);
        navigate(-1);
    };

    const handleStatusToggle = async () => {
        if (!memberData?.user_id) {
            toast.error('Member ID not found');
            return;
        }

        const newStatus = !memberData.is_active;
        setLoading(true);
        try {
            const response = await UpdateL1UserStatus(memberData.user_id, { is_active: newStatus });
            const message = response.data?.message || 'Status Updated Successfully';
            setMemberData(prev => ({
                ...prev,
                is_active: newStatus,
            }));
            toast.success(message);
        } catch (error) {
            console.error('Failed to update member status:', error);
            toast.error(getApiError(error, 'Failed to update member status'));
        } finally {
            setLoading(false);
        }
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

    const formatDate = (dateString) => {
        if (!dateString) return 'Not set';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const getInitials = (firstName, lastName) => {
        return `${(firstName || 'U')[0]}${(lastName || '') ? (lastName)[0] : ''}`.toUpperCase();
    };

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
                            title={memberData ? `${memberData.first_name || ''} ${memberData.last_name || ''}`.trim() : 'Member Details'}
                            des={memberData ? `${getUserTypeDisplay(memberData.user_type)} , ${memberData.username || ''}` : ''}
                        />
                    </div>
                    <div className='flex items-center gap-4'>
                        <HeaderButton
                            title={'Delete'}
                            disabled
                            tooltip={'Coming Soon'}
                            className={'bg-red-600 rounded-lg'}
                            hoverClass={'hover:bg-red-500'}
                            icon={<DusterbeenIcon width={20} height={20} fill={'#fff'} />}
                        />
                        <HeaderButton
                            title={'Edit Member'}
                            onClick={handleEditClick}
                            className={'bg-green rounded-lg'}
                            icon={<EditIcon width={20} height={20} fill={'#fff'} />}
                        />
                    </div>
                </div>
            </div>

            {/* Member Status */}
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

                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-full bg-[#BFE9F6] flex items-center justify-center text-lg font-semibold text-gray-700 uppercase">
                            {memberData?.image ? (
                                <img src={`${memberData.image}`} alt={`${memberData.first_name} ${memberData.lastName}`} className="w-full h-full rounded-full object-cover" />
                            ) : (
                                getInitials(memberData?.first_name, memberData?.last_name)
                            )}
                        </div>
                        <div>
                            <h1 className="font-inter font-bold text-xl text-dark leading-6">
                                {memberData?.first_name || ''} {memberData?.last_name || ''}
                            </h1>
                            <p className="font-inter font-normal text-sm text-[#7E6F67]">ID: {memberData?.user_id}</p>
                        </div>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Role</h1>
                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                        <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                            {getUserTypeDisplay(memberData?.user_type)}
                        </span>
                    </h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Username</h1>
                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                        {memberData?.username || 'Not set'}
                    </h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">CS Admin</h1>
                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                        {memberData?.is_cs_admin ? 'Yes' : 'No'}
                    </h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Created By</h1>
                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                        User ID: {memberData?.created_by || 'Not set'}
                    </h1>
                </div>

                {/* Contact & Details Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Contact & Details</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Phone</h1>
                    <div className='flex gap-2 items-center'>
                        <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5 mt-2">
                            {memberData?.mobile ? `+91 ${memberData.mobile}` : 'Not set'}
                        </h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Email</h1>
                    <div className='flex gap-2 items-center'>
                        <EmailIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5 mt-2">
                            {memberData?.email || 'Not set'}
                        </h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Profile Image</h1>
                    <div className='flex gap-2 items-center'>
                        {memberData?.image ? (
                            <img src={`${memberData.image}`} alt="Profile" className="w-20 h-20 rounded-lg object-cover" />
                        ) : (
                            <span className="font-inter font-normal text-sm text-[#7E6F67]">No image uploaded</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Dialog */}
            <Dialog
                isOpen={showConfirmation}
                onClose={() => !deleteLoading && setShowConfirmation(false)}
                title={'Delete Member'}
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
                        Are you sure you want to delete <span className="font-semibold text-dark">{memberData?.first_name} {memberData?.last_name}</span>?
                        This action cannot be undone.
                    </p>
                </div>
            </Dialog>
        </div>
    );
}

export default WarehouseMemberDetails;
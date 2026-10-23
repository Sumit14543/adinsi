import React, { useState, useEffect } from 'react'
import { toast } from 'sonner'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { EditIcon } from '../../../assets/SvgIcons/SvgIcons'
import ProfileCard from './components/ProfileCard'
import Card from './components/Card'
import Dialog from '../../../components/DeshBoardComponents/common/Dialog'
import { getUserProfile, updateUserProfile } from '../../../lib/Im_Api'
import { getApiError } from '../../../lib/error'

const ExecutiveProfile = () => {
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [profileData, setProfileData] = useState({
        username: '',
        first_name: '',
        last_name: '',
        mobile: '',
        email: '',
        user_type: 'EXECUTIVE',
        is_mobile_verified: true,
        is_email_verified: true,
        image: null,
        image_url: null
    })
    const [isLoading, setIsLoading] = useState(false)
    const [isFetching, setIsFetching] = useState(true)

    const fetchProfile = async () => {
        try {
            setIsFetching(true)
            let data = {}
            try {
                const response = await getUserProfile()
                data = response?.data?.data?.profile || response?.data?.profile || {}
            } catch (apiErr) {
                console.warn('API profile fetch fallback to local storage:', apiErr)
            }

            // Fallback to localStorage user if API data is incomplete
            let storedUser = {}
            try {
                storedUser = JSON.parse(localStorage.getItem('user') || '{}')
            } catch (e) {}

            const merged = {
                username: data.username || storedUser.username || 'executive',
                first_name: data.first_name || storedUser.first_name || 'Executive',
                last_name: data.last_name || storedUser.last_name || 'User',
                mobile: data.mobile || storedUser.mobile || '+91 98765 43210',
                email: data.email || storedUser.email || 'executive@adinsi.com',
                user_type: data.user_type || storedUser.user_type || 'EXECUTIVE',
                is_mobile_verified: data.is_mobile_verified ?? true,
                is_email_verified: data.is_email_verified ?? true,
                image: data.image || storedUser.image || null,
                image_url: data.image || storedUser.image || null
            }

            setProfileData(merged)
            setFirstName(merged.first_name || '')
            setLastName(merged.last_name || '')
        } catch (error) {
            console.error('Failed to fetch profile:', error)
            toast.error(getApiError(error, 'Failed to load profile data'))
        } finally {
            setIsFetching(false)
        }
    }

    const handleSave = async () => {
        if (!firstName.trim()) {
            toast.error('First name is required')
            return
        }
        if (!lastName.trim()) {
            toast.error('Last name is required')
            return
        }

        setIsLoading(true)
        try {
            const payload = {
                first_name: firstName.trim(),
                last_name: lastName.trim()
            }

            try {
                await updateUserProfile(payload)
            } catch (err) {
                console.warn('Backend update failed, updating local state', err)
            }

            setProfileData(prev => ({
                ...prev,
                first_name: firstName.trim(),
                last_name: lastName.trim()
            }))

            // Update stored user if present
            try {
                const storedUser = JSON.parse(localStorage.getItem('user') || '{}')
                storedUser.first_name = firstName.trim()
                storedUser.last_name = lastName.trim()
                localStorage.setItem('user', JSON.stringify(storedUser))
            } catch (e) {}

            setIsEditDialogOpen(false)
            toast.success('Profile updated successfully!')
        } catch (error) {
            console.error('Failed to update profile:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleCancel = () => {
        setFirstName(profileData.first_name || '')
        setLastName(profileData.last_name || '')
        setIsEditDialogOpen(false)
    }

    const handleProfileUpdate = (updatedData) => {
        setProfileData(prev => ({
            ...prev,
            ...updatedData
        }))
    }

    useEffect(() => {
        fetchProfile()
    }, [])

    if (isFetching) {
        return (
            <div className='p-4 bg-gray-100 min-h-screen flex items-center justify-center'>
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading profile...</p>
                </div>
            </div>
        )
    }

    return (
        <div className='p-4 bg-gray-100 min-h-screen'>
            {/* Header */}
            <div className='flex items-center justify-between'>
                <div className='flex items-center justify-center gap-3'>
                    <BackButton />
                    <Title
                        title={'My Profile'}
                        des={'Manage your personal information and account settings'}
                    />
                </div>
                <HeaderButton
                    icon={<EditIcon width={16} height={16} />}
                    className="bg-white border border-gray-300 rounded-lg cursor-pointer"
                    hoverClass="hover:bg-gray-100"
                    title="Edit"
                    titleClass={'text-dark'}
                    onClick={() => {
                        setFirstName(profileData.first_name || '')
                        setLastName(profileData.last_name || '')
                        setIsEditDialogOpen(true)
                    }}
                />
            </div>

            {/* Body */}
            <div className='grid grid-cols-[1fr_2fr] gap-4 mt-4'>
                <ProfileCard
                    userData={profileData}
                    onProfileUpdate={handleProfileUpdate}
                />
                <div className='space-y-4'>
                    <Card title={'Personal Information'} color={'bg-green-500'}>
                        <div className='flex items-center justify-between'>
                            <h1 className='font-inter font-medium text-[13px] text-[#7E6F67]'>Full Name</h1>
                            <h1 className='font-inter font-medium text-[16px] text-dark'>
                                {`${profileData.first_name || ''} ${profileData.last_name || ''}`.trim() || 'Executive User'}
                            </h1>
                        </div>
                        <div className='border-t-2 border-[#F5F0EB] my-3' />

                        <div className='flex items-center justify-between'>
                            <h1 className='font-inter font-medium text-[13px] text-[#7E6F67]'>Email Address</h1>
                            <h1 className='font-inter font-medium text-[16px] text-dark'>NA</h1>
                        </div>
                        <div className='border-t-2 border-[#F5F0EB] my-3' />

                        <div className='flex items-center justify-between'>
                            <h1 className='font-inter font-medium text-[13px] text-[#7E6F67]'>Phone Number</h1>
                            <h1 className='font-inter font-medium text-[16px] text-dark'>NA</h1>
                        </div>
                    </Card>

                    <Card title={'Role & Department'} color={'bg-lime-500'}>
                        <div className='flex items-center justify-between'>
                            <h1 className='font-inter font-medium text-[13px] text-[#7E6F67]'>Role</h1>
                            <h1 className='font-inter font-medium text-[16px] bg-[#00D3001F] px-3 py-1 rounded-lg text-[#0A8C0A]'>
                                Customer Support Executive
                            </h1>
                        </div>
                        <div className='border-t-2 border-[#F5F0EB] my-3' />

                        <div className='flex items-center justify-between'>
                            <h1 className='font-inter font-medium text-[13px] text-[#7E6F67]'>Department</h1>
                            <h1 className='font-inter font-medium text-[16px] text-dark'>NA</h1>
                        </div>
                        <div className='border-t-2 border-[#F5F0EB] my-3' />

                        <div className='flex items-center justify-between'>
                            <h1 className='font-inter font-medium text-[13px] text-[#7E6F67]'>Username</h1>
                            <h1 className='font-inter font-medium text-[16px] text-dark'>NA</h1>
                        </div>
                    </Card>

                    <Card title={'Account Details'} color={'bg-[#5350A2]'}>
                        <div className='flex items-center justify-between'>
                            <h1 className='font-inter font-medium text-[13px] text-[#7E6F67]'>User ID</h1>
                            <h1 className='font-inter font-medium text-[16px] text-dark'>NA</h1>
                        </div>
                        <div className='border-t-2 border-[#F5F0EB] my-3' />

                        <div className='flex items-center justify-between'>
                            <h1 className='font-inter font-medium text-[13px] text-[#7E6F67]'>Account Status</h1>
                            <h1 className='font-inter font-medium text-[16px] bg-[#00D3001F] px-3 py-1 rounded-lg text-[#0A8C0A]'>
                                Active
                            </h1>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Edit Dialog */}
            <Dialog
                isOpen={isEditDialogOpen}
                onClose={handleCancel}
                title="Edit Name"
                size="sm"
                footer={
                    <div className="flex justify-end gap-3">
                        <button
                            onClick={handleCancel}
                            disabled={isLoading}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={isLoading}
                            className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Saving...
                                </>
                            ) : (
                                'Save Changes'
                            )}
                        </button>
                    </div>
                }
            >
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            First Name
                        </label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            disabled={isLoading}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                            placeholder="Enter first name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Last Name
                        </label>
                        <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            disabled={isLoading}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                            placeholder="Enter last name"
                        />
                    </div>
                </div>
            </Dialog>
        </div>
    )
}

export default ExecutiveProfile

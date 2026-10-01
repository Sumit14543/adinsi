import React, { useState } from 'react'
import { toast } from 'sonner'
import { CameraIcon, KeyIcon } from '../../../../assets/SvgIcons/SvgIcons'
import { S3_Uplaod_Photo, updateUserProfile } from '../../../../lib/Im_Api'

const ProfileCard = ({ userData, onProfileUpdate }) => {
    const [isUploading, setIsUploading] = useState(false)

    // Get initials from name
    const getInitials = () => {
        if (userData?.first_name && userData?.last_name) {
            return `${userData.first_name.charAt(0)}${userData.last_name.charAt(0)}`.toUpperCase()
        }
        return 'U'
    }

    const uploadImage = async (file) => {
        setIsUploading(true)
        
        try {
            // Step 1: Upload image to S3
            const s3Response = await S3_Uplaod_Photo(file)
            console.log('S3 Response:', s3Response)
            
            // Extract key from response
            const { key, presigned_url } = s3Response.data
            console.log('Image key:', key)
            console.log('Presigned URL:', presigned_url)
            
            // Step 2: Update user profile with image key
            const payload = {
                image: key
            }
            
            console.log('Updating profile with payload:', payload)
            const profileResponse = await updateUserProfile(payload)
            console.log('Profile update response:', profileResponse)
            
            // Step 3: Notify parent component about profile update
            if (onProfileUpdate) {
                onProfileUpdate({ 
                    image: key, 
                    image_url: presigned_url 
                })
            }
            
            toast.success('Profile photo updated successfully!')
        } catch (error) {
            console.error('Upload failed:', error)
            toast.error(error.response?.data?.message || 'Failed to upload profile photo')
        } finally {
            setIsUploading(false)
        }
    }

    const handleFileChange = (event) => {
        const file = event.target.files[0]
        if (!file) return
        
        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
        if (!allowedTypes.includes(file.type)) {
            toast.error('Please select a valid image file (JPEG, PNG, or WEBP)')
            return
        }
        
        // Validate file size (max 5MB)
        const maxSize = 5 * 1024 * 1024 // 5MB
        if (file.size > maxSize) {
            toast.error('File size should be less than 5MB')
            return
        }
        
        uploadImage(file)
    }

    const handleCameraClick = () => {
        // Create file input element
        const fileInput = document.createElement('input')
        fileInput.type = 'file'
        fileInput.accept = 'image/jpeg,image/jpg,image/png,image/webp'
        fileInput.onchange = handleFileChange
        fileInput.click()
    }

    return (
        <div className='bg-white h-115 border rounded-2xl border-gray-200 overflow-hidden'>
            {/* Active Status */}
            <div className='flex justify-end mb-4 bg-[#10A610] px-4 py-6'>
                <span className='bg-white/25 text-white text-sm font-medium px-4 py-2 rounded-lg'>
                    Active
                </span>
            </div>

            {/* Profile Image */}
            <div className='p-6'>
                <div className='flex flex-col items-center mb-4'>
                    <div className='relative'>
                        {userData?.image_url ? (
                            <img 
                                src={userData.image_url} 
                                alt="Profile"
                                className='w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg'
                                onError={(e) => {
                                    console.error('Image failed to load:', userData.image_url)
                                    e.target.onerror = null
                                    e.target.style.display = 'none'
                                    // Show initials fallback
                                    const parent = e.target.parentElement
                                    const fallbackDiv = document.createElement('div')
                                    fallbackDiv.className = 'w-24 h-24 border-5 shadow-2xl border-white bg-[#00D30033] rounded-full flex items-center justify-center text-[#10A610] text-3xl font-semibold'
                                    fallbackDiv.textContent = getInitials()
                                    parent.appendChild(fallbackDiv)
                                }}
                            />
                        ) : (
                            <div className='w-24 h-24 border-5 shadow-2xl border-white bg-[#00D30033] rounded-full flex items-center justify-center text-[#10A610] text-3xl font-semibold'>
                                {getInitials()}
                            </div>
                        )}
                        <button 
                            onClick={handleCameraClick}
                            disabled={isUploading}
                            className='absolute bottom-0 right-0 bg-[#00C900] rounded-full p-1.5 border-5 border-white hover:bg-green-600 transition disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            {isUploading ? (
                                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <CameraIcon width={16} height={16} stroke={'#FFFFFF'} />
                            )}
                        </button>
                    </div>
                    <button 
                        onClick={handleCameraClick}
                        disabled={isUploading}
                        className='text-md font-semibold text-[#00C900] mt-3 disabled:opacity-50 disabled:cursor-not-allowed'
                    >
                        {isUploading ? 'Uploading...' : 'Change photo'}
                    </button>
                </div>

                {/* User Info */}
                <div className='text-center mb-6'>
                    <h2 className='text-xl font-semibold text-gray-800'>
                        {`${userData?.first_name || ''} ${userData?.last_name || ''}`.trim() || 'User'}
                    </h2>
                    <p className='text-[#0A8C0A] bg-[#00D3001F] inline-block px-3 py-1 rounded-lg text-sm mt-1'>
                        {userData?.user_type === 'IM' || userData?.user_type === 'INVENTORY_MANAGER' ? 'CH-Inventory Manager' : 
                         userData?.user_type === 'SA' || userData?.user_type === 'SUPER_ADMIN' ? 'Super Admin' : 
                         userData?.user_type === 'AD' || userData?.user_type === 'STORE_ADMIN' ? 'Store Admin' : 
                         userData?.user_type || 'User'}
                    </p>
                    <p className='text-gray-400 text-xs mt-2'>ID: {userData?.cs || 'N/A'}</p>
                </div>

                {/* Actions */}
                <div className='space-y-2'>
                    <button className='w-full flex items-center justify-center gap-2 px-4 py-2 text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 transition border border-gray-200'>
                        <KeyIcon width={20} height={20} stroke={'#6B7280'} />
                        <span>Change password</span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProfileCard
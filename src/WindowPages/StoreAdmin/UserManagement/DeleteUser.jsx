import React, { useState } from 'react'
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { DusterbeenIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { getApiError } from '../../../lib/error';

export const DeleteUser = ({ isOpen, onClose, user = null, onDeleteSuccess }) => {
    const [isLoading, setIsLoading] = useState(false);

    const handleDelete = async () => {
        setIsLoading(true);

        try {
            // Simulate API call with 2 second delay
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Handle delete logic here
            console.log('Deleting User:', user);
            toast.success('User deleted successfully');
            setIsLoading(false);


            // Call success callback if provided
            if (onDeleteSuccess) {
                onDeleteSuccess();
            }

            // Close dialog after successful deletion
            onClose();
        } catch (error) {
            console.error('Error deleting user:', error);
            toast.error(getApiError(error, 'Failed to delete user. Please try again.'));
            setIsLoading(false);
        }
    };

    const footer = (
        <div className="flex justify-end gap-3">
            <button
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
                Cancel
            </button>
            <button
                type="button"
                onClick={handleDelete}
                disabled={isLoading}
                className="px-4 py-2 text-sm font-medium text-white bg-[#E7000B] rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 min-w-[100px] flex items-center justify-center"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Deleting...
                    </>
                ) : (
                    'Delete User'
                )}
            </button>
        </div>
    );

      const getInitials = (name) => {
    if (!name) return '';
    const nameParts = name.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts[nameParts.length - 1];

    return (firstName.charAt(0).toUpperCase() + lastName.charAt(0).toUpperCase());
  }

    return (
        <Dialog
            isOpen={isOpen}
            onClose={isLoading ? undefined : onClose}
            //   title="Delete User"
            size="lg"
            footer={footer}
        >
            <div className='flex items-center gap-3 '>
                <DusterbeenIcon width={20} height={20} stroke={'#E7000B'} />
                <h1 className='font-bold text-[18px] text-[#E7000B] '>Delete User</h1>
            </div>
            <h1 className='text-[#717182] mt-4 font-normal text-sm leading-5'>Are you sure you want to delete this user? This action cannot be undone.</h1>
            <div className='flex items-center gap-3 ml-3 bg-[#F9FAFB] p-4 rounded-2xl mt-4'>
                {false ? (
                    <img
                        src={''}
                        alt='image'
                        className='w-12 h-12 rounded-full'
                    />
                ) : (
                    <div className='bg-[#00A63E] w-12 h-12 rounded-full flex justify-center items-center'>
                        <p className='font-bold text-[16px] text-white leading-6'>{getInitials('faizan khan ')}</p>
                    </div>
                )}

                <div>
                    <h1 className='font-bold text-[16px] text-dark leading-6'>{'Faizan Khan '}</h1>
                    <h1 className='font-normal text-sm text-[#6A7282] leading-5 mt-1'>{'faizanpathan34@gmail.com'}</h1>
                    <h1 className='font-normal text-sm text-[#6A7282] leading-5'>{'Superadmin • Administration'}</h1>
                </div>
            </div>
        </Dialog>
    );
};

export default DeleteUser;
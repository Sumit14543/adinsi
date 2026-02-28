// Skeleton.jsx
import React from 'react';

const Skeleton2 = () => {
    return (
        <div className='p-10'>
            <div className='bg-white w-full border-2 border-gray-200 rounded-2xl p-9 relative overflow-hidden'>
                <div className='mb-6 flex items-center justify-between'>
                    <div className='h-8 w-48 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg'></div>
                    <div className='h-8 w-32 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg'></div>
                </div>
                
                {/* Header skeleton */}
                <div className='flex gap-4 mb-6'>
                    <div className='h-10 w-24 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg'></div>
                    <div className='h-10 w-24 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg'></div>
                </div>

                {/* Table rows skeleton */}
                {[1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
                    <div
                        key={index}
                        className='bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 
                                 bg-[length:200%_100%] animate-shimmer 
                                 w-full h-12 rounded-xl mb-3'
                    >
                    </div>
                ))}

                {/* Pagination skeleton */}
                <div className='flex justify-between items-center mt-6'>
                    <div className='h-8 w-48 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg'></div>
                    <div className='flex gap-2'>
                        <div className='h-8 w-20 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg'></div>
                        <div className='h-8 w-20 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg'></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Skeleton2;
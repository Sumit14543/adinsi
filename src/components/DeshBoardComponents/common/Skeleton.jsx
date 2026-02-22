import React from 'react'

const Skeleton = () => {
    return (
        <div className='p-10'>
            <div className='bg-white w-full border-2 border-bordrColor rounded-2xl p-9 relative overflow-hidden'>
                <p className='text-dark font-inter text-2xl leading-7 mb-4'>Loading....</p>
                {
                    [1, 2, 3, 4, 5].map((index) => (
                        <div
                            key={index}
                            className='bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 
                                 bg-[length:200%_100%] animate-shimmer 
                                 w-full h-13 rounded-xl mb-6'
                        >
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Skeleton
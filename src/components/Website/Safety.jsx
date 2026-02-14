import React from 'react'
import { CheckIcon, LockIcon, ProtectedIcon2, StarIcon, VerfiedUserIcon } from '../../assets/SvgIcons/SvgIcons'

const Safety = () => {
    const cards = [
        {
            id: 1,
            title: "Call Placed",
            desc: "Simply call our friendly support line",
            icon: <LockIcon className="w-4 h-4 sm:w-5 sm:h-5" />
        },
        {
            id: 2,
            title: "Agent Orders",
            desc: "We place the order on your behalf.",
            icon: <VerfiedUserIcon className="w-4 h-4 sm:w-5 sm:h-5" />
        },
        {
            id: 3,
            title: "Family Tracks",
            desc: "Loved ones can follow the delivery",
            icon: <ProtectedIcon2 stroke={'#5350A2'} className="w-4 h-4 sm:w-5 sm:h-5" />
        },
    ]

    const labels = [
        {
            id: 1,
            title: "PCI Compliant",
        },
        {
            id: 2,
            title: "ISO Certified",
        },
        {
            id: 3,
            title: "GDPR Ready",
        },
    ]

    return (
        <section id="home" className="bg-[#EBF3FF] text-white relative overflow-hidden px-10 sm:px-25 lg:px-35">
            <div className="container mx-auto py-8 sm:py-12 md:py-16">
                {/* Smart Features Badge */}
                <div className="inline-flex bg-white items-center px-3 py-1.5 sm:px-4 sm:py-2 rounded-full shadow-sm mb-4 sm:mb-6">
                    <h2 className='text-secondary font-inter text-xs sm:text-sm font-medium'>Smart Features</h2>
                </div>

                <div className="flex flex-col lg:flex-row items-stretch gap-6 sm:gap-8 lg:gap-10 xl:gap-12">
                    {/* Left Container */}
                    <div className='w-full lg:w-1/2 flex flex-col'>
                        <div className='flex-1 flex flex-col justify-between space-y-4 sm:space-y-5 md:space-y-6'>
                            <div>
                                <h1 className="text-2xl font-inter  sm:text-3xl md:text-3xl lg:text-4xl xl:text-4xl font-bold text-black leading-snug sm:leading-tight mb-3 sm:mb-4">
                                    YOUR SAFETY IS OUR
                                    <span className="text-[#5350A2]"> PRIORITY</span>
                                </h1>

                                <p className='text-gray font-inter font-normal text-sm sm:text-base md:text-base lg:text-lg mb-4 sm:mb-5 md:mb-0 max-w-lg lg:max-w-xl'>
                                    We've built trust into every part of our service. From secure payments to verified riders, your peace of mind matters.
                                </p>
                            </div>

                            {/* Labels */}
                            <div className='flex flex-wrap gap-2 sm:gap-3 mb-4 sm:mb-2 md:mb-3'>
                                {labels.map((item) => (
                                    <div
                                        key={item.id}
                                        className="inline-flex items-center bg-white px-2 py-2 sm:px-3 sm:py-2.5 md:px-2 md:py-4 rounded-full shadow-sm"
                                    >
                                        <CheckIcon className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 mr-1.5 sm:mr-2" />
                                        <span className='text-dark font-inter  text-xs sm:text-sm md:text-sm font-medium'>
                                            {item.title}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Rating Card */}
                            <div className='flex items-center bg-[#5350A2] rounded-xl p-3 sm:p-4 md:p-4 gap-3 sm:gap-4 md:gap-4'>
                                <div className='flex gap-0.5 sm:gap-1'>
                                    {[1, 2, 3, 4, 5].map((item) => (
                                        <StarIcon
                                            key={item}
                                            fill={'#FACC15'}
                                            stroke={'#FACC15'}
                                            className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5"
                                        />
                                    ))}
                                </div>
                                <div>
                                    <h1 className='text-light font-inter  font-normal text-base sm:text-lg md:text-lg lg:text-lg'>4.9/5 Rating</h1>
                                    <p className='text-light font-inter  text-xs sm:text-sm md:text-sm lg:text-sm font-light'>2,000+ happy customers</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Container */}
                    <div className='w-full lg:w-1/2 flex flex-col mt-4 sm:mt-6 lg:mt-0'>
                        <div className='flex-1 grid grid-cols-1 gap-3 sm:gap-4 md:gap-4 lg:gap-5 h-full'>
                            {cards.map((item) => (
                                <div
                                    key={item.id}
                                    className='h-full flex-1 bg-white rounded-lg sm:rounded-xl md:rounded-xl flex items-center p-3 sm:p-4 md:p-4 lg:p-4 gap-3 sm:gap-4  duration-300'
                                >
                                    {/* Icon Container */}
                                    <div className='flex-shrink-0 bg-[#EBF3FF] p-2 sm:p-3 md:p-3 rounded-lg sm:rounded-xl flex items-center justify-center'>
                                        <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 flex items-center justify-center">
                                            {item?.icon}
                                        </div>
                                    </div>

                                    {/* Text Content */}
                                    <div className='flex-grow min-h-[60px] sm:min-h-[70px] md:min-h-[80px] flex flex-col justify-center'>
                                        <h1 className='font-semibold text-dark text-sm sm:text-base md:text-lg lg:text-lg mb-0.5 sm:mb-1'>
                                            {item?.title || "#Title"}
                                        </h1>
                                        <p className='text-gray-500 text-xs sm:text-sm md:text-base'>
                                            {item?.desc || 'Description is missing'}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Safety
import React from 'react'
import grandmamodeImage from '../../assets/images/Assisted Ordering - Grandma on Phone.png';
import { HeartIcon, LocationIcon, PhoneIcon, SupportIcon } from '../../assets/SvgIcons/SvgIcons';

const GrandmaMode = () => {
    const cards = [
        {
            id: 1,
            title: "Call Placed",
            desc: "Simply call our friendly support line",
            icon: <PhoneIcon width={20} height={20} stroke={'#5350A2'} />
        },
        {
            id: 2,
            title: "Agent Orders",
            desc: "We place the order on your behalf.",
            icon: <SupportIcon width={20} height={20} stroke={'#5350A2'}/>
        },
        {
            id: 3,
            title: "Family Tracks",
            desc: "Loved ones can follow the delivery",
            icon: <LocationIcon width={20} height={20} stroke={'#5350A2'} />
        },
        {
            id: 4,
            title: "Delivered with Care",
            desc: "Groceries arrive at your doorstep",
            icon: <HeartIcon width={20} height={20} stroke={'#5350A2'}/>
        },
    ]
    
    return (
        <section id='assisted-ordering' className='bg-accent text-dark relative overflow-hidden'>
            <div className='container mx-auto'>
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 xl:gap-20 py-4 px-4 sm:px-6 md:py-12 md:px-8 lg:py-16 lg:px-20">
                    
                    {/* Left Content - Image Section */}
                    <div className='w-full lg:w-1/2'>
                        <img
                            src={grandmamodeImage}
                            alt="Grandma Mode Image"
                            className="w-full h-64 sm:h-72 md:h-80 lg:h-[400px] xl:h-[448px] object-contain"
                        />
                    </div>
                    
                    {/* Right Content - Text Section */}
                    <div className='w-full lg:w-1/2'>
                        <div className="inline-flex bg-light items-center px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-sm mb-4 md:mb-6">
                            <h2 className='text-secondary text-xs md:text-sm font-medium'>Assisted Ordering</h2>
                        </div>
                        
                        {/* Main Heading */}
                        <h1 className="font-inter  text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold text-dark leading-tight md:leading-snug mb-3 md:mb-4">
                            Not Tech-Savvy?
                            <span className="text-secondary"> No Problem.</span>
                        </h1>
                        
                        {/* Description */}
                        <p className='text-gray font-normal font-inter text-sm md:text-base lg:text-md mb-6 md:mb-8 max-w-xl'>
                            Our phone-based ordering service ensures everyone can
                            get their groceries delivered. Just call, and we handle the rest.
                        </p>
                        
                        {/* Cards Grid */}
                        <div className='grid grid-cols-1 gap-3 sm:gap-4 md:gap-5 mb-6 md:mb-8'>
                            {cards.map((item) => (
                                <div 
                                    key={item.id} 
                                    className='py-3 px-4 sm:px-5 bg-light rounded-2xl md:rounded-2xl flex flex-row items-start gap-3 sm:gap-4 shadow-md hover:shadow-lg transition-shadow duration-300'
                                >
                                    {/* Icon Container */}
                                    <div className='shrink-0 bg-accent p-2 sm:p-3 rounded-xl flex items-center justify-center'>
                                            {item?.icon}
                                    </div>
                                    
                                    {/* Text Content */}
                                    <div className='flex-grow'>
                                        <h1 className='font-semibold font-inter text-secondary text-sm sm:text-base md:text-base mb-1'>
                                            {item?.title || "#Title"}
                                        </h1>
                                        <p className='text-gray font-inter text-xs sm:text-sm font-normal'>
                                            {item?.desc || 'Description is missing'}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        {/* Order button */}
                        <div className="flex justify-start">
                            <button className="inline-flex items-center gap-2 sm:gap-3 bg-secondary text-light py-2 px-4 sm:py-3 sm:px-6 md:py-3 md:px-8 rounded-xl hover:shadow-lg hover:shadow-secondary transition-all duration-300 hover:scale-105 active:scale-95">
                                <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6">
                                    <PhoneIcon stroke={'#fff'} width={20} height={20} />
                                </div>
                                <h2 className="font-semibold font-inter text-xs sm:text-sm md:text-base whitespace-nowrap">
                                    Call to Order: (123) 456-7890
                                </h2>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default GrandmaMode
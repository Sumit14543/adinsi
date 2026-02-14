import React from 'react'
import HeroSectionImage from '../../assets/images/Unified Delivery System.png';
import { ClockIcon, BoxIcon, LocationIcon, PhoneIcon, FlashIcon, ProtectedIcon, TruckIcon, HeartIcon, ProtectedIcon2 } from '../../assets/SvgIcons/SvgIcons'

const Solution = () => {
    const cards = [
        {
            id: 1,
            title: "30-Minute Delivery",
            desc: "Get your groceries delivered fast, every time.",
            icon: <FlashIcon width={24} height={24} stroke={'#5350A2'} />
        },
        {
            id: 2,
            title: "Quality Guarantee",
            desc: "Fresh items handpicked with care.",
            icon: <ProtectedIcon2 width={24} height={24} stroke={'#5350A2'} />
        },
        {
            id: 3,
            title: "Local Stores",
            desc: "Support your neighborhood businesses.",
            icon: <HeartIcon width={24} height={24} stroke={'#5350A2'} />
        },
        {
            id: 4,
            title: "Real-Time Tracking",
            desc: "Know exactly when your order arrives.",
            icon: <TruckIcon width={24} height={24} stroke={'#5350A2'} />
        },
    ]
    
    return (
        <section id="how-it-works" className="bg-secondary text-light relative overflow-hidden">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 xl:gap-20 py-4 px-4 sm:px-6 md:py-12 md:px-8 lg:py-16 lg:px-20">

                    {/* Left Content - Text Section */}
                    <div className="w-full lg:w-1/2 flex flex-col items-start">
                        {/* Fast Delivery Badge */}
                        <div className="inline-flex bg-light items-center px-3 py-1.5 md:px-4 md:py-2 rounded-full gap-2 shadow-sm mb-6 md:mb-8">
                          <h2 className='text-secondary font-inter  text-xs md:text-sm font-medium'>The Solution</h2>
                        </div>

                        {/* Main Heading */}
                        <h1 className="text-xl font-inter sm:text-3xl md:text45xl lg:text-4xl font-bold text-light leading-tight md:leading-snug lg:leading-14">
                            ADINSI FIXES IT
                          <span className="text-pretty"> All</span>
                        </h1>

                        {/* Description */}
                        <p className='font-inter text-light mt-4 md:mt-6 text-sm md:text-normal lg:text-lg max-w-xl'>
                            We've built a delivery experience that puts you first. Fast, reliable, and designed for everyone.
                        </p>

                        <div>
                            <img
                                src={HeroSectionImage}
                                alt="Grocery delivery service"
                                className="w-full h-64 sm:h-80 md:h-96 lg:h-[400px] xl:h-[448px] object-contain"
                            />
                        </div>
                    </div>

                    {/* Right Content - Card Section */}
                    <div className="w-full lg:w-1/2 relative mt-8 lg:mt-0">
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 w-full gap-1 sm:gap-6 pt-8 md:pt-10 max-w-7xl'>
                            {cards.map((item) => (
                                <div key={item.id} className='py-6 px-8 w-full gap-1 bg-light rounded-2xl flex flex-col justify-center items-start shadow-xl md:shadow-2xl hover:shadow-2xl transition-shadow duration-300'>
                                    <div className='bg-[#EBF3FF] p-4 rounded-2xl mb-4'>
                                        {item?.icon || <ClockIcon />}
                                    </div>
                                    <h1 className='font-semibold font-inter mb-2 text-bas text-secondary sm:text-lg md:text-lg text-left'>
                                        {item?.title || "#Title"}
                                    </h1>
                                    <p className='text-gray font-inter font-normal text-xs sm:text-sm md:text-[14px] px-0 text-left'>
                                        {item?.desc || 'Description is missing'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-light opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 md:w-48 md:h-48"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-light opacity-5 rounded-full translate-y-1/2 -translate-x-1/2 md:w-36 md:h-36"></div>
        </section>
    )
}

export default Solution;
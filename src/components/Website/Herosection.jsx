import React from 'react'
import HeroSectionImage from '../../assets/images/Grocery Delivery.png';
import { FlashIcon, ProtectedIcon, Rightarrow, StarIcon } from '../../assets/SvgIcons/SvgIcons';

const Herosection = () => {
    return (
        <section id="home" className="bg-primary text-white relative overflow-hidden">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 xl:gap-20 py-8 px-4 sm:px-6 md:py-12 md:px-8 lg:py-16 lg:px-12">

                    {/* Left Content - Text Section */}
                    <div className="w-full lg:w-1/2 flex flex-col items-start">
                        {/* Fast Delivery Badge */}
                        <div className="inline-flex bg-white items-center px-3 py-1.5 md:px-4 md:py-2 rounded-full gap-2 shadow-sm mb-6 md:mb-8">
                            <FlashIcon width={16} fill={'#5350A2'} stroke={'#5350A2'} height={16} className="md:w-5 md:h-5" />
                            <h2 className='text-secondary font-inter text-xs md:text-sm font-medium'>Fast Delivery in 30 Minutes</h2>
                        </div>

                        {/* Main Heading */}
                        <h1 className="text-3xl font-inter font-700 sm:text-4xl md:text-5xl lg:text-[52px] font-bold text-white leading-tight md:leading-snug lg:leading-14">
                            <span className="block ">GROCERIES</span>
                            <span className="block">
                                DELIVERED <span className="text-secondary">FAST</span> &
                            </span>
                            <span className="block">FRESH</span>
                        </h1>

                        {/* Description */}
                        <p className='text-white font-inter font-medium mt-4 md:mt-6 text-sm md:text-base lg:text-lg max-w-xl'>
                            From your favorite local stores to your doorstep. Fresh produce, daily essentials, and more delivered in under 30 minutes.
                        </p>

                        {/* Buttons Container */}
                        <div className='flex flex-col sm:flex-row gap-4 md:gap-6 py-6 md:py-8 w-full'>
                            <button className="group justify-center items-center bg-light hover:bg-secondary inline-flex py-3 px-6 md:py-3 md:px-8 rounded-xl transition-all duration-300 w-full sm:w-auto shadow-none hover:shadow-lg hover:shadow-secondary/30">
                                <h2 className="mr-2 text-secondary group-hover:text-primary font-medium font-inter text-sm md:text-base transition-colors duration-300">Order Now</h2>
                                <Rightarrow stroke={'#5350A2'} width={20} height={20} className="w-4 h-4 md:w-5 md:h-5 transition-colors duration-100 group-hover:stroke-primary" />
                            </button>
                            <button className="group justify-center items-center bg-[#8FC640] border-2 border-indigo-500 inline-flex py-3 px-6 md:py-3 md:px-8 rounded-xl hover:bg-secondary hover:border-secondary transition-colors duration-300 w-full sm:w-auto">
                                <h2 className="mr-2 font-inter text-indigo-500 font-medium text-sm md:text-base group-hover:text-white transition-colors duration-300">How it's work</h2>
                            </button>
                        </div>

                        {/* Reviews Container */}
                        <div className='flex flex-col sm:flex-row gap-6 md:gap-10 items-start sm:items-center mt-4'>
                            {/* Rating Block */}
                            <div className='flex flex-row items-center gap-3'>
                                <div className='flex gap-0.5'>
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <StarIcon
                                            key={star}
                                            className="w-4 h-4 md:w-5 md:h-5 text-yellow-400"
                                        />
                                    ))}
                                </div>
                                <h3 className="text-sm text-['#E5E7EB] md:text-base font-inter font-medium">4.9 (2,000+ reviews)</h3>
                            </div>

                            {/* Secure Payments Block */}
                            <div className='flex flex-row items-center gap-3'>
                                <div className="flex items-center">
                                    <ProtectedIcon width={16} height={16} fill={'#FFEDD5'} stroke={'#FFEDD5'} className="w-5 h-5 md:w-6 md:h-6" />
                                </div>
                                <h3 className="text-sm md:text-base text-['#E5E7EB] font-inter font-normal">Secure Payments</h3>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Image Section */}
                    <div className="w-full lg:w-1/2  relative mt-8 lg:mt-0">
                        <div className="relative px-10 bg-gray-100 rounded-xl md:rounded-2xl lg:rounded-3xl overflow-hidden ">
                            <img
                                src={HeroSectionImage}
                                alt="Grocery delivery service"
                                className="w-full h-64 sm:h-80 md:h-96 lg:h-[400px] xl:h-[470px] object-contain"
                            />

                            {/* Optional decorative elements */}
                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500 rounded-full opacity-10 lg:w-32 lg:h-32 lg:-top-8 lg:-right-8"></div>
                            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-orange-400 rounded-full opacity-10 lg:w-24 lg:h-24 lg:-bottom-6 lg:-left-6"></div>
                        </div>

                        
                    </div>
                </div>
            </div>

            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 md:w-48 md:h-48"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/2 md:w-36 md:h-36"></div>
        </section>
    )
}

export default Herosection;
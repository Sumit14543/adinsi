import React from 'react'
import BackGroundImage from '../../assets/images/logo ideation 2.png'
import { CheckIcon, AppleIcon, PlayIcon } from '../../assets/SvgIcons/SvgIcons'
import AppDownloadButton from '../WebsiteComponets/AppDownloadButton'

const GetStarted = () => {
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

    const handleAppStoreClick = () => {
        console.log('Redirecting to App Store...');
        window.open('https://apps.apple.com', '_blank');
    }

    const handlePlayStoreClick = () => {
        console.log('Redirecting to Google Play Store...');
        window.open('https://play.google.com', '_blank');
    }

    const handlePhoneClick = () => {
        console.log('Calling (123) 456-7890...');
        window.location.href = 'tel:+1234567890';
    }

    return (
        <section id="" className="relative py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 min-h-[500px] sm:min-h-[550px] md:min-h-[600px] lg:min-h-[650px] flex items-center justify-center">
            {/* Background with Image and Blur */}
            <div className="absolute inset-0">
                <img
                    className="w-full h-full object-cover"
                    src={BackGroundImage}
                    alt="Background"
                />

                {/* Blur Overlay */}
                <div className="absolute inset-0 bg-indigo-900/70"></div>
            </div>

            {/* Content - Fully Centered */}
            <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-center text-center mx-auto max-w-5xl lg:max-w-6xl">
                    {/* Heading */}
                    <h1 className="text-xl sm:text-2xl font-inter md:text-3xl lg:text-4xl xl:text-5xl font-bold text-light mb-4 sm:mb-6 md:mb-8">
                        Ready to Get Started?
                    </h1>

                    {/* Description */}
                    <p className="text-sm font-normal font-inter sm:text-md md:text-xl lg:text-lg text-blue-200 mb-6 sm:mb-8 md:mb-10 max-w-3xl lg:max-w-4xl mx-auto">
                        Download the app and get your first delivery free. Fresh groceries<br className="hidden sm:block" />
                        delivered in 30 minutes.
                    </p>

                    {/* Labels - Centered and Responsive */}
                    <div className="flex flex-wrap justify-center gap-0  mb-6 sm:mb-8 md:mb-10 lg:mb-12">
                        {labels.map((item) => (
                            <div
                                key={item.id}
                                className="inline-flex items-center px-4 py-2.5 sm:px-5 sm:py-3 md:px-6 md:py-3.5 rounded-full "
                            >
                                <CheckIcon
                                    width={20} height={20}
                                    stroke={'var(--color-primary)'}
                                    className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 mr-2 sm:mr-3"
                                />
                                <span className='text-light font-inter font-normal text-sm  '>
                                    {item.title}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* App Store Buttons */}
                    <div className='flex flex-col sm:flex-row justify-center gap-4 sm:gap-5 md:gap-6 w-full max-w-md sm:max-w-lg md:max-w-xl mx-auto'>
                        <AppDownloadButton
                            icon={AppleIcon}
                            topText="Download on the"
                            bottomText="App Store"
                            onClick={handleAppStoreClick}
                            // className="w-full sm:w-auto flex-1"
                        />
                        <AppDownloadButton
                            icon={PlayIcon}
                            topText="Get it on"
                            bottomText="Google Play"
                            onClick={handlePlayStoreClick}
                            // className="w-full sm:w-auto flex-1"
                        />
                    </div>

                    {/* Phone Number */}
                    <div className='flex flex-col sm:flex-row items-center justify-center mt-8 sm:mt-10 md:mt-12 lg:mt-14 gap-2 sm:gap-3'>
                        <h1 className='text-[#8FC640] font-inter text-sm sm:text-sm md:text-sm lg:text-sm font-normal'>
                            Prefer to call?
                        </h1>
                        <button
                            onClick={handlePhoneClick}
                            className='text-light font-inter text-sm sm:text-sm md:text-sm lg:text-sm font-normal underline underline-offset-4 hover:no-underline   hover:decoration-2 transition-all duration-300 bg-transparent border-none cursor-pointer'
                        >
                            (123) 456-7890
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default GetStarted
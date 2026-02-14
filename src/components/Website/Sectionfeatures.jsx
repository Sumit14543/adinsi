import React from 'react'
import HeroSectionImage from '../../assets/images/FeatureCardImagh.png';
import LiveTracking from '../../assets/images/vegitable.jpg';
import MultiplePayments from '../../assets/images/Frame 24.png';
import EasyReturns from '../../assets/images/delivery.png';
import SmartNotifications from '../../assets/images/mobile.png';
import FamilyAccounts from '../../assets/images/grandma.png';

import { 
    BellIcon,
    CardIcon,
    ClockIcon,
    FamilyIcon,
    LocationIcon,
    ReloadIcon, 
} from '../../assets/SvgIcons/SvgIcons';

const Sectionfeatures = () => {
  const features = [
    {
      id: 1,
      title: "Scheduled Deliveries",
      description: "Choose your preferred delivery time slot",
      icon: <ClockIcon width={24} height={24} stroke="var(--color-secondary)" />,
      image: HeroSectionImage
    },
    {
      id: 2,
      title: "Live Tracking",
      description: "Follow your order in real-time on the map",
      icon: <LocationIcon width={24} height={24} stroke="var(--color-secondary)" />,
      image: LiveTracking
    },
    {
      id: 3,
      title: "Multiple Payments",
      description: "Pay via card, wallet, or cash on delivery",
      icon: <CardIcon width={24} height={24} stroke="var(--color-secondary)" />,
      image: MultiplePayments
    },
    {
      id: 4,
      title: "Easy Returns",
      description: "Hassle-free returns for damaged items",
      icon: <ReloadIcon width={24} height={24} stroke="var(--color-secondary)" />,
      image: EasyReturns
    },
    {
      id: 5,
      title: "Smart Notifications",
      description: "Get alerts at every step of delivery",
      icon: <BellIcon stroke="var(--color-secondary)" />,
      image: SmartNotifications
    },
    {
      id: 6,
      title: "Family Accounts",
      description: "Share orders with household members",
      icon: <FamilyIcon stroke="var(--color-secondary)" />,
      image: FamilyAccounts
    },
  ];

  return (
    <section id="feature" className="bg-primary text-light relative overflow-hidden py-8 md:py-12 lg:py-16">
      <div className="container mx-auto px-8 sm:px-16 lg:px-24">
        {/* Header Section */}
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <div className="inline-flex bg-light items-center px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-sm mb-4 md:mb-6">
            <h2 className='text-orange font-inter text-xs md:text-sm font-medium'>Smart Features</h2>
          </div>
          <h1 className="text-2xl font-inter font-bold sm:text-2xl md:text-3xl lg:text-4xl text-light leading-tight md:leading-snug mb-3 md:mb-4">
            EVERYTHING YOU NEED
          </h1>
          <p className='text-light font-inter font-normal text-sm md:text-base lg:text-lg max-w-xl mx-auto'>
            Packed with features to make your grocery shopping effortless
          </p>
        </div>

        {/* Features Grid - 2 rows × 3 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="group bg-light rounded-2xl overflow-hidden border border-white"
            >
              {/* Image Section */}
              <div className="relative h-48 sm:h-52 md:h-41 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-fill"
                />
                {/* Overlay for better text contrast */}
                {/* <div className="absolute inset-0 bg-gradient-to-t from-dark/30 via-transparent to-transparent"></div> */}
              </div>

              {/* Content Section */}
              <div className="p-4 sm:p-5 md:p-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  {/* Icon Container */}
                  <div className="flex-shrink-0 bg-accent p-2 sm:p-3 rounded-xl">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex items-center justify-center">
                      {feature.icon}
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="flex-grow">
                    <h6 className="font-semibold font-inter  text-dark text-sm sm:text-base md:text-lg lg:text-md mb-1 md:mb-1">
                      {feature.title}
                    </h6>
                    <p className="text-gray text-inter font-normal text-xs sm:text-sm md:text-xs">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Sectionfeatures
import React from 'react'
import { BoxIcon, ClockIcon, FlashIcon, LocationIcon, PhoneIcon } from '../../assets/SvgIcons/SvgIcons'

const Problem = () => {
    const cards = [
        {
            id: 1,
            title: "Long Delivery Times",
            desc: "Waiting hours for groceries to arrive disrupts your schedule.",
            icon: <ClockIcon />
        },
        {
            id: 2,
            title: "Limited Store Options",
            desc: "Few local stores available on delivery platforms.",
            icon: <LocationIcon />
        },
        {
            id: 3,
            title: "Poor Product Quality",
            desc: "Fresh items often arrive damaged or near expiration.",
            icon: <BoxIcon/>
        },
        {
            id: 4,
            title: "No Phone Support",
            desc: "Elderly and non-tech users struggle with complex apps.",
            icon: <PhoneIcon />
        },
    ]
    
    return (
        <section id="problem" className="bg-accent text-dark py-10 md:py-20 relative overflow-hidden">
            <div className='flex flex-col py-10 md:py-20 px-4 sm:px-8 md:px-16 lg:px-20 xl:px-28 items-center justify-center '>
                <div className='bg-light px-4 py-1.5 rounded-full'>
                    <h3 className='text-sm font-inter font-medium text-dark '>The Problem</h3>
                </div>
                <h1 className=' text-dark text-2xl font-inter font-bold sm:text-3xl md:text-4xl lg:text-4xl  py-4 md:py-8 text-center max-w-4xl'>
                    GROCERY SHOPPING SHOULDN'T BE THIS <span className='text-secondary'>HARD</span>
                </h1>
                <h3 className='text-gray text-center text-sm sm:text-base md:text-lg max-w-2xl px-4 font-inter font-normal'>
                    We understand the frustrations of modern grocery delivery
                </h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full gap-4 sm:gap-6 pt-8 md:pt-10 max-w-7xl'>
                    {cards.map((item) => (
                        <div key={item.id} className='py-6 px-4 w-full gap-1 bg-light rounded-2xl flex flex-col justify-center items-center text-center shadow-xl md:shadow-2xl hover:shadow-2xl transition-shadow duration-300'>
                            <div className='bg-[#EBF3FF] p-4 rounded-2xl mb-4'>
                                {item?.icon || <FlashIcon width={28} height={28}/>}
                            </div>
                            <h1 className='font-semibold font-inter mb-2 text-base sm:text-lg md:text-lg text-dark'>{item?.title || "#Title"}</h1>
                            <p className='text-gra font-inte font-normal text-xs sm:text-sm md:text-[14px] px-2 sm:px-4'>
                                {item?.desc || 'Description is missing'}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Problem
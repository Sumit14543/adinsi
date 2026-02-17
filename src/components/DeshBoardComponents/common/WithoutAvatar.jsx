import React from 'react'

const WithoutAvatar = ({ name }) => {
    // Logic to get initials (e.g., "Ayal Khan" -> "AK")
    console.log("name:",name)
    const initials = name
        ? name.split(" ").map(word => word[0]).join("").toUpperCase()
        : "??";

    return (
        <div className='w-12 h-12 bg-[#53D05333] rounded-full flex justify-center items-center'>
            <p className='font-inter font-bold text-[16px] text-[#31A331] leading-6'>
                {initials}
            </p>
        </div>
    )
}

export default WithoutAvatar

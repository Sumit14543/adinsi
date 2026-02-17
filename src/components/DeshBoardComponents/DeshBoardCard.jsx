import React from 'react'
import { CrocryIcon } from '../../assets/SvgIcons/SvgIcons'

const DeshBoardCard = ({ item }) => {
    console.log(item)
    
    // Function to determine text color based on percentage value
    const getPercentageColor = (percentageText) => {
        if (!percentageText) return '#00A63E'; // default green
        
        // Check if percentage contains negative sign
        if (percentageText.includes('-')) {
            return '#EF4444'; // red for negative
        }
        // Check if percentage contains 0 or shows no change
        if (percentageText.includes('0%') || percentageText.toLowerCase().includes('no change')) {
            return '#6B7280'; // gray for zero/no change
        }
        // Default to green for positive
        return '#00A63E';
    };

    const percentageColor = getPercentageColor(item?.des);

    return (
        <div className='flex flex-col justify-between bg-light border border-bordrColor rounded-2xl w-full h-40 p-4 '>
            <div className='flex flex-row items-center justify-between'>
                <h1 className='text-[#4A5565] text-sm font-inter font-normal leading-5'>{ item?.title || 'Total Orders Today'}</h1>
                <div className={`flex w-10 h-10 rounded-xl justify-center items-center ${item?.iconBgClass || 'bg-blue-50'}`}>
                    {item?.icon ? item?.icon : <CrocryIcon />}
                </div>
            </div>

            <div className='flex flex-col'>
                <h1 className='font-inter font-bold text-3xl text-dark leading-9'>{item?.value || 47}</h1>
                <p 
                    className='font-inter mt-3 font-normal text-sm leading-5' 
                    style={{ color: percentageColor }}
                >
                    {item?.des || '+12% from yesterday'}
                </p>
            </div>
        </div>
    )
}

export default DeshBoardCard
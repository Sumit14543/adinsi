import React from 'react'
import { EditIcon, NextArrowIcon } from '../../../assets/SvgIcons/SvgIcons'

const NextButton = ({ 
    title, 
    icon, 
    onClick, 
    className, 
    titleClass,
    disabled,
    hoverClass = 'hover:bg-green-600' // Default hover class
}) => {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`flex flex-row items-center justify-center  ${hoverClass} px-3 py-2  gap-3 ${className || ''}`}
        >
           
            <p className={`font-inter font-medium text-[16px] leading-6 ${titleClass || 'text-light'}`}>
                {title || 'Edit Store'}
            </p>
             <span>
                <NextArrowIcon/>
            </span>
        </button>
    )
}

export default NextButton
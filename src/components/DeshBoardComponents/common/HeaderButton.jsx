import React from 'react'
import { EditIcon } from '../../../assets/SvgIcons/SvgIcons'

const HeaderButton = ({ 
    title, 
    icon, 
    onClick, 
    className, 
    titleClass,
    hoverClass = 'hover:bg-green-600' // Default hover class
}) => {
    return (
        <button
            onClick={onClick}
            className={`flex flex-row items-center justify-center bg-green ${hoverClass} px-3 py-2 rounded-lg gap-3 ${className || ''}`}
        >
            <span>
                {icon}
            </span>
            <p className={`font-inter font-medium text-[16px] leading-6 ${titleClass || 'text-light'}`}>
                {title || 'Edit Store'}
            </p>
        </button>
    )
}

export default HeaderButton
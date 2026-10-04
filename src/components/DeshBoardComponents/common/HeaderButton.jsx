import React from 'react'
import { EditIcon } from '../../../assets/SvgIcons/SvgIcons'

const HeaderButton = ({ 
    title, 
    icon, 
    onClick, 
    className, 
    titleClass,
    hoverClass = 'hover:bg-green-600', // Default hover class
    disabled = false,
    tooltip
}) => {
    return (
        <div className="relative group">
            <button
                type="button"
                onClick={disabled ? undefined : onClick}
                disabled={disabled}
                className={`flex flex-row items-center justify-center px-3 py-2 gap-3 ${hoverClass} ${className || ''} ${disabled ? 'cursor-not-allowed opacity-50 hover:opacity-50' : 'cursor-pointer'}`}
            >
                <span>
                    {icon}
                </span>
                <p className={`font-inter font-medium text-[16px] leading-6 ${titleClass || 'text-light'}`}>
                    {title || 'Edit Store'}
                </p>
            </button>
            {tooltip && (
                <div
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-3 py-1 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap"
                    style={{ zIndex: 50 }}
                >
                    {tooltip}
                </div>
            )}
        </div>
    )
}

export default HeaderButton
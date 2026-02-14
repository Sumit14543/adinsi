import React from 'react'
import { Invoice2Icon, RightErrowIcon } from '../../assets/SvgIcons/SvgIcons'

export const InvoiceButton = ({ onClick, className = '' }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <div 
      onClick={handleClick}
      className={`
        bg-light border rounded-[10px] border-bordrColor 
        flex flex-row px-4 py-2 items-center justify-between gap-2
        cursor-pointer hover:bg-gray-100 transition-colors duration-200
        ${className}
      `}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <Invoice2Icon />
      <h1 className='font-inter font-medium text-dark text-sm'>Invoice</h1>
      <RightErrowIcon />
    </div>
  )
}
// components/AppDownloadButton.jsx
import React from 'react';

const AppDownloadButton = ({ 
  icon: Icon, 
  topText, 
  bottomText, 
  onClick, 
  className = '',
  iconClassName = '',
  textClassName = ''
}) => {
  return (
    <button 
      onClick={onClick}
      className={`
        bg-[#8FC640] 
        hover:bg-[#8FC640] 
        gap-2 px-2 py-2.5 
        sm:px-1.5 sm:py-3 
        md:px-6 md:py-3 
        rounded-2xl 
        justify-center items-center 
        flex flex-row 
        transition-all duration-300 
        hover:scale-105 
        active:scale-95 
        hover:shadow-xl 
        hover:shadow-orange-400/40 
        hover:ring-2 
        hover:ring-orange-300/50
        backdrop-blur-sm
        ${className}
      `}
    >
      {Icon && <Icon className={`w-5 h-5 sm:w-5.5 sm:h-5.5 md:w-6 md:h-6 ${iconClassName}`} />}
      <div className={`text-left ${textClassName}`}>
        <h1 className='text-orange-200/90 font-inter  hover:text-orange-200 text-xs sm:text-xs md:text-sm font-semiboldtransition-colors'>{topText}</h1>
        <h1 className='text-light font-inter  text-xs sm:text-sm md:text-sm font-bold transition-colors'>{bottomText}</h1>
      </div>
    </button>
  );
};

export default AppDownloadButton;
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BackArrowIcon } from '../../assets/SvgIcons/SvgIcons';

const BackButton = ({
    fallbackPath = '/',
    onClick,
    className = '',
    iconClassName = '',
    showLabel = false,
    label = 'Back'
}) => {
    const navigate = useNavigate();

    const handleGoBack = () => {
        // Check if there's history to go back to
        if (window.history.length > 2) {
            navigate(-1); // Go back one step in history
        } else {
            navigate(fallbackPath); // Go to fallback path if no history
        }

        // Call custom onClick if provided
        if (onClick) {
            onClick();
        }
    };

    return (
        <div
            onClick={handleGoBack}
            className={`
        bg-white flex border w-10 h-10 justify-center items-center 
        border-bordrColor rounded-[10px] cursor-pointer
        hover:bg-gray-50 transition-colors duration-200
        ${className}
      `}
            role="button"
            tabIndex={0}
            aria-label="Go back"
        >
            <BackArrowIcon width={20} height={20} className={iconClassName} />
            {showLabel && <span className="ml-2 text-sm">{label}</span>}
        </div>
    );
};

export default BackButton;
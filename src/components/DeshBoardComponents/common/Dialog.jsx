// components/Common/Dialog.jsx
import React, { useEffect, useId } from 'react';
import { XIcon } from '../../../assets/SvgIcons/SvgIcons';
import { lockBodyScroll } from '../../../lib/bodyScrollLock';

const Dialog = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'sm', // sm, md, lg, xl, full
  showCloseButton = true,
  closeOnClickOutside = false,
  closeOnEsc = false,
  className = '',
}) => {
  const titleId = useId();
  
  // Handle ESC key press (disabled by default so popups only close via cross/buttons)
  useEffect(() => {
    if (!isOpen) return;

    const handleEscKey = (event) => {
      if (closeOnEsc && event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscKey);
    const unlockBodyScroll = lockBodyScroll(document.body);

    return () => {
      document.removeEventListener('keydown', handleEscKey);
      unlockBodyScroll();
    };
  }, [isOpen, closeOnEsc, onClose]);

  // Handle click outside - disabled globally so dialogs only close via cross, close, save or cancel
  const handleOutsideClick = (e) => {
    // Popup should never close when clicking outside
    return;
  };

  if (!isOpen) return null;

  // Size classes
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-6xl',
  };

  // Check if title exists and is not empty
  const hasTitle = Boolean(title && (typeof title === 'string' ? title.trim() !== '' : true));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 bg-opacity-50 transition-opacity"
    >
      <div
        className={`bg-white rounded-2xl pb-5 shadow-xl w-full ${className ? className : sizeClasses[size]} transform transition-all`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={hasTitle ? titleId : undefined}
      >
        {/* Header */}
        <div className={`flex items-center ${hasTitle ? 'justify-between' : 'justify-end'} px-6 pt-4`}>
          {hasTitle && (
            typeof title === 'string' ? (
              <h2 id={titleId} className="text-xl font-semibold text-dark">
                {title}
              </h2>
            ) : (
              <div id={titleId} className="flex items-center">
                {title}
              </div>
            )
          )}
          {showCloseButton && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Close dialog"
            >
              <XIcon width={20} height={20} />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="px-6 py-4 max-h-[80vh] overflow-y-auto">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="px-6 pt-3 border-t border-gray-100">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dialog;

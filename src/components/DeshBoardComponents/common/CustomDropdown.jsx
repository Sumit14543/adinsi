import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

/**
 * CustomDropdown - Unified, system-level dropdown component.
 * Replaces native HTML <select> tags across the application to ensure
 * pixel-perfect consistency across Windows, Mac, iOS, Android and all browsers.
 *
 * @param {string|number} value - Selected value
 * @param {function} onChange - Callback function triggered on selection: onChange(value, option)
 * @param {Array<string|object>} options - Array of string values or { value, label, icon } objects
 * @param {string} placeholder - Default placeholder text
 * @param {string} className - Additional CSS classes for container
 * @param {string} triggerClassName - Additional CSS classes for trigger button
 * @param {string} menuClassName - Additional CSS classes for dropdown popup menu
 * @param {boolean} disabled - Disable the dropdown
 * @param {React.ReactNode} icon - Optional icon to show at start of trigger button
 * @param {boolean} showCheckmark - Whether to show checkmark icon on selected item (default: false)
 */
const CustomDropdown = ({
  value,
  onChange,
  options = [],
  placeholder = 'Select...',
  className = '',
  triggerClassName = '',
  menuClassName = '',
  disabled = false,
  icon = null,
  showCheckmark = false,
  name = '',
  direction = 'down',
  align = 'left',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Normalize options into { value, label, icon } objects
  const normalizedOptions = options.map((opt) => {
    if (typeof opt === 'object' && opt !== null) {
      return {
        value: opt.value !== undefined ? opt.value : opt.label,
        label: opt.label !== undefined ? opt.label : String(opt.value),
        icon: opt.icon || null,
        ...opt,
      };
    }
    return {
      value: opt,
      label: String(opt),
      icon: null,
    };
  });

  // Helper for loose equality check (handles string vs number, e.g. 1 vs "1")
  const isMatch = (optVal, val) => {
    if (optVal === val) return true;
    if (val !== '' && val !== null && val !== undefined && optVal !== '' && optVal !== null && optVal !== undefined) {
      return String(optVal) === String(val);
    }
    return false;
  };

  // Find currently selected option object
  const currentOption =
    normalizedOptions.find((opt) => isMatch(opt.value, value)) ||
    normalizedOptions.find((opt) => isMatch(opt.label, value));
  const hasValue = value !== '' && value !== null && value !== undefined;
  const displayLabel = currentOption ? currentOption.label : (hasValue ? value : placeholder);

  // Handle outside clicks to close the dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (opt) => {
    if (disabled) return;
    setIsOpen(false);
    if (onChange) {
      onChange(opt.value, opt);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative inline-block text-left ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => {
          e.stopPropagation();
          if (!disabled) setIsOpen((prev) => !prev);
        }}
        className={`w-full flex items-center justify-between gap-3 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-medium text-gray-700 hover:border-gray-300 focus:outline-none focus:border-gray-400 transition-colors cursor-pointer select-none ${
          disabled ? 'opacity-50 cursor-not-allowed bg-gray-50' : ''
        } ${isOpen ? 'border-gray-400 ring-1 ring-gray-200' : ''} ${triggerClassName}`}
      >
        <span className="flex items-center gap-2 truncate min-w-0">
          {icon && <span className="shrink-0 text-gray-500">{icon}</span>}
          {currentOption?.icon && <span className="shrink-0">{currentOption.icon}</span>}
          <span className={`whitespace-nowrap ${!currentOption && !hasValue ? 'text-gray-400 font-normal' : ''}`}>{displayLabel}</span>
        </span>
        <ChevronDown
          width={16}
          height={16}
          stroke="currentColor"
          className={`shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu Popup */}
      {isOpen && (
        <div
          className={`absolute z-50 ${
            direction === 'up' ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          } ${align === 'right' ? 'right-0' : 'left-0'} min-w-full w-max max-w-sm sm:max-w-md bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden py-1 max-h-60 overflow-y-auto animate-in fade-in duration-150 ${menuClassName}`}
        >
          {normalizedOptions.length === 0 ? (
            <div className="px-4 py-2.5 text-xs text-gray-400 text-center">
              No options available
            </div>
          ) : (
            normalizedOptions.map((opt, idx) => {
              const isSelected = isMatch(opt.value, value);
              return (
                <div
                  key={`${opt.value}-${idx}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelect(opt);
                  }}
                  className={`px-4 py-2 text-sm cursor-pointer flex items-center justify-between transition-colors select-none ${
                    isSelected
                      ? 'bg-green-50 text-green-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    {opt.icon && <span className="shrink-0">{opt.icon}</span>}
                    <span className="whitespace-nowrap">{opt.label}</span>
                  </span>
                  {showCheckmark && isSelected && (
                    <Check width={14} height={14} className="text-green-600 shrink-0 ml-2" />
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Check, X, Search } from 'lucide-react';

/**
 * MultiSelectDropdown - Unified multi-select dropdown with checkboxes.
 *
 * @param {Array} selectedValues - Array of selected values/keys
 * @param {function} onChange - Callback function triggered on change: onChange(newSelectedArray)
 * @param {Array<string|object>} options - Array of options (string or { value, label, sublabel, badge })
 * @param {string} placeholder - Placeholder when no options are selected
 * @param {boolean} searchable - Show search input inside dropdown
 * @param {boolean} showSelectAll - Show Select All / Clear action bar
 * @param {string} className - Additional CSS for container
 * @param {string} triggerClassName - Additional CSS for trigger button
 * @param {string} menuClassName - Additional CSS for menu popup
 * @param {boolean} disabled - Disable trigger
 */
const MultiSelectDropdown = ({
  selectedValues = [],
  onChange,
  options = [],
  placeholder = 'Select options...',
  searchable = true,
  showSelectAll = true,
  className = '',
  triggerClassName = '',
  menuClassName = '',
  disabled = false,
  maxDisplayPills = 2,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef(null);

  // Normalize options to { value, label, sublabel, badge }
  const normalizedOptions = useMemo(() => {
    return options.map((opt) => {
      if (typeof opt === 'object' && opt !== null) {
        return {
          value: opt.value !== undefined ? opt.value : (opt.id !== undefined ? opt.id : opt.label),
          label: opt.label || opt.name || String(opt.value || ''),
          sublabel: opt.sublabel || opt.sku || opt.category || '',
          badge: opt.badge || null,
          raw: opt,
        };
      }
      return {
        value: opt,
        label: String(opt),
        sublabel: '',
        badge: null,
        raw: opt,
      };
    });
  }, [options]);

  // Filter options based on search query
  const filteredOptions = useMemo(() => {
    if (!searchTerm.trim()) return normalizedOptions;
    const q = searchTerm.toLowerCase();
    return normalizedOptions.filter((opt) =>
      opt.label.toLowerCase().includes(q) ||
      (opt.sublabel && opt.sublabel.toLowerCase().includes(q))
    );
  }, [normalizedOptions, searchTerm]);

  // Click outside to close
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

  const handleToggleOption = (val) => {
    if (disabled) return;
    const exists = selectedValues.some((v) => String(v) === String(val));
    let next;
    if (exists) {
      next = selectedValues.filter((v) => String(v) !== String(val));
    } else {
      next = [...selectedValues, val];
    }
    if (onChange) onChange(next);
  };

  const handleSelectAll = () => {
    if (disabled) return;
    const allVals = normalizedOptions.map((o) => o.value);
    if (onChange) onChange(allVals);
  };

  const handleClearAll = (e) => {
    if (e) e.stopPropagation();
    if (disabled) return;
    if (onChange) onChange([]);
  };

  // Find labels of selected items
  const selectedLabels = useMemo(() => {
    return selectedValues
      .map((val) => {
        const found = normalizedOptions.find((o) => String(o.value) === String(val));
        return found ? found.label : String(val);
      })
      .filter(Boolean);
  }, [selectedValues, normalizedOptions]);

  const allSelected = normalizedOptions.length > 0 && selectedValues.length === normalizedOptions.length;

  return (
    <div
      ref={containerRef}
      className={`relative inline-block w-full text-left ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Trigger Button */}
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={() => {
          if (!disabled) setIsOpen((prev) => !prev);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!disabled) setIsOpen((prev) => !prev);
          }
        }}
        className={`w-full flex items-center justify-between gap-2 bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-700 hover:border-gray-300 focus:outline-none focus:border-gray-400 transition cursor-pointer select-none min-h-[42px] ${
          disabled ? 'opacity-50 cursor-not-allowed bg-gray-50' : ''
        } ${isOpen ? 'border-[#00C950] ring-1 ring-[#00C950]/20' : ''} ${triggerClassName}`}
      >
        <div className="flex items-center gap-1.5 flex-wrap flex-1 min-w-0 pr-1">
          {selectedValues.length === 0 ? (
            <span className="text-gray-400 font-normal">{placeholder}</span>
          ) : (
            <>
              {selectedLabels.slice(0, maxDisplayPills).map((lbl, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 text-xs font-medium px-2 py-0.5 rounded-lg max-w-[180px] truncate"
                >
                  <span className="truncate">{lbl}</span>
                </span>
              ))}
              {selectedLabels.length > maxDisplayPills && (
                <span className="inline-flex items-center bg-gray-100 text-gray-700 text-xs font-semibold px-2 py-0.5 rounded-lg shrink-0">
                  +{selectedLabels.length - maxDisplayPills} more
                </span>
              )}
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-1">
          {selectedValues.length > 0 && !disabled && (
            <button
              type="button"
              onClick={handleClearAll}
              title="Clear all"
              className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <ChevronDown
            className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </div>

      {/* Dropdown Menu Popup */}
      {isOpen && (
        <div
          className={`absolute z-50 top-full mt-1.5 left-0 w-full min-w-[280px] bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden py-2 animate-in fade-in duration-150 ${menuClassName}`}
        >
          {/* Search Bar */}
          {searchable && normalizedOptions.length > 4 && (
            <div className="px-3 pb-2 pt-1 border-b border-gray-100">
              <div className="flex items-center gap-2 px-2.5 py-1.5 bg-gray-50 rounded-lg border border-gray-200 text-xs">
                <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search..."
                  className="w-full bg-transparent outline-none text-gray-800 placeholder:text-gray-400 text-xs"
                  onClick={(e) => e.stopPropagation()}
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSearchTerm('');
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Quick Actions (Select All / Clear) */}
          {showSelectAll && normalizedOptions.length > 1 && (
            <div className="px-3 py-1.5 flex items-center justify-between text-xs border-b border-gray-100 bg-gray-50/50">
              <span className="text-gray-500 font-medium">
                {selectedValues.length} of {normalizedOptions.length} selected
              </span>
              <div className="flex gap-2">
                {!allSelected ? (
                  <button
                    type="button"
                    onClick={handleSelectAll}
                    className="text-green-600 hover:text-green-700 font-semibold cursor-pointer"
                  >
                    Select All
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="text-red-500 hover:text-red-600 font-semibold cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Options List with Checkboxes */}
          <div className="max-h-60 overflow-y-auto divide-y divide-gray-50 py-1">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-3 text-xs text-gray-400 text-center">
                No matching options found
              </div>
            ) : (
              filteredOptions.map((opt, idx) => {
                const isSelected = selectedValues.some((v) => String(v) === String(opt.value));
                return (
                  <div
                    key={`${opt.value}-${idx}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleOption(opt.value);
                    }}
                    className={`px-3.5 py-2 text-xs flex items-center justify-between cursor-pointer transition select-none ${
                      isSelected
                        ? 'bg-green-50/70 text-gray-900'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1 pr-2">
                      {/* Checkbox */}
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {}} // Handled by div onClick
                        className="w-4 h-4 rounded border-gray-300 text-[#00C950] accent-[#00C950] focus:ring-[#00C950] cursor-pointer shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <span className={`block truncate ${isSelected ? 'font-semibold text-green-900' : 'font-normal'}`}>
                          {opt.label}
                        </span>
                        {opt.sublabel && (
                          <span className="block text-[11px] text-gray-500 truncate">
                            {opt.sublabel}
                          </span>
                        )}
                      </div>
                    </div>

                    {opt.badge && (
                      <span className="shrink-0 px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-600">
                        {opt.badge}
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;

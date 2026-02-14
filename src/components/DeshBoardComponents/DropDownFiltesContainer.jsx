import React, { useState } from 'react';
import { Calendar, Search, ChevronDown, X } from 'lucide-react';
import { SearchIcon } from '../../assets/SvgIcons/SvgIcons';

const DropDownFiltersContainer = ({
    onPaymentTypeChange,
    onDateRangeChange,
    onSearch,
    paymentTypes = ['All', 'ONLINE', 'COD', 'UPI', 'CARD'],
    className = ''
}) => {
    const [selectedPaymentType, setSelectedPaymentType] = useState('All');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [isPaymentDropdownOpen, setIsPaymentDropdownOpen] = useState(false);
    const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false);

    // Handle payment type selection
    const handlePaymentTypeSelect = (type) => {
        setSelectedPaymentType(type);
        setIsPaymentDropdownOpen(false);
        if (onPaymentTypeChange) {
            onPaymentTypeChange(type);
        }
    };

    // Handle date range application
    const handleApplyDateRange = () => {
        setIsDateDropdownOpen(false);
        if (onDateRangeChange && startDate && endDate) {
            onDateRangeChange({ startDate, endDate });
        }
    };

    // Handle clear date range
    const handleClearDateRange = () => {
        setStartDate('');
        setEndDate('');
        if (onDateRangeChange) {
            onDateRangeChange({ startDate: '', endDate: '' });
        }
    };

    // Handle search input
    const handleSearch = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        if (onSearch) {
            onSearch(value);
        }
    };

    // Handle search clear
    const handleClearSearch = () => {
        setSearchTerm('');
        if (onSearch) {
            onSearch('');
        }
    };

    return (
        <div className={`bg-light border rounded-[10px] border-[#00000014] mb-3 p-3 ${className}`}>
            <div className="flex flex-wrap items-center gap-3">

                {/* Payment Type Dropdown */}
                <div className="relative min-w-37.5">
                    <button
                        onClick={() => setIsPaymentDropdownOpen(!isPaymentDropdownOpen)}
                        className="w-full flex items-center justify-between gap-2 px-4 py-2.5 bg-white border border-[#E9E9E9] rounded-[10px] text-sm font-inter font-medium text-dark hover:border-gray-300 transition-colors"
                    >
                        <span>Payment: {selectedPaymentType}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isPaymentDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isPaymentDropdownOpen && (
                        <>
                            <div
                                className="fixed inset-0 z-10"
                                onClick={() => setIsPaymentDropdownOpen(false)}
                            />
                            <div className="absolute top-full left-0 mt-1 w-full bg-white border border-[#E9E9E9] rounded-[10px] shadow-lg z-20 py-1">
                                {paymentTypes.map((type) => (
                                    <button
                                        key={type}
                                        onClick={() => handlePaymentTypeSelect(type)}
                                        className={`w-full text-left px-4 py-2 text-sm font-inter hover:bg-gray-50 transition-colors ${selectedPaymentType === type
                                            ? 'bg-[#6789CE] text-white'
                                            : 'text-dark'
                                            }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* Date Range Dropdown */}
                <div className="relative min-w-50">
                    <button
                        onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
                        className="w-full flex items-center justify-between gap-2 px-4 py-2.5 bg-white border border-[#E9E9E9] rounded-[10px] text-sm font-inter font-medium text-dark hover:border-gray-300 transition-colors"
                    >
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-500" />
                            <span>
                                {startDate && endDate
                                    ? `${startDate} - ${endDate}`
                                    : 'Select Date Range'
                                }
                            </span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isDateDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isDateDropdownOpen && (
                        <>
                            <div
                                className="fixed inset-0 z-10"
                                onClick={() => setIsDateDropdownOpen(false)}
                            />
                            <div className="absolute top-full left-0 mt-1 w-full bg-white border border-[#E9E9E9] rounded-[10px] shadow-lg z-20 p-4">
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-xs font-inter font-medium text-gray-600 mb-1">
                                            Start Date
                                        </label>
                                        <input
                                            type="date"
                                            value={startDate}
                                            onChange={(e) => setStartDate(e.target.value)}
                                            className="w-full px-3 py-2 border border-[#E9E9E9] rounded-lg text-sm font-inter focus:outline-none focus:border-[#6789CE]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-inter font-medium text-gray-600 mb-1">
                                            End Date
                                        </label>
                                        <input
                                            type="date"
                                            value={endDate}
                                            onChange={(e) => setEndDate(e.target.value)}
                                            min={startDate}
                                            className="w-full px-3 py-2 border border-[#E9E9E9] rounded-lg text-sm font-inter focus:outline-none focus:border-[#6789CE]"
                                        />
                                    </div>
                                    <div className="flex gap-2 pt-2">
                                        <button
                                            onClick={handleApplyDateRange}
                                            disabled={!startDate || !endDate}
                                            className="flex-1 px-3 py-2 bg-[#6789CE] text-white text-sm font-inter font-medium rounded-lg hover:bg-[#5678BD] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            Apply
                                        </button>
                                        <button
                                            onClick={handleClearDateRange}
                                            className="px-3 py-2 border border-[#E9E9E9] text-dark text-sm font-inter font-medium rounded-lg hover:bg-gray-50 transition-colors"
                                        >
                                            Clear
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Search Bar */}
                <div className="flex-1 min-w-62.5 relative">
                    <div className="relative">
                        {/* Search Icon - Positioned absolutely on the left */}
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                            <SearchIcon stroke={'#7E6F67'} width={18} height={18} />
                        </div>

                        {/* Input with left padding for icon */}
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={handleSearch}
                            placeholder="Search by order, customer name..."
                            className="w-full pl-10 pr-10 py-2.5 bg-white border border-[#E9E9E9] rounded-[10px] text-sm font-inter placeholder:text-[#7E6F67] focus:outline-none focus:border-[#6789CE] transition-colors"
                        />

                        {/* Clear button - Positioned absolutely on the right */}
                        {searchTerm && (
                            <button
                                onClick={handleClearSearch}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2"
                            >
                                <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Active Filters Display */}
            {(selectedPaymentType !== 'All' || startDate || endDate || searchTerm) && (
                <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-[#E9E9E9]">
                    <span className="text-xs font-inter text-gray-500">Active Filters:</span>

                    {selectedPaymentType !== 'All' && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#6789CE]/10 text-[#6789CE] text-sm font-inter font-normal rounded">
                            Payment: {selectedPaymentType}
                            <button
                                onClick={() => handlePaymentTypeSelect('All')}
                                className="ml-1 hover:text-[#5678BD]"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </span>
                    )}

                    {startDate && endDate && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#6789CE]/10 text-[#6789CE] text-xs font-inter font-medium rounded">
                            Date: {startDate} - {endDate}
                            <button
                                onClick={handleClearDateRange}
                                className="ml-1 hover:text-[#5678BD]"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </span>
                    )}

                    {searchTerm && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#6789CE]/10 text-[#6789CE] text-xs font-inter font-medium rounded">
                            Search: "{searchTerm}"
                            <button
                                onClick={handleClearSearch}
                                className="ml-1 hover:text-[#5678BD]"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </span>
                    )}
                </div>
            )}
        </div>
    );
};

export default DropDownFiltersContainer;
import React, { useState, useEffect } from 'react'
import { Search, ChevronDown, Check, Filter } from 'lucide-react'

const FilterWithDropDown = ({ 
  onSearch, 
  onFilterChange,
  filters = [], // Array of filter objects
  searchPlaceholder = "Search...",
  showSearch = true,
  showFilterCount = true,
  className = ""
}) => {
  const [searchTerm, setSearchTerm] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('search') || '';
    } catch (e) {}
    return '';
  });
  const [isOpen, setIsOpen] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlFilter = params.get('filter');
      if (urlFilter) {
        const found = filters.find(f => 
          (f.value || '').toLowerCase() === urlFilter.toLowerCase() || 
          (f.label || '').toLowerCase() === urlFilter.toLowerCase()
        );
        if (found) return found.label;
      }
    } catch (e) {}
    return filters[0]?.label || 'All';
  });

  // On mount: if URL has filter or search, notify parent
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlFilter = params.get('filter');
      const urlSearch = params.get('search');
      if (urlFilter && onFilterChange) {
        const found = filters.find(f => 
          (f.value || '').toLowerCase() === urlFilter.toLowerCase() || 
          (f.label || '').toLowerCase() === urlFilter.toLowerCase()
        );
        if (found) onFilterChange(found);
      }
      if (urlSearch && onSearch) {
        onSearch(urlSearch);
      }
    } catch (e) {}
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    try {
      const url = new URL(window.location.href);
      if (value) {
        url.searchParams.set('search', value);
      } else {
        url.searchParams.delete('search');
      }
      url.searchParams.set('page', '1');
      window.history.replaceState({ ...window.history.state }, '', url.pathname + url.search);
    } catch (e) {}
    if (onSearch) onSearch(value);
  };

  const handleFilterSelect = (filter) => {
    setSelectedFilter(filter.label);
    setIsOpen(false);
    try {
      const url = new URL(window.location.href);
      if (filter.value && filter.value !== 'all') {
        url.searchParams.set('filter', filter.value);
      } else {
        url.searchParams.delete('filter');
      }
      url.searchParams.set('page', '1');
      window.history.replaceState({ ...window.history.state }, '', url.pathname + url.search);
    } catch (e) {}
    if (onFilterChange) onFilterChange(filter);
  };

  // Get active filter count
  const getActiveFilterCount = () => {
    if (!filters || filters.length === 0) return 0;
    // You can customize this logic based on your needs
    // For now, it counts filters that are not the default "All" option
    return filters.filter(f => f.value !== 'all' && f.value !== '').length;
  }

  const activeFilterCount = getActiveFilterCount();

  return (
    <div className={`p-3 border border-bordrColor rounded-lg bg-white ${className}`}>
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search Bar */}
        {showSearch && (
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none bg-white text-gray-700 placeholder-gray-400"
            />
          </div>
        )}

        {/* Filter Dropdown */}
        {filters.length > 0 && (
          <div className="relative sm:w-48">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg flex items-center justify-between text-gray-700 hover:border-gray-300 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Filter size={16} className="text-gray-500" />
                <span>{selectedFilter}</span>
                {showFilterCount && activeFilterCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 bg-blue-100 text-blue-600 text-xs rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </div>
              <ChevronDown 
                size={18} 
                className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
              <>
                {/* Backdrop for closing on outside click */}
                <div 
                  className="fixed inset-0 z-10"
                  onClick={() => setIsOpen(false)}
                />
                
                {/* Dropdown options */}
                <div className="absolute z-20 top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                  {filters.map((filter, index) => (
                    <button
                      key={filter.value || index}
                      onClick={() => handleFilterSelect(filter)}
                      className="w-full px-4 py-2.5 text-left hover:bg-gray-50 flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        {filter.icon && filter.icon}
                        <span className={selectedFilter === filter.label ? 'text-green-600 font-medium' : 'text-gray-700'}>
                          {filter.label}
                          {filter.count !== undefined && (
                            <span className="ml-2 text-xs text-gray-500">({filter.count})</span>
                          )}
                        </span>
                      </div>
                      {selectedFilter === filter.label && (
                        <Check size={16} className="text-green-600" />
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default FilterWithDropDown
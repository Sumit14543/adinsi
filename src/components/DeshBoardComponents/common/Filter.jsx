import React, { useState, useEffect } from 'react'
import { SearchIcon } from '../../../assets/SvgIcons/SvgIcons'

const Filter = ({ 
  onFilterChange, 
  onSearch,
  tabs = [], // Receive tabs from parent
  defaultTab = 'all',
  showSearch = true,
  searchPlaceholder = "Search..."
}) => {
  const [activeTab, setActiveTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlTab = params.get('tab');
      if (urlTab && tabs.some(t => t.id === urlTab.toLowerCase())) return urlTab.toLowerCase();
    } catch (e) {}
    return defaultTab;
  });

  const [searchTerm, setSearchTerm] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('search') || '';
    } catch (e) {}
    return '';
  });

  // On mount: if URL already has tab or search, notify parent
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlTab = params.get('tab');
      const urlSearch = params.get('search');
      if (urlTab || urlSearch) {
        const isUrlTabValid = urlTab && tabs.some(t => t.id === urlTab.toLowerCase());
        const effectiveTab = isUrlTabValid ? urlTab.toLowerCase() : defaultTab;
        if (!isUrlTabValid && urlTab) {
          const url = new URL(window.location.href);
          if (effectiveTab && effectiveTab !== 'all') {
            url.searchParams.set('tab', effectiveTab);
          } else {
            url.searchParams.delete('tab');
          }
          window.history.replaceState({ ...window.history.state }, '', url.pathname + url.search);
        }
        if (onFilterChange) {
          onFilterChange({ tab: effectiveTab, search: urlSearch || searchTerm });
        }
        if (urlSearch && onSearch) {
          onSearch(urlSearch);
        }
      }
    } catch (e) {}
  }, []);

  // Update active tab when defaultTab or tabs change from parent
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlTab = params.get('tab');
      if (urlTab && tabs.some(t => t.id === urlTab.toLowerCase())) {
        setActiveTab(urlTab.toLowerCase());
      } else if (!tabs.some(t => t.id === activeTab)) {
        setActiveTab(defaultTab);
      }
    } catch (e) {
      setActiveTab(defaultTab);
    }
  }, [defaultTab, tabs, activeTab]);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    try {
      const url = new URL(window.location.href);
      if (tabId && tabId !== 'all') {
        url.searchParams.set('tab', tabId);
      } else {
        url.searchParams.delete('tab');
      }
      url.searchParams.set('page', '1');
      window.history.replaceState({ ...window.history.state }, '', url.pathname + url.search);
    } catch (e) {}
    if (onFilterChange) {
      onFilterChange({ tab: tabId, search: searchTerm });
    }
  };

  const handleSearchChange = (e) => {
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
    if (onSearch) {
      onSearch(value);
    }
    if (onFilterChange) {
      onFilterChange({ tab: activeTab, search: value });
    }
  };

  const getTabColor = (tabLabel) => {
    // Convert tab label to lowercase for comparison
    const label = tabLabel.toLowerCase();
    
    switch (label) {
      case 'all':
        return 'bg-[#00A63E]';
      case 'active':
        return 'bg-[#00A63E]';
      case 'inactive':
        return 'bg-[#4A5565]';
      case 'blocked':
        return 'bg-[#E7000B]';
      default:
        return 'bg-[#00A63E]';
    }
  }

  // If no tabs provided, don't render the filter
  if (!tabs || tabs.length === 0) {
    return null;
  }

  return (
    <div className='bg-white border-2 border-bordrColor rounded-xl p-4'>
      <div className="flex items-center gap-4">
        {/* Search Bar - conditionally rendered */}
        {showSearch && (
          <div className="relative flex-1">
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full px-4 py-2 pl-10 pr-4 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <SearchIcon className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" stroke="currentColor" />
          </div>
        )}

        {/* Tabs */}
        <div className={`flex space-x-2 ${!showSearch ? 'ml-auto' : ''}`}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`
                px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 whitespace-nowrap cursor-pointer
                ${activeTab === tab.id
                  ? `${getTabColor(tab.label)} text-white`
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {tab.label} {tab.count !== undefined && `(${tab.count})`}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Filter
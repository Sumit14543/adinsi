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
  const [activeTab, setActiveTab] = useState(defaultTab)
  const [searchTerm, setSearchTerm] = useState('')

  // Update active tab when defaultTab changes from parent
  useEffect(() => {
    setActiveTab(defaultTab)
  }, [defaultTab])

  const handleTabClick = (tabId) => {
    setActiveTab(tabId)
    if (onFilterChange) {
      onFilterChange({ tab: tabId, search: searchTerm })
    }
  }

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    if (onSearch) {
      onSearch(value)
    }
    if (onFilterChange) {
      onFilterChange({ tab: activeTab, search: value })
    }
  }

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
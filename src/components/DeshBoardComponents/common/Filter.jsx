import React, { useState } from 'react'
import { SearchIcon } from '../../../assets/SvgIcons/SvgIcons'

const Filter = ({ onFilterChange, onSearch }) => {
  const [activeTab, setActiveTab] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const tabs = [
    { id: 'all', label: 'All', count: 6 },
    { id: 'active', label: 'Active', count: 4 },
    { id: 'inactive', label: 'Inactive', count: 1 },
    { id: 'blocked', label: 'Blocked', count: 1 }
  ]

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
    switch (tabLabel) {
      case 'All':
        return 'bg-[#00A63E]';
      case 'Active':
        return 'bg-[#00A63E]';
      case 'Inactive':
        return 'bg-[#4A5565]';
      case 'Blocked':
        return 'bg-[#E7000B]';
      default:
        return 'bg-[#00A63E]';
    }
  }

  return (
    <div className='bg-white border-2 border-bordrColor rounded-xl p-4'>
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full px-4 py-2 pl-10 pr-4 text-sm border border-gray-300 rounded-lg focus:outline-none"
          />
          <SearchIcon className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" stroke="currentColor" />
        </div>

        {/* Tabs */}
        <div className="flex space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`
                px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 whitespace-nowrap
                ${activeTab === tab.id
                  ? `${getTabColor(tab.label)} text-white`  // Added space before text-white
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {`${tab.label} (${tab.count})`}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Filter
// components/DeshBoardComponents/TableFilter.jsx
import React, { useState, useEffect } from 'react'

const TableFilter = ({ 
  filterData = [], 
  initialTab = 'All',
  onTabChange,
  badgeKey = 'badge', // Customizable badge key
  nameKey = 'name',    // Customizable name key
  idKey = 'id',        // Customizable id key
  className = ''
}) => {
  const [selectedTab, setSelectedTab] = useState(initialTab);

  // Update selected tab if initialTab changes from parent
  useEffect(() => {
    setSelectedTab(initialTab);
  }, [initialTab]);

  const handleTabClick = (tabName, tabData) => {
    setSelectedTab(tabName);
    if (onTabChange) {
      onTabChange(tabName, tabData);
    }
  };

  // If no filter data provided, return null
  if (!filterData.length) return null;

  return (
    <div className={`bg-light border rounded-[10px] border-[#00000014] mb-5 p-2 ${className}`}>
      <div className='flex flex-wrap gap-2'>
        {filterData.map((item) => {
          const isSelected = selectedTab === item[nameKey];
          const badgeCount = item[badgeKey];
          
          return (
            <button
              key={item[idKey]}
              onClick={() => handleTabClick(item[nameKey], item)}
              className={`px-4 py-2 flex items-center gap-2 text-sm font-inter font-medium rounded-[10px] transition-colors ${
                isSelected 
                  ? 'bg-[#6789CE] text-white' 
                  : 'bg-transparent text-[#7E6F67] hover:bg-gray-100'
              }`}
            >
              <span>{item[nameKey]}</span>
              {badgeCount !== undefined && badgeCount !== null && (
                <span className={`text-xs font-inter font-medium w-5 h-5 rounded-full flex items-center justify-center ${
                  isSelected 
                    ? 'bg-white text-dark' 
                    : 'bg-[#F4F2F0] text-[#533D2D]'
                }`}>
                  {badgeCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  )
}

export default TableFilter
import React from 'react';
import { useLocation } from 'react-router-dom';
import { useDashboard } from '../../hooks/useDashboard';

const Header = () => {
  const { getCurrentTabData } = useDashboard();
  const currentTab = getCurrentTabData();

  const titleToDisplay = currentTab?.title || 'Dashboard';

  return (
    <div className='flex w-full justify-between items-center bg-white h-14 px-4 lg:px-6 border-b border-gray-200'>
      <h1
        key={titleToDisplay}
        className='text-lg lg:text-xl font-semibold text-gray-800 truncate'
      >
        {titleToDisplay}
      </h1>
    </div>
  );
};

export default Header;

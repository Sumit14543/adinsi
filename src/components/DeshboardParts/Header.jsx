import { LogOut } from 'lucide-react'
import React from 'react'
import { useDashboard } from '../../context/DeshBoardContext'
import { useAuth } from '../../context/AuthContext'

const Header = () => {
  const { getCurrentTabData } = useDashboard();
  const { logout, user } = useAuth();
  const currentTab = getCurrentTabData();

  

  return (
    <div className='flex w-full justify-between items-center bg-white h-14 px-4 lg:px-6 border-b border-gray-200'>
      <h1
        key={currentTab.title}
        className='text-lg lg:text-xl font-semibold text-gray-800 truncate'
      >
        {currentTab.title}
      </h1>

     
    </div>
  )
}

export default Header
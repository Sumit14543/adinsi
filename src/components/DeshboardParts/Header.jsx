import { LogOut, Bell, Settings } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useDashboard } from '../../context/DeshBoardContext'
import { useAuth } from '../../context/AuthContext' // Import useAuth

const Header = () => {
  const { getCurrentTabData } = useDashboard();
  const { logout, user } = useAuth(); // Get logout function from AuthContext
  const currentTab = getCurrentTabData();



  return (
    <div className='flex w-full justify-between items-center bg-white h-14 px-6 pl-20 border-b border-gray-200'>
      <div>
        <h1
          key={currentTab.title}
          className='text-xl font-semibold text-gray-800 animate-fade-in'
        >
          {currentTab.title}
        </h1>
      </div>
      
     
    </div>
  )
}

export default Header
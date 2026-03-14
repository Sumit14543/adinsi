import React, { useState } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import { NotificationIcon, ProtectedIcon, SettingIcon, SettingsIcon, TruckIcon } from '../../../assets/SvgIcons/SvgIcons'
import General from './General';
import Delivery from './Delivery';
import Notifications from './Notifications';
import Security from './Security';

const Settings = () => {
  const [selectedTab, setSelectedtab] = useState('General');

  const tabs = [
    {
      title: 'General',
      icon: <SettingsIcon width={20} height={20} stroke={'currentColor'} />
    },
    {
      title: 'Delivery',
      icon: <TruckIcon width={20} height={20} stroke={'currentColor'} />
    },
    {
      title: 'Notifications',
      icon: <NotificationIcon width={20} height={20} stroke={'currentColor'} />
    },
    {
      title: 'Security',
      icon: <ProtectedIcon width={20} height={20} stroke={'currentColor'} />
    },
  ]

  const getBody = (tab) => {
    switch (tab) {
      case 'General':
        return <General/>
      case 'Delivery':
        return <Delivery/>
      case 'Notifications':
        return <Notifications/>
      case 'Security':
        return <Security/>
      default:
        return 'np data match';
    }
  }
  return (
    <div className='w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50'>
      {/* Header */}
      <div className='flex justify-between items-center mb-4'>
        <Title
          title={'Settings'}
          des={'Configure platform settings and preferences'}
        />
      </div>

      {/* <tab conatiner  */}
      <div className='bg-[#ECEBEA] rounded-xl gap-2 flex p-2'>
        {
          tabs.map((item, index) => (
            <div
              onClick={() => setSelectedtab(item.title)}
              className={`${selectedTab === item.title ? 'bg-white text-dark' : 'text-[#9B9B9B]'} rounded-xl w-full flex items-center justify-center gap-2 px-4 py-2`}>
              {item.icon}
              <p>{item.title}</p>
            </div>

          ))
        }


      </div>

      <div className='mt-4  wifull'>
        {getBody(selectedTab)}
      </div>
    </div>
  )
}

export default Settings
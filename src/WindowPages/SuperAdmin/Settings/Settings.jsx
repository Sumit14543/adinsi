import React, { useState, useRef, useEffect } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import { NotificationIcon, ProtectedIcon, SettingIcon, SettingsIcon, TruckIcon } from '../../../assets/SvgIcons/SvgIcons'
import General from './General';
import Delivery from './Delivery';
import Notifications from './Notifications';
import Security from './Security';

const Settings = () => {
  const [selectedTab, setSelectedtab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('tab') || '').toLowerCase().trim();
      const valid = ['general', 'delivery', 'notifications', 'security'];
      const matched = valid.find(v => v === q);
      if (matched) return matched.charAt(0).toUpperCase() + matched.slice(1);
      const saved = sessionStorage.getItem('settings_selected_tab');
      if (saved && ['General', 'Delivery', 'Notifications', 'Security'].includes(saved)) return saved;
    } catch {}
    return 'General';
  });

  useEffect(() => {
    try {
      sessionStorage.setItem('settings_selected_tab', selectedTab);
      const url = new URL(window.location.href);
      if (selectedTab !== 'General') url.searchParams.set('tab', selectedTab.toLowerCase());
      else url.searchParams.delete('tab');
      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch {}
  }, [selectedTab]);
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, transform: 'translateX(0)' });
  const tabRefs = useRef([]);

  useEffect(() => {
    const el = tabRefs.current[0];
    if (el) {
      setIndicatorStyle({
        width: el.offsetWidth,
        transform: `translateX(${el.offsetLeft}px)`
      });
    }
  }, []);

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

      {/* <tab container  */}
      <div className='bg-[#ECEBEA] rounded-xl gap-2 flex p-2 relative'>
        <div
          className='absolute top-2 bottom-2 bg-white rounded-xl shadow-sm transition-all duration-300 ease-in-out z-0'
          style={indicatorStyle}
        />
        {
          tabs.map((item, index) => (
            <div
              ref={(el) => (tabRefs.current[index] = el)}
              onClick={() => {
                setSelectedtab(item.title);
                const el = tabRefs.current[index];
                if (el) {
                  setIndicatorStyle({
                    width: el.offsetWidth,
                    transform: `translateX(${el.offsetLeft}px)`
                  });
                }
              }}
              className={`${selectedTab === item.title ? 'text-dark' : 'text-[#9B9B9B]'} rounded-xl w-full flex items-center justify-center gap-2 px-4 py-2 relative z-10`}>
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
import React, { useState } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import { toast } from 'sonner'
import { PlusIcon } from '../../../assets/SvgIcons/SvgIcons'
import { Printer } from 'lucide-react'
import InventoryThresholds from '../StockAlerts/InventoryThresholds'
import Notifications from '../StockAlerts/Notifications'
import Picklists from './components.jsx/Picklists'
import PackingStation from './components.jsx/PackingStation'
import { printCustomerShippingLabel } from './components.jsx/printShippingLabel'

const Picklist = () => {
  const [selectedTab, setselectedTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('tab') || '').toLowerCase().trim();
      if (q === 'packing' || q === 'packing-station' || q === 'packing_station' || params.get('order')) return 'Packing Station';
      if (q === 'picklists' || q === 'picklist') return 'Picklists';
      const saved = sessionStorage.getItem('storeadmin_picklist_tab');
      if (saved && (saved === 'Picklists' || saved === 'Packing Station')) return saved;
    } catch {}
    return 'Picklists';
  });

  React.useEffect(() => {
    try {
      sessionStorage.setItem('storeadmin_picklist_tab', selectedTab);
      const url = new URL(window.location.href);
      if (selectedTab === 'Packing Station') {
        url.searchParams.set('tab', 'packing-station');
      } else {
        url.searchParams.delete('tab');
        url.searchParams.delete('order');
        url.searchParams.delete('step');
      }
      window.history.replaceState({ ...window.history.state, usr: { ...window.history.state?.usr, tab: selectedTab } }, '', url.pathname + url.search);
    } catch {}
  }, [selectedTab]);


  const badge = [
    {
      title: "Pending",
      value: 8,
    },
    {
      title: "Picking",
      value: 2,
    },
    {
      title: "Packing",
      value: 5,
    },
    {
      title: "Ready to Dispatch",
      value: 1,
    },

  ];

  const tabs = [
    {
      title: 'Picklists',
      badge: 0
    },
    {
      title: 'Packing Station',
      badge: 3
    }
  ]

  const getValueColor = (title) => {
    switch (title) {
      case "Pending":
        return "text-dark";
      case "Picking":
        return "text-[#E7000B]";
      case "Packing":
        return "text-[#155DFC]";
      case "Ready to Dispatch":
        return "text-[#00A63E]";

      default:
        return 'text-dark';
    }
  };

  const handleHeaderPrint = () => {
    printCustomerShippingLabel({
      orderId: 'ORD-2024-1234',
      picklistId: 'PL-2024-001',
      customerName: 'Rahul Sharma',
      customerPhone: '+91 98765 43210',
      customerAddress: '34 Electronic City Phase 2, Bangalore - 560100',
      totalCount: 3
    });
  };

  return (
    <div className='w-full h-full px-5 py-3 pb-30 overflow-y-auto hide-scrollbar bg-gray-50'>


      {/* Header  */}
      <div className='flex items-center justify-between px-4'>
        <Title title={'Picklist & Packing Station'} des={'Manage order picking and packing workflow'} desClassName={'text-[16px] text-[#4A5565]'} titleClassName={'font-bold text-[24px]'} />
        <button
          type="button"
          onClick={handleHeaderPrint}
          className="flex items-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3.5 py-2 rounded-xl shadow-2xs font-inter text-xs font-semibold transition-colors cursor-pointer"
          title="Print Shipping Label"
        >
          <Printer className="w-4 h-4 text-gray-600" />
          <span>Print</span>
        </button>
      </div>

      {/* badge  */}
      {/* status cards */}
      <div className='grid grid-cols-4 gap-4 mt-4'>
        {badge.map((item, index) => (
          <div key={index} className='bg-white flex flex-col justify-between px-5 py-4 gap-2 w-full border-2 rounded-2xl border-gray-100 '>
            <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getValueColor(item.title)}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>


      {/* Tabs */}
      <div>
        <div className='inline-flex gap-2 bg-[#E1E2E080] px-2 py-1 mt-4 rounded-2xl'>
          {tabs.map((item, index) => (
            <button
              key={index}
              onClick={() => setselectedTab(item.title)}
              className={`px-3 py-2 relative rounded-xl ${selectedTab === item.title ? 'text-dark bg-white' : 'text-[#7E6F67]'} transition-all duration-100`}
            >
              {item.title}
              {
                item.badge > 0 && <span className='w-5 h-5 justify-center font-medium items-center text-white text-xs flex absolute -top-1 -right-2 bg-[#00A63E] rounded-full'>
                  {item.badge}
                </span>
              }
            </button>
          ))}
        </div>
      </div>


      {
        selectedTab === 'Picklists' ? (
          <Picklists />
        ) : (
          <PackingStation />
        )
      }
    </div>
  )
}

export default Picklist

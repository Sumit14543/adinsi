// StockAlerts.jsx
import React, {useState, useEffect} from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { AlertIcon, BellIcon2, CardIcon, ClockIcon, FlashIcon, GrowIcon, LowStockIcon, PlusIcon, RupeeIcon, SettingIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import WalletRulesTable from './WalletRulesTable'
import Transactions from './Transactions'
import { CreditCard } from 'lucide-react'
import CreateWalletRuleModal from './CreateWalletRuleModal'

const WalletRules = () => {
  const [selectedTab, setselectedTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('tab') || '').toLowerCase().trim();
      if (q === 'transactions' || q === 'history') return 'Recent Transactions';
      if (q === 'rules' || q === 'wallet-rules') return 'Wallet Rules';
      const saved = sessionStorage.getItem('wallet_rules_selected_tab');
      if (saved && ['Wallet Rules', 'Recent Transactions'].includes(saved)) return saved;
    } catch {}
    return 'Wallet Rules';
  });

  React.useEffect(() => {
    try {
      sessionStorage.setItem('wallet_rules_selected_tab', selectedTab);
      const url = new URL(window.location.href);
      if (selectedTab === 'Recent Transactions') url.searchParams.set('tab', 'transactions');
      else url.searchParams.delete('tab');
      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch {}
  }, [selectedTab]);
  const [isPODialogOpen, setIsPODialogOpen] = useState(false)
  const [isCreateRuleModalOpen, setIsCreateRuleModalOpen] = useState(false);

  const handleAlertseeting = () => {
    toast.info('Alert Setting Clicked')
  }

  const handleAutoGeneratePO = () => {
    setIsPODialogOpen(true)
  }

  const tabs = [
    {
      title: 'Wallet Rules',
      badge: 0,
      icon: <FlashIcon width={20} height={20} stroke={'currentColor'} />
    },
    {
      title: 'Recent Transactions',
      badge: 3,
      icon: <ClockIcon width={20} height={20} stroke={'currentColor'} />
    }
  ]

  const badge = [
    {
      title: 'Critical Items',
      value: 12,
      icon: <div className="p-2 bg-green-100 rounded-lg"><FlashIcon width={20} height={20} stroke={'#16A34A'} /></div>,
      des: 'Active Rules',
      filter: 'Critical'
    },
    {
      title: 'Low Stock Items',
      value: 23,
      icon: <div className="p-2 bg-green-100 rounded-lg"><RupeeIcon width={20} height={20} stroke={'#16A34A'} /></div>,
      des: "Total Credited",
      filter: 'Low Stock'
    },
    {
      title: 'Overstock Items',
      value: 56,
      icon: <div className="p-2 bg-green-100 rounded-lg"><GrowIcon width={20} height={20} stroke={'#16A34A'} /></div>,
      des: "Transactions",
      filter: 'Overstock'
    },
    {
      title: 'Unread Alerts',
      value: 34,
      icon: <div className="p-2 bg-blue-100 rounded-lg"><CardIcon width={20} height={20} stroke={'#2563EB'} /></div>,
      des: "Avg per Transaction",
      filter: 'alerts'
    },
  ];

  // Add function to handle new rule creation
  const handleRuleCreated = (newRule) => {
    // You can update the rules list here if needed
    console.log('New rule created:', newRule);
  };

  return (
    <div className='w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50'>
      {/* Header */}
      <div className='flex justify-between items-center mb-6'>
        <Title
          title={'Wallet Rules'}
          des={'Manage customer wallet credits and cashback rules'}
        />

       
      </div>

      {/* Status Cards - Clickable for filtering */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4'>
        {badge.map((item, index) => (
          <div
            key={index}
            className={`bg-white rounded-xl p-4 border transition-all cursor-pointer border-bordrColor`}
          >
            <div className='flex items-center justify-between mb-1'>

              <span className={`text-2xl font-bold item.title}`}>
                {item.value}
              </span>
              {item.icon}
            </div>
            <div className='flex items-baseline justify-between'>

            </div>
            <span className='text-sm font-normal text-[#7E6F67]'>{item.des}</span>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className='flex items-center justify-between'>
        <div className='inline-flex gap-2 bg-[#E1E2E080] px-3 py-2 rounded-2xl'>
          {tabs.map((item, index) => (
            <button
              key={index}
              onClick={() => setselectedTab(item.title)}
              className={`px-3 py-2 flex items-center gap-2 relative rounded-xl ${selectedTab === item.title ? 'text-dark bg-white' : 'text-[#7E6F67]'} transition-all duration-100`}
            >
              {item.icon}
              {item.title}
              {
                item.badge > 0 && <span className='w-5 h-5 justify-center font-medium items-center text-white text-xs flex absolute -top-1 -right-2 bg-[#00A63E] rounded-full'>
                  {item.badge}
                </span>
              }
            </button>
          ))}
        </div>
        <HeaderButton
          onClick={() => setIsCreateRuleModalOpen(true)}
          icon={<PlusIcon width={20} height={20} stroke={'#fff'} />}
          title={'Add Rule'}
          titleClass={'text-white'}
          hoverClass={'hover:bg-green-600'}
          className={'bg-green-600 rounded-lg px-4 py-2'}
        />

      </div>

      {
        selectedTab === 'Wallet Rules' ? (
          <WalletRulesTable />
        ) : (
          <Transactions />
        )
      }
      <CreateWalletRuleModal
        isOpen={isCreateRuleModalOpen}
        onClose={() => setIsCreateRuleModalOpen(false)}
        onRuleCreated={handleRuleCreated}
      />


    </div>
  )
}

export default WalletRules  
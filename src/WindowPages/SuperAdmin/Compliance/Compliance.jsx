// StockAlerts.jsx
import React, {useState, useEffect} from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { AlertIcon, BellIcon2, CardIcon, CheckCircleIcon, CheckCircleIcon2, ClockIcon, ConfirmCircleIcon, CrossCeircleIcon, FileIcon, FlashIcon, GrowIcon, LowStockIcon, PlusIcon, RupeeIcon, SettingIcon, StoreIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import AllDocuments from './AllDocuments'
import StoreCompliance from './StoreCompliance'
import { CreditCard } from 'lucide-react'
import AddComplianceDocument from './AddComplianceDocument'

const Compliance = () => {
  const [selectedTab, setselectedTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('tab') || '').toLowerCase().trim();
      if (q === 'store' || q === 'store-compliance') return 'Store Compliance';
      if (q === 'all' || q === 'all-documents') return 'All Documents';
      const saved = sessionStorage.getItem('compliance_selected_tab');
      if (saved && (saved === 'All Documents' || saved === 'Store Compliance')) return saved;
    } catch {}
    return 'All Documents';
  });

  React.useEffect(() => {
    try {
      sessionStorage.setItem('compliance_selected_tab', selectedTab);
      const url = new URL(window.location.href);
      if (selectedTab === 'Store Compliance') url.searchParams.set('tab', 'store');
      else url.searchParams.delete('tab');
      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch {}
  }, [selectedTab]);
  const [isPODialogOpen, setIsPODialogOpen] = useState(false)
  const [isAddComplianceDocumentn, setIsAddComplianceDocument] = useState(false);

  const handleAlertseeting = () => {
    toast.info('Alert Setting Clicked')
  }

  const handleAutoGeneratePO = () => {
    setIsPODialogOpen(true)
  }

  const tabs = [
    {
      title: 'All Documents',
      badge: 0,
      icon: <FileIcon width={20} height={20} stroke={'currentColor'} />
    },
    {
      title: 'Store Compliance',
      badge: 3,
      icon: <StoreIcon width={20} height={20} stroke={'currentColor'} />
    }
  ]

  const badge = [
    {
      title: 'Total Documents',
      value: 12,
      icon: <FileIcon width={20} height={20} stroke={'#3B82F6'} />,
      des: 'Total Documents',
      filter: 'Total Documents'
    },
    {
      title: 'Valid',
      value: 23,
      icon: <CheckCircleIcon width={20} height={20} stroke={'#16A34A'} />,

      des: "Valid",
      filter: 'Valid'
    },
    {
      title: 'Expiring Soon',
      value: 56,
      icon: <ClockIcon width={20} height={20} stroke={'#D97706'} />,
      des: "Expiring Soon",
      filter: 'Expiring Soon'
    },
    {
      title: 'Expired',
      value: 34,
      icon: <CrossCeircleIcon width={20} height={20} stroke={'#DC2626'} />,
      des: "Expired",
      filter: 'Expired'
    },
    {
      title: 'Pending',
      value: 1,
      icon: <AlertIcon width={20} height={20} stroke={'#4B5563'} />,
      des: "Pending",
      filter: 'Pending'
    },
  ];

  // Add function to handle new rule creation
  const handleAddDocument = (document) => {
    // You can update the rules list here if needed
    console.log('New documnent:', document);
  };

  return (
    <div className='w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50'>
      {/* Header */}
      <div className='flex justify-between items-center mb-6'>
        <Title
          title={'Total Documents'}
          des={'Manage GST, FSSAI, and regulatory documents for all stores'}
        />


      </div>

      {/* Status Cards - Clickable for filtering */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-4'>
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

      {/* alert   */}
      <div className='flex items-center gap-3 px-5 py-4 border-2 mb-4 border-[#FEF08A] bg-[#FFFBEB] rounded-xl'>
        <AlertIcon width={20} height={20} stroke={'#92400E'} />
        <div>
          <h1 className='font-inter font-semibold text-sm text-[#92400E]'>Compliance Alerts</h1>
          <p className='font-normal text-sm text-[#92400E] font-inter '>1 document(s) have expired. 1 document(s) expiring soon.</p>
        </div>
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

        {selectedTab === 'All Documents' && <HeaderButton
          onClick={() => setIsAddComplianceDocument(true)}
          icon={<PlusIcon width={20} height={20} stroke={'#fff'} />}
          title={'Add Documents'}
          titleClass={'text-white'}
          hoverClass={'hover:bg-green-600'}
          className={'bg-green-600 rounded-lg px-4 py-2'}
        />
        }


      </div>

      {
        selectedTab === 'All Documents' ? (
          <AllDocuments />
        ) : (
          <StoreCompliance />
        )
      }
      <AddComplianceDocument
        isOpen={isAddComplianceDocumentn}
        onClose={() => setIsAddComplianceDocument(false)}
        onRuleCreated={handleAddDocument}
      />


    </div>
  )
}

export default Compliance  
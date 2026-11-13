import React, {useState, useEffect} from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import {
  FlashIcon,
  ClockIcon,
  CardIcon,
  PlusIcon,
  CubeIcon,
  PercentageIcon,
  DiscountIcon,
  GiftIcon,
} from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import PromotionsTable from './PromotionsTable';   // create this table component
import BundlesTable from './BundlesTable';         // create this table component
import CreatePromotionModal from './CreatePromotionModal'; // fixed import
import CreateBundleModal from './CreateBundleModal';       // fixed import

const Promotions = () => {
  const [selectedTab, setSelectedTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('tab') || '').toLowerCase().trim();
      if (q === 'bundles' || q === 'bundle') return 'Bundles';
      if (q === 'promotions' || q === 'promos') return 'Promotions';
      const saved = sessionStorage.getItem('promotions_selected_tab');
      if (saved && ['Promotions', 'Bundles'].includes(saved)) return saved;
    } catch {}
    return 'Promotions';
  });

  React.useEffect(() => {
    try {
      sessionStorage.setItem('promotions_selected_tab', selectedTab);
      const url = new URL(window.location.href);
      if (selectedTab !== 'Promotions') url.searchParams.set('tab', selectedTab.toLowerCase());
      else url.searchParams.delete('tab');
      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch {}
  }, [selectedTab]);
  const [isCreatePromoModalOpen, setIsCreatePromoModalOpen] = useState(false);
  const [isCreateBundleModalOpen, setIsCreateBundleModalOpen] = useState(false);

  // Stats cards based on your image
  const stats = [
    {
      label: 'Active Promos',
      value: '3',
      icon: <PercentageIcon width={25} height={25} stroke="#16A34A" />,
      bgColor: 'bg-green-50',
    },
    {
      label: 'Scheduled',
      value: '2,669',
      icon: <ClockIcon width={25} height={25} stroke="#2563EB" />,
      bgColor: 'bg-blue-50',
    },
    {
      label: 'Total Redemptions',
      value: '1',
      icon: <DiscountIcon width={25} height={25} stroke="#9333EA" />,
      bgColor: 'bg-purple-50',
    },
    {
      label: 'Active Bundles',
      value: '3',
      icon: <CubeIcon width={25} height={25} stroke="#EA580C" />,
      bgColor: 'bg-orange-50',
    },
    {
      label: 'Bundles Sold',
      value: '5,042',
      icon: <GiftIcon width={25} height={25} stroke="#DB2777" />,
      bgColor: 'bg-orange-50',
    },
  ];

  // Tabs for switching between promotions and bundles lists
  const tabs = [
    {
      title: 'Promotions',
      badge: 3, // Active promotions count
      icon: <PercentageIcon width={20} height={20} stroke="currentColor" />,
    },
    {
      title: 'Bundles',
      badge: 3, // Active bundles count
      icon: <CubeIcon width={20} height={20} stroke="currentColor" />,
    },
  ];

  const handleCreatePromotion = () => setIsCreatePromoModalOpen(true);
  const handleCreateBundle = () => setIsCreateBundleModalOpen(true);

  // Callbacks for when a promotion/bundle is created (optional)
  const onPromotionCreated = (newPromotion) => {
    console.log('Promotion created:', newPromotion);
    // You could refresh the table here
  };

  const onBundleCreated = (newBundle) => {
    console.log('Bundle created:', newBundle);
    // You could refresh the table here
  };

  return (
    <div className="w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <Title
          title="Promotions & Bundles"
          des="Manage platform-wide offers and product bundles"
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`bg-white rounded-xl p-5 border border-gray-200 ${stat.bgColor}`}
          >
            <div className="flex items-center justify-between">
              <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
              {stat.icon}
            </div>
            <p className="text-sm font-medium text-gray-600 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between mb-4">
        <div className="inline-flex gap-2 bg-[#E1E2E080] px-3 py-2 rounded-2xl">
          {tabs.map((tab) => (
            <button
              key={tab.title}
              onClick={() => setSelectedTab(tab.title)}
              className={`px-4 py-2 flex items-center gap-2 relative rounded-xl transition-all ${
                selectedTab === tab.title
                  ? 'text-gray-900 bg-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.icon}
              {tab.title}
              {tab.badge > 0 && (
                <span className="w-5 h-5 flex items-center justify-center bg-green-600 text-white text-xs font-medium rounded-full absolute -top-1 -right-2">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
        <HeaderButton
          onClick={selectedTab === 'Promotions' ? handleCreatePromotion : handleCreateBundle}
          icon={<PlusIcon width={20} height={20} stroke="#fff" />}
          title={selectedTab === 'Promotions' ? 'Create Promotion' : 'Create Bundle'}
          titleClass="text-white"
          hoverClass="hover:bg-green-600"
          className="bg-green-600 rounded-lg px-4 py-2"
        />
      </div>

      {/* Content Tables */}
      {selectedTab === 'Promotions' ? <PromotionsTable /> : <BundlesTable />}

      {/* Create Promotion Modal */}
      <CreatePromotionModal
        isOpen={isCreatePromoModalOpen}
        onClose={() => setIsCreatePromoModalOpen(false)}
        onPromotionCreated={onPromotionCreated}
      />

      {/* Create Bundle Modal */}
      <CreateBundleModal
        isOpen={isCreateBundleModalOpen}
        onClose={() => setIsCreateBundleModalOpen(false)}
        onBundleCreated={onBundleCreated}
      />
    </div>
  );
};

export default Promotions;
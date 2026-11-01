// DeliveryPartners/index.jsx
import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import AllPartnersComp from './components/AllPartnersComp';
import PendingAprrolvalComp from './components/PendingAprrolvalComp';
import AddDeliveryPartner from './components/AddDeliveryPartner';

const DeliveryPartners = () => {
  const [selectedTab, setSelectedTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const tabParam = (params.get('tab') || '').toLowerCase().trim();
      if (tabParam === 'pending' || tabParam === 'pending-approvals' || tabParam === 'pending-approval') {
        return 'Pending Approvals';
      }
      if (tabParam === 'all' || tabParam === 'all-partners') {
        return 'All Partners';
      }
      const saved = sessionStorage.getItem('store_delivery_partners_tab');
      if (saved && ['All Partners', 'Pending Approvals'].includes(saved)) {
        return saved;
      }
    } catch {}
    return 'Pending Approvals'; // Default to Pending Approvals as per Figma
  });

  const [isAddPartnerOpen, setIsAddPartnerOpen] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem('store_delivery_partners_tab', selectedTab);
      const url = new URL(window.location.href);
      if (selectedTab === 'Pending Approvals') {
        url.searchParams.set('tab', 'pending-approvals');
      } else {
        url.searchParams.delete('tab');
      }
      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch {}
  }, [selectedTab]);

  const handleAddPartner = () => {
    setIsAddPartnerOpen(true);
  };

  const handleCloseDialog = () => {
    setIsAddPartnerOpen(false);
  };

  const handlePartnerAdded = () => {
    console.log('Partner added successfully');
  };

  const [pendingCount, setPendingCount] = useState(() => {
    try {
      const saved = localStorage.getItem('store_pending_partners_list');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.filter(item => !item.status || item.status === 'Pending Approval').length;
      }
    } catch {}
    return 3;
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('store_pending_partners_list');
      if (saved) {
        const parsed = JSON.parse(saved);
        setPendingCount(parsed.filter(item => !item.status || item.status === 'Pending Approval').length);
      }
    } catch {}
  }, [selectedTab]);

  // Tab configuration matching Figma
  const tabs = [
    { id: 'All Partners', label: 'All Partners', count: 0 },
    { id: 'Pending Approvals', label: 'Pending Approvals', count: pendingCount }
  ];

  return (
    <div className='w-full min-h-screen bg-gray-50/50 p-6 overflow-y-auto hide-scrollbar font-inter'>
      <style>{`
        .hide-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* Header: Title and Add Partner Button matching Figma exactly */}
      <div className='flex justify-between items-start'>
        <div>
          <h1 className='text-[24px] font-bold text-[#111827] font-inter tracking-tight leading-tight'>
            Delivery Partners
          </h1>
          <p className='text-[14px] font-normal text-[#6B7280] font-inter mt-1 leading-normal'>
            Manage delivery partner operations
          </p>
        </div>

        <button 
          onClick={handleAddPartner}
          className='bg-[#00A63E] hover:bg-[#008C35] text-white text-[14px] font-medium font-inter px-4 py-2.5 rounded-lg flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer'
        >
          <Plus className="w-4 h-4 text-white stroke-[2.5]" />
          <span>Add Partner</span>
        </button>
      </div>

      {/* Tabs matching Figma */}
      <div className='border-b border-[#E5E7EB] mt-6 flex items-center gap-8'>
        {tabs.map((tab) => {
          const isActive = selectedTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`
                font-inter text-[14px] pb-3.5 relative transition-colors duration-150 flex items-center gap-2 cursor-pointer
                ${isActive
                  ? 'text-[#00A63E] font-medium border-b-2 border-[#00A63E] -mb-[1px]'
                  : 'text-[#4B5563] font-normal hover:text-[#111827] border-b-2 border-transparent -mb-[1px]'
                }
              `}
            >
              <span>{tab.label}</span>
              {tab.count > 0 && (
                <span className='px-2 py-0.5 rounded-full text-[11px] font-bold text-white bg-[#EA580C] leading-none font-inter'>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className='mt-6'>
        {selectedTab === 'All Partners' ? (
          <AllPartnersComp onSelectPendingTab={() => setSelectedTab('Pending Approvals')} />
        ) : (
          <PendingAprrolvalComp />
        )}
      </div>

      {/* Add Delivery Partner Dialog */}
      <AddDeliveryPartner
        isOpen={isAddPartnerOpen}
        onClose={handleCloseDialog}
        onSuccess={handlePartnerAdded}
      />
    </div>
  );
};

export default DeliveryPartners;

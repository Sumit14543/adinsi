// DeliveryPartners/index.jsx
import React, { useState, useEffect } from 'react'
import { PlusIcon } from '../../../assets/SvgIcons/SvgIcons';
import Title from '../../../components/DeshBoardComponents/common/Title';
import AllPartnersComp from './components/AllPartnersComp';
import PendingAprrolvalComp from './components/PendingAprrolvalComp';
import AddDeliveryPartner from './components/AddDeliveryPartner';

const DeliveryPartners = () => {
  const [selectedTab, setSelectedTab] = useState('All Partners');
  const [isAddPartnerOpen, setIsAddPartnerOpen] = useState(false);
  
  // Tab configuration
  const tabs = [
    { id: 'All Partners', label: 'All Partners', count: 0 },
    { id: 'Pending Approvals', label: 'Pending Approvals', count: 10 }
  ];

  const handleAddPartner = () => {
    setIsAddPartnerOpen(true);
  };

  const handleCloseDialog = () => {
    setIsAddPartnerOpen(false);
  };

  const handlePartnerAdded = () => {
    // This will be called after successful addition
    console.log('Partner added successfully');
    // You can refresh the partner list here if needed
  };

  return (
    <div className='w-full h-screen bg-gray-100 p-5 overflow-y-auto hide-scrollbar'>
      <style>{`
        .hide-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* Title */}
      <div className='flex justify-between items-center'>
        <Title title={'Delivery Partners'} des={'Manage delivery partner operations'} />
        <button 
          onClick={handleAddPartner}
          className='bg-[#00A63E] flex flex-row gap-2 items-center justify-center rounded-lg px-5 py-2.5 text-white font-inter font-medium text-sm leading-5 hover:bg-[#008C35] transition-colors'
        >
          <PlusIcon width={18} height={18} stroke="white" />
          <p>Add Partners</p>
        </button>
      </div>

      {/* Tabs */}
      <div className='border-b border-gray-200 mt-5 flex items-center gap-8'>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setSelectedTab(tab.id);
            }}
            className={`
              font-inter font-normal text-[16px] leading-6 pb-4 relative
              ${selectedTab === tab.id
                ? 'text-[#00A63E] border-b-2 border-[#00A63E]'
                : 'text-[#4A5565] hover:text-[#00A63E]'
              }
              transition-colors duration-200 flex items-center
            `}
          >
            <p>{tab.label}</p>
            {tab.count > 0 && (
              <span className='ml-2 rounded-full text-xs text-white bg-[#F54900] w-5 h-5 flex justify-center items-center'>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Partner Status Cards - Only show for All Partners */}
      {
        selectedTab === 'All Partners' ? <AllPartnersComp /> : <PendingAprrolvalComp />
      }

      {/* Add Delivery Partner Dialog */}
      <AddDeliveryPartner
        isOpen={isAddPartnerOpen}
        onClose={handleCloseDialog}
        onSuccess={handlePartnerAdded}
      />
    </div>
  )
}

export default DeliveryPartners;
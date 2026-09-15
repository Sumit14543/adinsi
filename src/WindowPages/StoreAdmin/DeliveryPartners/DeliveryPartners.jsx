// DeliveryPartners/index.jsx
import React, { useState, useEffect } from 'react'
import { PlusIcon } from '../../../assets/SvgIcons/SvgIcons';
import Title from '../../../components/DeshBoardComponents/common/Title';
import AllPartnersComp from './components/AllPartnersComp';
import AddDeliveryPartner from './components/AddDeliveryPartner';

const DeliveryPartners = () => {
  const [isAddPartnerOpen, setIsAddPartnerOpen] = useState(false);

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

      {/* Partner Status Cards - All Partners only (Pending Approvals removed) */}
      <AllPartnersComp />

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
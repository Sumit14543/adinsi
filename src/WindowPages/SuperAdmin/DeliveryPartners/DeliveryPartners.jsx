import React, { useState, useEffect } from 'react'
// import Title from '../../components/DeshBoardComponents/common/Title';
import { PlusIcon, RightErrowIcon, EditIcon, PhoneIcon, ViewIcon, CheckIcon, CloseIcon, ClockIcon, IIcon, DropDownIcon } from '../../../assets/SvgIcons/SvgIcons';
import Table from '../../../components/DeshBoardComponents/DataTable'
import { ChevronDown } from 'lucide-react';
import { PandingForVerify, partnersData } from '../../../constants/orderConstants';
import Title from '../../../components/DeshBoardComponents/common/Title';
import AllPartnersComp from '../../../components/StoreAdminComponents/AllPartnersComp';

const DeliveryPartners = () => {


  return (
    <div className='w-full h-screen p-5 overflow-y-auto hide-scrollbar bg-gray-100'>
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
       
      </div>

      {/* Partner Status Cards - All Partners only (Pending Approvals removed) */}
      <AllPartnersComp />




    </div>
  )
}

export default DeliveryPartners
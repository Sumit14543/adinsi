import React, { useState } from 'react'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { BlockIcon, CheckCircleIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import Card from '../DeliveryPartners/components/Card'
import RecentOrders from './components/RecentOrders'
import ContectInfirmation from './components/ContectInfirmation'
import Activity from './components/Activity'
import { useNavigate, useLocation } from 'react-router-dom'
import ConfirmationModal from './components/ConfirmationModal'

const CustomerDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const stateCustomer = location.state?.customer;

  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [blockAction, setBlockAction] = useState('block'); // 'block' or 'unblock'
  const [customerStatus, setCustomerStatus] = useState(stateCustomer?.status || 'active');

  // Customer data matching Store Admin
  const [customerData, setCustomerData] = useState({
    id: stateCustomer?.id || "CUST008",
    firstName: stateCustomer?.name ? stateCustomer.name.split(' ')[0] : "Lakshmi",
    lastName: stateCustomer?.name ? stateCustomer.name.split(' ').slice(1).join(' ') : "Devi",
    fullName: stateCustomer?.name || "Lakshmi Devi",
    email: stateCustomer?.email || "lakshmi.devi@example.com",
    phoneNumber: stateCustomer?.contact || "+91 8088111111",
    address1: stateCustomer?.address || "House No. 45, Near Bus Stand",
    address2: "Gandhinagar Koppa",
    city: stateCustomer?.city || "Chikkamagaluru",
    state: stateCustomer?.state || "Karnataka",
    pincode: stateCustomer?.pincode || "577120",
    landmark: stateCustomer?.landmark || "Near SBI Bank",
    addresses: stateCustomer?.addresses || [
      {
        id: 1,
        type: 'Home',
        tag: 'Default',
        isDefault: true,
        addressLine1: stateCustomer?.address1 || stateCustomer?.address || "House No. 45, Near Bus Stand",
        addressLine2: stateCustomer?.address2 || "Gandhinagar Koppa",
        city: stateCustomer?.city || "Chikkamagaluru",
        state: stateCustomer?.state || "Karnataka",
        pincode: stateCustomer?.pincode || "577120",
        landmark: stateCustomer?.landmark || "Near SBI Bank"
      },
      {
        id: 2,
        type: 'Office',
        tag: 'Work',
        isDefault: false,
        addressLine1: "Tower B, 4th Floor, EcoSpace Business Park",
        addressLine2: "Outer Ring Road, Bellandur, Bengaluru",
        city: "Bengaluru",
        state: "Karnataka",
        pincode: "560103",
        landmark: "Near Central Mall"
      }
    ],
    status: stateCustomer?.status || "active",
    customerSince: "15 Jan 2026",
    lastOrder: "09 Feb 2026",
    totalOrders: stateCustomer?.totalOrders || 20,
    totalSpent: stateCustomer?.totalSpent || 16445,
    avgOrderValue: stateCustomer?.totalSpent && stateCustomer?.totalOrders ? Math.round(stateCustomer.totalSpent / stateCustomer.totalOrders) : 1256
  });

  const handleBlockClick = () => {
    setBlockAction('block');
    setIsBlockModalOpen(true);
  };

  const handleUnblockClick = () => {
    setBlockAction('unblock');
    setIsBlockModalOpen(true);
  };

  const handleBlockConfirm = () => {
    if (blockAction === 'block') {
      setCustomerStatus('blocked');
      setCustomerData(prev => ({ ...prev, status: 'blocked' }));
      toast.success("Customer blocked successfully");
    } else {
      setCustomerStatus('active');
      setCustomerData(prev => ({ ...prev, status: 'active' }));
      toast.success("Customer unblocked successfully");
    }
    setIsBlockModalOpen(false);
  };

  const handleBlockCancel = () => {
    setIsBlockModalOpen(false);
  };

  const badge = [
    {
      title: "Total Orders",
      value: customerData.totalOrders,
    },
    {
      title: "Total Spent",
      value: customerData.totalSpent,
    },
    {
      title: "Avg Order Value",
      value: customerData.avgOrderValue,
    },
  ];

  const getvalueColor = (title) => {
    switch (title) {
      case "Total Orders":
        return "text-dark";
      case "Total Spent":
        return "text-[#00A63E]";
      case "Avg Order Value":
        return "text-[#155DFC]";
      default:
        return 'text-dark';
    }
  };

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-background-color'>
      {/* Header  */}
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-3'>
          <BackButton />
          <div className='flex items-center gap-3'>
            <Title title={customerData.fullName} />
            <div className={`px-3 py-1 rounded-full ${
              customerStatus === 'active' ? 'bg-[#DCFCE7]' : 'bg-[#FEE2E2]'
            }`}>
              <p className={`font-normal text-xs leading-4 ${
                customerStatus === 'active' ? 'text-[#008236]' : 'text-[#E7000B]'
              }`}>
                {customerStatus === 'active' ? 'Active' : 'Blocked'}
              </p>
            </div>
          </div>
        </div>
        <div className='inline-flex gap-3'>
          {customerStatus === 'active' ? (
            <HeaderButton 
              onClick={handleBlockClick} 
              icon={<BlockIcon />} 
              title={'Block'} 
              titleClass={'text-[#E7000B]'} 
              hoverClass={'hover:bg-gray-100'} 
              className={'bg-[white] border border-[#FFC9C9] rounded-xl cursor-pointer'}
            />
          ) : (
            <HeaderButton 
              onClick={handleUnblockClick} 
              icon={<CheckCircleIcon width={16} height={16} stroke={'#00A63E'}/>} 
              title={'Unblock'} 
              titleClass={'text-[#00A63E]'} 
              hoverClass={'hover:bg-[#B9F8CF]'} 
              className={'bg-[white] border border-[#B9F8CF] rounded-xl cursor-pointer'}
            />
          )}
        </div>
      </div>

      {/* Body  */}
      <div className='grid grid-cols-1 md:grid-cols-[2fr_0.9fr] gap-4'>
        {/* left  */}
        <div className='flex gap-4 flex-col'>
          <div className='flex gap-4 mt-4'>
            {badge.map((item, index) => (
              <div key={index} className='bg-white flex flex-col justify-between px-6 py-3 gap-2 w-full border-2 rounded-2xl border-gray-200'>
                <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
                <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
                  {item.title === "Avg Order Value" || item.title === "Total Spent" 
                    ? `₹${item.value.toLocaleString()}` 
                    : item.value}
                </p>
              </div>
            ))}
          </div>
          <RecentOrders customerId={customerData.id} customerData={customerData} />
        </div>

        {/* right  */}
        <div className='flex gap-2 flex-col'>
          <ContectInfirmation customerData={customerData} />
          <Activity customerData={customerData} />
        </div>
      </div>

      {/* Block/Unblock Confirmation Modal */}
      <ConfirmationModal
        isOpen={isBlockModalOpen}
        onClose={handleBlockCancel}
        onConfirm={handleBlockConfirm}
        action={blockAction}
        customerName={customerData.fullName}
      />
    </div>
  )
}

export default CustomerDetails

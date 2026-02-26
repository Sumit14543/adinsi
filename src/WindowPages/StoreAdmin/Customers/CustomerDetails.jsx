import React, { useState } from 'react'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { BlockIcon, CheckCircleIcon, EditIcon, } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import Card from '../DeliveryPartners/components/Card'
import RecentOrders from './components/RecentOrders'
import ContectInfirmation from './components/ContectInfirmation'
import Activity from './components/Activity'
import { useNavigate } from 'react-router-dom'
import ConfirmationModal from './components/ConfirmationModal'

const CustomerDetails = () => {
  const navigate = useNavigate();
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [blockAction, setBlockAction] = useState('block'); // 'block' or 'unblock'
  const [customerStatus, setCustomerStatus] = useState('active'); // 'active' or 'blocked'

  // Sample customer data - In real app, this would come from API/state
  const [customerData, setCustomerData] = useState({
    id: "CUST008",
    firstName: "Priya",
    lastName: "Sharma",
    fullName: "Priya Sharma",
    email: "priya.sharma@email.com",
    phoneNumber: "+91 98765 43210",
    address1: "42, Lakeview Apartments",
    address2: "Koramangala",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560034",
    landmark: "Near Forum Mall",
    status: "active",
    customerSince: "15 Jan 2026",
    totalOrders: 20,
    totalSpent: 16445,
    avgOrderValue: 1256
  });

  const handleEdit = () => {
    // Pass customer data to edit page via state
    navigate('/dashboard/customers-edit', { 
      state: { customerData: { ...customerData, status: customerStatus } }
    });
  };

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
            <span className='font-normal text-sm text-[#6A7282] leading-5'>
              Customer since {customerData.customerSince}
            </span>
          </div>
        </div>
        <div className='inline-flex gap-3'>
          <HeaderButton
            title={'Edit'}
            icon={<EditIcon width={16} height={16} />}
            className={'bg-white border-2 border-bordrColor rounded-xl px-4'}
            titleClass={'text-black font-normal text-sm leading-5'}
            hoverClass='hover:bg-gray-200'
            onClick={handleEdit}
          />
          {customerStatus === 'active' ? (
            <HeaderButton 
              onClick={handleBlockClick} 
              icon={<BlockIcon />} 
              title={'Block'} 
              titleClass={'text-[#E7000B]'} 
              hoverClass={'hover:bg-gray-100'} 
              className={'bg-[white] border border-[#FFC9C9] rounded-xl'}
            />
          ) : (
            <HeaderButton 
              onClick={handleUnblockClick} 
              icon={<CheckCircleIcon width={16} height={16} stroke={'#00A63E'}/>} 
              title={'Unblock'} 
              titleClass={'text-[#00A63E]'} 
              hoverClass={'hover:bg-[#B9F8CF]'} 
              className={'bg-[white] border border-[#B9F8CF] rounded-xl'}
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
          <RecentOrders customerId={customerData.id} />
        </div>

        {/* right  */}
        <div className='flex gap-2 flex-col'>
          <ContectInfirmation customerData={customerData} />
          <Activity customerId={customerData.id} />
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
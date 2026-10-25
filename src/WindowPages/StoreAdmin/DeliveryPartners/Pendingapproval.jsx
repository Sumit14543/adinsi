import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { CheckCircleIcon, CrossCircleIcon } from '../../../assets/SvgIcons/SvgIcons'
import PersonalInfoCard from './components/PersonalInfoCard'
import AddressCard from './components/AddressCard'
import VehicalDetails from './components/VehicalDetails'
import BankDetailsCard from './components/BankDetailsCard'
import OrderNotedCard from '../../../components/DeshBoardComponents/OrderNotedCard'
import EmergencyContactCard from './components/EmergencyContactCard'
import ExperienceCard from './components/ExperienceCard'
import AvailabilityCard from './components/AvailabilityCard'
import UploadedDocumentsCard from './components/UploadedDocumentsCard'
import SuccessfullDialog from '../../../components/DeshBoardComponents/common/SuccessfullDiloag'

const Pendingapproval = () => {
  const [showSuccess, setShowSuccess] = useState(false);
  const location = useLocation();

  const partnerData = location?.state?.data || {
    name: 'Amit Patel',
    phone: '+91 9876543216',
    email: 'amit.patel@example.com',
    submittedDate: '10 Feb 2026, 2:30 PM',
    waitingText: '2 days waiting',
    location: 'Koppa',
    vehicleType: 'Bike',
    documentsText: '4/4 Uploaded'
  };

  const handleReject = () => {
    setShowSuccess(true);
  };

  const handleApproved = () => {
    setShowSuccess(true);
  };

  return (
    <div className='p-6 font-inter'>
      {/* Header */}
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-3'>
          <BackButton />
          <Title title={partnerData.name || 'Amit Patel'} />
          <div className='bg-[#FFEDD4] rounded-full px-3 py-1.5 flex justify-center items-center'>
            <p className='font-medium text-xs text-[#CA3500] leading-4'>Pending Approval</p>
          </div>
          <p className='font-normal text-sm text-[#6A7282] leading-5'>
            Submitted {partnerData.submittedDate || '10 Feb 2026, 2:30 PM'} • {partnerData.waitingText || '2 days waiting'}
          </p>
        </div>
        <div className='inline-flex gap-3'>
          <HeaderButton
            onClick={() => handleReject()}
            icon={<CrossCircleIcon />}
            title={'Reject'}
            titleClass={'text-[#E7000B]'}
            hoverClass={'hover:bg-gray-100'}
            className={'bg-white border border-[#FFC9C9] rounded-xl'}
          />

          <HeaderButton
            onClick={() => handleApproved()}
            icon={<CheckCircleIcon />}
            title={'Approve Partner'}
            hoverClass={'hover:bg-green-700'}
            className={'bg-[#00A63E] rounded-xl text-white'}
          />
        </div>
      </div>

      <div className='flex mt-5 gap-5'>
        {/* left */}
        <div className='w-full flex-col flex gap-4'>
          <PersonalInfoCard partnerData={partnerData} />
          <AddressCard />
          <VehicalDetails />
          <UploadedDocumentsCard />
          <BankDetailsCard />
          <OrderNotedCard
            title={'Verification Notes'}
            placeholder={'Add notes about document verification, background check, or any other observations...'}
          />
        </div>

        {/* right */}
        <div className='w-2/5 flex-col flex gap-4'>
          <EmergencyContactCard />
          <ExperienceCard />
          <AvailabilityCard />
        </div>
      </div>

      <SuccessfullDialog
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
        message="Delivery Partner Approved successfully!"
        title="Approved"
        type='success'
        autoClose={true}
        autoCloseTime={5000}
      />
    </div>
  );
};

export default Pendingapproval;

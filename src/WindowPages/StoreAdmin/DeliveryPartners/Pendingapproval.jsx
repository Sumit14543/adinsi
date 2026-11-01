import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { CheckCircleIcon, CrossCircleIcon } from '../../../assets/SvgIcons/SvgIcons';
import PersonalInfoCard from './components/PersonalInfoCard';
import AddressCard from './components/AddressCard';
import VehicalDetails from './components/VehicalDetails';
import BankDetailsCard from './components/BankDetailsCard';
import OrderNotedCard from '../../../components/DeshBoardComponents/OrderNotedCard';
import EmergencyContactCard from './components/EmergencyContactCard';
import ExperienceCard from './components/ExperienceCard';
import AvailabilityCard from './components/AvailabilityCard';
import UploadedDocumentsCard from './components/UploadedDocumentsCard';
import SuccessfullDialog from '../../../components/DeshBoardComponents/common/SuccessfullDiloag';
import { initialPendingPartners } from './components/PendingAprrolvalComp';

const Pendingapproval = () => {
  const location = useLocation();

  const partnerData = location?.state?.data || {
    id: 1,
    name: 'Amit Patel',
    phone: '+91 9876543216',
    email: 'amit.patel@example.com',
    submittedDate: '10 Feb 2026, 2:30 PM',
    waitingText: '2 days waiting',
    location: 'Koppa',
    vehicleType: 'Bike',
    documentsText: '4/4 Uploaded'
  };

  // Status state: 'Pending Approval' | 'Approved' | 'Rejected'
  const [partnerStatus, setPartnerStatus] = useState(() => {
    try {
      const saved = localStorage.getItem('store_pending_partners_list');
      if (saved) {
        const list = JSON.parse(saved);
        const match = list.find(item => item.id === partnerData.id || item.phone === partnerData.phone);
        if (match?.status) return match.status;
      }
    } catch {}
    return partnerData.status || 'Pending Approval';
  });

  const [savedReason, setSavedReason] = useState(() => {
    try {
      const saved = localStorage.getItem('store_pending_partners_list');
      if (saved) {
        const list = JSON.parse(saved);
        const match = list.find(item => item.id === partnerData.id || item.phone === partnerData.phone);
        if (match?.rejectionReason) return match.rejectionReason;
      }
    } catch {}
    return partnerData.rejectionReason || '';
  });

  // Rejection modal & validation states
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectError, setRejectError] = useState('');

  // Feedback Dialog state
  const [feedbackDialog, setFeedbackDialog] = useState({
    isOpen: false,
    title: '',
    message: '',
    type: 'success'
  });

  // Handle Approve Action
  const handleApproved = () => {
    setPartnerStatus('Approved');

    try {
      const saved = localStorage.getItem('store_pending_partners_list');
      const list = saved ? JSON.parse(saved) : [...initialPendingPartners];
      const updated = list.map(item =>
        item.id === partnerData.id || item.phone === partnerData.phone
          ? { ...item, status: 'Approved' }
          : item
      );
      localStorage.setItem('store_pending_partners_list', JSON.stringify(updated));
    } catch (e) {
      console.error('Error updating approval status in storage:', e);
    }

    setFeedbackDialog({
      isOpen: true,
      title: 'Approved Successfully!',
      message: `${partnerData.name || 'Delivery Partner'} is now approved and active.`,
      type: 'success'
    });
  };

  // Open Reject Modal
  const handleOpenReject = () => {
    setRejectReason('');
    setRejectError('');
    setIsRejectModalOpen(true);
  };

  // Confirm Reject with Mandatory Reason Validation
  const handleConfirmReject = () => {
    const trimmed = rejectReason.trim();
    if (!trimmed) {
      setRejectError('Rejection reason is required. Please provide a reason to proceed.');
      return;
    }

    setPartnerStatus('Rejected');
    setSavedReason(trimmed);
    setIsRejectModalOpen(false);

    try {
      const saved = localStorage.getItem('store_pending_partners_list');
      const list = saved ? JSON.parse(saved) : [...initialPendingPartners];
      const updated = list.map(item =>
        item.id === partnerData.id || item.phone === partnerData.phone
          ? { ...item, status: 'Rejected', rejectionReason: trimmed }
          : item
      );
      localStorage.setItem('store_pending_partners_list', JSON.stringify(updated));
    } catch (e) {
      console.error('Error updating rejection status in storage:', e);
    }

    setFeedbackDialog({
      isOpen: true,
      title: 'Application Rejected',
      message: `${partnerData.name || 'Delivery Partner'}'s application has been rejected.`,
      type: 'error'
    });
  };

  return (
    <div className='p-6 font-inter'>
      {/* Header */}
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-3'>
          <BackButton />
          <Title title={partnerData.name || 'Amit Patel'} />

          {/* Dynamic Status Badge */}
          {partnerStatus === 'Pending Approval' && (
            <div className='bg-[#FFEDD4] border border-[#FED7AA] rounded-full px-3 py-1 flex justify-center items-center'>
              <p className='font-medium text-xs text-[#CA3500] leading-4'>Pending Approval</p>
            </div>
          )}
          {partnerStatus === 'Approved' && (
            <div className='bg-[#E3FFF3] border border-[#00A63E]/30 rounded-full px-3 py-1 flex justify-center items-center'>
              <p className='font-semibold text-xs text-[#00A63E] leading-4 flex items-center gap-1.5'>
                <span className="w-1.5 h-1.5 rounded-full bg-[#00A63E]"></span>
                Approved
              </p>
            </div>
          )}
          {partnerStatus === 'Rejected' && (
            <div className='bg-[#FEE2E2] border border-[#DC2626]/30 rounded-full px-3 py-1 flex justify-center items-center'>
              <p className='font-semibold text-xs text-[#DC2626] leading-4 flex items-center gap-1.5'>
                <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]"></span>
                Rejected
              </p>
            </div>
          )}

          <p className='font-normal text-sm text-[#6A7282] leading-5'>
            Submitted {partnerData.submittedDate || '10 Feb 2026, 2:30 PM'} • {partnerData.waitingText || '2 days waiting'}
          </p>
        </div>

        {/* Action Buttons: Visible only when Pending Approval */}
        <div className='inline-flex gap-3'>
          {partnerStatus === 'Pending Approval' ? (
            <>
              <HeaderButton
                onClick={handleOpenReject}
                icon={<CrossCircleIcon />}
                title={'Reject'}
                titleClass={'text-[#E7000B]'}
                hoverClass={'hover:bg-red-50'}
                className={'bg-white border border-[#FFC9C9] rounded-xl cursor-pointer'}
              />

              <HeaderButton
                onClick={handleApproved}
                icon={<CheckCircleIcon />}
                title={'Approve Partner'}
                hoverClass={'hover:bg-green-700'}
                className={'bg-[#00A63E] rounded-xl text-white cursor-pointer shadow-xs'}
              />
            </>
          ) : partnerStatus === 'Approved' ? (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#E3FFF3] border border-[#00A63E]/30 rounded-xl text-xs font-semibold text-[#00A63E]">
              <CheckCircleIcon width={16} height={16} stroke={'#00A63E'} />
              <span>Partner Approved</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FEE2E2] border border-[#DC2626]/30 rounded-xl text-xs font-semibold text-[#DC2626]">
              <CrossCircleIcon width={16} height={16} stroke={'#DC2626'} />
              <span>Partner Rejected</span>
            </div>
          )}
        </div>
      </div>

      {/* Rejection Reason Notice Banner if partner is rejected */}
      {partnerStatus === 'Rejected' && savedReason && (
        <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-4 mt-4 flex items-start gap-3">
          <CrossCircleIcon width={20} height={20} stroke={'#DC2626'} className="shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-[#991B1B]">Application Rejected</h4>
            <p className="text-xs text-[#7F1D1D] mt-0.5">
              <span className="font-semibold">Reason:</span> {savedReason}
            </p>
          </div>
        </div>
      )}

      {/* Main Content Grid */}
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

      {/* Reject Confirmation Dialog with Mandatory Reason */}
      <Dialog
        isOpen={isRejectModalOpen}
        onClose={() => setIsRejectModalOpen(false)}
        title="Reject Application"
        size="md"
        footer={
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsRejectModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmReject}
              className="px-4 py-2 text-sm font-medium text-white bg-[#DC2626] hover:bg-red-700 rounded-lg cursor-pointer shadow-xs"
            >
              Confirm Rejection
            </button>
          </div>
        }
      >
        <div className="space-y-4 font-inter">
          <p className="text-sm text-gray-600">
            Are you sure you want to reject <span className="font-semibold text-gray-900">{partnerData.name}</span>'s delivery partner application? Please provide a reason below.
          </p>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reason for Rejection <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={4}
              value={rejectReason}
              onChange={(e) => {
                setRejectReason(e.target.value);
                if (rejectError && e.target.value.trim()) {
                  setRejectError('');
                }
              }}
              placeholder="Enter mandatory reason for rejection (e.g. Document verification failed, invalid driving license, vehicle fitness criteria not met)..."
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 ${
                rejectError ? 'border-red-400 focus:ring-red-400' : 'border-gray-300 focus:ring-green-500'
              }`}
            />
            {rejectError && (
              <p className="text-xs text-red-600 font-medium mt-1">{rejectError}</p>
            )}
          </div>
        </div>
      </Dialog>

      {/* Action Result Dialog (Success or Rejection) */}
      <SuccessfullDialog
        isOpen={feedbackDialog.isOpen}
        onClose={() => setFeedbackDialog(prev => ({ ...prev, isOpen: false }))}
        message={feedbackDialog.message}
        title={feedbackDialog.title}
        type={feedbackDialog.type}
        autoClose={true}
        autoCloseTime={4000}
      />
    </div>
  );
};

export default Pendingapproval;

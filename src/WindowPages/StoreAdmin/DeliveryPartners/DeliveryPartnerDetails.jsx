import React, { useState, useEffect } from 'react';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { BlockIcon, CheckIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import DeliveryPartnerBadge from './components/DeliveryPartnerBadge';
import ActiveOrders from './components/ActiveOrders';
import SettlementHistory from './components/SettlementHistory';
import Financial from './components/Financial';
import Status from './components/Status';
import ContactInformation from './components/ContactInformation';
import PartnerVehicleDetails from './components/PartnerVehicleDetails';
import Documents from './components/Documents';
import { useLocation } from 'react-router-dom';
import { CsUserById, CSupdateUser } from '../../../lib/dummyData';
import AddDeliveryPartner from './components/AddDeliveryPartner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';

const DeliveryPartnerDetails = ({ hideActions: propHideActions, passedData: propPassedData, onClose }) => {
  const location = useLocation();
  const [partnerData, setPartnerData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isSuspendModalOpen, setIsSuspendModalOpen] = useState(false);
  const [suspendReason, setSuspendReason] = useState('');
  const [suspendReasonError, setSuspendReasonError] = useState('');

  // Get the passed data from navigation state or prop
  const passedData = propPassedData || location.state?.data;
  const hideActions = propHideActions ?? location.state?.hideActions ?? false;

  const formatPassedPartnerData = (data) => {
    if (!data) return;
    const nameParts = (data.partnerName || data.name || 'Delivery Partner').split(' ');
    const first_name = data.first_name || nameParts[0] || 'Delivery';
    const last_name = data.last_name || nameParts.slice(1).join(' ') || 'Partner';
    
    // Check if this partner was previously suspended in localStorage
    let storedReason = null;
    try {
      const suspendedPartners = JSON.parse(localStorage.getItem('suspended_delivery_partners') || '{}');
      if (suspendedPartners[data.id]?.reason) {
        storedReason = suspendedPartners[data.id].reason;
      }
    } catch {}

    setPartnerData({
      id: data.id || 'DP-001',
      first_name,
      last_name,
      user_type: data.user_type || 'DM',
      is_active: data.is_active !== undefined ? data.is_active : (data.status === 'Active'),
      mobile: data.mobile || (data.phone ? (data.phone || '').replace(/[^0-9]/g, '').slice(-10) : '9876543210'),
      email: data.email || `${first_name.toLowerCase()}@example.com`,
      rating: data.rating || 4.8,
      activeOrders: data.activeOrders ?? 2,
      cashInHand: data.cashInHand || '₹1,250',
      vehicle_type: data.vehicle || data.vehicle_type || 'Motorcycle / Bike',
      vehicle_number: data.vehicle_number || 'KA-01-AB-1234',
      driving_license: data.driving_license || 'DL-1420110012345',
      address: data.address || 'Noida Cloud Store Area, UP',
      is_mobile_verified: true,
      is_email_verified: true,
      suspension_reason: storedReason || data.suspension_reason || null,
      ...data
    });
  };

  // Fetch delivery partner details when component mounts
  useEffect(() => {
    if (passedData) {
      if (passedData.user_type && (typeof passedData.id === 'number' || !isNaN(passedData.id))) {
        fetchPartnerDetails(passedData.id, passedData.user_type);
      } else {
        formatPassedPartnerData(passedData);
      }
    } else {
      // Fallback default partner
      formatPassedPartnerData({
        id: 'DP-001',
        partnerName: 'Faizan Khan',
        phone: '+91 9876543210',
        status: 'Active',
        email: 'faizan.k@example.com',
        vehicle: 'Bike'
      });
    }
  }, [passedData]);

  const fetchPartnerDetails = async (id, user_type) => {
    try {
      setIsLoading(true);
      const payload = { id, user_type };
      const response = await CsUserById(payload);

      if (response?.status === 200 && response?.data) {
        const partnerDetails = response.data.data || response.data;
        setPartnerData(partnerDetails);
      } else {
        formatPassedPartnerData(passedData);
      }
    } catch (error) {
      console.error('Error fetching partner details:', error);
      formatPassedPartnerData(passedData);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuspendClick = () => {
    if (!partnerData) return;

    if (partnerData.is_active) {
      setSuspendReason('');
      setSuspendReasonError('');
      setIsSuspendModalOpen(true);
    } else {
      handleActivatePartner();
    }
  };

  const handleConfirmSuspend = async () => {
    if (!partnerData) return;

    const fullReason = suspendReason.trim();
    if (!fullReason) {
      setSuspendReasonError('Reason is required');
      return;
    }

    try {
      setIsUpdating(true);
      const newStatus = "INACTIVE";

      const response = await CSupdateUser({
        id: partnerData.id,
        first_name: partnerData.first_name,
        last_name: partnerData.last_name,
        user_type: partnerData.user_type,
        is_active: newStatus,
        suspension_reason: fullReason
      });

      // Persist in localStorage
      try {
        const suspendedPartners = JSON.parse(localStorage.getItem('suspended_delivery_partners') || '{}');
        suspendedPartners[partnerData.id] = {
          reason: fullReason,
          suspended_at: new Date().toISOString()
        };
        localStorage.setItem('suspended_delivery_partners', JSON.stringify(suspendedPartners));
      } catch (err) {}

      setPartnerData(prev => ({
        ...prev,
        is_active: false,
        status: 'Suspended',
        suspension_reason: fullReason
      }));

      toast.success(`Partner ${getFullName()} has been suspended successfully.`);
      setIsSuspendModalOpen(false);
      setSuspendReason('');
      setSuspendReasonError('');
    } catch (error) {
      console.error('Error suspending partner:', error);
      toast.error(error?.response?.data?.message || 'Failed to suspend partner. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleActivatePartner = async () => {
    if (!partnerData) return;

    try {
      setIsUpdating(true);
      const newStatus = "ACTIVE";

      const response = await CSupdateUser({
        id: partnerData.id,
        first_name: partnerData.first_name,
        last_name: partnerData.last_name,
        user_type: partnerData.user_type,
        is_active: newStatus
      });

      // Remove from suspended partners localStorage
      try {
        const suspendedPartners = JSON.parse(localStorage.getItem('suspended_delivery_partners') || '{}');
        delete suspendedPartners[partnerData.id];
        localStorage.setItem('suspended_delivery_partners', JSON.stringify(suspendedPartners));
      } catch (err) {}

      setPartnerData(prev => ({
        ...prev,
        is_active: true,
        status: 'Active',
        suspension_reason: null
      }));

      toast.success(`Partner ${getFullName()} activated successfully!`);
    } catch (error) {
      console.error('Error activating partner:', error);
      toast.error(error?.response?.data?.message || 'Failed to activate partner.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleEdit = () => {
    setIsEditDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    setIsEditDialogOpen(false);
  };

  const handleEditSuccess = () => {
    if (partnerData) {
      fetchPartnerDetails(partnerData.id, partnerData.user_type);
    }
  };

  const getFullName = () => {
    if (!partnerData) return 'Loading...';
    return `${partnerData.first_name || ''} ${partnerData.last_name || ''}`.trim() || partnerData.partnerName || 'N/A';
  };

  if (isLoading) {
    return <Skeleton />;
  }

  if (!partnerData) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-600">Failed to load partner details. Please go back and try again.</p>
        <button
          onClick={() => onClose ? onClose() : window.history.back()}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded cursor-pointer"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className='p-6 bg-gray-50 min-h-screen relative'>
      {/* Header - Sticky so close button never hides on scroll */}
      <div className='sticky top-0 z-50 bg-gray-50/95 backdrop-blur-md py-3 -mx-6 px-6 border-b border-gray-200/80 mb-2 flex justify-between items-center shadow-xs'>
        <div className='flex items-center gap-3'>
          {onClose ? (
            <button
              onClick={onClose}
              className="p-2 bg-gray-200/80 hover:bg-gray-300 rounded-full transition cursor-pointer text-gray-800 font-bold w-8 h-8 flex items-center justify-center text-sm"
              title="Close"
            >
              ✕
            </button>
          ) : (
            <BackButton />
          )}
          <Title title={getFullName()} />
          <p className='font-normal text-sm text-[#6A7282]'>Partner ID: {partnerData.id}</p>
        </div>
        
        {!hideActions && (
          <div className='inline-flex gap-3'>
            <HeaderButton
              onClick={handleEdit}
              icon={<EditIcon width={20} height={20} fill={'#000'} />}
              title={'Edit'}
              titleClass={'text-[#000]'}
              hoverClass={'hover:bg-gray-100'}
              className={`bg-[white] border rounded-xl border-black cursor-pointer`}
              disabled={isUpdating}
            />
            <HeaderButton
              onClick={handleSuspendClick}
              icon={partnerData.is_active ? <BlockIcon /> : <CheckIcon stroke={partnerData.is_active ? '#E7000B' : '#00A63E'} />}
              title={partnerData.is_active ? 'Suspend Partner' : 'Activate Partner'}
              titleClass={partnerData.is_active ? 'text-[#E7000B]' : 'text-[#00A63E]'}
              hoverClass={'hover:bg-gray-100'}
              className={`bg-[white] border rounded-xl ${partnerData.is_active ? 'border-red-100' : 'border-green-400'} cursor-pointer`}
              disabled={isUpdating}
              loading={isUpdating}
            />
          </div>
        )}
      </div>

      <div className='grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-4 mt-4'>
        {/* Left body */}
        <div className='flex flex-col gap-4'>
          <DeliveryPartnerBadge partnerData={partnerData} />
          <ActiveOrders partnerId={partnerData.id} />
          <SettlementHistory partnerId={partnerData.id} />
        </div>

        {/* Right body */}
        <div className='flex flex-col gap-4'>
          <Financial partnerData={partnerData} />
          <Status partnerData={partnerData} />
          <ContactInformation partnerData={partnerData} />
          <PartnerVehicleDetails partnerData={partnerData} />
          <Documents partnerData={partnerData} />
        </div>
      </div>

      {/* Edit Delivery Partner Dialog */}
      {!hideActions && (
        <AddDeliveryPartner
          isOpen={isEditDialogOpen}
          onClose={handleCloseEditDialog}
          mode="edit"
          partnerData={partnerData}
          onSuccess={handleEditSuccess}
        />
      )}

      {/* Suspend Partner Modal with Simple Mandatory Reason Input */}
      <Dialog
        isOpen={isSuspendModalOpen}
        onClose={() => {
          if (!isUpdating) {
            setIsSuspendModalOpen(false);
            setSuspendReason('');
            setSuspendReasonError('');
          }
        }}
        title="Suspend Partner"
        size="sm"
        showCloseButton={!isUpdating}
      >
        <form onSubmit={(e) => { e.preventDefault(); handleConfirmSuspend(); }} className="p-0 pt-0.5 -mb-2 space-y-3 font-inter text-left">
          <div>
            <label className="block text-xs font-medium text-[#292929] mb-1.5">
              Reason <span className="text-[#E7000B]">*</span>
            </label>
            <textarea
              rows={3}
              value={suspendReason}
              onChange={(e) => {
                setSuspendReason(e.target.value);
                if (e.target.value.trim()) setSuspendReasonError('');
              }}
              placeholder="Enter reason for suspension"
              className={`w-full px-3.5 py-2.5 text-xs text-[#292929] bg-white border rounded-xl focus:outline-none transition-colors resize-none placeholder:text-gray-400 ${
                suspendReasonError
                  ? 'border-[#E7000B] focus:border-[#E7000B]'
                  : 'border-gray-300 focus:border-green'
              }`}
              autoFocus
            />
            {suspendReasonError && (
              <p className="text-[11px] text-[#E7000B] mt-1 font-normal">
                {suspendReasonError}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100">
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => {
                setIsSuspendModalOpen(false);
                setSuspendReason('');
                setSuspendReasonError('');
              }}
              className="px-5 py-2 text-xs font-medium text-[#292929] bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUpdating}
              className="px-4 py-2 text-xs font-medium text-[#E7000B] bg-white border border-[#FFA2A2] hover:bg-red-50/60 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
            >
              <BlockIcon width={14} height={14} />
              <span>{isUpdating ? 'Suspending...' : 'Suspend Partner'}</span>
            </button>
          </div>
        </form>
      </Dialog>
    </div>
  );
};

export default DeliveryPartnerDetails;
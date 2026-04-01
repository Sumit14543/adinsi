import React, { useState, useEffect } from 'react';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { BlockIcon, CheckCircleIcon, CheckIcon, CrossCircleIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast, Toaster } from 'sonner';
import DeliveryPartnerBadge from './components/DeliveryPartnerBadge';
import ActiveOrders from './components/ActiveOrders';
import SettlementHistory from './components/SettlementHistory';
import Card from './components/Card';
import Financial from './components/Financial';
import Status from './components/Status';
import ContactInformation from './components/ContactInformation';
import VehicleDetails from './components/PartnerVehicleDetails';
import PartnerVehicleDetails from './components/PartnerVehicleDetails';
import Documents from './components/Documents';
import { useLocation } from 'react-router-dom';
import { CsUserById, CSupdateUser } from '../../../lib/CS_Api';
import AddDeliveryPartner from './components/AddDeliveryPartner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';

const DeliveryPartnerDetails = () => {
  const location = useLocation();
  const [partnerData, setPartnerData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  // Get the passed data from navigation state
  const passedData = location.state?.data;
  console.log("Passed data from navigation:", passedData);

  // Fetch delivery partner details when component mounts
  useEffect(() => {
    if (passedData) {
      fetchPartnerDetails(passedData.id, passedData.user_type);
    }
  }, [passedData]);

  const fetchPartnerDetails = async (id, user_type) => {
    try {
      setIsLoading(true);
      const payload = {
        id: id,
        user_type: user_type
      };

      console.log("Fetching partner details with payload:", payload);
      const response = await CsUserById(payload);

      if (response?.status === 200) {
        console.log("Partner details fetched successfully:", response.data);
        // The response contains the partner data
        const partnerDetails = response.data.data || response.data;
        setPartnerData(partnerDetails);
        toast.success("Partner details loaded successfully!");
      } else {
        throw new Error(response?.data?.message || 'Failed to fetch partner details');
      }
    } catch (error) {
      console.error('Error fetching partner details:', error);
      toast.error(error?.response?.data?.message || 'Failed to fetch partner details. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuspend = async () => {
    if (!partnerData) return;

    try {
      setIsUpdating(true);
      // Toggle the status (if active, suspend; if suspended, activate)
      const newStatus = partnerData.is_active ? "INACTIVE" : "ACTIVE";

      const response = await CSupdateUser({
        id: partnerData.id,
        first_name: partnerData.first_name,
        last_name: partnerData.last_name,
        user_type: partnerData.user_type,
        is_active: newStatus
      });

      if (response?.status === 200) {
        // Update local state
        setPartnerData({ ...partnerData, is_active: !partnerData.is_active });
        toast.success(`Partner ${partnerData.is_active ? 'suspended' : 'activated'} successfully!`);
      } else {
        throw new Error(response?.data?.message || 'Failed to update partner status');
      }
    } catch (error) {
      console.error('Error updating partner status:', error);
      toast.error(error?.response?.data?.message || 'Something went wrong. Please try again.');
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
    // Refresh partner data after successful edit
    if (partnerData) {
      fetchPartnerDetails(partnerData.id, partnerData.user_type);
    }
  };

  // Helper function to get full name
  const getFullName = () => {
    if (!partnerData) return 'Loading...';
    return `${partnerData.first_name || ''} ${partnerData.last_name || ''}`.trim() || 'N/A';
  };

  // Helper function to get role display
  const getRoleDisplay = () => {
    if (!partnerData) return '';
    switch (partnerData.user_type) {
      case 'DM': return 'Delivery Partner';
      case 'AD': return 'Admin';
      case 'IM': return 'Inventory Manager';
      default: return partnerData.user_type || 'N/A';
    }
  };

  // Show loading state while fetching data
  if (isLoading) {
    return (
     <Skeleton/>
    );
  }

  // If no data after loading, show error
  if (!partnerData) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-600">Failed to load partner details. Please go back and try again.</p>
        <button
          onClick={() => window.history.back()}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className='p-6'>
      {/* Header */}
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-3'>
          <BackButton />
          <Title title={getFullName()} />
          <p className='font-normal text-sm text-[#6A7282]'>Partner ID: {partnerData.id}</p>
        </div>
        <div className='inline-flex gap-3'>
          <HeaderButton
            onClick={handleEdit}
            icon={<EditIcon width={20} height={20} fill={'#000'} />}
            title={'Edit'}
            titleClass={'text-[#000]'}
            hoverClass={'hover:bg-gray-100'}
            className={`bg-[white] border rounded-xl border-black`}
            disabled={isUpdating}
          />
          <HeaderButton
            onClick={handleSuspend}
            icon={partnerData.is_active ? <BlockIcon /> : <CheckIcon stroke={partnerData.is_active ? '#E7000B' : '#00A63E'} />}
            title={partnerData.is_active ? 'Suspend Partner' : 'Activate Partner'}
            titleClass={partnerData.is_active ? 'text-[#E7000B]' : 'text-[#00A63E]'}
            hoverClass={'hover:bg-gray-100'}
            className={`bg-[white] border rounded-xl ${partnerData.is_active ? 'border-red-100' : 'border-green-400'}`}
            disabled={isUpdating}
            loading={isUpdating}
          />
        </div>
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
      <AddDeliveryPartner
        isOpen={isEditDialogOpen}
        onClose={handleCloseEditDialog}
        mode="edit"
        partnerData={partnerData}
        onSuccess={handleEditSuccess}
      />
    </div>
  );
};

export default DeliveryPartnerDetails;
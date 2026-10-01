import React, { useState, useEffect } from 'react';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import DeliveryPartnerBadge from './components/DeliveryPartnerBadge';
import ActiveOrders from './components/ActiveOrders';
import SettlementHistory from './components/SettlementHistory';
import Financial from './components/Financial';
import Status from './components/Status';
import ContactInformation from './components/ContactInformation';
import PartnerVehicleDetails from './components/PartnerVehicleDetails';
import Documents from './components/Documents';
import { useLocation } from 'react-router-dom';
import { CsUserById } from '../../../lib/dummyData';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';

const DeliveryPartnerDetails = ({ passedData: propPassedData, onClose }) => {
  const location = useLocation();
  const [partnerData, setPartnerData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Get the passed data from navigation state or prop
  const passedData = propPassedData || location.state?.data;

  const formatPassedPartnerData = (data) => {
    if (!data) return;
    const nameParts = (data.partnerName || data.name || 'Delivery Partner').split(' ');
    const first_name = data.first_name || nameParts[0] || 'Delivery';
    const last_name = data.last_name || nameParts.slice(1).join(' ') || 'Partner';
    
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
    </div>
  );
};

export default DeliveryPartnerDetails;
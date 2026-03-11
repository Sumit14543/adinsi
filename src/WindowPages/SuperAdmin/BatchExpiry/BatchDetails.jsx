// BatchExpiry/BatchDetails.jsx (updated part)
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import { UserIcon, NotesIcon, AlertIcon, CheckCircleIcon, IIcon, EditIcon, DusterbeenIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import Card from '../DeliveryPartners/components/Card';
import ProductInformation from './components/ProductInformation';
import DatesExpiryCard from './components/DatesExpiryCard';
import QuickSummary from './components/QuickSummary';
import CreateWriteOff from './components/CreateWriteOff';
import DeleteBatchModal from './components/DeleteBatchModal';

const BatchDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const batch = location.state?.batch;

  const [isWriteOffDialogOpen, setIsWriteOffDialogOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false); // Add state for delete modal

  // If no batch data, redirect back
  React.useEffect(() => {
    if (!batch) {
      toast.error('No batch data found');
      navigate('/dashboard/batch-expiry');
    }
  }, [batch, navigate]);

  if (!batch) return null;

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Get status details
  const getExpiryStatus = (days) => {
    if (days < 0) return {
      label: 'Expired',
      color: 'text-[#B91C1C] bg-[#FEE2E2]',
      icon: <IIcon width={20} height={20} stroke={'#C10007'} />,
      alert: 'This batch has expired. Consider creating a write-off request.',
      bgLight: 'bg-red-50',
      borderColor: 'border-red-200'
    };
    if (days === 0) return {
      label: 'Expires Today',
      color: 'text-[#B91C1C] bg-[#FEE2E2]',
      icon: <IIcon width={20} height={20} stroke={'#C10007'} />,
      alert: 'This batch expires today. Plan immediate clearance or discount sale.',
      bgLight: 'bg-red-50',
      borderColor: 'border-red-200'
    };
    if (days <= 3) return {
      label: 'Critical',
      color: 'text-[#F97316] bg-[#FFEDD5]',
      icon: <AlertIcon width={20} height={20} stroke={'#CA3500'} />,
      alert: 'This batch requires immediate attention. Plan clearance or discount sale.',
      bgLight: 'bg-orange-50',
      borderColor: 'border-orange-200'
    };
    if (days <= 7) return {
      label: 'Warning',
      color: 'text-[#EAB308] bg-[#FEF9C3]',
      icon: <AlertIcon width={20} height={20} stroke={'#A65F00'} />,
      alert: 'This batch will expire soon. Consider promoting for quick sale.',
      bgLight: 'bg-yellow-50',
      borderColor: 'border-yellow-200'
    };
    return {
      label: 'Fresh',
      color: 'text-[#008236] bg-[#DCFCE7]',
      icon: <CheckCircleIcon width={20} height={20} stroke={'#008236'} />,
      alert: 'This batch is fresh and has good shelf life.',
      bgLight: 'bg-green-50',
      borderColor: 'border-green-200'
    };
  };

  const daysToExpiry = batch.daysToExpiry;
  const status = getExpiryStatus(daysToExpiry);
  const batchId = `B00${batch.id}`;

  const handleEditBatch = () => {
    toast.info('Edit batch functionality');
    // navigate('/dashboard/batch-expiry/edit', { state: { batch } });
  };

  const handleCreateWriteOff = () => {
    setIsWriteOffDialogOpen(true);
  };

  const handleDeleteBatch = () => {
    // Open the delete modal instead of using window.confirm
    setIsDeleteModalOpen(true);
  };

  const handleCloseWriteOff = () => {
    setIsWriteOffDialogOpen(false);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  const handleDeleteSuccess = () => {
    // Navigate back to batch expiry list after successful delete
    navigate('/dashboard/batch-expiry');
  };

  return (
    <div className='w-full h-full px-5 py-3 pb-30 overflow-y-auto hide-scrollbar bg-gray-50'>
      {/* Header with Back Button */}
      <div className='flex items-center justify-between mb-6'>
        <div className='flex items-center gap-4'>
          <BackButton fallbackPath='/dashboard/batch-expiry' />
          <Title
            title={'Batch Details'}
            des={`Complete information about batch ${batchId}`}
            titleClassName={'font-bold text-2xl text-dark'}
          />
        </div>
        <span className={`px-3 border py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 ${status.color}`}>
          {status.icon}
          {status.label}
        </span>
      </div>

      {/* Main Content Grid */}
      <div className='grid grid-cols-3 gap-4'>
        {/* Left Column - Product Info & Dates */}
        <div className='col-span-2 space-y-4'>
          <ProductInformation batch={batch} />
          <DatesExpiryCard batch={batch} status={status} />

          {/* Supplier Information Card */}
          <Card className="p-6">
            <h2 className="text-[20px] font-bold text-dark mb-4">Supplier Information</h2>
            <div className='bg-[#F9FAFB] rounded-xl p-5'>
              <p className="text-sm font-normal text-[#4A5565] mb-1">Supplier Name</p>
              <p className="font-bold text-[18px] text-dark">{batch.supplier}</p>
            </div>
          </Card>

          {/* Additional Information Card */}
          <Card className="p-6">
            <h2 className="text-[20px] font-bold text-dark mb-4">Additional Information</h2>
            <div className="space-y-3">
              <div className='border-b pb-4 border-bordrColor'>
                <p className="text-sm text-[#4A5565]">Created By</p>
                <p className="font-bold text-[16px] text-dark">Admin</p>
                <p className='text-[#4A5565] text-sm font-normal'>09 Feb 2026 10:30 AM</p>
              </div>
              <div className="">
                <p className="text-sm text-[#4A5565] font-bold">Notes</p>
                <div className='bg-[#F9FAFB] rounded-2xl w-full mt-4 p-5'>
                  <p className="font-normal text-[16px] text-dark">{batch.notes}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - Quick Summary & Actions */}
        <div className='col-span-1 space-y-4'>
          {/* Quick Summary Card */}
          <QuickSummary batch={batch} status={status} batchId={batchId} />

          {/* Actions Card */}
          <Card className="p-6">
            <h2 className="text-[20px] font-bold text-dark mb-4">Actions</h2>
            <div className="space-y-3">
              <button
                onClick={handleEditBatch}
                className="w-full flex gap-2 items-center justify-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <EditIcon width={16} height={16} fill={'#000'} />
                <span className="font-medium text-dark">Edit Batch</span>
              </button>

              {daysToExpiry <= 3 && (
                <button
                  onClick={handleCreateWriteOff}
                  className="w-full flex items-center bg-[#00A63E] justify-center gap-2 p-3 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <AlertIcon width={16} height={16} stroke={'#fff'} />
                  <span className="font-medium text-white">Create Write-Off</span>
                </button>
              )}

              <button
                onClick={handleDeleteBatch}
                className="w-full flex items-center justify-center gap-2 p-3 border border-[#FFA2A2] rounded-lg hover:bg-red-50 transition-colors"
              >
                <DusterbeenIcon width={16} height={16} stroke={'#DC2626'} />
                <span className="font-medium text-red-600">Delete Batch</span>
              </button>
            </div>

            {/* Alert Card */}
            <Card className={`p-6 border-2 mt-4 ${status.borderColor} ${status.bgLight}`}>
              <div className="flex items-start gap-2">
                {status.icon}
                <p className="text-sm font-medium text-dark">
                  {status.alert}
                </p>
              </div>
            </Card>
          </Card>
        </div>
      </div>

      {/* Write-Off Dialog */}
      <CreateWriteOff
        isOpen={isWriteOffDialogOpen}
        onClose={handleCloseWriteOff}
        batch={batch}
      />

      {/* Delete Batch Modal */}
      <DeleteBatchModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        batch={batch}
        onDeleteSuccess={handleDeleteSuccess}
      />
    </div>
  );
};

export default BatchDetails;
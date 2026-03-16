import React, { useState } from 'react'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { DusterbeenIcon, EditIcon, GrowIcon, PercentageIcon, UserIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import UsageProgress from './component/UsageProgress';
import PromotionDetailsCard from './component/PromotionDetailsCard';
import ValidityScopeCard from './component/ValidityScopeCard';
import RecentRedemptions from './component/RecentRedemptions';
import RecentSalesCard from './component/RecentSalesCard';
import Pricingcard from './component/Pricingcard';
import ProductsInBundle from './component/ProductsInBundle';
import CreateBundleModal from './CreateBundleModal';

const BundleDetails = () => {
  const [isActive, setIsActive] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBundle, setEditingBundle] = useState(null);

  // Hardcoded current bundle data – in a real app this would come from props or API
  const currentBundle = {
    id: 'bundle_123',
    bundleName: 'Breakfast Essentials',
    products: 'Milk 1L, Bread, Eggs', // comma separated string
    originalPrice: 320,
    bundlePrice: 249,
    validTill: '2024-12-31', // ISO format for input
    description: 'Start your day with this healthy bundle',
    type: 'Off', // for badge
  };

  const toggleStatus = () => {
    setIsActive(!isActive);
    toast.success(`Promotion ${!isActive ? 'Activated' : 'Deactivated'}`);
  };

  const getTypeBadge = (type) => {
    const baseClasses = 'px-3 py-1 text-xs font-semibold rounded-full border';
    switch (type) {
      case 'Off': return <span className={`${baseClasses} bg-blue-50 text-blue-700 border-blue-200`}>% Off</span>;
      case 'Flat Off': return <span className={`${baseClasses} bg-green-50 text-green-700 border-green-200`}>Flat Off</span>;
      case 'BOGO': return <span className={`${baseClasses} bg-purple-50 text-purple-700 border-purple-200`}>BOGO</span>;
      case 'Freebie': return <span className={`${baseClasses} bg-orange-50 text-orange-700 border-orange-200`}>Freebie</span>;
      default: return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>{type}</span>;
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = 'px-3 py-1 text-xs font-semibold text-center inline-flex rounded-full border';
    switch (status) {
      case 'Active': return <div className={`${baseClasses} bg-green-50 text-green-700 border-green-200`}>Active</div>;
      case 'Inactive': return <div className={`${baseClasses} bg-gray-100 text-gray-700 border-gray-300`}>Inactive</div>;
      default: return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>{status}</span>;
    }
  };

  const handleEditClick = () => {
    setEditingBundle(currentBundle);
    setIsModalOpen(true);
  };

  const handleDeleteClick = () => {
    // Show confirmation before deleting
    if (window.confirm('Are you sure you want to delete this bundle?')) {
      toast.success('Bundle deleted');
      // Perform deletion logic
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingBundle(null);
  };

  const handleSaveBundle = (savedBundle) => {
    // In a real app, you would update the UI or refetch data
    toast.success(`Bundle "${savedBundle.bundleName}" ${editingBundle ? 'updated' : 'created'} successfully!`);
    handleModalClose();
  };

  return (
    <div className='p-3'>
      {/* header */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <BackButton />
          <div className='flex items-start gap-5'>
            <Title
              title={currentBundle.bundleName}
              des={'50% off for new users'}
              titleClassName={'font-bold text-2xl text-dark'}
              desClassName={'text-[#7E6F67] font-[16px] font-normal'}
            />
            <div className='mt-1'>{getTypeBadge(currentBundle.type)}</div>
          </div>
        </div>

        {/* right */}
        <div className='flex items-center gap-4'>
          {getStatusBadge(isActive ? 'Active' : 'Inactive')}

          {/* Toggle */}
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={toggleStatus}
              className="sr-only peer"
            />
            <div className="relative w-11 h-6 bg-gray-200 rounded-full peer 
              peer-checked:bg-green-500 
              after:content-[''] after:absolute after:top-0.5 after:left-0.5
              after:bg-white  after:rounded-full after:h-5 after:w-5
              after:transition-all peer-checked:after:translate-x-full">
            </div>
          </label>

          <HeaderButton
            icon={<EditIcon width={20} height={20} fill={'#000'} />}
            className={'bg-white border-2 border-bordrColor rounded-lg hover:opacity-80'}
            hoverClass='hover:bg-gray-50'
            title={'Edit'}
            titleClass={'text-[#000] text-sm font-normal'}
            onClick={handleEditClick}
          />

          <HeaderButton
            icon={<DusterbeenIcon width={20} height={20} stroke={'#E7000B'} />}
            className={'bg-white border border-red-200 rounded-lg hover:opacity-80'}
            hoverClass='hover:bg-gray-50'
            title={'Delete'}
            titleClass={'text-[#E7000B] text-sm font-normal'}
            onClick={handleDeleteClick}
          />
        </div>
      </div>

      {/* badges */}
      <div className="flex items-center gap-4 mt-3">
        <div className="bg-white p-5 border-2 border-bordrColor rounded-2xl w-full flex flex-col items-center justify-center">
          <h1 className='font-inter text-dark text-2xl font-semibold'>1,245</h1>
          <div className='flex items-center gap-2'>
            <UserIcon width={16} height={16} stroke={'#6B7280'} />
            <p className='font-inter font-normal text-sm text-[#6B7280]'>Units Sold</p>
          </div>
        </div>
        <div className="bg-[#D3FFE380] p-5 border-2 border-bordrColor rounded-2xl w-full flex flex-col items-center justify-center">
          <h1 className='font-inter text-[#09790A] text-2xl font-semibold'>₹1,59,144</h1>
          <div className='flex items-center gap-2'>
            <GrowIcon width={16} height={16} stroke={'#16A34A'} />
            <p className='font-inter font-normal text-sm text-[#16A34A]'>Total Revenue</p>
          </div>
        </div>
        <div className="bg-white p-5 border-2 border-bordrColor rounded-2xl w-full flex flex-col items-center justify-center">
          <h1 className='font-inter text-[#3B63B8] text-2xl font-semibold'>₹81</h1>
          <p className='font-inter font-normal text-sm text-[] text-[#3B63B8]'>Savings per Bundle</p>
        </div>
        <div className="bg-[#FFF7ED80] p-5 border-2 border-bordrColor rounded-2xl w-full flex flex-col items-center justify-center">
          <h1 className='font-inter text-[#BF4D0A] text-2xl font-semibold'>22%</h1>
          <div className='flex items-center gap-2'>
            <p className='font-inter  font-normal text-sm text-[#BF4D0A]'>Discount</p>
            <PercentageIcon width={16} height={16} stroke={'#BF4D0A'} />
          </div>
        </div>
      </div>

      <div className='mt-4 grid grid-cols-2 gap-4'>
        <Pricingcard/>
        <ProductsInBundle/>
      </div>

      <div className='mt-4'>
        <RecentSalesCard/>
      </div>

      {/* Modal for Create/Edit */}
      <CreateBundleModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSave={handleSaveBundle}
        initialData={editingBundle}
        mode={editingBundle ? 'edit' : 'create'}
      />
    </div>
  )
}

export default BundleDetails
import React, { useState } from 'react'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { CrocryIcon, DusterbeenIcon, EditIcon, StarIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import ContectInfirmation from './componenets/ContectInfirmation';
import BusinessInformation from './componenets/BusinessInformation'
import ProductsSupplied from './componenets/ProductsSupplied'
import RecentPurchaseOrders from './componenets/RecentPurchaseOrders'
import ConfirmationModal from './componenets/ConfirmationMoadle'
import { getApiError } from '../../../lib/error'

const CustomerDetails = () => {
  const navigate = useNavigate();
  
  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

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

  // Supplier data for edit
  const supplierData = {
    id: "SUP001",
    supplierName: "Fresh Farms Produce",
    contactPerson: "Rajesh Kumar",
    phoneNumber: "9876543210",
    email: "freshfarms@gmail.com",
    address: "123 Main Street, Koramangala, Bangalore - 560034",
    category: "Fruits & Vegetables",
    initialRating: "4.5",
    gstNumber: "29ABCDE1234F1Z5",
    panNumber: "ABCDE1234F",
    bankName: "State Bank of India",
    accountNumber: "12345678901234",
    ifscCode: "SBIN0012345",
    paymentTerms: "Net 30",
    status: "active"
  };

  const handleEdit = () => {
    toast.success('Editing supplier');
    // Navigate to edit screen with supplier data
    navigate('/dashboard/suppliers-add-edit', {
      state: {
        supplierData: supplierData,
        isEditMode: true
      }
    });
  };

  // Handle delete button click - open modal
  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  // Handle delete confirmation
  const handleDeleteConfirm = async () => {
    setIsDeleting(true);

    try {
      // Simulate delete API call with 2 second delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Show success toast
      toast.success('Supplier deleted successfully');

      // Close modal
      setIsDeleteModalOpen(false);

      // Navigate back to suppliers list after a short delay
      setTimeout(() => {
        navigate('/dashboard/suppliers');
      }, 1000);

    } catch (error) {
      toast.error(getApiError(error, 'Failed to delete supplier. Please try again.'));
      setIsDeleting(false);
    }
  };

  // Handle delete modal close
  const handleDeleteModalClose = () => {
    if (!isDeleting) {
      setIsDeleteModalOpen(false);
    }
  };

  const handleCPO = () => {
    toast.info('Create Purchase Order');
  };

  const badge = [
    {
      title: "Total Orders",
      value: customerData.totalOrders,
    },
    {
      title: "Total Purchases",
      value: customerData.totalSpent,
    },
    {
      title: "Products Supplied",
      value: customerData.avgOrderValue,
    },
    {
      title: "Last Order",
      value: customerData.avgOrderValue,
    },
  ];

  const getvalueColor = (title) => {
    switch (title) {
      case "Total Orders":
        return "text-dark";
      case "Total Purchases":
        return "text-[#9810FA]";
      case "Products Supplied":
        return "text-[#155DFC]";
      case 'Last Order':
        return "text-dark"
      default:
        return 'text-dark';
    }
  };

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-0 flex flex-col bg-background-color'>

      {/* Header  */}
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-3'>
          <BackButton />
          <div className='flex items-start gap-4'>
            <Title title={"Store: Koramangala"} des={"Supplier: Fresh Farms Produce"} />
            <div className='flex items-center gap-1 mt-2'>
              <p className='font-bold text-[18px] leading-7 '>4.8</p>
              <StarIcon width={20} height={20} fill={'#F0B100'} />
            </div>
            <div className='bg-[#FFEDD4] px-3 py-2 rounded-xl mt-2'>
              <p className='text-[#CA3500] font-normal font-inter text-xs' >Active</p>
            </div>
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
          <HeaderButton
            onClick={handleDeleteClick}
            icon={<DusterbeenIcon width={20} height={20} />}
            title={'Delete'}
            titleClass={'text-[#E7000B]'}
            hoverClass={'hover:bg-gray-100'}
            className={'bg-[white] border border-[#FFC9C9] rounded-xl'}
            disabled={isDeleting}
          />
          <HeaderButton
            onClick={handleCPO}
            icon={<CrocryIcon width={20} height={20} stroke={'#fff'} />}
            title={'Create Purchase Order'}
            titleClass={'text-[#fff]'}
            hoverClass={'hover:bg-green-700'}
            className={'bg-[#00A63E] rounded-xl'}
          />
        </div>
      </div>

      {/* status  */}
      <div className='flex gap-4 mt-4'>
        {badge.map((item, index) => (
          <div key={index} className='bg-white flex flex-col justify-between px-6 py-3 gap-2 w-full border-2 rounded-2xl border-gray-200'>
            <h1 className='font-normal text-[#03060a] text-sm leading-5'>{item?.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
              {item.title === "Total Purchases"
                ? `₹${item.value.toLocaleString()}`
                : item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Body  */}
      <div className='grid grid-cols-1 md:grid-cols-[0.9fr_2fr] gap-4'>

        {/* left  */}
        <div className='flex gap-4 py-4 flex-col '>
          <ContectInfirmation />
          <BusinessInformation />
        </div>

        {/* right  */}
        <div className='flex gap-2 gap-4 py-4 flex-col '>
          <ProductsSupplied />
          <RecentPurchaseOrders />
        </div>
      </div>
      
      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={handleDeleteModalClose}
        onConfirm={handleDeleteConfirm}
        supplierName={supplierData.supplierName || 'this supplier'}
        isDeleting={isDeleting}
      />
    </div>
  )
}

export default CustomerDetails
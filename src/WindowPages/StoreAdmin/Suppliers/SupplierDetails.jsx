import React, { useState, useEffect } from 'react'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { CrocryIcon, DusterbeenIcon, EditIcon, StarIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import { useLocation, useNavigate } from 'react-router-dom'
import ContectInfirmation from './componenets/ContectInfirmation';
import BusinessInformation from './componenets/BusinessInformation'
import ProductsSupplied from './componenets/ProductsSupplied'
import RecentPurchaseOrders from './componenets/RecentPurchaseOrders'
import ConfirmationModal from './componenets/ConfirmationMoadle'
import { getSupplierById, deleteSupplier } from '../../../lib/dummyData'
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton'
import { getApiError } from '../../../lib/error'

const SupplierDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const supplierSlug = location.state?.supplier?.supp_slug || location.state?.supplier?.id;

  // State management
  const [loading, setLoading] = useState(true);
  const [supplierData, setSupplierData] = useState(null);
  const [error, setError] = useState(null);

  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch supplier details on component mount
  useEffect(() => {
    if (supplierSlug) {
      fetchSupplierDetails();
    } else {
      setError('No supplier information provided');
      setLoading(false);
      toast.error('Supplier information not found');
    }
  }, [supplierSlug]);

  const fetchSupplierDetails = async () => {
    setLoading(true);
    setError(null);

    try {
      // Get token from localStorage or your auth context
      const token = localStorage.getItem('access_token') ||
        sessionStorage.getItem('access_token');

      // Call the API with supplier slug
      const response = await getSupplierById(supplierSlug, token);

      console.log("Supplier details response:", response.data);

      if (response?.data?.data) {
        setSupplierData(response.data.data);
      } else {
        setError('Failed to fetch supplier details');
        toast.error(getApiError(response, 'Could not load supplier information'));
      }
    } catch (error) {
      console.error('Error fetching supplier details:', error);
      setError(error.response?.data?.message || 'Failed to fetch supplier details');
      toast.error(error.response?.data?.message || 'Could not load supplier information');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    navigate('/dashboard/suppliers-add-edit', {
      state: {
        supplier: supplierData,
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
      // Call delete API
      await deleteSupplier(supplierData.supp_slug);

      toast.success('Supplier deleted successfully');
      setIsDeleteModalOpen(false);

      // Navigate back to suppliers list
      setTimeout(() => {
        navigate('/dashboard/suppliers');
      }, 1000);

    } catch (error) {
      console.error('Error deleting supplier:', error);
      toast.error(error.response?.data?.message || 'Failed to delete supplier. Please try again.');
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
    // Navigate to create purchase order with supplier data
    navigate('/dashboard/purchase-orders/create', {
      state: { supplier: supplierData }
    });
  };

  // Prepare stats data from API response
  const badge = [
    {
      title: "Total Orders",
      value: supplierData?.supp_orders || 0,
    },
    {
      title: "Total Purchases",
      value: supplierData?.total_purchase || 0,
    },
    {
      title: "Products Supplied",
      value: supplierData?.category?.length || 0,
    },
    {
      title: "Rating",
      value: supplierData?.rating || 0,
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
      case 'Rating':
        return "text-[#F0B100]";
      default:
        return 'text-dark';
    }
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  // Loading state
  if (loading) {
    return (
      <div className='w-full h-full px-5 py-3 overflow-y-auto bg-background-color'>
        <Skeleton />
      </div>
    );
  }

  // Error state
  if (error || !supplierData) {
    return (
      <div className='w-full h-full px-5 py-3 flex items-center justify-center bg-background-color'>
        <div className='text-center'>
          <p className='text-red-500 text-lg mb-4'>{error || 'Supplier not found'}</p>
          <button
            onClick={() => navigate('/dashboard/suppliers')}
            className='px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600'
          >
            Back to Suppliers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-0 flex flex-col bg-background-color'>

      {/* Header */}
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-3'>
          <BackButton />
          <div className='flex items-center gap-4'>
            <Title title={supplierData.supp_name} />
            <div className='flex items-center gap-1'>
              <p className='font-bold text-[18px] leading-7 '>{supplierData.rating || 0}</p>
              <StarIcon width={20} height={20} fill={'#F0B100'} />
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

      {/* Stats Cards */}
      <div className='flex gap-4 mt-4'>
        {badge.map((item, index) => (
          <div key={index} className='bg-white flex flex-col justify-between px-6 py-3 gap-2 w-full border-2 rounded-2xl border-gray-200'>
            <h1 className='font-normal text-[#03060a] text-sm leading-5'>{item?.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
              {item.title === "Total Purchases"
                ? formatCurrency(item.value)
                : item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Body */}
      <div className='grid grid-cols-1 md:grid-cols-[0.9fr_2fr] gap-4'>
        {/* Left Column */}
        <div className='flex gap-4 py-4 flex-col'>
          <ContectInfirmation supplierData={supplierData} />
          <BusinessInformation supplierData={supplierData} />
        </div>

        {/* Right Column */}
        <div className='flex gap-2 gap-4 py-4 flex-col'>
          <ProductsSupplied supplierData={supplierData} />
          <RecentPurchaseOrders supplierId={supplierData.id} />
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={handleDeleteModalClose}
        onConfirm={handleDeleteConfirm}
        supplierName={supplierData.supp_name}
        isDeleting={isDeleting}
      />
    </div>
  )
}

export default SupplierDetails;
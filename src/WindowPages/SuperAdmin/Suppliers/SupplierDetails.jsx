import React, { useEffect, useState, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton'
import { CrocryIcon, DusterbeenIcon, EditIcon, StarIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import ContectInfirmation from './componenets/ContectInfirmation';
import BusinessInformation from './componenets/BusinessInformation'
import ProductsSupplied from './componenets/ProductsSupplied'
import RecentPurchaseOrders from './componenets/RecentPurchaseOrders'
import ConfirmationModal from './componenets/ConfirmationMoadle'
import { getApiError } from '../../../lib/error'
import { GetSupplierDetail } from '../../../lib/CS_Api'
import { useAuth } from '../../../hooks/useAuth'
import { getStoredRegionalSuppliers } from './regionalSupplierData'

const CustomerDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const rawRole = String(user?.user_type || user?.role || '').trim().toUpperCase();
  const isSuperAdmin = ['SA', 'SUPER_ADMIN', 'ADMIN'].includes(rawRole);
  const isCentralHubAdmin = !isSuperAdmin && (
    ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER', 'HUB_INVENTORY_MANAGER', 'HUB_MANAGER'].includes(rawRole) ||
    Boolean(user?.hub_id || user?.hub_name)
  );
  const searchParams = new URLSearchParams(location.search);
  const slug = location?.state?.supplier_slug || location?.state?.supplier?.supp_slug || searchParams.get('slug');
  const fromParam = useMemo(() => {
    const fromQuery = searchParams.get('from') || location?.state?.fromTab;
    if (fromQuery) {
      try {
        sessionStorage.setItem(`supplier_origin_${slug || 'current'}`, fromQuery);
      } catch (e) {}
      return fromQuery;
    }
    try {
      return sessionStorage.getItem(`supplier_origin_${slug || 'current'}`) || '';
    } catch (e) {
      return '';
    }
  }, [location.search, location?.state, slug]);

  const returnUrl = useMemo(() => {
    const ret = location?.state?.returnUrl;
    if (ret) {
      try {
        sessionStorage.setItem(`supplier_return_${slug || 'current'}`, ret);
      } catch (e) {}
      return ret;
    }
    try {
      return sessionStorage.getItem(`supplier_return_${slug || 'current'}`) || '';
    } catch (e) {
      return '';
    }
  }, [location?.state?.returnUrl, slug]);

  // Strictly identify if viewing supplier from Super Admin's Central Hub section
  const isSuperAdminCentralHubSupplier = isSuperAdmin && (
    fromParam === 'central-hub' ||
    fromParam === 'central_hub' ||
    location.state?.fromTab === 'central-hub' ||
    location.state?.fromTab === 'central_hub' ||
    Boolean(location.state?.returnUrl?.includes('central-hub')) ||
    searchParams.get('from') === 'central-hub' ||
    searchParams.get('from') === 'central_hub'
  );

  const regionalMatch = useMemo(() => {
    if (!slug) return null;
    try {
      const list = getStoredRegionalSuppliers();
      return list.find(s =>
        s.supp_slug === slug ||
        s.id === slug ||
        String(s.id).toLowerCase() === String(slug).toLowerCase() ||
        String(s.supp_name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-') === String(slug).toLowerCase()
      ) || null;
    } catch {
      return null;
    }
  }, [slug]);

  const initialSupplier = location?.state?.supplier || regionalMatch || null;
  const [supplierData, setSupplierData] = useState(initialSupplier);
  const [loading, setLoading] = useState(!initialSupplier);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const isRegionalSupplier = Boolean(
    location?.state?.isRegional ||
    location?.state?.supplier?.is_regional ||
    initialSupplier?.is_regional ||
    (initialSupplier?.supplier_scope && String(initialSupplier.supplier_scope).toUpperCase().includes('REGIONAL')) ||
    (initialSupplier?.id && String(initialSupplier.id).startsWith('REG-')) ||
    initialSupplier?.requested_by_admin ||
    initialSupplier?.requested_by_source ||
    supplierData?.is_regional ||
    (supplierData?.supplier_scope && String(supplierData.supplier_scope).toUpperCase().includes('REGIONAL')) ||
    (supplierData?.id && String(supplierData.id).startsWith('REG-')) ||
    supplierData?.requested_by_admin ||
    supplierData?.requested_by_source
  );

  useEffect(() => {
    if (!slug) {
      if (!initialSupplier) toast.error('Supplier not found');
      return;
    }

    const fetchSupplierDetails = async () => {
      if (!initialSupplier) setLoading(true);
      try {
        const response = await GetSupplierDetail(slug);
        if (response.data?.data) {
          setSupplierData(response.data.data);
        }
      } catch (error) {
        console.error('Failed to fetch supplier details:', error);
        if (!initialSupplier) {
          try {
            const stored = getStoredRegionalSuppliers().find(
              s => s.supp_slug === slug || s.id === slug || String(s.id).toLowerCase() === String(slug).toLowerCase()
            );
            if (stored) {
              setSupplierData(stored);
              return;
            }
          } catch (e) {}
          toast.error(getApiError(error, 'Failed to load supplier details'));
          setSupplierData(null);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSupplierDetails();
  }, [slug, initialSupplier]);

  const handleEdit = () => {
    const editSearch = fromParam ? `?from=${fromParam}` : '';
    navigate(`/dashboard/suppliers-add-edit${editSearch}`, {
      state: {
        supplierData: supplierData,
        isEditMode: true,
        fromTab: fromParam,
        returnUrl: location?.state?.returnUrl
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

  const formatCurrency = (amount) => (
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount || 0)
  );

  const badge = [
    {
      title: "Total Orders",
      value: supplierData?.supp_orders ?? 0,
    },
    {
      title: "Total Purchases",
      value: supplierData?.total_purchase ?? 0,
    },
    {
      title: "Confirmed Purchases",
      value: supplierData?.total_purchase_confirm ?? 0,
    },
    {
      title: "Categories",
      value: Array.isArray(supplierData?.category) ? supplierData.category.length : 0,
    },
  ];

  const getvalueColor = (title) => {
    switch (title) {
      case "Total Orders":
        return "text-dark";
      case "Total Purchases":
        return "text-[#9810FA]";
      case "Confirmed Purchases":
        return "text-[#155DFC]";
      case 'Categories':
        return "text-dark"
      default:
        return 'text-dark';
    }
  };

  if (loading) {
    return <Skeleton />;
  }

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-0 flex flex-col bg-background-color'>

      {/* Header  */}
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-3'>
          <BackButton
            fallbackPath={
              returnUrl ||
              location?.state?.returnUrl ||
              (fromParam === 'central-hub' ? '/dashboard/central-hub' :
               fromParam === 'store' ? '/dashboard/store' :
               '/dashboard/suppliers')
            }
          />
          <div className='flex items-start gap-4'>
            <Title
              title={supplierData?.supp_name || 'Supplier Details'}
              des={`Scope: ${supplierData?.supplier_scope ? supplierData.supplier_scope.replaceAll('_', ' ') : 'N/A'} , ${supplierData?.supp_city || ''}`}
            />
            <div className='flex items-center gap-1 mt-2'>
              <p className='font-bold text-[18px] leading-7'>{supplierData?.rating ?? 0}</p>
              <StarIcon width={20} height={20} fill={'#F0B100'} />
            </div>
            <div className={`px-3 py-2 rounded-xl mt-2 ${supplierData?.is_active ? 'bg-[#FFEDD4]' : 'bg-gray-100'}`}>
              <p className={`font-normal font-inter text-xs ${supplierData?.is_active ? 'text-[#CA3500]' : 'text-[#4A5565]'}`}>
                {supplierData?.is_active ? 'Active' : 'Inactive'}
              </p>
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
            tooltip={'Coming Soon'}
            disabled
          />
        </div>
      </div>

      {/* status  */}
      <div className='flex gap-4 mt-4'>
        {badge.map((item, index) => (
          <div key={index} className='bg-white flex flex-col justify-between px-6 py-3 gap-2 w-full border-2 rounded-2xl border-gray-200'>
            <h1 className='font-normal text-[#03060a] text-sm leading-5'>{item?.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
              {item.title === "Total Purchases" || item.title === "Confirmed Purchases"
                ? formatCurrency(item.value)
                : item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Body  */}
      <div className='grid grid-cols-1 md:grid-cols-[0.9fr_2fr] gap-4'>

        {/* left  */}
        <div className='flex gap-4 py-4 flex-col '>
          <ContectInfirmation supplierData={supplierData} />
          {(!isSuperAdminCentralHubSupplier || isRegionalSupplier) && (
            <BusinessInformation supplierData={supplierData} isCentralHubAdmin={isCentralHubAdmin} isRegionalSupplier={isRegionalSupplier} />
          )}
        </div>

        {/* right  */}
        <div className='flex gap-2 gap-4 py-4 flex-col '>
          <ProductsSupplied
            supplierData={supplierData}
            isCentralHubAdmin={isCentralHubAdmin}
            isRegionalSupplier={isRegionalSupplier}
          />
          <RecentPurchaseOrders />
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={handleDeleteModalClose}
        onConfirm={handleDeleteConfirm}
        supplierName={supplierData?.supp_name || 'this supplier'}
        isDeleting={isDeleting}
      />
    </div>
  )
}

export default CustomerDetails

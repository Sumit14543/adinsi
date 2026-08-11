import React, { useState, useEffect, useCallback } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ImageIcon, X, ZoomIn, Edit } from 'lucide-react';
import TanStackTable from '../../../components/DeshBoardComponents/TanStackTable';
import { useNavigate } from 'react-router-dom';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { getAllBanner, deleteBanner, updateBanner } from '../../../lib/dummyData';
import { gmtToIst, formatIst12Hour } from '../../../utils/dateTimeUtils'; // ✅ Import UTC to IST converter
import { getApiError } from '../../../lib/error';


const Banner = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [banners, setBanners] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  // Delete confirmation
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [bannerToDelete, setBannerToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Image preview modal
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedBannerName, setSelectedBannerName] = useState('');

  // Image error states
  const [failedImages, setFailedImages] = useState({});

  // Toggle loading states (per banner)
  const [togglingBannerId, setTogglingBannerId] = useState(null);

  const rowsPerPage = 10;

  // Helper functions for banner status (using UTC as absolute time, correct)
  const isBannerActive = (banner) => {
    if (banner.is_active !== undefined) {
      return banner.is_active;
    }
    if (!banner.start_time && !banner.expiry_time) return true;
    const now = new Date();
    const start = banner.start_time ? new Date(banner.start_time) : null;
    const expiry = banner.expiry_time ? new Date(banner.expiry_time) : null;

    if (start && now < start) return false;
    if (expiry && now > expiry) return false;
    return true;
  };

  const isBannerExpired = (banner) => {
    if (!banner.expiry_time) return false;
    const now = new Date();
    const expiry = new Date(banner.expiry_time);
    return now > expiry;
  };

  const getBannerStatus = (banner) => {
    if (isBannerExpired(banner)) return 'Expired';
    if (isBannerActive(banner)) return 'Active';
    return 'Inactive';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'text-[#008236] bg-[#DCFCE7]';
      case 'Expired':
        return 'text-[#6B7280] bg-[#F3F4F6]';
      case 'Scheduled':
        return 'text-[#F54900] bg-[#FEF3C7]';
      default:
        return 'text-[#6B7280] bg-[#F3F4F6]';
    }
  };

  // ✅ Format UTC datetime to IST date and time (DD/MM/YYYY HH:mm)
  const formatDateTimeIST = (utcDateString) => {
    if (!utcDateString) return 'N/A';
    const istDatetimeLocal = gmtToIst(utcDateString); // returns "YYYY-MM-DDThh:mm"
    if (!istDatetimeLocal) return 'Invalid date';
    const [datePart, timePart] = istDatetimeLocal.split('T');
    const [year, month, day] = datePart.split('-');
    const [hours, minutes] = timePart.split(':');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
  };

  // Stats
  const stats = [
    { title: 'Total Banners', value: totalResults },
    { title: 'Active Banners', value: banners.filter(b => isBannerActive(b)).length },
    { title: 'Expired Banners', value: banners.filter(b => isBannerExpired(b)).length },
    { title: 'Total Products in Banners', value: banners.reduce((sum, banner) => sum + (banner.product_list?.length || 0), 0) },
  ];

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch banners with pagination and search
  const fetchBanners = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        length: rowsPerPage,
      };

      if (debouncedSearchTerm) {
        params.banner_name = debouncedSearchTerm;
      }

      const response = await getAllBanner({ params });

      if (response?.status === 200) {
        const responseData = response.data;
        const data = responseData.data || [];
        const total = responseData.recordsTotal || 0;
        setBanners(data);
        setTotalResults(total);
        setTotalPages(Math.ceil(total / rowsPerPage));
        setFailedImages({});
      } else {
        toast.error(getApiError(response, 'Failed to fetch banners'));
      }
    } catch (error) {
      console.error('Error fetching banners:', error);
      toast.error(getApiError(error, 'An error occurred while fetching banners'));
      setBanners([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, rowsPerPage, debouncedSearchTerm]);

  useEffect(() => {
    fetchBanners();
  }, [fetchBanners]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  // Handle image error
  const handleImageError = (bannerId) => {
    setFailedImages(prev => ({
      ...prev,
      [bannerId]: true
    }));
  };

  // Handle image click to open modal
  const handleImageClick = (imageUrl, bannerName) => {
    setSelectedImage(imageUrl);
    setSelectedBannerName(bannerName);
    setIsImageModalOpen(true);
  };

  // Close image modal
  const closeImageModal = () => {
    setIsImageModalOpen(false);
    setSelectedImage(null);
    setSelectedBannerName('');
  };

  // Banner Image Component with click handler
  const BannerImage = ({ banner }) => {
    const hasFailed = failedImages[banner.id];
    const imageUrl = banner.image_url || banner.banner_image;

    if (!imageUrl || hasFailed) {
      return (
        <div className="w-12 h-12 flex-shrink-0 rounded-lg bg-gray-100 flex items-center justify-center">
          <ImageIcon className="w-6 h-6 text-gray-400" />
        </div>
      );
    }

    return (
      <div
        className="w-12 h-12 flex-shrink-0 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-80 transition-opacity relative group"
        onClick={() => handleImageClick(imageUrl, banner.banner_name)}
      >
        <img
          src={imageUrl}
          alt={banner.banner_name}
          className="w-full h-full object-cover"
          onError={() => handleImageError(banner.id)}
        />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <ZoomIn className="w-5 h-5 text-white" />
        </div>
      </div>
    );
  };

  // Toggle active status
  const handleToggleActive = async (banner) => {
    if (togglingBannerId === banner.id) return;

    setTogglingBannerId(banner.id);
    const newActiveStatus = !banner.is_active;

    // Optimistic update
    const originalBanners = [...banners];
    setBanners(prevBanners =>
      prevBanners.map(b =>
        b.id === banner.id ? { ...b, is_active: newActiveStatus } : b
      )
    );

    try {
      const payload = { is_active: newActiveStatus };
      const response = await updateBanner(banner.banner_slug, payload);
      if (response?.status === 200 || response?.status === 201) {
        const updatedBanner = response.data?.data || response.data;
        if (updatedBanner && updatedBanner.id === banner.id) {
          setBanners(prevBanners =>
            prevBanners.map(b => (b.id === banner.id ? updatedBanner : b))
          );
        }
        toast.success(`Banner ${newActiveStatus ? 'activated' : 'deactivated'} successfully`);
      } else {
        setBanners(originalBanners);
        toast.error(getApiError(response, 'Failed to update status'));
      }
    } catch (error) {
      setBanners(originalBanners);
      console.error(error);
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setTogglingBannerId(null);
    }
  };

  // Handle edit
  const handleEditBanner = (banner) => {
    navigate('/dashboard/edit-banner', { state: { bannerSlug: banner.banner_slug } });
  };

  // Handle delete
  const handleDeleteBanner = (banner) => {
    setBannerToDelete(banner);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!bannerToDelete) return;
    setIsDeleting(true);
    try {
      await deleteBanner({ banner_ids: [bannerToDelete.id] });
      toast.success(`${bannerToDelete.banner_name} has been deleted.`);
      await fetchBanners();

      if (banners.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.error(getApiError(error, 'Failed to delete banner'));
    } finally {
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setBannerToDelete(null);
    }
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setBannerToDelete(null);
  };

  // Handle view products
  const handleViewProducts = (productList, bannerName) => {
    if (!productList || productList.length === 0) {
      toast.info(`${bannerName} has no products assigned`);
      return;
    }
    console.log('Products:', productList);
    toast.success(`Viewing ${productList.length} products in ${bannerName}`);
  };

  // Table columns (updated TIMING column to use IST)
  const columns = [
    {
      id: 'banner',
      header: 'BANNER',
      accessor: 'banner_name',
      minWidth: '280px',
      headerClassName: 'pl-5',
      render: (row) => (
        <div className="flex items-center gap-3 ml-3">
          <BannerImage banner={row} />
          <div>
            <h1 className="font-normal text-[16px] text-dark leading-6">{row.banner_name}</h1>
            <h1 className="font-normal text-sm text-[#6A7282] leading-5">ID: {row.id}</h1>
          </div>
        </div>
      ),
    },
    {
      id: 'products',
      header: 'PRODUCTS',
      accessor: 'product_list',
      minWidth: '150px',
      render: (row) => (
        <button
          onClick={() => handleViewProducts(row.product_list, row.banner_name)}
          className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
        >
          {row.product_list?.length || 0} Products
        </button>
      ),
    },
    {
      id: 'priority',
      header: 'PRIORITY',
      accessor: 'priority',
      minWidth: '100px',
      render: (row) => (
        <div className="flex justify-start items-center h-full">
          <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
            Priority {row.priority || 0}
          </span>
        </div>
      ),
    },
    {
      id: 'timing',
      header: 'TIMING',
      accessor: 'timing',
      minWidth: '200px',
      render: (row) => (
        <div className="flex flex-col">
          <span className="text-sm text-gray-600">
            Start: {formatIst12Hour(row.start_time)}
          </span>
          <span className="text-sm text-gray-600">
            Expiry: {formatIst12Hour(row.expiry_time)}
          </span>
        </div>
      ),
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      headerClassName: 'flex justify-start',
      render: (row) => {
        const status = getBannerStatus(row);
        const statusColor = getStatusColor(status);
        return (
          <div className="flex justify-start items-center h-full">
            <span className={`px-4 py-2 rounded-full flex justify-center items-center ${statusColor}`}>
              <p className="font-normal text-sm leading-4">{status}</p>
            </span>
          </div>
        );
      },
    },
    {
      id: 'activeToggle',
      header: 'ACTIVE STATUS',
      accessor: 'is_active',
      minWidth: '120px',
      headerClassName: 'text-center',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <div className="flex justify-center items-center gap-2">
          <button
            type="button"
            onClick={() => handleToggleActive(row)}
            disabled={togglingBannerId === row.id}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${row.is_active ? 'bg-green-600' : 'bg-gray-300'
              } ${togglingBannerId === row.id ? 'opacity-50 cursor-wait' : 'cursor-pointer'}`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${row.is_active ? 'translate-x-6' : 'translate-x-1'
                }`}
            />
          </button>
        </div>
      ),
    },
    {
      id: 'action',
      header: 'ACTION',
      accessor: 'action',
      headerClassName: 'flex justify-center',
      render: (row) => (
        <div className="flex justify-center items-center h-full gap-2">
          <button
            className="p-2 text-dark rounded-xl border border-bordrColor hover:bg-gray-50 transition-colors"
            onClick={() => handleEditBanner(row)}
            title="Edit"
          >
            <Edit size={16} />
          </button>

          <button
            className="p-2 text-dark rounded-xl border border-bordrColor hover:bg-gray-50 transition-colors"
            onClick={() => handleDeleteBanner(row)}
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  const navigate = useNavigate();

  const handleAddClick = () => {
    navigate('/dashboard/add-banner');
  };

  return (
    <div className="px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100">
      <Title title={'Banner'} des={'Add ,Edir and Delete Banner'} />
      {/* Statistics Cards */}
      <div className="flex flex-wrap gap-3 mt-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="min-w-[200px] flex-1 bg-white px-6 py-4 rounded-2xl border border-bordrColor flex-col justify-between flex"
          >
            <h1 className="font-normal text-[#4A5565] text-sm leading-5">{item.title}</h1>
            <p className="font-bold text-2xl leading-8 text-gray-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search Bar and Add Button */}
      <div className="bg-white border border-bordrColor rounded-2xl mt-4 p-3">
        <div className="flex items-center gap-3">
          <div className="flex-1 px-4 py-2 flex gap-3 items-center border rounded-xl border-bordrColor">
            <SearchIcon width={16} height={16} stroke="#99A1AF" />
            <input
              type="text"
              placeholder="Search banners..."
              className="w-full outline-none bg-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <HeaderButton
            icon={<PlusIcon width={16} height={16} />}
            className="bg-[#00A63E] rounded-xl whitespace-nowrap"
            hoverClass="hover:bg-green-700"
            title="Add Banner"
            onClick={handleAddClick}
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="mt-4">
        <TanStackTable
          title="Banners List"
          data={banners}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No banners found. Click 'Add Banner' to create one."
          rowsPerPage={rowsPerPage}
        />
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog
        isOpen={isDeleteDialogOpen}
        onClose={cancelDelete}
        title="Delete Banner"
        size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={cancelDelete}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              disabled={isDeleting}
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              disabled={isDeleting}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isDeleting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        }
      >
        <p className="text-gray-600">
          Are you sure you want to delete{' '}
          <span className="font-semibold">{bannerToDelete?.banner_name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>

      {/* Image Preview Modal */}
      {isImageModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={closeImageModal}
        >
          <div
            className="relative bg-white rounded-xl shadow-2xl max-w-5xl w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">{selectedBannerName}</h3>
              <button onClick={closeImageModal} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="relative w-full" style={{ paddingBottom: '33.33%' }}>
                <img
                  src={selectedImage}
                  alt={selectedBannerName}
                  className="absolute inset-0 w-full h-full object-contain rounded-lg"
                />
              </div>
            </div>
            <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-xl">
              <p className="text-sm text-gray-600 text-center">
                Banner Image - {selectedBannerName}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Banner;
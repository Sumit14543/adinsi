import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown, Check } from 'lucide-react';
import { FiX } from 'react-icons/fi';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { 
  getCategories, 
  deleteCategory,
  getCategoryRequests,
  approveCategoryRequest,
  rejectCategoryRequest
} from '../../../lib/dummyData';
import ImageModal from '../../StoreAdmin/Inventery/ImageModal';
import { getApiError } from '../../../lib/error';

const Categories = () => {
  const navigate = useNavigate();
  
  // Tab State: 'catalog' | 'requests'
  const [activeTab, setActiveTab] = useState('catalog');

  // Master Categories State
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Select Category');
  const [sortFilter, setSortFilter] = useState('Newest');
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const rowsPerPage = 10;

  // Delete dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Image modal state
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [modalImageUrl, setModalImageUrl] = useState('');
  const [modalCategoryName, setModalCategoryName] = useState('');

  // Category Requests State
  const [categoryRequests, setCategoryRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [requestToReject, setRequestToReject] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch Master Categories
  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        length: rowsPerPage,
        category_name: debouncedSearchTerm || undefined,
      };
      const response = await getCategories(params);
      if (response?.status === 200) {
        const responseData = response.data;
        const data = responseData.data || [];
        const total = responseData.recordsTotal || 0;
        setCategories(data);
        setTotalResults(total);
        setTotalPages(Math.ceil(total / rowsPerPage));
      } else {
        toast.error(getApiError(response, 'Failed to fetch categories'));
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      toast.error(getApiError(error, 'An error occurred while fetching categories'));
      setCategories([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, rowsPerPage, debouncedSearchTerm]);

  // Fetch Category Requests
  const fetchRequests = useCallback(async () => {
    setLoadingRequests(true);
    try {
      const res = await getCategoryRequests();
      if (res?.status === 200) {
        setCategoryRequests(res.data?.data || []);
      }
    } catch (err) {
      console.error('Error fetching requests:', err);
    } finally {
      setLoadingRequests(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
    fetchRequests();
  }, [fetchCategories, fetchRequests]);

  // Reset page on search change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  // Handlers for Delete
  const handleEditClick = (category) => {
    navigate('/dashboard/add-category', { state: { category } });
  };

  const handleDeleteClick = (category) => {
    setCategoryToDelete(category);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!categoryToDelete) return;
    setIsDeleting(true);
    try {
      await deleteCategory(categoryToDelete.id);
      toast.success(`${categoryToDelete.category_name} category deleted.`);
      await fetchCategories();
    } catch (error) {
      console.error('Delete error:', error);
      toast.error(getApiError(error, 'Failed to delete category'));
    } finally {
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setCategoryToDelete(null);
    }
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setCategoryToDelete(null);
  };

  // Image modal handler
  const handleImageClick = (imageUrl, categoryName) => {
    setModalImageUrl(imageUrl);
    setModalCategoryName(categoryName);
    setImageModalOpen(true);
  };

  // Request Approval Handlers
  const handleApproveRequest = async (reqItem) => {
    try {
      const res = await approveCategoryRequest(reqItem.id);
      toast.success(res.data?.message || 'Request approved and added to Master Catalog!');
      await fetchCategories();
      await fetchRequests();
    } catch (err) {
      toast.error(getApiError(err, 'Failed to approve category request'));
    }
  };

  const handleConfirmReject = async () => {
    if (!requestToReject) return;
    try {
      const res = await rejectCategoryRequest(requestToReject.id, rejectionReason);
      toast.success(res.data?.message || 'Category request rejected');
      setIsRejectModalOpen(false);
      setRequestToReject(null);
      setRejectionReason('');
      await fetchRequests();
    } catch (err) {
      toast.error(getApiError(err, 'Failed to reject category request'));
    }
  };

  const handleSubmitCategoryRequest = async (e) => {
    e.preventDefault();
    if (!reqForm.category_name.trim()) {
      toast.error('Category Name is required');
      return;
    }
    if (reqForm.type === 'Subcategory' && !reqForm.sub_category_name.trim()) {
      toast.error('Sub Category Name is required');
      return;
    }
    if (!reqForm.description.trim()) {
      toast.error('Description is required');
      return;
    }

    setIsSubmittingReq(true);
    try {
      await requestCategory(reqForm);
      toast.success('Category request submitted to Super Admin for approval!');
      setIsRequestModalOpen(false);
      setReqForm({
        type: 'Category',
        category_name: '',
        sub_category_name: '',
        description: '',
        requested_by_store: 'Store #101 - Downtown'
      });
      await fetchRequests();
    } catch (err) {
      toast.error(getApiError(err, 'Failed to submit category request'));
    } finally {
      setIsSubmittingReq(false);
    }
  };

  // Filter logic for Master Catalog
  const filteredCategories = categories
    .filter((category) => {
      if (categoryFilter === 'Select Category') return true;
      return category.category_name === categoryFilter;
    })
    .sort((a, b) => {
      if (sortFilter === 'Oldest') return new Date(a.created_at || 0) - new Date(b.created_at || 0);
      if (sortFilter === 'A-Z') return (a.category_name || '').localeCompare(b.category_name || '');
      if (sortFilter === 'Z-A') return (b.category_name || '').localeCompare(a.category_name || '');
      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });

  // Columns for Master Categories Table
  const catalogColumns = [
    {
      id: 'sl',
      header: 'S/L',
      minWidth: '60px',
      headerClassName: 'pl-4',
      render: (_, index) => (
        <div className="flex justify-start items-center h-full pl-4">
          <span className="font-normal text-sm text-dark">
            {((currentPage - 1) * rowsPerPage) + index + 1}
          </span>
        </div>
      ),
    },
    {
      id: 'image',
      header: 'Image',
      accessor: 'image_url',
      minWidth: '80px',
      render: (row) => (
        <div className="flex items-center justify-start py-1">
          {row.image_url ? (
            <img
              src={row.image_url}
              alt={row.category_name}
              onClick={() => handleImageClick(row.image_url, row.category_name)}
              className="w-10 h-10 object-cover rounded-lg border border-gray-200 cursor-pointer hover:opacity-80 transition"
              title="Click to view large image"
            />
          ) : (
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xs text-gray-400">
              No img
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'name',
      header: 'Category',
      accessor: 'category_name',
      minWidth: '200px',
      render: (row) => (
        <span className="font-semibold text-sm text-gray-900 leading-6 truncate">
          {row.category_name}
        </span>
      ),
    },
    {
      id: 'description',
      header: 'Description',
      accessor: 'description',
      minWidth: '250px',
      render: (row) => (
        <span className="font-normal text-sm text-gray-600 truncate block max-w-xs">
          {row.description || '-'}
        </span>
      ),
    },
    {
      id: 'priority',
      header: 'Priority',
      accessor: 'priority_number',
      minWidth: '90px',
      render: (row) => (
        <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700">
          #{row.priority_number || 1}
        </span>
      ),
    },
    {
      id: 'action',
      header: 'Action',
      accessor: 'action',
      headerClassName: 'flex justify-center',
      render: (row) => (
        <div className="flex justify-center items-center h-full gap-2">
          <button
            className="w-8 h-8 flex items-center justify-center text-dark rounded-xl border border-bordrColor hover:bg-gray-50 cursor-pointer"
            onClick={() => handleEditClick(row)}
            title="Edit"
          >
            <EditIcon width={16} height={16} />
          </button>
          <button
            className="w-8 h-8 flex items-center justify-center text-dark rounded-xl border border-bordrColor hover:bg-gray-50 cursor-pointer"
            onClick={() => handleDeleteClick(row)}
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  // Columns for Category Requests Table (Image column removed as requested)
  const requestColumns = [
    {
      id: 'sl',
      header: 'S/L',
      minWidth: '60px',
      headerClassName: 'pl-4',
      render: (_, index) => (
        <div className="pl-4 text-sm text-gray-700">{index + 1}</div>
      )
    },
    {
      id: 'store',
      header: 'Store Name',
      accessor: 'requested_by_store',
      minWidth: '180px',
      render: (row) => (
        <span className="text-sm font-semibold text-gray-900">{row.requested_by_store}</span>
      )
    },
    {
      id: 'name',
      header: 'Category',
      minWidth: '220px',
      render: (row) => (
        <div>
          <div className="font-semibold text-sm text-gray-900">
            {row.category_name}
          </div>
        </div>
      )
    },
    {
      id: 'description',
      header: 'Description',
      accessor: 'description',
      minWidth: '240px',
      render: (row) => (
        <span className="text-sm text-gray-600 truncate block max-w-xs">{row.description || '-'}</span>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      minWidth: '120px',
      render: (row) => {
        const statusClass = 
          row.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
          row.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
          'bg-amber-100 text-amber-800';
        return (
          <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${statusClass}`}>
            {row.status}
          </span>
        );
      }
    },
    {
      id: 'action',
      header: 'Approval Action',
      minWidth: '200px',
      headerClassName: 'flex justify-center',
      render: (row) => (
        <div className="flex justify-center items-center gap-2">
          {row.status === 'PENDING' ? (
            <>
              <button
                type="button"
                onClick={() => handleApproveRequest(row)}
                className="px-3 py-1.5 bg-[#00A63E] hover:bg-green-700 text-white text-xs font-medium rounded-lg transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                title="Approve and add to Master Catalog"
              >
                <Check className="w-3.5 h-3.5" />
                Approve
              </button>
              <button
                type="button"
                onClick={() => {
                  setRequestToReject(row);
                  setIsRejectModalOpen(true);
                }}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-lg transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                title="Reject Request"
              >
                <FiX className="w-3.5 h-3.5" />
                Reject
              </button>
            </>
          ) : (
            <span className="text-xs text-gray-400 italic">
              {row.status === 'APPROVED' ? 'Approved & Added' : 'Rejected'}
            </span>
          )}
        </div>
      )
    }
  ];

  // Filter requests to only include Category requests (Subcategory requests are in Subcategories page)
  const categoryOnlyRequests = categoryRequests.filter(r => r.type !== 'Subcategory');
  const pendingCount = categoryOnlyRequests.filter(r => r.status === 'PENDING').length;

  return (
    <div className="px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Title title="Categories" des="Organize products into groups & approve store requests" />
        <div className="flex items-center gap-3">
          <HeaderButton
            icon={<PlusIcon width={16} height={16} />}
            className="bg-[#00A63E] text-white hover:bg-green-700 cursor-pointer rounded-lg"
            title="Add Category"
            onClick={() => navigate('/dashboard/add-category')}
          />
        </div>
      </div>

      {/* Top Tab Switcher */}
      <div className="flex items-center gap-2 border-b border-gray-200 mt-5 mb-4">
        <button
          type="button"
          onClick={() => setActiveTab('catalog')}
          className={`px-4 py-2.5 text-sm font-semibold transition border-b-2 cursor-pointer ${
            activeTab === 'catalog'
              ? 'border-[#00A63E] text-[#00A63E]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Categories ({totalResults})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('requests')}
          className={`px-4 py-2.5 text-sm font-semibold transition border-b-2 cursor-pointer flex items-center gap-2 ${
            activeTab === 'requests'
              ? 'border-[#00A63E] text-[#00A63E]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Category Requests
          {pendingCount > 0 && (
            <span className="px-2 py-0.5 text-xs bg-amber-100 text-amber-800 font-bold rounded-full">
              {pendingCount} Pending
            </span>
          )}
        </button>
      </div>

      {activeTab === 'catalog' ? (
        <>
          {/* Search + Filter Bar */}
          <div ref={dropdownRef} className="bg-white border border-bordrColor rounded-2xl p-3 flex items-center gap-3 flex-wrap relative z-20">
            <div className="flex-1 min-w-50 px-4 py-2 flex gap-3 items-center border rounded-xl border-bordrColor">
              <SearchIcon width={16} height={16} stroke="#99A1AF" />
              <input
                type="text"
                placeholder="Search categories..."
                className="w-full outline-none bg-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Category Name Dropdown */}
            <div className="relative">
              <div
                onClick={() => setOpenDropdown(openDropdown === 'category' ? null : 'category')}
                className="flex items-center border min-w-44 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white"
              >
                <h1 className="text-sm text-gray-700">{categoryFilter}</h1>
                <ChevronDown width={16} height={16} stroke="#000" />
              </div>
              {openDropdown === 'category' && (
                <div className="absolute w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-10 max-h-60 overflow-y-auto">
                  {['Select Category', ...categories.map(c => c.category_name)].map((cat, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl text-sm"
                      onClick={() => {
                        setCategoryFilter(cat);
                        setCurrentPage(1);
                        setOpenDropdown(null);
                      }}
                    >
                      {cat}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <div
                onClick={() => setOpenDropdown(openDropdown === 'sort' ? null : 'sort')}
                className="flex items-center border min-w-32 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white"
              >
                <h1 className="text-sm text-gray-700">{sortFilter}</h1>
                <ChevronDown width={16} height={16} stroke="#000" />
              </div>
              {openDropdown === 'sort' && (
                <div className="absolute w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-10">
                  {['Newest', 'Oldest', 'A-Z', 'Z-A'].map((option, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl text-sm"
                      onClick={() => {
                        setSortFilter(option);
                        setOpenDropdown(null);
                      }}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Master Catalog Data Table */}
          <div className="mt-4">
            <DataTable
              title="Categories"
              data={filteredCategories}
              columns={catalogColumns}
              showPagination={true}
              currentPage={currentPage}
              totalPages={totalPages}
              totalResults={totalResults}
              onPageChange={(page) => setCurrentPage(page)}
              isLoading={loading}
              emptyMessage="No categories found"
              rowsPerPage={rowsPerPage}
            />
          </div>
        </>
      ) : (
        /* Requests Data Table */
        <div className="mt-4">
          <DataTable
            title="Store Category Requests"
            data={categoryOnlyRequests}
            columns={requestColumns}
            showPagination={true}
            currentPage={1}
            totalPages={1}
            totalResults={categoryOnlyRequests.length}
            isLoading={loadingRequests}
            emptyMessage="No category requests submitted"
            rowsPerPage={10}
          />
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog
        isOpen={isDeleteDialogOpen}
        onClose={cancelDelete}
        title="Delete Category"
        size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={cancelDelete}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
              disabled={isDeleting}
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              disabled={isDeleting}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
            >
              {isDeleting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        }
      >
        <p className="text-gray-600">
          Are you sure you want to delete{' '}
          <span className="font-semibold">{categoryToDelete?.category_name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>



      {/* Reject Request Dialog */}
      <Dialog
        isOpen={isRejectModalOpen}
        onClose={() => setIsRejectModalOpen(false)}
        title="Reject Category Request"
        size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsRejectModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmReject}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 cursor-pointer"
            >
              Reject Request
            </button>
          </div>
        }
      >
        <div className="space-y-3">
          <p className="text-sm text-gray-600">
            Are you sure you want to reject the request for{' '}
            <span className="font-semibold text-gray-900">
              {requestToReject?.sub_category_name || requestToReject?.category_name}
            </span>{' '}
            from <span className="font-semibold">{requestToReject?.requested_by_store}</span>?
          </p>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Rejection Reason (Optional)</label>
            <textarea
              rows={2}
              placeholder="e.g. Duplicate category or insufficient details..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
            />
          </div>
        </div>
      </Dialog>

      {/* Image View Large Modal */}
      <ImageModal
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        imageUrl={modalImageUrl}
        categoryName={modalCategoryName}
      />
    </div>
  );
};

export default Categories;
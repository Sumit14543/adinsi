import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { getProductTags, addProductTag, updateProductTag, deleteProductTag } from '../../../lib/dummyData';
import { getApiError } from '../../../lib/error';

const ProductTags = () => {
  const navigate = useNavigate();
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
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
  const [tagToDelete, setTagToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Add/Edit dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTag, setEditingTag] = useState(null);
  const [formData, setFormData] = useState({ name: '' });
  const [isSaving, setIsSaving] = useState(false);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch product tags
  const fetchTags = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        length: rowsPerPage,
        search: debouncedSearchTerm || undefined,
      };
      const response = await getProductTags(params);
      if (response?.status === 200) {
        const responseData = response.data;
        const data = responseData.data || [];
        const total = responseData.recordsTotal || 0;
        setTags(data);
        setTotalResults(total);
        setTotalPages(Math.ceil(total / rowsPerPage));
      } else {
        toast.error(getApiError(response, 'Failed to fetch product tags'));
      }
    } catch (error) {
      console.error('Error fetching product tags:', error);
      toast.error(getApiError(error, 'An error occurred while fetching product tags'));
      setTags([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, rowsPerPage, debouncedSearchTerm]);

  useEffect(() => {
    fetchTags();
  }, [fetchTags]);

  // Reset to page 1 when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  // Handlers for Edit/Delete
  const handleEditClick = (tag) => {
    navigate('/dashboard/add-product-tag', { state: { tag } });
  };

  const handleDeleteClick = (tag) => {
    setTagToDelete(tag);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!tagToDelete) return;
    setIsDeleting(true);
    try {
      await deleteProductTag(tagToDelete.id);
      toast.success(`${tagToDelete.name} tag deleted.`);
      await fetchTags();
    } catch (error) {
      console.error('Delete error:', error);
      toast.error(getApiError(error, 'Failed to delete tag'));
    } finally {
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setTagToDelete(null);
    }
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setTagToDelete(null);
  };

  const handleSaveTag = async () => {
    if (!formData.name.trim()) {
      toast.error('Tag name is required');
      return;
    }

    const payload = {
      name: formData.name.trim(),
    };

    setIsSaving(true);
    try {
      if (editingTag) {
        await updateProductTag(editingTag.id, payload);
        toast.success('Product tag updated');
      } else {
        await addProductTag(payload);
        toast.success('Product tag added');
      }
      await fetchTags();
      setIsDialogOpen(false);
      setEditingTag(null);
      setFormData({ name: '' });
    } catch (error) {
      console.error('Save error:', error);
      toast.error(getApiError(error, 'Failed to save product tag'));
    } finally {
      setIsSaving(false);
    }
  };

  // Sorting logic
  const sortedTags = [...tags].sort((a, b) => {
    const nameA = a.name || '';
    const nameB = b.name || '';
    if (sortFilter === 'Oldest') return new Date(a.created_at || 0) - new Date(b.created_at || 0);
    if (sortFilter === 'A-Z') return nameA.localeCompare(nameB);
    if (sortFilter === 'Z-A') return nameB.localeCompare(nameA);
    return new Date(b.created_at || 0) - new Date(a.created_at || 0);
  });

  // Table columns: S/L, Name, Action
  const columns = [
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
      id: 'name',
      header: 'Name',
      accessor: 'name',
      minWidth: '220px',
      render: (row) => (
        <span className="font-normal text-[15px] text-dark leading-6 truncate">
          {row.name}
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

  return (
    <div className="px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Title title="Product Tags" des="Manage tags for product organization" />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className="bg-[#00A63E] text-white hover:bg-green-700 cursor-pointer rounded-lg"
          title="Add Tag"
          onClick={() => navigate('/dashboard/add-product-tag')}
        />
      </div>

      {/* Search + Filter Bar */}
      <div ref={dropdownRef} className="bg-white border border-bordrColor rounded-2xl mt-4 p-3 flex items-center gap-3 flex-wrap relative z-20">
        <div className="flex-1 min-w-50 px-4 py-2 flex gap-3 items-center border rounded-xl border-bordrColor">
          <SearchIcon width={16} height={16} stroke="#99A1AF" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full outline-none bg-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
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

      {/* Data Table */}
      <div className="mt-4">
        <DataTable
          title="Product Tags"
          data={sortedTags}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No product tags found"
          rowsPerPage={rowsPerPage}
        />
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog
        isOpen={isDeleteDialogOpen}
        onClose={cancelDelete}
        title="Delete Tag"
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
          Are you sure you want to delete <span className="font-semibold">{tagToDelete?.name}</span>? This action cannot be undone.
        </p>
      </Dialog>

      {/* Add/Edit Tag Dialog */}
      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        title={editingTag ? 'Edit Product Tag' : 'Add Product Tag'}
        size="full"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsDialogOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              onClick={handleSaveTag}
              disabled={isSaving}
              className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
            >
              {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSaving ? 'Saving...' : 'Save Tag'}
            </button>
          </div>
        }
      >
        <div className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tag Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Organic Food, Grocery, Utensils"
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default ProductTags;

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { getBrands, addBrand, updateBrand, deleteBrand } from '../../../lib/dummyData';
import { getApiError } from '../../../lib/error';

const Brands = () => {
  const [brands, setBrands] = useState([]);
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
  const [brandToDelete, setBrandToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Add/Edit dialog
  const [isBrandDialogOpen, setIsBrandDialogOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });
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

  // Fetch variations with pagination and search
  const fetchBrands = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        length: rowsPerPage,
        brand_name: debouncedSearchTerm || undefined,
      };
      const response = await getBrands(params);
      if (response?.status === 200) {
        const responseData = response.data;
        const data = responseData.data || [];
        const total = responseData.recordsTotal || 0;
        setBrands(data);
        setTotalResults(total);
        setTotalPages(Math.ceil(total / rowsPerPage));
      } else {
        toast.error(getApiError(response, 'Failed to fetch variations'));
      }
    } catch (error) {
      console.error('Error fetching variations:', error);
      toast.error(getApiError(error, 'An error occurred while fetching variations'));
      setBrands([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, rowsPerPage, debouncedSearchTerm]);

  useEffect(() => {
    fetchBrands();
  }, [fetchBrands]);

  // Reset to page 1 when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  // Toggle active status
  const handleToggleActive = async (brand) => {
    const newStatus = !(brand.is_active ?? true);
    setBrands((prev) =>
      prev.map((b) => (b.id === brand.id ? { ...b, is_active: newStatus } : b))
    );
    try {
      await updateBrand(brand.id, { is_active: newStatus });
      toast.success(`Variation ${newStatus ? 'activated' : 'deactivated'}`);
    } catch (error) {
      setBrands((prev) =>
        prev.map((b) => (b.id === brand.id ? { ...b, is_active: !newStatus } : b))
      );
      toast.error(getApiError(error, 'Failed to update active status'));
    }
  };

  // Handlers for edit/delete
  const handleEditClick = (brand) => {
    setEditingBrand(brand);
    setFormData({
      name: brand.brand_name || brand.name || '',
      description: brand.description || '',
    });
    setIsBrandDialogOpen(true);
  };

  const handleDeleteClick = (brand) => {
    setBrandToDelete(brand);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!brandToDelete) return;
    setIsDeleting(true);
    try {
      await deleteBrand(brandToDelete.id);
      toast.success(`${brandToDelete.brand_name || brandToDelete.name} variation deleted.`);
      await fetchBrands();
    } catch (error) {
      console.error('Delete error:', error);
      toast.error(getApiError(error, 'Failed to delete variation'));
    } finally {
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setBrandToDelete(null);
    }
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setBrandToDelete(null);
  };

  const handleSaveBrand = async () => {
    if (!formData.name.trim()) {
      toast.error('Variation name is required');
      return;
    }

    const payload = {
      brand_name: formData.name,
      description: formData.description,
      is_active: editingBrand ? (editingBrand.is_active ?? true) : true,
    };

    setIsSaving(true);
    try {
      if (editingBrand) {
        await updateBrand(editingBrand.id, payload);
        toast.success('Variation updated');
      } else {
        await addBrand(payload);
        toast.success('Variation added');
      }
      await fetchBrands();
      setIsBrandDialogOpen(false);
      setEditingBrand(null);
      setFormData({ name: '', description: '' });
    } catch (error) {
      console.error('Save error:', error);
      toast.error(getApiError(error, 'Failed to save variation'));
    } finally {
      setIsSaving(false);
    }
  };

  // Sorting logic
  const sortedBrands = [...brands].sort((a, b) => {
    const nameA = a.brand_name || a.name || '';
    const nameB = b.brand_name || b.name || '';
    if (sortFilter === 'Oldest') return new Date(a.created_at || 0) - new Date(b.created_at || 0);
    if (sortFilter === 'A-Z') return nameA.localeCompare(nameB);
    if (sortFilter === 'Z-A') return nameB.localeCompare(nameA);
    return new Date(b.created_at || 0) - new Date(a.created_at || 0);
  });

  // Table columns: S/L, Name, Active, Action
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
      accessor: 'brand_name',
      minWidth: '220px',
      render: (row) => (
        <span className="font-normal text-[15px] text-dark leading-6 truncate">
          {row.brand_name || row.name}
        </span>
      ),
    },
    {
      id: 'active',
      header: 'Active',
      accessor: 'is_active',
      minWidth: '100px',
      render: (row) => {
        const isActive = row.is_active ?? true;
        return (
          <button
            type="button"
            onClick={() => handleToggleActive(row)}
            title={isActive ? 'Deactivate' : 'Activate'}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
              isActive ? 'bg-[#00A63E]' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                isActive ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        );
      },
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
        <Title title="Variations" des="Manage product variations and attributes" />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className="bg-[#00A63E]/50 opacity-60 cursor-not-allowed rounded-lg"
          hoverClass=""
          title="Add Variation"
          disabled={true}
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
          title="Variations Inventory"
          data={sortedBrands}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No variations found"
          rowsPerPage={rowsPerPage}
        />
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog
        isOpen={isDeleteDialogOpen}
        onClose={cancelDelete}
        title="Delete Variation"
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
          <span className="font-semibold">{brandToDelete?.brand_name || brandToDelete?.name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>

      {/* Add/Edit Variation Dialog */}
      <Dialog
        isOpen={isBrandDialogOpen}
        onClose={() => setIsBrandDialogOpen(false)}
        title={editingBrand ? 'Edit Variation' : 'Add Variation'}
        size="full"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsBrandDialogOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              onClick={handleSaveBrand}
              disabled={isSaving}
              className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
            >
              {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSaving ? 'Saving...' : 'Save Variation'}
            </button>
          </div>
        }
      >
        <div className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Variation Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Size, Color, Pack Size"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description (optional)
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Brief description..."
              rows="3"
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default Brands;
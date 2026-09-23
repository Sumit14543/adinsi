import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { getBrands, deleteBrand } from '../../../lib/dummyData';
import { getApiError } from '../../../lib/error';

const DEFAULT_VARIATIONS = [
  { id: 1, name: 'Size', brand_name: 'Size', is_active: true },
  { id: 2, name: 'Color', brand_name: 'Color', is_active: true },
  { id: 3, name: 'Weight', brand_name: 'Weight', is_active: true },
  { id: 4, name: 'Volume', brand_name: 'Volume', is_active: true },
  { id: 5, name: 'Package', brand_name: 'Package', is_active: true },
];

const Variations = () => {
  const navigate = useNavigate();
  const [variations, setVariations] = useState(DEFAULT_VARIATIONS);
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
  const [totalResults, setTotalResults] = useState(DEFAULT_VARIATIONS.length);
  const rowsPerPage = 10;

  // Delete dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [variationToDelete, setVariationToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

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
  const fetchVariations = useCallback(async () => {
    setLoading(true);
    try {
      // Use DEFAULT_VARIATIONS matching product variations specification
      if (debouncedSearchTerm) {
        const filtered = DEFAULT_VARIATIONS.filter(v =>
          v.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
        );
        setVariations(filtered);
        setTotalResults(filtered.length);
      } else {
        setVariations(DEFAULT_VARIATIONS);
        setTotalResults(DEFAULT_VARIATIONS.length);
      }
      setTotalPages(1);
    } catch (error) {
      console.error('Error fetching variations:', error);
      setVariations(DEFAULT_VARIATIONS);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearchTerm]);

  useEffect(() => {
    fetchVariations();
  }, [fetchVariations]);

  // Toggle active state
  const handleToggleActive = (variation) => {
    setVariations(prev =>
      prev.map(v => (v.id === variation.id ? { ...v, is_active: !v.is_active } : v))
    );
    toast.success(`Variation "${variation.name}" updated`);
  };

  // Reset to page 1 when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  // Handlers for delete
  const handleDeleteClick = (variation) => {
    setVariationToDelete(variation);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!variationToDelete) return;
    setIsDeleting(true);
    try {
      toast.success(`Variation "${variationToDelete.name}" deleted.`);
    } catch (error) {
      console.error('Delete error:', error);
    } finally {
      setVariations(prev => prev.filter(v => v.id !== variationToDelete.id));
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setVariationToDelete(null);
    }
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setVariationToDelete(null);
  };

  // Sorting logic
  const sortedVariations = [...variations].sort((a, b) => {
    const nameA = a.name || '';
    const nameB = b.name || '';
    if (sortFilter === 'A-Z') return nameA.localeCompare(nameB);
    if (sortFilter === 'Z-A') return nameB.localeCompare(nameA);
    return a.id - b.id;
  });

  // Table columns: S/L, Name, Active, Action
  const columns = [
    {
      id: 'sl',
      header: 'S/L',
      minWidth: '80px',
      headerClassName: 'pl-6 font-semibold text-gray-700 text-sm',
      cellClassName: 'pl-6',
      render: (_, index) => (
        <span className="font-medium text-sm text-gray-800">
          {((currentPage - 1) * rowsPerPage) + index + 1}
        </span>
      ),
    },
    {
      id: 'name',
      header: 'Name',
      accessor: 'name',
      minWidth: '350px',
      headerClassName: 'font-semibold text-gray-700 text-sm',
      render: (row) => (
        <span className="font-semibold text-sm text-gray-900 leading-6">
          {row.name}
        </span>
      ),
    },
    {
      id: 'active',
      header: 'Active',
      accessor: 'is_active',
      minWidth: '120px',
      headerClassName: 'font-semibold text-gray-700 text-sm',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleToggleActive(row)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
            (row.is_active ?? true) ? 'bg-[#00C950]' : 'bg-gray-300'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              (row.is_active ?? true) ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      ),
    },
    {
      id: 'action',
      header: 'Action',
      accessor: 'action',
      headerClassName: 'flex justify-center font-semibold text-gray-700 text-sm',
      cellClassName: 'flex justify-center items-center',
      minWidth: '120px',
      render: (row) => (
        <div className="flex justify-center items-center gap-2">
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center text-dark rounded-xl border border-bordrColor hover:bg-gray-100 cursor-pointer transition"
            onClick={() => navigate('/dashboard/add-variation', { state: { variation: row } })}
            title="Edit"
          >
            <EditIcon width={16} height={16} />
          </button>
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center text-dark rounded-xl border border-bordrColor hover:bg-red-50 hover:text-red-600 cursor-pointer transition"
            onClick={() => handleDeleteClick(row)}
            title="Delete Variation"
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
          className="bg-[#00A63E] text-white hover:bg-green-700 cursor-pointer rounded-lg"
          title="Add Variations"
          onClick={() => navigate('/dashboard/add-variation')}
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
          data={sortedVariations}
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
          <span className="font-semibold">{variationToDelete?.brand_name || variationToDelete?.name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>
    </div>
  );
};

export default Variations;

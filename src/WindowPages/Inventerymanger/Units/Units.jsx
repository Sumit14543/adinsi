import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { getUnits, addUnit, updateUnit, deleteUnit } from '../../../lib/dummyData';
import { getApiError } from '../../../lib/error';

const DEFAULT_UNITS = [
  { id: 1, unit_name: 'Kg', name: 'Kg', is_active: true },
  { id: 2, unit_name: 'Pcs', name: 'Pcs', is_active: true },
  { id: 3, unit_name: 'Ml', name: 'Ml', is_active: true },
  { id: 4, unit_name: 'Pack', name: 'Pack', is_active: true },
];

const Units = () => {
  const navigate = useNavigate();
  const [units, setUnits] = useState(DEFAULT_UNITS);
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
  const [totalResults, setTotalResults] = useState(DEFAULT_UNITS.length);
  const rowsPerPage = 10;

  // Delete dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [unitToDelete, setUnitToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Add/Edit dialog
  const [isUnitDialogOpen, setIsUnitDialogOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState(null);
  const [formData, setFormData] = useState({
    unit_name: '',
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

  // Fetch units
  const fetchUnits = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        length: rowsPerPage,
        unit_name: debouncedSearchTerm || undefined,
      };
      const response = await getUnits(params);
      if (response?.status === 200) {
        const responseData = response.data;
        const data = responseData.data || [];
        const total = responseData.recordsTotal || 0;
        if (data.length > 0) {
          setUnits(data.map(u => ({ ...u, is_active: u.is_active ?? true })));
          setTotalResults(total);
          setTotalPages(Math.ceil(total / rowsPerPage));
        } else {
          setUnits(DEFAULT_UNITS);
          setTotalResults(DEFAULT_UNITS.length);
          setTotalPages(1);
        }
      } else {
        setUnits(DEFAULT_UNITS);
      }
    } catch (error) {
      console.error('Error fetching units:', error);
      setUnits(DEFAULT_UNITS);
    } finally {
      setLoading(false);
    }
  }, [currentPage, rowsPerPage, debouncedSearchTerm]);

  useEffect(() => {
    fetchUnits();
  }, [fetchUnits]);

  // Reset to page 1 when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  // Toggle active status
  const handleToggleActive = async (unit) => {
    const newStatus = !(unit.is_active ?? true);
    setUnits((prev) =>
      prev.map((u) => (u.id === unit.id ? { ...u, is_active: newStatus } : u))
    );
    try {
      await updateUnit(unit.id, { is_active: newStatus });
      toast.success(`Unit ${newStatus ? 'activated' : 'deactivated'}`);
    } catch (error) {
      setUnits((prev) =>
        prev.map((u) => (u.id === unit.id ? { ...u, is_active: !newStatus } : u))
      );
      toast.error(getApiError(error, 'Failed to update unit active status'));
    }
  };

  // Handlers for Edit/Delete
  const handleEditClick = (unit) => {
    navigate('/dashboard/add-unit', { state: { unit } });
  };

  const handleDeleteClick = (unit) => {
    setUnitToDelete(unit);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!unitToDelete) return;
    setIsDeleting(true);
    try {
      await deleteUnit(unitToDelete.id);
      toast.success(`${unitToDelete.unit_name || unitToDelete.name} unit deleted.`);
      await fetchUnits();
    } catch (error) {
      console.error('Delete error:', error);
      toast.error(getApiError(error, 'Failed to delete unit'));
    } finally {
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setUnitToDelete(null);
    }
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setUnitToDelete(null);
  };

  const handleSaveUnit = async () => {
    if (!formData.unit_name.trim()) {
      toast.error('Unit name is required');
      return;
    }

    const payload = {
      unit_name: formData.unit_name.trim(),
      description: formData.description,
      is_active: editingUnit ? (editingUnit.is_active ?? true) : true,
    };

    setIsSaving(true);
    try {
      if (editingUnit) {
        await updateUnit(editingUnit.id, payload);
        toast.success('Unit updated');
      } else {
        await addUnit(payload.unit_name, 1, 'gm', payload.description);
        toast.success('Unit added');
      }
      await fetchUnits();
      setIsUnitDialogOpen(false);
      setEditingUnit(null);
      setFormData({ unit_name: '', description: '' });
    } catch (error) {
      console.error('Save error:', error);
      toast.error(getApiError(error, 'Failed to save unit'));
    } finally {
      setIsSaving(false);
    }
  };

  // Sorting logic
  const sortedUnits = [...units].sort((a, b) => {
    const nameA = a.unit_name || a.name || '';
    const nameB = b.unit_name || b.name || '';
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
      accessor: 'unit_name',
      minWidth: '350px',
      headerClassName: 'font-semibold text-gray-700 text-sm',
      render: (row) => (
        <span className="font-semibold text-sm text-gray-900 leading-6">
          {row.unit_name || row.name}
        </span>
      ),
    },
    {
      id: 'active',
      header: 'Active',
      accessor: 'is_active',
      minWidth: '120px',
      headerClassName: 'font-semibold text-gray-700 text-sm',
      render: (row) => {
        const isActive = row.is_active ?? true;
        return (
          <button
            type="button"
            onClick={() => handleToggleActive(row)}
            title={isActive ? 'Deactivate' : 'Activate'}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
              isActive ? 'bg-[#00C950]' : 'bg-gray-300'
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
      headerClassName: 'flex justify-center font-semibold text-gray-700 text-sm',
      cellClassName: 'flex justify-center items-center',
      minWidth: '140px',
      render: (row) => (
        <div className="flex justify-center items-center h-full gap-2">
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center text-dark rounded-xl border border-bordrColor hover:bg-gray-100 cursor-pointer transition"
            onClick={() => handleEditClick(row)}
            title="Edit"
          >
            <EditIcon width={16} height={16} />
          </button>
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center text-dark rounded-xl border border-bordrColor hover:bg-red-50 hover:text-red-600 cursor-pointer transition"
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
        <Title title="Units" des="Measurement units for products" />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className="bg-[#00A63E] text-white hover:bg-green-700 cursor-pointer rounded-lg"
          title="Add Units"
          onClick={() => navigate('/dashboard/add-unit')}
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
          title="Units Inventory"
          data={sortedUnits}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No units found"
          rowsPerPage={rowsPerPage}
        />
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog
        isOpen={isDeleteDialogOpen}
        onClose={cancelDelete}
        title="Delete Unit"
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
          <span className="font-semibold">{unitToDelete?.unit_name || unitToDelete?.name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>

      {/* Add/Edit Unit Dialog */}
      <Dialog
        isOpen={isUnitDialogOpen}
        onClose={() => setIsUnitDialogOpen(false)}
        title={editingUnit ? 'Edit Unit' : 'Add Unit'}
        size="full"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsUnitDialogOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              onClick={handleSaveUnit}
              disabled={isSaving}
              className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
            >
              {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSaving ? 'Saving...' : 'Save Unit'}
            </button>
          </div>
        }
      >
        <div className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unit Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.unit_name}
              onChange={(e) => setFormData({ ...formData, unit_name: e.target.value })}
              placeholder="e.g. Kg, Pcs, Gram"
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

export default Units;
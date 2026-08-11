import React, { useState, useEffect, useCallback } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { getUnits, addUnit, updateUnit, deleteUnit } from '../../../lib/dummyData';
import { getApiError } from '../../../lib/error';

const Units = () => {
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [usageFilter, setUsageFilter] = useState('All Units');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const rowsPerPage = 5;

  // Unit type choices
  const UNIT_CHOICES = [
    { value: 'gm', label: 'Gram' },
    { value: 'ml', label: 'Milliliter' },
    { value: 'nos', label: 'Number/Count' },
  ];

  // Delete dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [unitToDelete, setUnitToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Add/Edit dialog
  const [isUnitDialogOpen, setIsUnitDialogOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState(null);
  const [formData, setFormData] = useState({
    unit_name: '',
    unit_value: '',
    unit_type: '',
    description: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch units with pagination and search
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
        // API returns { page, recordsTotal, recordsFiltered, data: [...] }
        const data = responseData.data || [];
        const total = responseData.recordsTotal || 0;
        setUnits(data);
        setTotalResults(total);
        setTotalPages(Math.ceil(total / rowsPerPage));
      } else {
        toast.error(getApiError(response, 'Failed to fetch units'));
      }
    } catch (error) {
      console.error('Error fetching units:', error);
      toast.error(getApiError(error, 'An error occurred while fetching units'));
      setUnits([]);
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

  // Client‑side filter for usage (on fetched page)
  const filteredUnits = units.filter((unit) => {
    const matchesUsage =
      usageFilter === 'All Units' ||
      (usageFilter === 'Used' && (unit.used || false)) ||
      (usageFilter === 'Unused' && !(unit.used || false));
    return matchesUsage;
  });

  // Helper function to get unit type display label
  const getUnitTypeLabel = (typeValue) => {
    const choice = UNIT_CHOICES.find(choice => choice.value === typeValue);
    return choice ? choice.label : typeValue;
  };

  // Handlers
  const handleAddClick = () => {
    setEditingUnit(null);
    setFormData({ unit_name: '', unit_value: '', unit_type: '', description: '' });
    setIsUnitDialogOpen(true);
  };

  const handleEditClick = (unit) => {
    setEditingUnit(unit);
    setFormData({
      unit_name: unit.unit_name,
      unit_value: unit.unit_value,
      unit_type: unit.unit_type,
      description: unit.description,
    });
    setIsUnitDialogOpen(true);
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
      toast.success(`${unitToDelete.unit_name} unit deleted.`);
      await fetchUnits(); // refresh current page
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
    if (!formData.unit_value) {
      toast.error('Unit value is required');
      return;
    }
    if (!formData.unit_type.trim()) {
      toast.error('Unit type is required');
      return;
    }

    setIsSaving(true);
    try {
      if (editingUnit) {
        await updateUnit(editingUnit.id, formData);
        toast.success('Unit updated');
      } else {
        await addUnit(
          formData.unit_name,
          formData.unit_value,
          formData.unit_type,
          formData.description
        );
        toast.success('Unit added');
      }
      await fetchUnits();
      setIsUnitDialogOpen(false);
      setEditingUnit(null);
      setFormData({ unit_name: '', unit_value: '', unit_type: '', description: '' });
    } catch (error) {
      console.error('Save error:', error);
      toast.error(getApiError(error, 'Failed to save unit'));
    } finally {
      setIsSaving(false);
    }
  };

  const columns = [
    {
      id: 'name',
      header: 'UNIT NAME',
      accessor: 'unit_name',
      headerClassName: 'flex justify-start pl-5 bg-[#EFF6FF]',
      cellClassName: 'flex justify-start pl-5',
      render: (row) => <span className="font-medium">{row.unit_name}</span>,
    },
    {
      id: 'value',
      header: 'UNIT VALUE',
      accessor: 'unit_value',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      cellClassName: 'flex justify-start',
      render: (row) => <span className="text-gray-600">{row.unit_value}</span>,
    },
    {
      id: 'type',
      header: 'UNIT TYPE',
      accessor: 'unit_type',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      cellClassName: 'flex justify-start',
      render: (row) => <span className="text-gray-600">{getUnitTypeLabel(row.unit_type)}</span>,
    },
    {
      id: 'description',
      header: 'DESCRIPTION',
      accessor: 'description',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      cellClassName: 'flex justify-start',
      render: (row) => (
        <span className="text-gray-500 text-sm">{row.description || '—'}</span>
      ),
    },
    {
      id: 'action',
      header: 'ACTION',
      accessor: 'action',
      headerClassName: 'flex justify-center bg-[#EFF6FF]',
      cellClassName: 'flex justify-center',
      render: (row) => (
        <div className="flex gap-2">
          <button
            className="w-8 h-8 flex items-center justify-center text-dark rounded-xl border border-bordrColor hover:bg-gray-50"
            onClick={() => handleEditClick(row)}
            title="Edit"
          >
            <EditIcon width={16} height={16} />
          </button>
          <button
            className="w-8 h-8 flex items-center justify-center text-dark rounded-xl border border-bordrColor hover:bg-gray-50"
            onClick={() => handleDeleteClick(row)}
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  const filterOptions = ['All Units', 'Used', 'Unused'];

  return (
    <div className="px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Title title="Units" des="Measurement units for products" />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className="bg-[#00A63E] rounded-lg"
          hoverClass="hover:bg-green-700"
          title="Add Unit"
          onClick={handleAddClick}
        />
      </div>

      {/* Search + Filter */}
      <div className="bg-white border border-bordrColor rounded-2xl mt-4 p-3 flex items-center gap-3 flex-wrap">
        <div className="flex-1 min-w-50 px-4 py-2 flex gap-3 items-center border rounded-xl border-bordrColor">
          <SearchIcon width={16} height={16} stroke="#99A1AF" />
          <input
            type="text"
            placeholder="Search unit name or type..."
            className="w-full outline-none bg-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="relative group">
          <div className="flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white">
            <h1>{usageFilter}</h1>
            <ChevronDown width={16} height={16} stroke="#000" />
          </div>
          <div className="absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-10">
            {filterOptions.map((option, idx) => (
              <div
                key={idx}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl"
                onClick={() => {
                  setUsageFilter(option);
                  setCurrentPage(1);
                }}
              >
                {option}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="mt-4">
        <DataTable
          title="Units"
          data={filteredUnits}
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
          <span className="font-semibold">{unitToDelete?.unit_name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>

      {/* Add/Edit Unit Dialog */}
      <Dialog
        isOpen={isUnitDialogOpen}
        onClose={() => setIsUnitDialogOpen(false)}
        title={editingUnit ? 'Edit Unit' : 'Add Unit'}
        size="md"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsUnitDialogOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              onClick={handleSaveUnit}
              disabled={isSaving}
              className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSaving ? 'Saving...' : 'Save'}
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unit Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.unit_name}
              onChange={(e) => setFormData({ ...formData, unit_name: e.target.value })}
              placeholder="e.g., Gram"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unit Value <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              step="any"
              disabled={!!editingUnit}
              className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${editingUnit ? 'bg-gray-100' : ''}`}
              value={formData.unit_value}
              onChange={(e) => setFormData({ ...formData, unit_value: e.target.value })}
              placeholder="e.g., 1000"
            />
            <p className="text-xs text-gray-500 mt-1">Numeric value representing the unit in base unit</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unit Type <span className="text-red-500">*</span>
            </label>
            <select
              disabled={!!editingUnit}
              className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${editingUnit ? 'bg-gray-100' : ''}`}
              value={formData.unit_type}
              onChange={(e) => setFormData({ ...formData, unit_type: e.target.value })}
            >
              <option value="">Select Unit Type</option>
              {UNIT_CHOICES.map((choice) => (
                <option key={choice.value} value={choice.value}>
                  {choice.label} ({choice.value})
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Select the type of unit measurement
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              rows="2"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="e.g., 1000 gram pack"
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default Units;
import React, { useState, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';

// Sample units data (with product usage count for filtering)
const sampleUnits = [
  { id: 1, name: 'Piece', symbol: 'pcs', products: 12 },
  { id: 2, name: 'Kilogram', symbol: 'kg', products: 8 },
  { id: 3, name: 'Liter', symbol: 'L', products: 5 },
  { id: 4, name: 'Box', symbol: 'box', products: 3 },
  { id: 5, name: 'Meter', symbol: 'm', products: 0 },
];

const Units = () => {
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [usageFilter, setUsageFilter] = useState('All Units'); // 'All Units', 'Used', 'Unused'
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  // Delete dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [unitToDelete, setUnitToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Add/Edit dialog
  const [isUnitDialogOpen, setIsUnitDialogOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState(null);
  const [formData, setFormData] = useState({ name: '', symbol: '' });
  const [isSaving, setIsSaving] = useState(false);

  // Simulate fetching units
  const fetchUnits = async () => {
    setLoading(true);
    setTimeout(() => {
      setUnits(sampleUnits);
      setTotalResults(sampleUnits.length);
      setTotalPages(Math.ceil(sampleUnits.length / 5));
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    fetchUnits();
  }, []);

  // Filter units based on search and usage filter
  const filteredUnits = units.filter((unit) => {
    const matchesSearch = unit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          unit.symbol.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesUsage =
      usageFilter === 'All Units' ||
      (usageFilter === 'Used' && unit.products > 0) ||
      (usageFilter === 'Unused' && unit.products === 0);

    return matchesSearch && matchesUsage;
  });

  // Paginate results
  const paginatedUnits = filteredUnits.slice(
    (currentPage - 1) * 5,
    currentPage * 5
  );

  // Handlers
  const handleAddClick = () => {
    setEditingUnit(null);
    setFormData({ name: '', symbol: '' });
    setIsUnitDialogOpen(true);
  };

  const handleEditClick = (unit) => {
    setEditingUnit(unit);
    setFormData({ name: unit.name, symbol: unit.symbol });
    setIsUnitDialogOpen(true);
  };

  const handleDeleteClick = (unit) => {
    setUnitToDelete(unit);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!unitToDelete) return;
    setIsDeleting(true);
    setTimeout(() => {
      setUnits((prev) => prev.filter((u) => u.id !== unitToDelete.id));
      toast.success(`${unitToDelete.name} unit deleted.`);
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setUnitToDelete(null);
    }, 2000);
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setUnitToDelete(null);
  };

  const handleSaveUnit = () => {
    if (!formData.name.trim()) {
      toast.error('Unit name is required');
      return;
    }
    if (!formData.symbol.trim()) {
      toast.error('Symbol is required');
      return;
    }
    setIsSaving(true);
    setTimeout(() => {
      if (editingUnit) {
        // Update existing
        setUnits((prev) =>
          prev.map((u) =>
            u.id === editingUnit.id
              ? { ...u, name: formData.name, symbol: formData.symbol }
              : u
          )
        );
        toast.success('Unit updated');
      } else {
        // Add new
        const newUnit = {
          id: Date.now(),
          name: formData.name,
          symbol: formData.symbol,
          products: 0, // new units start with zero products
        };
        setUnits((prev) => [...prev, newUnit]);
        toast.success('Unit added');
      }
      setIsSaving(false);
      setIsUnitDialogOpen(false);
      setEditingUnit(null);
      setFormData({ name: '', symbol: '' });
    }, 1000);
  };

  // Table columns definition (matches image: UNIT NAME, SYMBOL, ACTION)
  const columns = [
    {
      id: 'name',
      header: 'UNIT NAME',
      accessor: 'name',
      headerClassName: 'flex justify-start pl-5 bg-[#EFF6FF]',
      cellClassName: 'flex justify-start pl-5',
      render: (row) => <span className="font-medium">{row.name}</span>,
    },
    {
      id: 'symbol',
      header: 'SYMBOL',
      accessor: 'symbol',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      cellClassName: 'flex justify-start',
      render: (row) => <span className="text-gray-600">{row.symbol}</span>,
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
            className="p-2 text-dark rounded-xl border border-bordrColor hover:bg-gray-50"
            onClick={() => handleEditClick(row)}
            title="Edit"
          >
            <EditIcon width={16} height={16} />
          </button>
          <button
            className="p-2 text-dark rounded-xl border border-bordrColor hover:bg-gray-50"
            onClick={() => handleDeleteClick(row)}
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  // Filter options for usage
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
        {/* Search Input */}
        <div className="flex-1 min-w-50 px-4 py-2 flex gap-3 items-center border rounded-xl border-bordrColor">
          <SearchIcon width={16} height={16} stroke="#99A1AF" />
          <input
            type="text"
            placeholder="Search Unit name......"
            className="w-full outline-none bg-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Usage Filter Dropdown */}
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
                  setCurrentPage(1); // reset to first page on filter change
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
          data={paginatedUnits}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredUnits.length}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No units found"
          rowsPerPage={5}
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
          <span className="font-semibold">{unitToDelete?.name}</span>? This action cannot be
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Unit Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Kilogram"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Symbol</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.symbol}
              onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
              placeholder="e.g., kg"
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default Units;
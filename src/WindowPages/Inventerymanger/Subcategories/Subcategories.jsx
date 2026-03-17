import React, { useState, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';

// Mock parent categories (would come from API in real app)
const parentCategories = [
  { id: 1, name: 'Electronics' },
  { id: 2, name: 'Food & Beverage' },
  { id: 3, name: 'Kitchen' },
  { id: 4, name: 'Health' },
];

// Mock subcategories data
const sampleSubcategories = [
  { id: 1, name: 'Audio', parentCategoryId: 1, description: 'Headphones, speakers...' },
  { id: 2, name: 'Accessories', parentCategoryId: 1, description: 'PC peripherals' },
  { id: 3, name: 'Beverages', parentCategoryId: 2, description: 'Drinks and beverages' },
  { id: 4, name: 'Drinkware', parentCategoryId: 3, description: 'Cups, bottles...' },
  { id: 5, name: 'Vitamins', parentCategoryId: 4, description: 'Vitamins & supplements' },
];

const Subcategories = () => {
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories'); // 'All Categories' or category id as string
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  // Delete dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [subcategoryToDelete, setSubcategoryToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Add/Edit dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSubcategory, setEditingSubcategory] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    parentCategoryId: '',
    description: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  // Simulate fetching subcategories
  const fetchSubcategories = async () => {
    setLoading(true);
    setTimeout(() => {
      setSubcategories(sampleSubcategories);
      setTotalResults(sampleSubcategories.length);
      setTotalPages(Math.ceil(sampleSubcategories.length / 5));
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    fetchSubcategories();
  }, []);

  // Filter subcategories based on search and category filter
  const filteredSubcategories = subcategories.filter((sub) => {
    const parentName = parentCategories.find(p => p.id === sub.parentCategoryId)?.name || '';
    const matchesSearch =
      sub.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      parentName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === 'All Categories' ||
      sub.parentCategoryId === Number(categoryFilter);

    return matchesSearch && matchesCategory;
  });

  // Paginate results
  const paginatedSubcategories = filteredSubcategories.slice(
    (currentPage - 1) * 5,
    currentPage * 5
  );

  // Handlers
  const handleAddClick = () => {
    setEditingSubcategory(null);
    setFormData({ name: '', parentCategoryId: '', description: '' });
    setIsDialogOpen(true);
  };

  const handleEditClick = (subcategory) => {
    setEditingSubcategory(subcategory);
    setFormData({
      name: subcategory.name,
      parentCategoryId: subcategory.parentCategoryId,
      description: subcategory.description,
    });
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (subcategory) => {
    setSubcategoryToDelete(subcategory);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!subcategoryToDelete) return;
    setIsDeleting(true);
    setTimeout(() => {
      setSubcategories((prev) => prev.filter((s) => s.id !== subcategoryToDelete.id));
      toast.success(`${subcategoryToDelete.name} subcategory deleted.`);
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setSubcategoryToDelete(null);
    }, 2000);
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setSubcategoryToDelete(null);
  };

  const handleSaveSubcategory = () => {
    if (!formData.name.trim()) {
      toast.error('Subcategory name is required');
      return;
    }
    if (!formData.parentCategoryId) {
      toast.error('Please select a parent category');
      return;
    }
    setIsSaving(true);
    setTimeout(() => {
      if (editingSubcategory) {
        // Update existing
        setSubcategories((prev) =>
          prev.map((s) =>
            s.id === editingSubcategory.id
              ? {
                  ...s,
                  name: formData.name,
                  parentCategoryId: Number(formData.parentCategoryId),
                  description: formData.description,
                }
              : s
          )
        );
        toast.success('Subcategory updated');
      } else {
        // Add new
        const newSubcategory = {
          id: Date.now(),
          name: formData.name,
          parentCategoryId: Number(formData.parentCategoryId),
          description: formData.description,
        };
        setSubcategories((prev) => [...prev, newSubcategory]);
        toast.success('Subcategory added');
      }
      setIsSaving(false);
      setIsDialogOpen(false);
      setEditingSubcategory(null);
      setFormData({ name: '', parentCategoryId: '', description: '' });
    }, 1000);
  };

  // Table columns definition
  const columns = [
    {
      id: 'name',
      header: 'SUB-CATEGORY',
      accessor: 'name',
      headerClassName: 'flex justify-start pl-5 bg-[#EFF6FF]',
      cellClassName: 'flex justify-start pl-5',
      render: (row) => <span className="font-medium">{row.name}</span>,
    },
    {
      id: 'category',
      header: 'CATEGORY',
      accessor: 'parentCategoryId',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      cellClassName: 'flex justify-start',
      render: (row) => {
        const parent = parentCategories.find(p => p.id === row.parentCategoryId);
        return <span className="text-gray-600">{parent?.name || '-'}</span>;
      },
    },
    {
      id: 'description',
      header: 'DESCRIPTION',
      accessor: 'description',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      render: (row) => <span className="text-gray-600">{row.description}</span>,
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

  // Dropdown options for category filter - first option label is "All Subcategories"
  const filterOptions = [
    { value: 'All Categories', label: 'All Subcategories' },
    ...parentCategories.map(cat => ({ value: cat.id.toString(), label: cat.name })),
  ];

  return (
    <div className="px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Title title="Sub-categories" des="Organize subcategories under parent categories" />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className="bg-[#00A63E] rounded-lg"
          hoverClass="hover:bg-green-700"
          title="Add Subcategory"
          onClick={handleAddClick}
        />
      </div>

      {/* Search + Filter */}
      <div className="bg-white border border-bordrColor rounded-2xl mt-4 p-3 flex items-center gap-3 flex-wrap">
        {/* Search Input */}
        <div className="flex-1 min-w-[200px] px-4 py-2 flex gap-3 items-center border rounded-xl border-bordrColor">
          <SearchIcon width={16} height={16} stroke="#99A1AF" />
          <input
            type="text"
            placeholder="Search subcategories..."
            className="w-full outline-none bg-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Category Filter Dropdown */}
        <div className="relative group">
          <div className="flex items-center border min-w-48 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white">
            <h1>
              {filterOptions.find(opt => opt.value === categoryFilter)?.label || categoryFilter}
            </h1>
            <ChevronDown width={16} height={16} stroke="#000" />
          </div>
          <div className="absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-10">
            {filterOptions.map((option, idx) => (
              <div
                key={idx}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl"
                onClick={() => {
                  setCategoryFilter(option.value);
                  setCurrentPage(1); // reset to first page on filter change
                }}
              >
                {option.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="mt-4">
        <DataTable
          title="Sub-categories"
          data={paginatedSubcategories}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredSubcategories.length}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No subcategories found"
          rowsPerPage={5}
        />
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog
        isOpen={isDeleteDialogOpen}
        onClose={cancelDelete}
        title="Delete Subcategory"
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
          <span className="font-semibold">{subcategoryToDelete?.name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>

      {/* Add/Edit Subcategory Dialog */}
      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        title={editingSubcategory ? 'Edit Subcategory' : 'Add Subcategory'}
        size="md"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsDialogOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              onClick={handleSaveSubcategory}
              disabled={isSaving}
              className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSaving ? 'Saving...' : 'Save Subcategory'}
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Audio"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Parent Category <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.parentCategoryId}
              onChange={(e) => setFormData({ ...formData, parentCategoryId: e.target.value })}
            >
              <option value="">Select a category</option>
              {parentCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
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

export default Subcategories;
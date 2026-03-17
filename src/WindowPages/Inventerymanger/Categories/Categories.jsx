import React, { useState, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';

const sampleCategories = [
  { id: 1, name: 'Electronics', description: 'Electronic devices and accessories', products: 2 },
  { id: 2, name: 'Food & Bev', description: 'Food and drink products', products: 1 },
  { id: 3, name: 'Kitchen', description: 'Kitchen and cookware items', products: 1 },
  { id: 4, name: 'Health', description: 'Health and wellness products', products: 1 },
];

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [productFilter, setProductFilter] = useState('All'); // 'All', 'Has Products', 'Empty'
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  // Delete dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Add/Edit dialog
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [isSaving, setIsSaving] = useState(false);

  // Simulate fetching categories
  const fetchCategories = async () => {
    setLoading(true);
    setTimeout(() => {
      setCategories(sampleCategories);
      setTotalResults(sampleCategories.length);
      setTotalPages(Math.ceil(sampleCategories.length / 5));
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Filter categories based on search and product filter
  const filteredCategories = categories.filter((cat) => {
    const matchesSearch =
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesProductFilter =
      productFilter === 'All' ||
      (productFilter === 'Has Products' && cat.products > 0) ||
      (productFilter === 'Empty' && cat.products === 0);

    return matchesSearch && matchesProductFilter;
  });

  // Paginate results
  const paginatedCategories = filteredCategories.slice(
    (currentPage - 1) * 5,
    currentPage * 5
  );

  // Handlers
  const handleAddClick = () => {
    setEditingCategory(null);
    setFormData({ name: '', description: '' });
    setIsCategoryDialogOpen(true);
  };

  const handleEditClick = (category) => {
    setEditingCategory(category);
    setFormData({ name: category.name, description: category.description });
    setIsCategoryDialogOpen(true);
  };

  const handleDeleteClick = (category) => {
    setCategoryToDelete(category);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!categoryToDelete) return;
    setIsDeleting(true);
    setTimeout(() => {
      setCategories((prev) => prev.filter((c) => c.id !== categoryToDelete.id));
      toast.success(`${categoryToDelete.name} category deleted.`);
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setCategoryToDelete(null);
    }, 2000);
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setCategoryToDelete(null);
  };

  const handleSaveCategory = () => {
    if (!formData.name.trim()) {
      toast.error('Category name is required');
      return;
    }
    setIsSaving(true);
    setTimeout(() => {
      if (editingCategory) {
        // Update existing
        setCategories((prev) =>
          prev.map((c) =>
            c.id === editingCategory.id
              ? { ...c, name: formData.name, description: formData.description }
              : c
          )
        );
        toast.success('Category updated');
      } else {
        // Add new
        const newCategory = {
          id: Date.now(),
          name: formData.name,
          description: formData.description,
          products: 0,
        };
        setCategories((prev) => [...prev, newCategory]);
        toast.success('Category added');
      }
      setIsSaving(false);
      setIsCategoryDialogOpen(false);
      setEditingCategory(null);
      setFormData({ name: '', description: '' });
    }, 1000);
  };

  // Table columns definition
  const columns = [
    {
      id: 'name',
      header: 'CATEGORY NAME',
      accessor: 'name',
      headerClassName: 'flex justify-start pl-5 bg-[#EFF6FF]',
      cellClassName: 'flex justify-start pl-5',
      render: (row) => <span className="font-medium">{row.name}</span>,
    },
    {
      id: 'description',
      header: 'DESCRIPTION',
      accessor: 'description',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      render: (row) => <span className="text-gray-600">{row.description}</span>,
    },
    {
      id: 'products',
      header: 'PRODUCTS',
      accessor: 'products',
      headerClassName: 'flex justify-center bg-[#EFF6FF]',
      cellClassName: 'flex justify-center',
      render: (row) => (
        <span className="bg-[#E3E6F9] rounded-full w-8 h-8 flex justify-center items-center">
          {row.products}
        </span>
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

  // Filter options for product count
  const filterOptions = ['All', 'Has Products', 'Empty'];

  return (
    <div className="px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Title title="Categories" des="Organize products into groups" />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className="bg-[#00A63E] rounded-lg"
          hoverClass="hover:bg-green-700"
          title="Add Category"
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
            placeholder="Search categories..."
            className="w-full outline-none bg-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Product Filter Dropdown */}
        <div className="relative group">
          <div className="flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white">
            <h1>{productFilter}</h1>
            <ChevronDown width={16} height={16} stroke="#000" />
          </div>
          <div className="absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-10">
            {filterOptions.map((option, idx) => (
              <div
                key={idx}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl"
                onClick={() => {
                  setProductFilter(option);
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
          title="Categories"
          data={paginatedCategories}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredCategories.length}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No categories found"
          rowsPerPage={5}
        />
      </div>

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
          <span className="font-semibold">{categoryToDelete?.name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>

      {/* Add/Edit Category Dialog */}
      <Dialog
        isOpen={isCategoryDialogOpen}
        onClose={() => setIsCategoryDialogOpen(false)}
        title={editingCategory ? 'Edit Category' : 'Add Category'}
        size="md"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsCategoryDialogOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              onClick={handleSaveCategory}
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter category name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter description"
              rows="3"
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default Categories;
import React, { useState, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';

// Sample brand data matching the image
const sampleBrands = [
  { id: 1, name: 'SoundMax', description: 'Premium audio products', products: 2 },
  { id: 2, name: 'KeyTech', description: 'Keyboards and input devices', products: 1 },
  { id: 3, name: 'BeanCraft', description: 'Artisanal coffee roasters', products: 1 },
  { id: 4, name: 'HydroPlus', description: 'Hydration solutions', products: 1 },
  { id: 5, name: 'VitaLife', description: 'Health supplements', products: 1 },
];

const Brands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [productFilter, setProductFilter] = useState('All'); // 'All', 'Has Products', 'Empty'
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  // Delete dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [brandToDelete, setBrandToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Add/Edit dialog
  const [isBrandDialogOpen, setIsBrandDialogOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [isSaving, setIsSaving] = useState(false);

  // Simulate fetching brands
  const fetchBrands = async () => {
    setLoading(true);
    setTimeout(() => {
      setBrands(sampleBrands);
      setTotalResults(sampleBrands.length);
      setTotalPages(Math.ceil(sampleBrands.length / 5));
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  // Filter brands based on search and product filter
  const filteredBrands = brands.filter((brand) => {
    const matchesSearch =
      brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brand.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesProductFilter =
      productFilter === 'All' ||
      (productFilter === 'Has Products' && brand.products > 0) ||
      (productFilter === 'Empty' && brand.products === 0);

    return matchesSearch && matchesProductFilter;
  });

  // Paginate results
  const paginatedBrands = filteredBrands.slice(
    (currentPage - 1) * 5,
    currentPage * 5
  );

  // Handlers
  const handleAddClick = () => {
    setEditingBrand(null);
    setFormData({ name: '', description: '' });
    setIsBrandDialogOpen(true);
  };

  const handleEditClick = (brand) => {
    setEditingBrand(brand);
    setFormData({ name: brand.name, description: brand.description });
    setIsBrandDialogOpen(true);
  };

  const handleDeleteClick = (brand) => {
    setBrandToDelete(brand);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!brandToDelete) return;
    setIsDeleting(true);
    setTimeout(() => {
      setBrands((prev) => prev.filter((b) => b.id !== brandToDelete.id));
      toast.success(`${brandToDelete.name} brand deleted.`);
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setBrandToDelete(null);
    }, 2000);
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setBrandToDelete(null);
  };

  const handleSaveBrand = () => {
    if (!formData.name.trim()) {
      toast.error('Brand name is required');
      return;
    }
    setIsSaving(true);
    setTimeout(() => {
      if (editingBrand) {
        // Update existing
        setBrands((prev) =>
          prev.map((b) =>
            b.id === editingBrand.id
              ? { ...b, name: formData.name, description: formData.description }
              : b
          )
        );
        toast.success('Brand updated');
      } else {
        // Add new
        const newBrand = {
          id: Date.now(),
          name: formData.name,
          description: formData.description,
          products: 0,
        };
        setBrands((prev) => [...prev, newBrand]);
        toast.success('Brand added');
      }
      setIsSaving(false);
      setIsBrandDialogOpen(false);
      setEditingBrand(null);
      setFormData({ name: '', description: '' });
    }, 1000);
  };

  // Table columns definition (updated header to BRAND NAME)
  const columns = [
    {
      id: 'name',
      header: 'BRAND NAME',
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
      {/* Header - updated to "Brands" and "Manage product brands" */}
      <div className="flex items-center justify-between">
        <Title title="Brands" des="Manage product brands" />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className="bg-[#00A63E] rounded-lg"
          hoverClass="hover:bg-green-700"
          title="Add Brand"
          onClick={handleAddClick}
        />
      </div>

      {/* Search + Filter */}
      <div className="bg-white border border-bordrColor rounded-2xl mt-4 p-3 flex items-center gap-3 flex-wrap">
        {/* Search Input - placeholder updated */}
        <div className="flex-1 min-w-50 px-4 py-2 flex gap-3 items-center border rounded-xl border-bordrColor">
          <SearchIcon width={16} height={16} stroke="#99A1AF" />
          <input
            type="text"
            placeholder="Search brands..."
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
                  setCurrentPage(1);
                }}
              >
                {option}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Table - title and empty message updated */}
      <div className="mt-4">
        <DataTable
          title="Brands"
          data={paginatedBrands}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredBrands.length}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No brands found"
          rowsPerPage={5}
        />
      </div>

      {/* Delete Confirmation Dialog - updated text */}
      <Dialog
        isOpen={isDeleteDialogOpen}
        onClose={cancelDelete}
        title="Delete Brand"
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
          <span className="font-semibold">{brandToDelete?.name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>

      {/* Add/Edit Brand Dialog - updated title, labels and placeholders */}
      <Dialog
        isOpen={isBrandDialogOpen}
        onClose={() => setIsBrandDialogOpen(false)}
        title={editingBrand ? 'Edit Brand' : 'Add Brand'}
        size="md"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsBrandDialogOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              onClick={handleSaveBrand}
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Brand Name *</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. SoundMax"
            />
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

export default Brands;
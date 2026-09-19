import React, { useState, useEffect, useCallback, useRef } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown } from 'lucide-react';
import { FiUploadCloud, FiX, FiLoader } from 'react-icons/fi';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { getCategories, addCategory, updateCategory, deleteCategory, S3_Uplaod_Photo } from '../../../lib/dummyData';
import ImageModal from '../../StoreAdmin/Inventery/ImageModal'; // adjust path as needed
import { getApiError } from '../../../lib/error';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Select Category Name');
  const [sortFilter, setSortFilter] = useState('Newest');
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const rowsPerPage = 10;

  // Delete dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Add/Edit dialog
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [formErrors, setFormErrors] = useState({ name: '', description: '' });

  const hasEmoji = (str) => /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{231A}-\u{231B}\u{23E9}-\u{23F3}\u{23F8}-\u{23FA}\u{25AA}-\u{25AB}\u{25B6}\u{25C0}\u{25FB}-\u{25FE}]/u.test(str);

  const isSpaceOnly = (str) => str.trim().length === 0;

  const validateName = (value) => {
    if (isSpaceOnly(value)) return 'Category name is required';
    if (hasEmoji(value)) return 'Emojis are not allowed';
    if (value.trim().length < 3) return 'Category name must be at least 3 characters';
    if (value.length > 10) return 'Category name must be at most 10 characters';
    const duplicate = categories.find(
      (c) => c.category_name.toLowerCase() === value.trim().toLowerCase() && c.id !== editingCategory?.id
    );
    if (duplicate) return 'Category name already exists';
    return '';
  };

  const validateDescription = (value) => {
    if (isSpaceOnly(value)) return 'Description is required';
    if (hasEmoji(value)) return 'Emojis are not allowed';
    if (value.trim().length < 10) return 'Description must be at least 10 characters';
    if (value.length > 50) return 'Description must be at most 50 characters';
    return '';
  };

  // Image upload state – single image
  const [image, setImage] = useState({ file: null, uploaded: false, key: null, url: null, loading: false });
  const [isSaving, setIsSaving] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  // Image modal state
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [modalImageUrl, setModalImageUrl] = useState('');
  const [modalCategoryName, setModalCategoryName] = useState('');

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch categories with pagination and search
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

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Reset to page 1 when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  // Client-side filter & sort for categories
  const filteredCategories = categories.filter((cat) => {
    if (categoryFilter !== 'Select Category Name' && categoryFilter !== 'All Categories') {
      return cat.category_name === categoryFilter;
    }
    return true;
  }).sort((a, b) => {
    if (sortFilter === 'Oldest') return new Date(a.created_at || 0) - new Date(b.created_at || 0);
    if (sortFilter === 'A-Z') return (a.category_name || '').localeCompare(b.category_name || '');
    if (sortFilter === 'Z-A') return (b.category_name || '').localeCompare(a.category_name || '');
    return new Date(b.created_at || 0) - new Date(a.created_at || 0);
  });

  // Upload image to S3
  const uploadImage = async (file) => {
    setImage((prev) => ({ ...prev, loading: true }));

    try {
      const response = await S3_Uplaod_Photo(file);
      const { key, presigned_url } = response.data;
      setImage({
        file,
        uploaded: true,
        key,
        url: presigned_url,
        loading: false,
      });
      toast.success(`Image uploaded: ${file.name}`);
    } catch (error) {
      console.error('Upload failed:', error);
      toast.error(getApiError(error, `Failed to upload ${file.name}`));
      setImage({ file: null, uploaded: false, key: null, url: null, loading: false });
    }
  };

  // Handle file selection (single image)
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    // Limit to one image (replace existing)
    setImage({
      file,
      uploaded: false,
      key: null,
      url: URL.createObjectURL(file),
      loading: false,
    });
    uploadImage(file);
  };

  // Drag & Drop handlers for single image
  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (!file.type.startsWith('image/')) {
        toast.error('Please drop an image file');
        return;
      }
      setImage({
        file,
        uploaded: false,
        key: null,
        url: URL.createObjectURL(file),
        loading: false,
      });
      uploadImage(file);
    }
  }, []);

  // Remove image
  const removeImage = (e) => {
    e.stopPropagation();
    setImage({ file: null, uploaded: false, key: null, url: null, loading: false });
  };

  // Open file dialog
  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  // Handlers
  const handleEditClick = (category) => {
    setEditingCategory(category);
    setFormData({ name: category.category_name, description: category.description || '' });
    setFormErrors({ name: '', description: '' });
    // Load existing image if any
    setImage({
      file: null,
      uploaded: !!category.image,
      key: category.image || null,
      url: category.image_url || null,
      loading: false,
    });
    setIsCategoryDialogOpen(true);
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

  const handleSaveCategory = async () => {
    const nameError = validateName(formData.name);
    const descError = validateDescription(formData.description);
    setFormErrors({ name: nameError, description: descError });
    if (nameError || descError) return;

    // Get image key if uploaded
    const imageKey = image.uploaded && image.key ? image.key : null;

    const payload = {
      category_name: formData.name,
      description: formData.description,
      image: imageKey, // API expects 'image' field with key
    };

    setIsSaving(true);
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, payload);
        toast.success('Category updated');
      } else {
        await addCategory(payload);
        toast.success('Category added');
      }
      await fetchCategories();
      setIsCategoryDialogOpen(false);
      setEditingCategory(null);
      setFormData({ name: '', description: '' });
      setImage({ file: null, uploaded: false, key: null, url: null, loading: false });
    } catch (error) {
      console.error('Save error:', error);
      toast.error(getApiError(error, 'Failed to save category'));
    } finally {
      setIsSaving(false);
    }
  };

  // Handle image click to open modal
  const handleImageClick = (imageUrl, categoryName) => {
    if (!imageUrl) return;
    setModalImageUrl(imageUrl);
    setModalCategoryName(categoryName);
    setImageModalOpen(true);
  };

  // Table columns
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
      id: 'category_name',
      header: 'Category Name',
      accessor: 'category_name',
      minWidth: '220px',
      render: (row) => {
        const imageUrl = row.image_url;
        return (
          <div className="flex items-center gap-3">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={row.category_name}
                className="w-10 h-10 rounded object-cover border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity flex-shrink-0"
                onClick={() => handleImageClick(imageUrl, row.category_name)}
              />
            ) : (
              <div className="w-10 h-10 rounded bg-gray-100 flex items-center justify-center flex-shrink-0 border border-gray-200">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5" />
                  <circle cx="8.5" cy="8.5" r="1.5" strokeWidth="1.5" />
                  <path d="m21 15-5-5L5 21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
            <span className="font-normal text-[15px] text-dark leading-6 truncate">{row.category_name}</span>
          </div>
        );
      },
    },
   
    {
      id: 'description',
      header: 'Description',
      accessor: 'description',
      minWidth: '220px',
      render: (row) => (
        <span className="font-normal text-sm text-dark line-clamp-2 block">{row.description || '—'}</span>
      ),
    },
    {
      id: 'priority',
      header: 'Priority',
      accessor: 'priority',
      minWidth: '80px',
      render: (row, index) => (
        <span className="font-normal text-sm text-dark">{row.priority ?? (((currentPage - 1) * rowsPerPage) + index + 1)}</span>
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
        <Title title="Categories" des="Organize products into groups" />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className="bg-[#00A63E]/50 opacity-60 cursor-not-allowed rounded-lg"
          hoverClass=""
          title="Add Category"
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
              {['Select Category Name', ...categories.map(c => c.category_name)].map((cat, idx) => (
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

      {/* Data Table */}
      <div className="mt-4">
        <DataTable
          title="Categories Inventory"
          data={filteredCategories}
          columns={columns}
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
          <span className="font-semibold">{categoryToDelete?.category_name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>

      {/* Edit Category Dialog */}
      <Dialog
        isOpen={isCategoryDialogOpen}
        onClose={() => setIsCategoryDialogOpen(false)}
        title="Edit Category"
        size="full"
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
        <div className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
          <div className='w-full'>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${formErrors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  setFormErrors({ ...formErrors, name: validateName(e.target.value) });
                }}
                placeholder="Enter category name"
                maxLength={10}
              />
              <p className={`text-xs mt-1 ${formErrors.name ? 'text-red-500' : 'text-gray-400'}`}>
                {formErrors.name || '3–10 characters'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${formErrors.description ? 'border-red-500' : 'border-gray-300'
                  }`}
                value={formData.description}
                onChange={(e) => {
                  setFormData({ ...formData, description: e.target.value });
                  setFormErrors({ ...formErrors, description: validateDescription(e.target.value) });
                }}
                placeholder="Enter description"
                rows="3"
                maxLength={50}
              />
              <p className={`text-xs mt-1 ${formErrors.description ? 'text-red-500' : 'text-gray-400'}`}>
                {formErrors.description || '10–50 characters'}
              </p>
            </div>
          </div>

          {/* Single Image Upload Dropzone */}
          <div className='w-full'>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category Image (optional)
            </label>
            <div
              className={`relative border-2 border-dashed rounded-xl p-6 transition-colors ${dragActive
                  ? 'border-[#00A63E] bg-[#00A63E]/5'
                  : 'border-gray-300 hover:border-[#00A63E]/50'
                } ${isSaving ? 'opacity-50 pointer-events-none' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={isSaving}
                className="hidden"
              />

              {!image.url && !image.loading && (
                <div className="text-center cursor-pointer" onClick={openFileDialog}>
                  <FiUploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-600">
                    <span className="font-semibold text-[#00A63E]">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PNG, JPG, GIF up to 10MB
                  </p>
                </div>
              )}

              {(image.url || image.loading) && (
                <div className="relative aspect-square max-w-[200px] mx-auto rounded-lg border border-gray-200 overflow-hidden bg-gray-50">
                  <img
                    src={image.url}
                    alt="category preview"
                    className="w-full h-full object-cover"
                  />
                  {image.loading && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <FiLoader className="w-8 h-8 text-white animate-spin" />
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={removeImage}
                    disabled={isSaving || image.loading}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 disabled:opacity-30"
                  >
                    <FiX className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Dialog>

      {/* Image Modal for category image preview */}
      <ImageModal
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        images={[modalImageUrl]} // array with a single image
        initialIndex={0}
        productName={modalCategoryName}
      />
    </div>
  );
};

export default Categories;
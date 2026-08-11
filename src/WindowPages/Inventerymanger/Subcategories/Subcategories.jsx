import React, { useState, useEffect, useCallback, useRef } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown, Filter, ImageIcon } from 'lucide-react';
import { FiUploadCloud, FiX, FiLoader } from 'react-icons/fi';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import {
  getSubcategories,
  addSubcategory,
  updateSubcategory,
  deleteSubcategory,
  getSuggestion,
  S3_Uplaod_Photo
} from '../../../lib/dummyData';
import ImageModal from '../../StoreAdmin/Inventery/ImageModal'; // adjust path as needed
import { getApiError } from '../../../lib/error';

const EMOJI_REGEX = /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2702}-\u{27B0}\u{24C2}-\u{1F251}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{200D}\u{20E3}\u{E0020}-\u{E007F}]/gu;
const EMOJI_TEST_REGEX = /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2702}-\u{27B0}\u{24C2}-\u{1F251}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{200D}\u{20E3}\u{E0020}-\u{E007F}]/u;
const INVALID_CHARS_REGEX = /[^A-Za-z\s,.\-()\/&':]/g;
const INVALID_CHARS_TEST_REGEX = /[^A-Za-z\s,.\-()\/&':]/;
const MULTI_SPACE_REGEX = / {2,}/g;

const sanitizeText = (value) => {
  return value
    .replace(EMOJI_REGEX, '')
    .replace(INVALID_CHARS_REGEX, '')
    .replace(MULTI_SPACE_REGEX, ' ');
};

const hasInvalidChars = (str) => EMOJI_TEST_REGEX.test(str) || INVALID_CHARS_TEST_REGEX.test(str);

const inputClass = (hasError) =>
  `w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-red-400 focus:ring-red-500/20 focus:border-red-500'
      : 'border-gray-300 focus:ring-green-500'
  }`;

const Subcategories = () => {
  const [subcategories, setSubcategories] = useState([]);
  const [parentCategories, setParentCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filters
  const [filterCategory, setFilterCategory] = useState('');      // category ID as string
  const [filterSubcategoryName, setFilterSubcategoryName] = useState('');
  const [localSearchTerm, setLocalSearchTerm] = useState('');    // for debounced input

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const rowsPerPage = 5;

  // Delete dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [subcategoryToDelete, setSubcategoryToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Add/Edit dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSubcategory, setEditingSubcategory] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState({ name: '', category: '', description: '' });

  // Filter dialog
  const [isFilterDialogOpen, setIsFilterDialogOpen] = useState(false);
  const [dialogCategory, setDialogCategory] = useState('');
  const [dialogSubcategoryName, setDialogSubcategoryName] = useState('');

  // Image upload state – single image
  const [image, setImage] = useState({ file: null, uploaded: false, key: null, url: null, loading: false });
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  // Image modal state
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [modalImageUrl, setModalImageUrl] = useState('');
  const [modalSubcategoryName, setModalSubcategoryName] = useState('');

  // Debounce local search term to filterSubcategoryName
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilterSubcategoryName(localSearchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [localSearchTerm]);

  // Fetch parent categories using suggestion API
  const fetchParentCategories = async () => {
    try {
      const response = await getSuggestion({});
      if (response?.status === 200 && response.data?.categories) {
        // Transform categories from suggestion API to match expected format
        const categoriesData = response.data.categories.map(cat => ({
          id: cat.id,
          category_name: cat.category_name,
          description: cat.description || '',
          image: cat.image || null,
          image_url: cat.image_url || null
        }));
        setParentCategories(categoriesData);
      } else {
        setParentCategories([]);
      }
    } catch (error) {
      console.error('Error fetching parent categories:', error);
      toast.error(getApiError(error, 'Failed to load categories'));
      setParentCategories([]);
    }
  };

  useEffect(() => {
    fetchParentCategories();
  }, []);

  // Fetch subcategories with pagination and filters
  const fetchSubcategories = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        length: rowsPerPage,
        sub_category_name: filterSubcategoryName || undefined,
        category: filterCategory || undefined,
      };
      const response = await getSubcategories(params);
      if (response?.status === 200) {
        const responseData = response.data;
        const data = responseData.data || [];
        const total = responseData.recordsTotal || 0;
        setSubcategories(data);
        setTotalResults(total);
        setTotalPages(Math.ceil(total / rowsPerPage));
      } else {
        toast.error(getApiError(response, 'Failed to fetch subcategories'));
      }
    } catch (error) {
      console.error('Error fetching subcategories:', error);
      toast.error(getApiError(error, 'An error occurred while fetching subcategories'));
      setSubcategories([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, rowsPerPage, filterSubcategoryName, filterCategory]);

  useEffect(() => {
    fetchSubcategories();
  }, [fetchSubcategories]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filterSubcategoryName, filterCategory]);

  // Open filter dialog with current filter values
  const openFilterDialog = () => {
    setDialogCategory(filterCategory);
    setDialogSubcategoryName(filterSubcategoryName);
    setIsFilterDialogOpen(true);
  };

  // Apply filters from dialog
  const applyFilters = () => {
    setFilterCategory(dialogCategory);
    setFilterSubcategoryName(dialogSubcategoryName);
    setLocalSearchTerm(dialogSubcategoryName);   // sync search input
    setIsFilterDialogOpen(false);
  };

  // Reset all filters
  const resetFilters = () => {
    setFilterCategory('');
    setFilterSubcategoryName('');
    setLocalSearchTerm('');
    setDialogCategory('');
    setDialogSubcategoryName('');
    setIsFilterDialogOpen(false);
  };

  // Cancel filter dialog
  const cancelFilter = () => {
    setIsFilterDialogOpen(false);
  };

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

    setImage({
      file,
      uploaded: false,
      key: null,
      url: URL.createObjectURL(file),
      loading: false,
    });
    uploadImage(file);
  };

  // Drag & Drop handlers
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

  // Handlers for add/edit/delete
  const handleAddClick = () => {
    setEditingSubcategory(null);
    setFormData({ name: '', category: '', description: '' });
    setErrors({ name: '', category: '', description: '' });
    setImage({ file: null, uploaded: false, key: null, url: null, loading: false });
    setIsDialogOpen(true);
  };

  const handleEditClick = (subcategory) => {
    setEditingSubcategory(subcategory);
    setFormData({
      name: subcategory.sub_category_name,
      category: subcategory.category,
      description: subcategory.description || '',
    });
    setErrors({ name: '', category: '', description: '' });
    setImage({
      file: null,
      uploaded: !!subcategory.image,
      key: subcategory.image || null,
      url: subcategory.image_url || null,
      loading: false,
    });
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (subcategory) => {
    setSubcategoryToDelete(subcategory);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!subcategoryToDelete) return;
    setIsDeleting(true);
    try {
      await deleteSubcategory(subcategoryToDelete.id);
      toast.success(`${subcategoryToDelete.sub_category_name} subcategory deleted.`);
      await fetchSubcategories();
    } catch (error) {
      console.error('Delete error:', error);
      toast.error(getApiError(error, 'Failed to delete subcategory'));
    } finally {
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setSubcategoryToDelete(null);
    }
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setSubcategoryToDelete(null);
  };

  const validate = () => {
    const newErrors = { name: '', category: '', description: '' };
    const name = formData.name.trim();
    const desc = formData.description.trim();

    if (!name) {
      newErrors.name = 'Name is required';
    } else if (name.length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    } else if (name.length > 50) {
      newErrors.name = 'Name must not exceed 50 characters';
    } else if (hasInvalidChars(name)) {
      newErrors.name = 'Name cannot contain numbers, emojis, or special characters';
    } else if (/ {2,}/.test(name)) {
      newErrors.name = 'Name cannot contain multiple consecutive spaces';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a parent category';
    }

    if (desc) {
      if (desc.length < 10) {
        newErrors.description = 'Description must be at least 10 characters';
      } else if (desc.length > 500) {
        newErrors.description = 'Description must not exceed 500 characters';
      } else if (hasInvalidChars(desc)) {
        newErrors.description = 'Description cannot contain numbers, emojis, or special characters';
      } else if (/ {2,}/.test(desc)) {
        newErrors.description = 'Description cannot contain multiple consecutive spaces';
      }
    }

    setErrors(newErrors);
    return !newErrors.name && !newErrors.category && !newErrors.description;
  };

  const handleSaveSubcategory = async () => {
    if (!validate()) return;

    const imageKey = image.uploaded && image.key ? image.key : null;

    const payload = {
      sub_category_name: formData.name,
      category: Number(formData.category),
      description: formData.description,
      image: imageKey,
    };

    setIsSaving(true);
    try {
      if (editingSubcategory) {
        await updateSubcategory(editingSubcategory.id, payload);
        toast.success('Subcategory updated');
      } else {
        await addSubcategory(payload);
        toast.success('Subcategory added');
      }
      await fetchSubcategories();
      setIsDialogOpen(false);
      setEditingSubcategory(null);
      setFormData({ name: '', category: '', description: '' });
      setErrors({ name: '', category: '', description: '' });
      setImage({ file: null, uploaded: false, key: null, url: null, loading: false });
    } catch (error) {
      console.error('Save error:', error);
      toast.error(getApiError(error, 'Failed to save subcategory'));
    } finally {
      setIsSaving(false);
    }
  };

  const activeFilterCount = [
    filterCategory || null,
    filterSubcategoryName || null,
  ].filter(Boolean).length;

  // Get category name by ID
  const getCategoryName = (categoryId) => {
    const category = parentCategories.find(cat => cat.id === categoryId);
    return category?.category_name || '-';
  };

  // Handle image click to open modal
  const handleImageClick = (imageUrl, subcategoryName) => {
    if (!imageUrl) return;
    setModalImageUrl(imageUrl);
    setModalSubcategoryName(subcategoryName);
    setImageModalOpen(true);
  };

  // Table columns – image column clickable
  const columns = [
    {
      id: 'name',
      header: 'SUB-CATEGORY',
      accessor: 'sub_category_name',
      headerClassName: 'flex justify-start pl-5 bg-[#EFF6FF]',
      cellClassName: 'flex justify-start pl-5',
      headerStyle: { flex: '1.5', minWidth: '180px' },
      cellStyle: { flex: '1.5', minWidth: '180px' },
      render: (row) => <span className="font-medium truncate block w-full">{row.sub_category_name}</span>,
    },
    {
      id: 'category',
      header: 'CATEGORY',
      accessor: 'category',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      cellClassName: 'flex justify-start',
      headerStyle: { flex: '1.2', minWidth: '150px' },
      cellStyle: { flex: '1.2', minWidth: '150px' },
      render: (row) => {
        return <span className="text-gray-600 truncate block w-full">{getCategoryName(row.category)}</span>;
      },
    },
    {
      id: 'description',
      header: 'DESCRIPTION',
      accessor: 'description',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      cellClassName: 'flex justify-start',
      headerStyle: { flex: '2', minWidth: '250px' },
      cellStyle: { flex: '2', minWidth: '250px' },
      render: (row) => <span className="text-gray-600 truncate block w-full">{row.description || '—'}</span>,
    },
    {
      id: 'image',
      header: 'IMAGE',
      accessor: 'image_url',
      headerClassName: 'flex justify-center bg-[#EFF6FF]',
      cellClassName: 'flex justify-center',
      headerStyle: { flex: '0.8', minWidth: '100px' },
      cellStyle: { flex: '0.8', minWidth: '100px' },
      render: (row) => {
        const imageUrl = row.image_url;
        return imageUrl ? (
          <img
            src={imageUrl}
            alt={row.sub_category_name}
            className="w-10 h-10 rounded object-cover border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => handleImageClick(imageUrl, row.sub_category_name)}
          />
        ) : (
          <div className="w-10 h-10 rounded bg-gray-200 flex items-center justify-center">
            <ImageIcon className="w-5 h-5 text-gray-500" />
          </div>
        );
      },
    },
    {
      id: 'action',
      header: 'ACTION',
      accessor: 'action',
      headerClassName: 'flex justify-center bg-[#EFF6FF]',
      cellClassName: 'flex justify-center',
      headerStyle: { flex: '0.7', minWidth: '100px' },
      cellStyle: { flex: '0.7', minWidth: '100px' },
      render: (row) => (
        <div className="flex gap-2 justify-center">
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
            value={localSearchTerm}
            onChange={(e) => setLocalSearchTerm(e.target.value)}
          />
        </div>

        {/* Filter Button */}
        <button
          className="relative border px-5 py-2 flex items-center gap-3 rounded-lg border-bordrColor hover:bg-gray-50"
          onClick={openFilterDialog}
        >
          <Filter className="text-gray-800 w-4 h-4" />
          <h1>Filter</h1>
          {activeFilterCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>

        {activeFilterCount > 0 && (
          <button
            className="border px-5 py-2 flex items-center gap-3 rounded-lg border-red-300 text-red-600 hover:bg-red-50"
            onClick={resetFilters}
          >
            <h1>Reset</h1>
          </button>
        )}
      </div>

      {/* Data Table */}
      <div className="mt-4">
        <DataTable
          title="Sub-categories"
          data={subcategories}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No subcategories found"
          rowsPerPage={rowsPerPage}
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
          <span className="font-semibold">{subcategoryToDelete?.sub_category_name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>

      {/* Add/Edit Subcategory Dialog */}
      <Dialog
        isOpen={isDialogOpen}
        onClose={() => { setIsDialogOpen(false); setErrors({ name: '', category: '', description: '' }); }}
        title={editingSubcategory ? 'Edit Subcategory' : 'Add Subcategory'}
        size="full"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={() => { setIsDialogOpen(false); setErrors({ name: '', category: '', description: '' }); }}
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
        <div className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name {formData.name ? `(${formData.name.trim().length}/50)` : '(3-50 characters)'} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className={inputClass(errors.name)}
              value={formData.name}
              maxLength={50}
              onChange={(e) => setFormData({ ...formData, name: sanitizeText(e.target.value) })}
              placeholder="e.g. Audio"
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Parent Category <span className="text-red-500">*</span>
            </label>
            <select
              className={inputClass(errors.category)}
              value={formData.category}
              onChange={(e) => { setFormData({ ...formData, category: e.target.value }); setErrors(prev => ({ ...prev, category: '' })); }}
            >
              <option value="">Select a category</option>
              {parentCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.category_name}
                </option>
              ))}
            </select>
            {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description {formData.description ? `(${formData.description.trim().length}/500)` : '(10-500 characters)'}
            </label>
            <textarea
              className={inputClass(errors.description)}
              value={formData.description}
              maxLength={500}
              onChange={(e) => setFormData({ ...formData, description: sanitizeText(e.target.value) })}
              placeholder="Brief description..."
              rows="3"
            />
            {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
          </div>

          {/* Single Image Upload Dropzone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subcategory Image (optional)
            </label>
            <div
              className={`relative border-2 border-dashed rounded-xl p-6 transition-colors ${
                dragActive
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
                    alt="subcategory preview"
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

      {/* Filter Dialog */}
      <Dialog
        isOpen={isFilterDialogOpen}
        onClose={cancelFilter}
        title="Filter Subcategories"
        size="sm"
        footer={
          <div className="flex justify-between gap-3">
            <button
              onClick={resetFilters}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Reset
            </button>
            <div className="flex gap-3">
              <button
                onClick={cancelFilter}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={applyFilters}
                className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-green-700"
              >
                Search
              </button>
            </div>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={dialogCategory}
              onChange={(e) => setDialogCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {parentCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.category_name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subcategory Name
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={dialogSubcategoryName}
              onChange={(e) => setDialogSubcategoryName(e.target.value)}
              placeholder="Enter subcategory name..."
            />
          </div>
        </div>
      </Dialog>

      {/* Image Modal for subcategory image preview */}
      <ImageModal
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        images={[modalImageUrl]} // array with a single image
        initialIndex={0}
        productName={modalSubcategoryName}
      />
    </div>
  );
};

export default Subcategories;
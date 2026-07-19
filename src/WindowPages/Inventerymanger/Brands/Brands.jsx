import React, { useState, useEffect, useCallback, useRef } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { Trash2, Loader2, ChevronDown } from 'lucide-react';
import { FiUploadCloud, FiX, FiPlus, FiLoader } from 'react-icons/fi';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { getBrands, addBrand, updateBrand, deleteBrand, S3_Uplaod_Photo } from '../../../lib/Im_Api';
import ImageModal from '../../StoreAdmin/Inventery/ImageModal'; // adjust path as needed
import { getApiError } from '../../../lib/error';

const Brands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [productFilter, setProductFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const rowsPerPage = 5;

  // Delete dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [brandToDelete, setBrandToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Add/Edit dialog
  const [isBrandDialogOpen, setIsBrandDialogOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    brandValue: '',
    brandType: '',
    description: '',
  });

  // Image upload state
  const [images, setImages] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  // Image modal state
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]);
  const [modalCurrentIndex, setModalCurrentIndex] = useState(0);
  const [modalBrandName, setModalBrandName] = useState('');

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch brands with pagination and search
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
        toast.error(getApiError(response, 'Failed to fetch brands'));
      }
    } catch (error) {
      console.error('Error fetching brands:', error);
      toast.error(getApiError(error, 'An error occurred while fetching brands'));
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

  // Client-side filter for product count
  const filteredBrands = brands.filter((brand) => {
    const matchesProductFilter =
      productFilter === 'All' ||
      (productFilter === 'Has Products' && (brand.products > 0)) ||
      (productFilter === 'Empty' && brand.products === 0);
    return matchesProductFilter;
  });

  // Upload a single file to S3
  const uploadFile = async (file, index) => {
    setImages((prev) =>
      prev.map((img, i) => (i === index ? { ...img, loading: true } : img))
    );

    try {
      const response = await S3_Uplaod_Photo(file);
      const { key, presigned_url } = response.data;
      setImages((prev) =>
        prev.map((img, i) =>
          i === index
            ? { ...img, file, uploaded: true, key, url: presigned_url, loading: false }
            : img
        )
      );
      toast.success(`Image uploaded: ${file.name}`);
    } catch (error) {
      console.error('Upload failed:', error);
      toast.error(getApiError(error, `Failed to upload ${file.name}`));
      setImages((prev) => prev.filter((_, i) => i !== index));
    }
  };

  // Handle file selection
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files).filter((file) =>
      file.type.startsWith('image/')
    );

    const totalImages = images.length + files.length;
    if (totalImages > 5) {
      toast.error('You can upload up to 5 images.');
      return;
    }

    const newImages = files.map((file) => ({
      file,
      uploaded: false,
      key: null,
      url: null,
      loading: false,
    }));

    setImages((prev) => [...prev, ...newImages]);

    setTimeout(() => {
      newImages.forEach((_, idx) => {
        const actualIndex = images.length + idx;
        setImages((prev) => {
          const imgIndex = prev.findIndex((img) => img.file === newImages[idx].file);
          if (imgIndex !== -1) uploadFile(newImages[idx].file, imgIndex);
          return prev;
        });
      });
    }, 0);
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
      const files = Array.from(e.dataTransfer.files).filter((file) =>
        file.type.startsWith('image/')
      );

      const totalImages = images.length + files.length;
      if (totalImages > 5) {
        toast.error('You can upload up to 5 images.');
        return;
      }

      const newImages = files.map((file) => ({
        file,
        uploaded: false,
        key: null,
        url: null,
        loading: false,
      }));

      setImages((prev) => [...prev, ...newImages]);

      newImages.forEach((img, idx) => {
        const actualIndex = images.length + idx;
        setTimeout(() => {
          setImages((prev) => {
            const imgIndex = prev.findIndex((i) => i.file === img.file);
            if (imgIndex !== -1) uploadFile(img.file, imgIndex);
            return prev;
          });
        }, 0);
      });
    }
  }, []);

  // Remove image
  const removeImage = (index, e) => {
    e.stopPropagation();
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Open file dialog
  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  // Handlers for add/edit
  const handleAddClick = () => {
    setEditingBrand(null);
    setFormData({ name: '', brandValue: '', brandType: '', description: '' });
    setImages([]);
    setIsBrandDialogOpen(true);
  };

  const handleEditClick = (brand) => {
    setEditingBrand(brand);
    setFormData({
      name: brand.brand_name,
      brandValue: brand.brand_value?.toString() || '',
      brandType: brand.brand_type || '',
      description: brand.description || '',
    });

    // Load existing images: API provides brand_images (keys) and brand_image_url (URLs)
    const existingImages = (brand.brand_images || []).map((key, idx) => ({
      file: null,
      uploaded: true,
      key,
      url: brand.brand_image_url?.[idx] || null,
      loading: false,
    }));
    setImages(existingImages);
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
      toast.success(`${brandToDelete.brand_name} brand deleted.`);
      await fetchBrands();
    } catch (error) {
      console.error('Delete error:', error);
      toast.error(getApiError(error, 'Failed to delete brand'));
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
      toast.error('Brand name is required');
      return;
    }
    if (!formData.brandValue.trim()) {
      toast.error('Brand value is required');
      return;
    }
    if (!formData.brandType.trim()) {
      toast.error('Brand type is required');
      return;
    }
    if (!formData.description.trim()) {
      toast.error('Description is required');
      return;
    }

    const imageKeys = images
      .filter((img) => img.uploaded && img.key)
      .map((img) => img.key);

    const payload = {
      brand_name: formData.name,
      brand_value: Number(formData.brandValue),
      brand_type: formData.brandType,
      description: formData.description,
      brand_images: imageKeys,
    };

    setIsSaving(true);
    try {
      if (editingBrand) {
        await updateBrand(editingBrand.id, payload);
        toast.success('Brand updated');
      } else {
        await addBrand(payload);
        toast.success('Brand added');
      }
      await fetchBrands();
      setIsBrandDialogOpen(false);
      setEditingBrand(null);
      setFormData({ name: '', brandValue: '', brandType: '', description: '' });
      setImages([]);
    } catch (error) {
      console.error('Save error:', error);
      toast.error(getApiError(error, 'Failed to save brand'));
    } finally {
      setIsSaving(false);
    }
  };

  // Handle image click to open modal with all brand images
  const handleImageClick = (brand) => {
    const imageUrls = (brand.brand_image_url || []).filter(url => url && url !== null);
    if (!imageUrls.length) return;
    setModalImages(imageUrls);
    setModalCurrentIndex(0);
    setModalBrandName(brand.brand_name);
    setImageModalOpen(true);
  };

  // Table columns – IMAGES column now clickable
  const columns = [
    {
      id: 'name',
      header: 'BRAND NAME',
      accessor: 'brand_name',
      headerClassName: 'flex justify-start pl-5 bg-[#EFF6FF]',
      cellClassName: 'flex justify-start pl-5',
      render: (row) => <span className="font-medium">{row.brand_name}</span>,
    },
    {
      id: 'brand_code',
      header: 'BRAND CODE',
      accessor: 'brand_code',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      cellClassName: 'flex justify-start',
      render: (row) => <span className="text-gray-600">{row.brand_code}</span>,
    },
    {
      id: 'brandValue',
      header: 'BRAND VALUE',
      accessor: 'brand_value',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      cellClassName: 'flex justify-start',
      render: (row) => <span className="text-gray-600">{row.brand_value}</span>,
    },
    {
      id: 'brandType',
      header: 'BRAND TYPE',
      accessor: 'brand_type',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      cellClassName: 'flex justify-start',
      render: (row) => <span className="text-gray-600">{row.brand_type}</span>,
    },
    {
      id: 'description',
      header: 'DESCRIPTION',
      accessor: 'description',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      cellClassName: 'flex justify-start',
      render: (row) => (
        <span className="text-gray-500 text-sm line-clamp-2">{row.description || '—'}</span>
      ),
    },
    {
      id: 'images',
      header: 'IMAGES',
      accessor: 'brand_image_url',
      headerClassName: 'flex justify-start bg-[#EFF6FF]',
      cellClassName: 'flex justify-start',
      render: (row) => {
        const firstImage = row.brand_image_url?.find(url => url && url !== null);
        return firstImage ? (
          <img
            src={firstImage}
            alt={row.brand_name}
            className="w-10 h-10 rounded object-cover border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => handleImageClick(row)}
          />
        ) : (
          <span className="text-gray-400 text-xs">No image</span>
        );
      },
    },
    {
      id: 'products',
      header: 'PRODUCTS',
      accessor: 'products',
      headerClassName: 'flex justify-center bg-[#EFF6FF]',
      cellClassName: 'flex justify-center',
      render: (row) => (
        <span className="bg-[#E3E6F9] rounded-full w-8 h-8 flex justify-center items-center">
          {row.products || 0}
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

  const filterOptions = ['All', 'Has Products', 'Empty'];

  return (
    <div className="px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100">
      {/* Header */}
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
        <div className="flex-1 min-w-50 px-4 py-2 flex gap-3 items-center border rounded-xl border-bordrColor">
          <SearchIcon width={16} height={16} stroke="#99A1AF" />
          <input
            type="text"
            placeholder="Search brand name..."
            className="w-full outline-none bg-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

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

      {/* Data Table */}
      <div className="mt-4">
        <DataTable
          title="Brands"
          data={filteredBrands}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No brands found"
          rowsPerPage={rowsPerPage}
        />
      </div>

      {/* Delete Confirmation Dialog */}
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
          <span className="font-semibold">{brandToDelete?.brand_name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>

      {/* Add/Edit Brand Dialog */}
      <Dialog
        isOpen={isBrandDialogOpen}
        onClose={() => setIsBrandDialogOpen(false)}
        title={editingBrand ? 'Edit Brand' : 'Add Brand'}
        size="full"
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
        <div className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brand Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. SoundMax"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brand Value <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="any"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                value={formData.brandValue}
                onChange={(e) => setFormData({ ...formData, brandValue: e.target.value })}
                placeholder="e.g. 10"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brand Type <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                value={formData.brandType}
                onChange={(e) => setFormData({ ...formData, brandType: e.target.value })}
                placeholder="e.g. Electronics"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Brief description..."
              rows="3"
            />
          </div>

          {/* Image Upload Dropzone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Brand Images (max 5)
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
                multiple
                onChange={handleImageChange}
                disabled={isSaving}
                className="hidden"
              />

              {images.length === 0 && (
                <div className="text-center cursor-pointer" onClick={openFileDialog}>
                  <FiUploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-600">
                    <span className="font-semibold text-[#00A63E]">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PNG, JPG, GIF up to 10MB each
                  </p>
                </div>
              )}

              {images.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 mt-4">
                  {images.map((img, index) => (
                    <div
                      key={index}
                      className="relative group aspect-square rounded-lg border border-gray-200 overflow-hidden bg-gray-50"
                    >
                      <img
                        src={img.file ? URL.createObjectURL(img.file) : img.url}
                        alt={`preview-${index}`}
                        className="w-full h-full object-cover"
                      />
                      {img.loading && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <FiLoader className="w-6 h-6 text-white animate-spin" />
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={(e) => removeImage(index, e)}
                        disabled={isSaving || img.loading}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 disabled:opacity-30"
                      >
                        <FiX className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  {images.length < 5 && (
                    <button
                      type="button"
                      onClick={openFileDialog}
                      disabled={isSaving}
                      className="aspect-square rounded-lg border-2 border-dashed border-gray-300 hover:border-[#00A63E]/50 transition-colors flex flex-col items-center justify-center text-gray-400 hover:text-[#00A63E]/70"
                    >
                      <FiPlus className="w-6 h-6" />
                      <span className="text-xs mt-1">Add more</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </Dialog>

      {/* Image Modal for brand images preview */}
      <ImageModal
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        images={modalImages}
        initialIndex={modalCurrentIndex}
        productName={modalBrandName}
      />
    </div>
  );
};

export default Brands;
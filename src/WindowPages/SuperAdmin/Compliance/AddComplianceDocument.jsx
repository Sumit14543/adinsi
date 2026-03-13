// AddComplianceDocument.jsx
import React, { useState } from 'react';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { toast } from 'sonner';
import { UploadIcon, CalenderIcon, FileIcon, CloseIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown } from 'lucide-react';

const AddComplianceDocument = ({ isOpen, onClose, onDocumentAdded }) => {
  const [formData, setFormData] = useState({
    store: '',
    documentType: '',
    documentNumber: '',
    issueDate: '',
    expiryDate: '',
    file: null
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState('');
  const [filePreview, setFilePreview] = useState(null);

  // Store options
  const storeOptions = [
    { value: 'Koramangala Store', label: 'Koramangala Store' },
    { value: 'Whitefield Store', label: 'Whitefield Store' },
    { value: 'Indiranagar Store', label: 'Indiranagar Store' },
    { value: 'MG Road Store', label: 'MG Road Store' },
    { value: 'Jayanagar Store', label: 'Jayanagar Store' }
  ];

  // Document type options with colors
  const documentTypeOptions = [
    { value: 'GST Certificate', label: 'GST Certificate', bgColor: '#E0F2FE', textColor: '#0369A1' },
    { value: 'FSSAI License', label: 'FSSAI License', bgColor: '#DCFCE7', textColor: '#15803D' },
    { value: 'Trade License', label: 'Trade License', bgColor: '#F3E8FF', textColor: '#7E22CE' },
    { value: 'Fire Safety', label: 'Fire Safety', bgColor: '#FFEDD5', textColor: '#C2410C' },
    { value: 'Health Permit', label: 'Health Permit', bgColor: '#CCFBF1', textColor: '#0F766E' }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.store) {
      newErrors.store = 'Store is required';
    }

    if (!formData.documentType) {
      newErrors.documentType = 'Document type is required';
    }

    if (!formData.documentNumber.trim()) {
      newErrors.documentNumber = 'Document number is required';
    }

    if (!formData.issueDate) {
      newErrors.issueDate = 'Issue date is required';
    }

    if (!formData.expiryDate) {
      newErrors.expiryDate = 'Expiry date is required';
    }

    if (!formData.file) {
      newErrors.file = 'Document file is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  // Handle file upload
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  // Process file - validate and create preview
  const processFile = (file) => {
    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setErrors(prev => ({
        ...prev,
        file: 'File size must be less than 5MB'
      }));
      return;
    }

    // Check file type
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      setErrors(prev => ({
        ...prev,
        file: 'Only PDF, JPG, and PNG files are allowed'
      }));
      return;
    }

    setFormData(prev => ({
      ...prev,
      file: file
    }));
    setFileName(file.name);

    // Create preview for images
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFilePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      // For PDF files, set a PDF icon preview
      setFilePreview(null);
    }
    
    // Clear file error
    if (errors.file) {
      setErrors(prev => ({
        ...prev,
        file: null
      }));
    }
  };

  // Remove selected file
  const removeFile = () => {
    setFormData(prev => ({
      ...prev,
      file: null
    }));
    setFileName('');
    setFilePreview(null);
    
    // Reset file input
    const fileInput = document.getElementById('file-upload');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  // Drag and drop handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  // Get file icon based on type
  const getFileIcon = () => {
    if (formData.file?.type.includes('pdf')) {
      return <FileIcon width={40} height={40} stroke="#EF4444" />;
    } else if (formData.file?.type.includes('image')) {
      return null; // Will show image preview instead
    } else {
      return <FileIcon width={40} height={40} stroke="#6B7280" />;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate API call with 2 second delay
      setTimeout(() => {
        // Determine status based on dates
        let status = 'Valid';
        let statusType = 'valid';
        
        const today = new Date();
        const expiry = new Date(formData.expiryDate);
        const diffTime = expiry - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays < 0) {
          status = 'Expired';
          statusType = 'expired';
        } else if (diffDays <= 30) {
          status = 'Expiring Soon';
          statusType = 'warning';
        }

        // Create new document object
        const newDocument = {
          id: Date.now(),
          store: formData.store,
          documentType: formData.documentType,
          documentNumber: formData.documentNumber,
          issueDate: formData.issueDate,
          expiryDate: formData.expiryDate,
          status: status,
          statusType: statusType,
          fileName: fileName,
          filePreview: filePreview,
          file: formData.file
        };

        console.log('New document added:', newDocument);
        
        toast.success(`Document "${formData.documentType}" added successfully!`, {
          duration: 3000,
          position: 'top-right',
        });
        
        // Call the callback if provided
        if (onDocumentAdded) {
          onDocumentAdded(newDocument);
        }
        
        // Reset form
        setFormData({
          store: '',
          documentType: '',
          documentNumber: '',
          issueDate: '',
          expiryDate: '',
          file: null
        });
        setFileName('');
        setFilePreview(null);
        
        setIsSubmitting(false);
        onClose();
      }, 2000);
    }
  };

  const footer = (
    <div className="flex justify-end gap-3">
      <button
        type="button"
        onClick={onClose}
        disabled={isSubmitting}
        className={`px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium transition-colors ${
          isSubmitting 
            ? 'opacity-50 cursor-not-allowed bg-gray-100' 
            : 'hover:bg-gray-50'
        }`}
      >
        Cancel
      </button>
      <button
        type="submit"
        form="addDocumentForm"
        disabled={isSubmitting}
        className={`px-6 py-2.5 bg-[#00A63E] text-white rounded-lg font-medium transition-colors flex items-center gap-2 ${
          isSubmitting 
            ? 'opacity-70 cursor-not-allowed' 
            : 'hover:bg-green-700'
        }`}
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Adding...</span>
          </>
        ) : (
          'Add Document'
        )}
      </button>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={isSubmitting ? null : onClose}
      title="Add Compliance Document"
      size="lg"
      footer={footer}
    >
      <form id="addDocumentForm" onSubmit={handleSubmit} className="space-y-5">
        {/* Store Field - Dropdown */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Store <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              name="store"
              value={formData.store}
              onChange={handleChange}
              disabled={isSubmitting}
              className={`w-full appearance-none px-4 py-2.5 border ${errors.store ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all bg-white ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            >
              <option value="">Select Store</option>
              {storeOptions.map((store) => (
                <option key={store.value} value={store.value}>
                  {store.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
              <ChevronDown size={18} color="#9CA3AF" />
            </div>
          </div>
          {errors.store && (
            <p className="text-sm text-red-500 mt-1">{errors.store}</p>
          )}
        </div>

        {/* Document Type Field - Dropdown */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Document Type <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              name="documentType"
              value={formData.documentType}
              onChange={handleChange}
              disabled={isSubmitting}
              className={`w-full appearance-none px-4 py-2.5 border ${errors.documentType ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all bg-white ${
                isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            >
              <option value="">Select Document Type</option>
              {documentTypeOptions.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
              <ChevronDown size={18} color="#9CA3AF" />
            </div>
          </div>
          {errors.documentType && (
            <p className="text-sm text-red-500 mt-1">{errors.documentType}</p>
          )}
          
          {/* Document Type Preview Badge */}
          {formData.documentType && (
            <div className="mt-2">
              <span className="text-xs text-gray-500 mr-2">Selected:</span>
              <span 
                className="inline-flex px-3 py-1.5 text-xs font-medium rounded-full border"
                style={{
                  backgroundColor: documentTypeOptions.find(t => t.value === formData.documentType)?.bgColor || '#F3F4F6',
                  color: documentTypeOptions.find(t => t.value === formData.documentType)?.textColor || '#374151',
                  borderColor: documentTypeOptions.find(t => t.value === formData.documentType)?.bgColor || '#E5E7EB'
                }}
              >
                {formData.documentType}
              </span>
            </div>
          )}
        </div>

        {/* Document Number Field - Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Document Number <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="documentNumber"
            value={formData.documentNumber}
            onChange={handleChange}
            placeholder="Enter document number"
            disabled={isSubmitting}
            className={`w-full px-4 py-2.5 border ${errors.documentNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
              isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
            }`}
          />
          {errors.documentNumber && (
            <p className="text-sm text-red-500 mt-1">{errors.documentNumber}</p>
          )}
        </div>

        {/* Issue Date and Expiry Date in same line */}
        <div className="grid grid-cols-2 gap-4">
          {/* Issue Date */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Issue Date <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CalenderIcon width={18} height={18} stroke="#9CA3AF" />
              </div>
              <input
                type="date"
                name="issueDate"
                value={formData.issueDate}
                onChange={handleChange}
                disabled={isSubmitting}
                className={`w-full pl-10 pr-4 py-2.5 border ${errors.issueDate ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            {errors.issueDate && (
              <p className="text-sm text-red-500 mt-1">{errors.issueDate}</p>
            )}
          </div>

          {/* Expiry Date */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Expiry Date <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CalenderIcon width={18} height={18} stroke="#9CA3AF" />
              </div>
              <input
                type="date"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
                disabled={isSubmitting}
                min={formData.issueDate} // Expiry date should be after issue date
                className={`w-full pl-10 pr-4 py-2.5 border ${errors.expiryDate ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A63E] focus:border-transparent transition-all ${
                  isSubmitting ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
            {errors.expiryDate && (
              <p className="text-sm text-red-500 mt-1">{errors.expiryDate}</p>
            )}
          </div>
        </div>

        {/* Upload Document Area */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Upload Document <span className="text-red-500">*</span>
          </label>
          
          {/* Drag and Drop Area */}
          <div
            className={`relative border-2 border-dashed rounded-lg p-6 transition-all ${
              dragActive 
                ? 'border-[#00A63E] bg-green-50' 
                : errors.file 
                  ? 'border-red-300 bg-red-50' 
                  : 'border-gray-300 hover:border-[#00A63E] bg-gray-50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id="file-upload"
              name="file"
              onChange={handleFileChange}
              disabled={isSubmitting}
              accept=".pdf,.jpg,.jpeg,.png"
              className="hidden"
            />
            
            {fileName ? (
              // File selected view with preview
              <div className="relative">
                <button
                  type="button"
                  onClick={removeFile}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors z-10"
                >
                  <CloseIcon width={14} height={14} stroke="white" />
                </button>
                
                <div className="flex flex-col items-center justify-center">
                  {/* Image Preview for image files */}
                  {filePreview ? (
                    <div className="mb-4 w-32 h-32 rounded-lg overflow-hidden border-2 border-gray-200">
                      <img 
                        src={filePreview} 
                        alt="Document preview" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    // Icon for non-image files (PDF)
                    <div className="mb-4">
                      {getFileIcon()}
                    </div>
                  )}
                  
                  <p className="text-sm font-medium text-gray-900 mb-1">{fileName}</p>
                  <p className="text-xs text-gray-500 mb-2">
                    {(formData.file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                  <p className="text-xs text-[#00A63E] cursor-pointer hover:underline" onClick={() => document.getElementById('file-upload').click()}>
                    Click to replace
                  </p>
                </div>
              </div>
            ) : (
              // Default upload view
              <label
                htmlFor="file-upload"
                className="flex flex-col items-center justify-center cursor-pointer"
              >
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                  <UploadIcon width={32} height={32} stroke="#6B7280" />
                </div>
                <p className="text-sm font-medium text-gray-900 mb-1">
                  <span className="text-[#00A63E]">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-gray-500">
                  PDF, JPG, PNG (max 5MB)
                </p>
              </label>
            )}
          </div>
          
          {errors.file && (
            <p className="text-sm text-red-500 mt-1">{errors.file}</p>
          )}
        </div>

        {/* File format info line */}
        <p className="text-xs text-gray-500 text-center">
          Supported formats: PDF, JPG, PNG (Maximum file size: 5MB)
        </p>
      </form>
    </Dialog>
  );
};

export default AddComplianceDocument;
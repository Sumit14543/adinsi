import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import SuccessfullDialog from '../../../components/DeshBoardComponents/common/SuccessfullDiloag';
import { dummyCentralHubs } from '../../../lib/dummyData';
import { ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

const AddCentralHub = () => {
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogMessage, setDialogMessage] = useState('');
  const [type, setType] = useState('success');

  const [formData, setFormData] = useState({
    // Central Hub Information
    hubName: '',
    hubCode: '',
    managerName: '',
    operatingHours: '06:00 - 23:00',
    capacitySqft: '45,000 sq.ft',

    // Contact & Location
    address: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
    email: '',
    storesServed: '8',
    totalSkus: '1420',

    // Hub Compliance & Certification
    gstNumber: '',
    fssaiLicense: '',
    safetyAudit: 'Grade A+ (ISO 9001:2015)',
  });

  const [gstFile, setGstFile] = useState(null);
  const [fssaiFile, setFssaiFile] = useState(null);
  const [safetyAuditFile, setSafetyAuditFile] = useState(null);

  const handleFileChange = (setter) => (e) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        toast.error('Only PDF, JPG, PNG, WEBP allowed');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be < 5MB');
        return;
      }
    }
    setter(file);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'pincode' && value.replace(/\D/g, '').length > 6) return;
    if (name === 'phone' && value.replace(/\D/g, '').length > 10) return;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.hubName.trim()) {
      toast.error('Hub Name is required');
      return;
    }
    if (!formData.managerName.trim()) {
      toast.error('Hub Manager Name is required');
      return;
    }
    if (!formData.address.trim()) {
      toast.error('Address is required');
      return;
    }
    if (!formData.city.trim()) {
      toast.error('City is required');
      return;
    }
    if (!formData.state.trim()) {
      toast.error('State is required');
      return;
    }
    if (!formData.pincode.trim() || formData.pincode.trim().length !== 6) {
      toast.error('Valid 6-digit Pincode is required');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 10) {
      toast.error('Valid 10-digit Phone number is required');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      toast.error('Valid Email is required');
      return;
    }

    try {
      const saved = JSON.parse(localStorage.getItem('central_hubs_data') || '[]');
      const existingHubs = saved.length > 0 ? saved : dummyCentralHubs;

      const hubCityCode = (formData.city.trim().slice(0, 3)).toUpperCase() || 'HUB';
      const autoHubCode = `CH-${hubCityCode}-${String(existingHubs.length + 1).padStart(2, '0')}`;
      const finalHubCode = formData.hubCode.trim() ? formData.hubCode.trim().toUpperCase() : autoHubCode;

      const formattedPhone = formData.phone.trim().startsWith('+91')
        ? formData.phone.trim()
        : `+91 ${formData.phone.trim()}`;

      const capacityFormatted = formData.capacitySqft.trim().includes('sq.ft')
        ? formData.capacitySqft.trim()
        : `${formData.capacitySqft.trim()} sq.ft`;

      const newHub = {
        id: Date.now(),
        hub_id: Date.now(),
        hub_name: formData.hubName.trim(),
        hub_code: finalHubCode,
        city: formData.city.trim(),
        state: formData.state.trim(),
        pincode: formData.pincode.trim(),
        address: formData.address.trim(),
        email: formData.email.trim(),
        phone: formattedPhone,
        is_mobile_verified: true,
        is_email_verified: true,
        manager_name: formData.managerName.trim(),
        operating_hours: formData.operatingHours.trim() || '06:00 - 23:00',
        capacity_sqft: capacityFormatted,
        total_stores_served: parseInt(formData.storesServed, 10) || 8,
        total_skus: parseInt(formData.totalSkus, 10) || 1420,
        active_staff: 24,
        gst_number: (formData.gstNumber || '29AADCB2230M1Z2').trim().toUpperCase(),
        gst_status: 'Verified',
        gst_document: gstFile ? gstFile.name : null,
        fssai_license: (formData.fssaiLicense || '10020042001890').trim(),
        fssai_validity: 'Valid until 2028',
        fssai_document: fssaiFile ? fssaiFile.name : null,
        safety_audit: (formData.safetyAudit || 'Grade A+ (ISO 9001:2015)').trim(),
        audit_status: 'Passed',
        safety_audit_document: safetyAuditFile ? safetyAuditFile.name : null,
        is_active: true,
        created_at: new Date().toISOString(),
      };

      const updatedHubs = [newHub, ...existingHubs];
      localStorage.setItem('central_hubs_data', JSON.stringify(updatedHubs));

      setDialogTitle('Central Hub Created Successfully!');
      setDialogMessage(`Central Hub "${newHub.hub_name}" (${newHub.hub_code}) has been registered and is now active.`);
      setType('success');
      setShowSuccess(true);
      toast.success('Central Hub created successfully!');
    } catch (err) {
      console.error('Error adding central hub:', err);
      toast.error('Failed to create central hub. Please try again.');
    }
  };

  const handleCancel = () => {
    navigate('/dashboard/central-hub');
  };

  const FileUploadField = ({ label, file, onChange }) => {
    const previewUrl = file && file.type?.startsWith('image/') ? URL.createObjectURL(file) : null;
    const handleRemove = () => onChange({ target: { files: [] } });

    return (
      <div className="mt-3">
        <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
          {label}
        </h1>
        <div className="mt-1.5 w-full border border-bordrColor rounded-2xl px-3 py-2.5 bg-white flex items-center justify-between gap-2 shadow-2xs">
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp"
            onChange={onChange}
            className="text-xs text-gray-600 file:mr-2.5 file:py-1 file:px-2.5 file:rounded-full file:border-0 file:text-[11px] file:font-medium file:bg-green-50 file:text-green-700 hover:file:bg-green-100 flex-1 cursor-pointer"
          />
          {file && (
            <span className="text-[11px] text-gray-500 truncate max-w-[100px]" title={file.name}>
              {file.name}
            </span>
          )}
        </div>
        {file && (
          <p className="mt-1 text-[11px] text-gray-500">
            {(file.size / 1024).toFixed(1)} KB • {file.type || 'file'}
          </p>
        )}
        {file && previewUrl && (
          <div className="mt-2 relative w-fit group">
            <img
              src={previewUrl}
              alt={`${label} preview`}
              className="w-24 h-24 object-cover rounded-xl border border-gray-200 shadow-xs"
            />
            <button
              type="button"
              onClick={handleRemove}
              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center shadow-sm hover:bg-red-600 cursor-pointer"
              title="Remove image"
            >
              ✕
            </button>
          </div>
        )}
        {file && !previewUrl && file.type === 'application/pdf' && (
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[11px] bg-red-50 text-red-700 px-2 py-0.5 rounded border border-red-200 font-medium">PDF</span>
            <a href={URL.createObjectURL(file)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 underline">
              View PDF
            </a>
            <button type="button" onClick={handleRemove} className="text-xs text-red-500 hover:underline cursor-pointer">
              Remove
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col w-full px-4 py-2 pb-30 overflow-y-auto hide-scrollbar bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="inline-flex w-full mb-4 flex-row justify-between items-center h-16">
        <div className="flex flex-row justify-center items-center gap-5">
          <BackButton fallbackPath="/dashboard/central-hub" />
          <Title
            title="Add New Central Hub"
            des="Create a new central hub facility in the platform"
          />
        </div>
      </div>

      <form id="addCentralHubForm" onSubmit={handleSubmit}>
        {/* Top 2 Cards: Central Hub Information & Contact / Location side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          {/* Card 1: Central Hub Information */}
          <div className="bg-white border w-full p-6 sm:p-8 border-bordrColor rounded-2xl shadow-xs flex flex-col justify-between">
            <div>
              <h1 className="font-inter font-medium text-[20px] text-dark leading-6 mb-4">
                Central Hub Information
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                    Hub Name <span className="text-red-500">*</span>
                  </h1>
                  <input
                    type="text"
                    name="hubName"
                    value={formData.hubName}
                    onChange={handleInputChange}
                    required
                    className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    placeholder="e.g. Bengaluru Central Hub"
                  />
                </div>

                <div>
                  <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                    Hub Code
                  </h1>
                  <input
                    type="text"
                    name="hubCode"
                    value={formData.hubCode}
                    onChange={handleInputChange}
                    className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    placeholder="e.g. CH-BLR-01 (Auto-generated)"
                  />
                </div>
              </div>

              <div className="mt-4">
                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                  Hub Manager <span className="text-red-500">*</span>
                </h1>
                <input
                  type="text"
                  name="managerName"
                  value={formData.managerName}
                  onChange={handleInputChange}
                  required
                  className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                  placeholder="e.g. Rohit Sharma"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div>
                  <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                    Operating Hours <span className="text-red-500">*</span>
                  </h1>
                  <input
                    type="text"
                    name="operatingHours"
                    value={formData.operatingHours}
                    onChange={handleInputChange}
                    required
                    className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    placeholder="e.g. 06:00 - 23:00"
                  />
                </div>

                <div>
                  <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                    Facility Capacity
                  </h1>
                  <input
                    type="text"
                    name="capacitySqft"
                    value={formData.capacitySqft}
                    onChange={handleInputChange}
                    className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    placeholder="e.g. 45,000 sq.ft"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Contact & Location */}
          <div className="bg-white border w-full p-6 sm:p-8 border-bordrColor rounded-2xl shadow-xs flex flex-col justify-between">
            <div>
              <h1 className="font-inter font-medium text-[20px] text-dark leading-6 mb-4">
                Contact & Location
              </h1>

              <div>
                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                  Address <span className="text-red-500">*</span>
                </h1>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                  placeholder="e.g. Plot 42, Electronic City Phase 1, Bengaluru"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                <div>
                  <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                    City <span className="text-red-500">*</span>
                  </h1>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    placeholder="e.g. Bengaluru"
                  />
                </div>

                <div>
                  <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                    State <span className="text-red-500">*</span>
                  </h1>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                    className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    placeholder="e.g. Karnataka"
                  />
                </div>

                <div>
                  <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                    Pincode <span className="text-red-500">*</span>
                  </h1>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    required
                    maxLength="6"
                    className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    placeholder="6-digit pincode"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                <div>
                  <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                    Phone Number <span className="text-red-500">*</span>
                  </h1>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    placeholder="e.g. 9876541001"
                  />
                </div>

                <div>
                  <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                    Email Address <span className="text-red-500">*</span>
                  </h1>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    placeholder="e.g. ch.bengaluru@adinsi.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                <div>
                  <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                    Stores Served
                  </h1>
                  <input
                    type="number"
                    name="storesServed"
                    value={formData.storesServed}
                    onChange={handleInputChange}
                    min="0"
                    className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    placeholder="e.g. 8"
                  />
                </div>

                <div>
                  <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                    Total SKUs in Hub
                  </h1>
                  <input
                    type="number"
                    name="totalSkus"
                    value={formData.totalSkus}
                    onChange={handleInputChange}
                    min="0"
                    className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    placeholder="e.g. 1420"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Hub Compliance & Certification (Full Width) */}
        <div className="bg-white border w-full p-6 sm:p-8 border-bordrColor rounded-2xl mb-4 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-green" />
            <h1 className="font-inter font-medium text-[20px] text-dark leading-6">
              Hub Compliance & Certification
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* 1. GST Registration */}
            <div className="flex flex-col">
              <div>
                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                  GST Registration Number
                </h1>
                <input
                  type="text"
                  name="gstNumber"
                  value={formData.gstNumber}
                  onChange={handleInputChange}
                  className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 uppercase bg-white"
                  placeholder="e.g. 29AADCB2230M1Z2"
                />
              </div>
              <FileUploadField
                label="GST Certificate / Document"
                file={gstFile}
                onChange={handleFileChange(setGstFile)}
              />
            </div>

            {/* 2. FSSAI Central Warehouse License */}
            <div className="flex flex-col">
              <div>
                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                  FSSAI Central Warehouse License
                </h1>
                <input
                  type="text"
                  name="fssaiLicense"
                  value={formData.fssaiLicense}
                  onChange={handleInputChange}
                  className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                  placeholder="e.g. 10020042001890"
                />
              </div>
              <FileUploadField
                label="FSSAI License Document"
                file={fssaiFile}
                onChange={handleFileChange(setFssaiFile)}
              />
            </div>

            {/* 3. Warehouse Safety Audit Certification */}
            <div className="flex flex-col">
              <div>
                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                  Warehouse Safety Audit Certification
                </h1>
                <input
                  type="text"
                  name="safetyAudit"
                  value={formData.safetyAudit}
                  onChange={handleInputChange}
                  className="border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                  placeholder="e.g. Grade A+ (ISO 9001:2015)"
                />
              </div>
              <FileUploadField
                label="Safety Audit Document"
                file={safetyAuditFile}
                onChange={handleFileChange(setSafetyAuditFile)}
              />
            </div>
          </div>
        </div>

        {/* Form Bottom Action Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <HeaderButton
            title="Cancel"
            onClick={handleCancel}
            className="bg-white border border-bordrColor rounded-lg text-dark"
            titleClass="text-dark"
            hoverClass="hover:bg-gray-100"
          />
          <HeaderButton
            title="Create Central Hub"
            className="bg-green border border-bordrColor rounded-lg text-white font-medium"
            hoverClass="hover:bg-green/90"
            onClick={() => document.getElementById('addCentralHubForm')?.requestSubmit()}
          />
        </div>
      </form>

      {/* Success Dialog */}
      <SuccessfullDialog
        isOpen={showSuccess}
        onClose={() => {
          setShowSuccess(false);
          if (type === 'success') {
            navigate('/dashboard/central-hub');
          }
        }}
        message={dialogMessage}
        title={dialogTitle}
        type={type}
      />
    </div>
  );
};

export default AddCentralHub;

import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import SuccessfullDialog from '../../../components/DeshBoardComponents/common/SuccessfullDiloag';
import { CreateCloudStore, GetStates } from '../../../lib/CS_Api';
import { toast } from 'sonner';

const AddStore = () => {
    const navigate = useNavigate();
    const [ShowSuccess, setShowSuccess] = useState(false);
    const [dialogTitle, setdialogTitle] = useState('');
    const [type, setType] = useState('Success');
    const [statesList, setStatesList] = useState([]);
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        storeName: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        phone: '',
        email: '',
        managerFirstName: '',
        managerLastName: '',
        password: '',
        latitude: '',
        longitude: '',
        mapLink: '',
        radius: 5,
        gstNumber: '',
        panNumber: '',
        aadhaarNumber: '',
        companyRegistrationNumber: '',
        fssaiNumber: '',
        fssaiExpiryDate: '',
        tradeLicenseNumber: '',
        tradeLicenseExpiryDate: '',
        fireSafetyNumber: '',
        fireSafetyExpiryDate: '',
        pollutionCertificateNumber: '',
        pollutionCertificateExpiryDate: '',
        agreementNumber: '',
        agreementStartDate: '',
        agreementExpiryDate: '',
    });

    const [gstFile, setGstFile] = useState(null);
    const [panFile, setPanFile] = useState(null);
    const [aadhaarFile, setAadhaarFile] = useState(null);
    const [companyRegFile, setCompanyRegFile] = useState(null);
    const [fssaiFile, setFssaiFile] = useState(null);
    const [tradeLicenseFile, setTradeLicenseFile] = useState(null);
    const [fireSafetyFile, setFireSafetyFile] = useState(null);
    const [pollutionCertFile, setPollutionCertFile] = useState(null);
    const [agreementFile, setAgreementFile] = useState(null);

    useEffect(() => {
        GetStates().then(setStatesList);
    }, []);

    const handleInputChange = (e) => {
        const { name, value, type } = e.target;
        if (name === 'aadhaarNumber') {
            const digitsOnly = value.replace(/\D/g, '');
            if (digitsOnly.length <= 12) setFormData(prev => ({ ...prev, [name]: digitsOnly }));
            return;
        }
        if (name === 'pincode' && value.replace(/\D/g, '').length > 6) return;
        if (name === 'phone' && value.replace(/\D/g, '').length > 10) return;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'range' ? parseFloat(value) : value
        }));
    };

    const handleFileChange = (setter) => (e) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
            if (!validTypes.includes(file.type)) { toast.error('Only PDF, JPG, PNG allowed'); return; }
            if (file.size > 5 * 1024 * 1024) { toast.error('File size must be <5MB'); return; }
        }
        setter(file);
    };

    const extractErrorMessages = (error) => {
        const data = error.response?.data;
        if (!data) return 'Something went wrong';

        const errors = data.errors;
        if (errors && typeof errors === 'object') {
            const messages = [];
            Object.entries(errors).forEach(([, msgs]) => {
                const list = Array.isArray(msgs) ? msgs : [msgs];
                list.forEach((m) => messages.push(m));
            });
            if (messages.length) return messages.join(', ');
        }

        return data.non_field_errors?.[0] || data.message || data.detail || 'Something went wrong';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.storeName?.trim()) { toast.error('Store Name is required'); return; }
        if (!formData.mapLink?.trim()) { toast.error('Google Map Link is required'); return; }
        if (!formData.gstNumber.trim()) { toast.error('GST Number is required'); return; }
        if (!formData.panNumber.trim()) { toast.error('PAN Number is required'); return; }
        if (!formData.aadhaarNumber.trim() || !/^\d{12}$/.test(formData.aadhaarNumber)) { toast.error('Valid 12-digit Aadhaar is required'); return; }
        if (!formData.companyRegistrationNumber.trim()) { toast.error('Company Registration is required'); return; }

        const hasFiles = !!(gstFile || panFile || aadhaarFile || companyRegFile || fssaiFile || tradeLicenseFile || fireSafetyFile || pollutionCertFile || agreementFile);
        let data;
        let isFormData = false;
        if (hasFiles) {
            isFormData = true;
            data = new FormData();
            data.append('cs_name', formData.storeName);
            data.append('cs_email', formData.email);
            data.append('cs_addr', formData.address);
            data.append('cs_city', formData.city);
            data.append('cs_state', formData.state);
            data.append('cs_pin', formData.pincode);
            data.append('cs_country', 'INDIA');
            data.append('cs_radius', String(formData.radius));
            data.append('cs_lat', formData.latitude);
            data.append('cs_lon', formData.longitude);
            if (formData.mapLink) data.append('cs_map_link', formData.mapLink);
            data.append('first_name', formData.managerFirstName);
            data.append('last_name', formData.managerLastName);
            data.append('mobile', formData.phone);
            data.append('password', formData.password);
            data.append('cs_gst', formData.gstNumber.toUpperCase());
            data.append('cs_pan', formData.panNumber.toUpperCase());
            data.append('cs_aadhaar', formData.aadhaarNumber);
            data.append('cs_company_reg', formData.companyRegistrationNumber);
            if (formData.fssaiNumber) data.append('cs_fssai', formData.fssaiNumber);
            if (formData.fssaiExpiryDate) data.append('cs_fssai_expiry', formData.fssaiExpiryDate);
            if (formData.tradeLicenseNumber) data.append('cs_trade_license', formData.tradeLicenseNumber);
            if (formData.tradeLicenseExpiryDate) data.append('cs_trade_license_expiry', formData.tradeLicenseExpiryDate);
            if (formData.fireSafetyNumber) data.append('cs_fire_safety', formData.fireSafetyNumber);
            if (formData.fireSafetyExpiryDate) data.append('cs_fire_safety_expiry', formData.fireSafetyExpiryDate);
            if (formData.pollutionCertificateNumber) data.append('cs_pollution_cert', formData.pollutionCertificateNumber);
            if (formData.pollutionCertificateExpiryDate) data.append('cs_pollution_cert_expiry', formData.pollutionCertificateExpiryDate);

            if (gstFile) data.append('cs_gst_document', gstFile);
            if (panFile) data.append('cs_pan_document', panFile);
            if (aadhaarFile) data.append('cs_aadhaar_document', aadhaarFile);
            if (companyRegFile) data.append('cs_company_reg_document', companyRegFile);
            if (fssaiFile) data.append('cs_fssai_document', fssaiFile);
            if (tradeLicenseFile) data.append('cs_trade_license_document', tradeLicenseFile);
            if (fireSafetyFile) data.append('cs_fire_safety_document', fireSafetyFile);
            if (pollutionCertFile) data.append('cs_pollution_cert_document', pollutionCertFile);
            if (formData.agreementNumber) data.append('cs_agreement_number', formData.agreementNumber);
            if (formData.agreementStartDate) data.append('cs_agreement_start_date', formData.agreementStartDate);
            if (formData.agreementExpiryDate) data.append('cs_agreement_expiry_date', formData.agreementExpiryDate);
            if (agreementFile) data.append('cs_agreement_document', agreementFile);
        } else {
            data = {
                cs_name: formData.storeName,
                cs_email: formData.email,
                cs_addr: formData.address,
                cs_city: formData.city,
                cs_state: formData.state,
                cs_pin: formData.pincode,
                cs_country: 'INDIA',
                cs_radius: formData.radius,
                cs_lat: formData.latitude,
                cs_lon: formData.longitude,
                cs_map_link: formData.mapLink,
                map_link: formData.mapLink,
                first_name: formData.managerFirstName,
                last_name: formData.managerLastName,
                mobile: formData.phone,
                password: formData.password,
                cs_gst: formData.gstNumber.toUpperCase(),
                cs_pan: formData.panNumber.toUpperCase(),
                cs_aadhaar: formData.aadhaarNumber,
                cs_company_reg: formData.companyRegistrationNumber,
                cs_fssai: formData.fssaiNumber,
                cs_fssai_expiry: formData.fssaiExpiryDate,
                cs_trade_license: formData.tradeLicenseNumber,
                cs_trade_license_expiry: formData.tradeLicenseExpiryDate,
                cs_fire_safety: formData.fireSafetyNumber,
                cs_fire_safety_expiry: formData.fireSafetyExpiryDate,
                cs_pollution_cert: formData.pollutionCertificateNumber,
                cs_pollution_cert_expiry: formData.pollutionCertificateExpiryDate,
                cs_agreement_number: formData.agreementNumber,
                cs_agreement_start_date: formData.agreementStartDate,
                cs_agreement_expiry_date: formData.agreementExpiryDate,
            }
        }

        // Cache store compliance details in localStorage for frontend persistence
        try {
            const storeDocsCache = JSON.parse(localStorage.getItem('store_compliance_docs') || '{}');
            storeDocsCache[formData.storeName] = {
                fssaiNumber: formData.fssaiNumber,
                fssaiExpiryDate: formData.fssaiExpiryDate,
                tradeLicenseNumber: formData.tradeLicenseNumber,
                tradeLicenseExpiryDate: formData.tradeLicenseExpiryDate,
                fireSafetyNumber: formData.fireSafetyNumber,
                fireSafetyExpiryDate: formData.fireSafetyExpiryDate,
                pollutionCertificateNumber: formData.pollutionCertificateNumber,
                pollutionCertificateExpiryDate: formData.pollutionCertificateExpiryDate,
                agreementNumber: formData.agreementNumber,
                agreementStartDate: formData.agreementStartDate,
                agreementExpiryDate: formData.agreementExpiryDate,
                agreementFileName: agreementFile?.name || null,
            };
            localStorage.setItem('store_compliance_docs', JSON.stringify(storeDocsCache));

            if (formData.mapLink) {
                const storeMapLinks = JSON.parse(localStorage.getItem('store_map_links') || '{}');
                if (formData.storeName) storeMapLinks[formData.storeName] = formData.mapLink;
                if (formData.email) storeMapLinks[formData.email] = formData.mapLink;
                localStorage.setItem('store_map_links', JSON.stringify(storeMapLinks));
            }
        } catch (e) {}

        try {
            const response = await CreateCloudStore(data);
            console.log('Store created:', response.data);
            setShowSuccess(true);
            setdialogTitle('Store Created Successfully!');
            setType('success');
        }
        catch (error) {
            console.log('Error creating store:', error)
            setShowSuccess(true);
            setdialogTitle(extractErrorMessages(error));
            setType('error');
        }
    };

    const handleCancel = () => {
        navigate('/dashboard/store');
    };

    const FileField = ({ label, file, onChange, required }) => {
        const previewUrl = file && file.type?.startsWith('image/') ? URL.createObjectURL(file) : null;
        const handleRemove = () => onChange({ target: { files: [] } });
        return (
        <div>
            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">{label} {required && <span className="text-red-500">*</span>}</h1>
            <div className="mt-2 w-full border border-bordrColor rounded-2xl px-4 py-3 bg-white flex items-center justify-between gap-2">
                <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={onChange} className="text-sm text-gray-600 file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-medium file:bg-green-50 file:text-green-700 flex-1" />
                {file && <span className="text-xs text-gray-500 truncate max-w-[120px]" title={file.name}>{file.name}</span>}
            </div>
            {file && <p className="mt-1 text-[11px] text-gray-500">{(file.size/1024).toFixed(1)} KB • {file.type}</p>}
            {file && previewUrl && (
              <div className="mt-2 relative w-fit">
                <img src={previewUrl} alt={label + ' preview'} className="w-32 h-32 object-cover rounded-lg border border-gray-200 shadow-sm" />
                <button type="button" onClick={handleRemove} className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center shadow">✕</button>
              </div>
            )}
            {file && !previewUrl && file.type === 'application/pdf' && (
              <div className="mt-2 flex items-center gap-2">
                <span className="text-[11px] bg-red-50 text-red-700 px-2 py-1 rounded border">PDF</span>
                <a href={URL.createObjectURL(file)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 underline">View PDF</a>
                <button type="button" onClick={handleRemove} className="text-xs text-red-500 underline">Remove</button>
              </div>
            )}
        </div>
        );
    };

    return (
        <div className='flex flex-col w-full px-4 py-2 pb-30'>

            {/* Header */}
            <div className='inline-flex w-full mb-4 flex-row justify-between items-center h-16'>
                <div className='flex flex-row justify-center items-center gap-5'>
                    <BackButton fallbackPath="/dashboard/store" />
                    <Title
                        title={'Add New Store'}
                        des={'Create a new store location in the platform'}
                    />
                </div>
                <div className='flex gap-3'>
                    <HeaderButton
                        title={'Cancel'}
                        onClick={handleCancel}
                        className={'bg-white border border-bordrColor rounded-lg'}
                        titleClass={'text-dark'}
                        hoverClass={'hover:bg-gray-200'}
                    />
                    <HeaderButton
                        title={'Create Store'}
                        className={'bg-green border border-bordrColor rounded-lg'}
                        onClick={() => document.getElementById('addStoreForm')?.requestSubmit()}
                    />
                </div>
            </div>

            <form id="addStoreForm" onSubmit={handleSubmit}>
                {/* Store Information Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl mb-4'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Store Information</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">
                        Store Name <span className="text-red-500">*</span>
                    </h1>
                    <input
                        type="text"
                        name="storeName"
                        value={formData.storeName}
                        onChange={handleInputChange}
                        required
                        className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                        placeholder='Enter store name'
                    />

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mt-4'>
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
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='Enter city'
                            />
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                State <span className="text-red-500">*</span>
                            </h1>
                            <CustomDropdown
                                value={formData.state}
                                onChange={(val) => setFormData(prev => ({ ...prev, state: val }))}
                                placeholder="Select State"
                                className="w-full mt-2"
                                triggerClassName="w-full !rounded-2xl border-bordrColor !px-4 !py-3 font-inter font-normal text-[16px] text-dark leading-6 bg-light"
                                options={statesList}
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
                                pattern="[0-9]{6}"
                                maxLength="6"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='6-digit pincode'
                            />
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Latitude <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="number"
                                name="latitude"
                                value={formData.latitude}
                                onChange={handleInputChange}
                                required
                                step="any"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='e.g. 28.6139'
                            />
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Longitude <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="number"
                                name="longitude"
                                value={formData.longitude}
                                onChange={handleInputChange}
                                required
                                step="any"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='e.g. 77.2090'
                            />
                        </div>
                    </div>

                    <div className='mt-4'>
                        <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                            Google Map Link <span className="text-red-500">*</span>
                        </h1>
                        <input
                            type="url"
                            name="mapLink"
                            value={formData.mapLink || ''}
                            onChange={handleInputChange}
                            className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                            placeholder='e.g. https://maps.app.goo.gl/... or https://maps.google.com/?q=...'
                        />
                    </div>

                    <div className='mt-4 space-y-2'>
                        <div className='flex justify-between items-center'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Delivery Radius <span className="text-red-500">*</span>
                            </h1>
                            <span className='font-inter font-semibold text-sm text-green-600'>
                                {formData.radius} km
                            </span>
                        </div>
                        <input
                            type="range"
                            name="radius"
                            min="1"
                            max="10"
                            step="0.1"
                            value={formData.radius}
                            onChange={handleInputChange}
                            className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                            style={{
                                background: `linear-gradient(to right, #10b981 0%, #10b981 ${(formData.radius - 1) * 11.11}%, #e5e7eb ${(formData.radius - 1) * 11.11}%, #e5e7eb 100%)`
                            }}
                        />
                        <div className='flex justify-between text-xs text-gray-500'>
                            <span>1 km</span>
                            <span>5 km</span>
                            <span>10 km</span>
                        </div>
                    </div>
                </div>

                {/* Manager Information Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl mb-4'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Manager Details</h1>

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                First Name <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="text"
                                name="managerFirstName"
                                value={formData.managerFirstName}
                                onChange={handleInputChange}
                                required
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='Enter first name'
                            />
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Last Name <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="text"
                                name="managerLastName"
                                value={formData.managerLastName}
                                onChange={handleInputChange}
                                required
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='Enter last name'
                            />
                        </div>
                        <div className='relative'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Password <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                required
                                minLength="8"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 pr-12 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='Enter password (min 8 characters)'
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 bottom-[15px]"
                            >
                                {showPassword ? (
                                    <EyeOff className="h-5 w-5 text-gray-400" />
                                ) : (
                                    <Eye className="h-5 w-5 text-gray-400" />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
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
                                pattern="[0-9]{10}"
                                maxLength="10"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='10-digit mobile number'
                            />
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Email <span className="text-red-500">*</span>
                            </h1>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                                placeholder='Enter email address'
                            />
                        </div>
                    </div>
                </div>

                {/* Business Documents Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Business Documents</h1>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">GST Number <span className="text-red-500">*</span></h1>
                            <input type="text" name="gstNumber" value={formData.gstNumber} onChange={handleInputChange} required placeholder='27ABCDE1234F1Z5' className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent' />
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">PAN Number <span className="text-red-500">*</span></h1>
                            <input type="text" name="panNumber" value={formData.panNumber} onChange={handleInputChange} required placeholder='ABCDE1234F' className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent' />
                        </div>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
                        <FileField label="GST Document" file={gstFile} onChange={handleFileChange(setGstFile)} required />
                        <FileField label="PAN Document" file={panFile} onChange={handleFileChange(setPanFile)} required />
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Aadhaar Number <span className="text-red-500">*</span></h1>
                            <input type="text" name="aadhaarNumber" value={formData.aadhaarNumber} onChange={handleInputChange} required maxLength='12' placeholder='12-digit Aadhaar' className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent' />
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Company Registration Number <span className="text-red-500">*</span></h1>
                            <input type="text" name="companyRegistrationNumber" value={formData.companyRegistrationNumber} onChange={handleInputChange} required placeholder='U12345MH2020PTC123456' className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent' />
                        </div>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
                        <FileField label="Aadhaar File" file={aadhaarFile} onChange={handleFileChange(setAadhaarFile)} required />
                        <FileField label="Company Registration Document" file={companyRegFile} onChange={handleFileChange(setCompanyRegFile)} required />
                    </div>

                    {/* FSSAI License */}
                    <div className='mt-6 pt-6 border-t border-gray-200'>
                        <h2 className='font-inter font-medium text-[15px] text-dark mb-3'>FSSAI License</h2>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <div>
                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">FSSAI License Number</h1>
                                <input type="text" name="fssaiNumber" value={formData.fssaiNumber} onChange={handleInputChange} placeholder='11521999000123' className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent' />
                            </div>
                            <div>
                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">FSSAI Expiry Date</h1>
                                <input type="date" name="fssaiExpiryDate" value={formData.fssaiExpiryDate} onChange={handleInputChange} className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent' />
                            </div>
                        </div>
                        <div className='mt-3'>
                            <FileField label="FSSAI License Document" file={fssaiFile} onChange={handleFileChange(setFssaiFile)} />
                        </div>
                    </div>

                    {/* Trade License */}
                    <div className='mt-6 pt-6 border-t border-gray-200'>
                        <h2 className='font-inter font-medium text-[15px] text-dark mb-3'>Trade License</h2>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <div>
                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Trade License Number</h1>
                                <input type="text" name="tradeLicenseNumber" value={formData.tradeLicenseNumber} onChange={handleInputChange} placeholder='TL/BLR/2026/9821' className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent' />
                            </div>
                            <div>
                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Trade License Expiry Date</h1>
                                <input type="date" name="tradeLicenseExpiryDate" value={formData.tradeLicenseExpiryDate} onChange={handleInputChange} className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent' />
                            </div>
                        </div>
                        <div className='mt-3'>
                            <FileField label="Trade License Document" file={tradeLicenseFile} onChange={handleFileChange(setTradeLicenseFile)} />
                        </div>
                    </div>

                    {/* Fire Safety */}
                    <div className='mt-6 pt-6 border-t border-gray-200'>
                        <h2 className='font-inter font-medium text-[15px] text-dark mb-3'>Fire Safety</h2>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <div>
                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Fire Safety Certificate Number</h1>
                                <input type="text" name="fireSafetyNumber" value={formData.fireSafetyNumber} onChange={handleInputChange} placeholder='FS-NOC-2026-4412' className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent' />
                            </div>
                            <div>
                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Fire Safety Expiry Date</h1>
                                <input type="date" name="fireSafetyExpiryDate" value={formData.fireSafetyExpiryDate} onChange={handleInputChange} className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent' />
                            </div>
                        </div>
                        <div className='mt-3'>
                            <FileField label="Fire Safety Certificate Document" file={fireSafetyFile} onChange={handleFileChange(setFireSafetyFile)} />
                        </div>
                    </div>

                    {/* Pollution Certificate */}
                    <div className='mt-6 pt-6 border-t border-gray-200'>
                        <h2 className='font-inter font-medium text-[15px] text-dark mb-3'>Pollution Certificate</h2>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <div>
                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Pollution Certificate Number</h1>
                                <input type="text" name="pollutionCertificateNumber" value={formData.pollutionCertificateNumber} onChange={handleInputChange} placeholder='PCB/NOC/2026/1029' className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent' />
                            </div>
                            <div>
                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Pollution Certificate Expiry Date</h1>
                                <input type="date" name="pollutionCertificateExpiryDate" value={formData.pollutionCertificateExpiryDate} onChange={handleInputChange} className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent' />
                            </div>
                        </div>
                        <div className='mt-3'>
                            <FileField label="Pollution Certificate Document" file={pollutionCertFile} onChange={handleFileChange(setPollutionCertFile)} />
                        </div>
                    </div>
                </div>

                {/* Store Agreement Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl mt-4'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Agreement</h1>
                    
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Agreement / Contract Number
                            </h1>
                            <input
                                type="text"
                                name="agreementNumber"
                                value={formData.agreementNumber}
                                onChange={handleInputChange}
                                placeholder="e.g. AGR-BLR-2026-0042"
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                            />
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Agreement Effective Date
                            </h1>
                            <input
                                type="date"
                                name="agreementStartDate"
                                value={formData.agreementStartDate}
                                onChange={handleInputChange}
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                            />
                        </div>
                        <div>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">
                                Agreement Expiry Date
                            </h1>
                            <input
                                type="date"
                                name="agreementExpiryDate"
                                value={formData.agreementExpiryDate}
                                onChange={handleInputChange}
                                className='border w-full rounded-2xl mt-2 border-bordrColor px-4 py-3 font-inter font-normal text-[16px] text-dark leading-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
                            />
                        </div>
                    </div>

                    <div className='mt-4'>
                        <FileField label="Agreement Document" file={agreementFile} onChange={handleFileChange(setAgreementFile)} />
                    </div>
                </div>
            </form>

            <SuccessfullDialog
                isOpen={ShowSuccess}
                onClose={() => {
                    setShowSuccess(false);
                    if (type === 'success') navigate('/dashboard/store');
                }}
                message={dialogTitle}
                title={dialogTitle}
                type={type}
            />
        </div>
    );
};

export default AddStore;

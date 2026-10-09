import React, { useCallback, useEffect, useState, useRef, useMemo } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { PhoneIcon, LocationIcon, PlusIcon, SearchIcon, CycleCountIcon, CrossIcon, StoreIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Eye, ChevronDown, CheckCircle2, Clock, Check, X, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import Filter from '../../../components/DeshBoardComponents/common/Filter';
import { GetSuppliers, UpdateSupplierStatus } from '../../../lib/CS_Api';
import { getApiError } from '../../../lib/error';
import {
  getStoredRegionalSuppliers,
  updateRegionalSupplierApproval,
  toggleRegionalSupplierActive
} from './regionalSupplierData';

const Suppliers = () => {
  const navigate = useNavigate();
  const rowsPerPage = 10;

  // ==========================================
  // TOP MAIN TAB: 'central' | 'regional'
  // ==========================================
  const [mainTab, setMainTab] = useState('central');

  // ==========================================
  // CENTRAL SUPPLIERS STATE
  // ==========================================
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [suppliersData, setSuppliersData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [togglingId, setTogglingId] = useState(null);
  const hasFetchedRef = useRef(false);

  // ==========================================
  // REGIONAL SUPPLIERS STATE
  // ==========================================
  const [regionalSuppliers, setRegionalSuppliers] = useState(() => getStoredRegionalSuppliers());
  const [regionalActiveTab, setRegionalActiveTab] = useState('all');
  const [regionalSearchTerm, setRegionalSearchTerm] = useState('');
  const [regionalCurrentPage, setRegionalCurrentPage] = useState(1);
  const [selectedReviewSupplier, setSelectedReviewSupplier] = useState(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isRejecting, setIsRejecting] = useState(false);
  const [togglingRegionalId, setTogglingRegionalId] = useState(null);

  // Sync Regional Suppliers on focus or storage change
  useEffect(() => {
    const handleSync = () => {
      setRegionalSuppliers(getStoredRegionalSuppliers());
    };
    window.addEventListener('storage', handleSync);
    window.addEventListener('focus', handleSync);
    return () => {
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('focus', handleSync);
    };
  }, []);

  // Fetch Central Suppliers from API
  const fetchData = useCallback(async (page, activeStatus, term) => {
    const silent = hasFetchedRef.current;

    let isActiveParam = true;
    if (activeStatus === 'Inactive') isActiveParam = false;
    else if (activeStatus === 'All') isActiveParam = null;

    try {
      const response = await GetSuppliers({
        page,
        length: rowsPerPage,
        is_active: isActiveParam,
        search: term,
      });
      const payload = response.data;
      setSuppliersData(payload.data || []);
      setTotalResults(payload.recordsFiltered ?? payload.recordsTotal ?? 0);
    } catch (error) {
      console.error('Failed to fetch suppliers:', error);
      toast.error(getApiError(error, 'Failed to load suppliers'));
      if (!silent) {
        setSuppliersData([]);
        setTotalResults(0);
      }
    } finally {
      if (!silent) setLoading(false);
      hasFetchedRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (mainTab === 'central') {
      fetchData(currentPage, statusFilter, debouncedSearch);
    }
  }, [fetchData, currentPage, statusFilter, debouncedSearch, mainTab]);

  // Debounced search for Central Suppliers
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Click outside to close status dropdown in Central view
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.status-dropdown')) {
        setShowStatusDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const statusOptions = ['All', 'Active', 'Inactive'];

  const handleStatusChange = (status) => {
    setStatusFilter(status);
    setCurrentPage(1);
    setShowStatusDropdown(false);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setCurrentPage(1);
    setShowStatusDropdown(false);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount || 0);
  };

  const handleViewDetails = (row) => {
    navigate('/dashboard/suppliers-details', { state: { supplier_slug: row.supp_slug } });
  };

  const handleStatusToggle = async (row) => {
    const newStatus = !row.is_active;
    setTogglingId(row.id);
    try {
      const response = await UpdateSupplierStatus(row.supp_slug, { is_active: newStatus });
      const message = response.data?.message || 'Supplier status updated successfully.';
      setSuppliersData(prev => prev.map(s => s.id === row.id ? { ...s, is_active: newStatus } : s));
      toast.success(message);
    } catch (error) {
      console.error('Failed to update supplier status:', error);
      toast.error(getApiError(error, 'Failed to update supplier status'));
    } finally {
      setTogglingId(null);
    }
  };

  // ==========================================
  // CENTRAL SUPPLIERS BADGES & COLUMNS
  // ==========================================
  const activeCount = suppliersData.filter((s) => s.is_active).length;
  const inactiveCount = suppliersData.filter((s) => !s.is_active).length;

  const centralBadges = [
    { title: "Total Suppliers", value: totalResults },
    { title: "Active Suppliers", value: activeCount },
    { title: "Inactive Suppliers", value: inactiveCount },
    { title: "Total Purchases", value: suppliersData.reduce((sum, s) => sum + (s.total_purchase || 0), 0) },
  ];

  const getvalueColor = (title) => {
    switch (title) {
      case "Total Suppliers":
      case "Total Regional Suppliers":
        return "text-dark";
      case "Active Suppliers":
      case "Approved Suppliers":
        return "text-[#00A63E]";
      case "Inactive Suppliers":
        return "text-[#4A5565]";
      case "Pending Approval":
        return "text-[#D97706]";
      case "Total Purchases":
      case "Total Regional Purchases":
        return "text-[#9810FA]";
      default:
        return 'text-dark';
    }
  };

  const centralColumns = [
    {
      id: 'supplier',
      header: 'Supplier',
      accessor: 'supp_name',
      minWidth: '200px',
      cellClassName: "text-sm pl-3 font-medium text-gray-900",
      headerClassName: "flex justify-center",
      render: (row) => {
        let rawType = row.material_type || row.supp_material_type || row.materialType;
        let localVal = null;
        try {
          const map = JSON.parse(localStorage.getItem('supplier_material_types') || '{}');
          localVal = map[String(row.supp_slug || '').toLowerCase()] || 
                     map[String(row.supp_email || '').toLowerCase()] || 
                     map[String(row.supp_name || '').toLowerCase()];
        } catch {}

        let resolvedVal = (typeof localVal === 'string' ? localVal : '') || (typeof rawType === 'string' ? rawType : '') || 'FMGC';
        if (typeof localVal === 'object' && localVal !== null) {
          resolvedVal = localVal.materialType || localVal.supplierType || 'FMGC';
        }

        const isRaw = String(resolvedVal).toUpperCase().includes('RAW');
        const badgeLabel = isRaw ? 'Raw Material' : 'FMGC';

        return (
          <div className="flex flex-col min-w-0">
            <span className="font-inter font-medium text-sm text-dark leading-5 truncate" title={row.supp_name}>{row.supp_name || 'N/A'}</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="font-inter font-normal text-[#7E6F67] text-[12px] leading-4 truncate">{row.supplier_scope ? row.supplier_scope.replaceAll('_', ' ').toLowerCase() : 'central'}</span>
              <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                isRaw
                  ? 'bg-amber-100 text-amber-800 border-amber-200'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200'
              }`}>
                {badgeLabel}
              </span>
            </div>
          </div>
        );
      }
    },
    {
      id: 'location',
      header: 'Location',
      accessor: 'supp_city',
      minWidth: '130px',
      cellClassName: "px-0",
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex items-start gap-2'>
          <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1 flex-shrink-0" />
          <div className="flex flex-col">
            <span className='font-inter font-normal text-sm text-[#7E6F67]'>{row.supp_city || 'N/A'},</span>
            <span className="font-inter font-normal text-sm text-[#7E6F67]">{row.supp_pin || 'N/A'}</span>
          </div>
        </div>
      )
    },
    {
      id: 'contact',
      header: 'Contact',
      accessor: 'contact',
      minWidth: '180px',
      cellClassName: "",
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className="flex gap-2">
          <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1 flex-shrink-0" />
          <div className="flex flex-col min-w-0">
            <span className='flex items-center gap-2'>
              <div className={`w-1.75 h-1.75 ${row?.supp_mobile_verified ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>
              <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>{row.supp_mobile || 'N/A'}</p>
            </span>
            <span className='flex items-center gap-2'>
              <div className={`w-1.75 h-1.75 ${row?.supp_email_verified ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>
              <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>
                {row.supp_email ? (row.supp_email.length > 14 ? `${row.supp_email.substring(0, 14)}...` : row.supp_email) : 'N/A'}
              </p>
            </span>
          </div>
        </div>
      )
    },
    {
      id: 'purchases',
      header: 'Purchases',
      accessor: 'total_purchase',
      minWidth: '100px',
      cellClassName: "",
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className="flex justify-center">
          <span className="font-inter font-medium text-sm text-dark">{formatCurrency(row.total_purchase)}</span>
        </div>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'is_active',
      minWidth: '80px',
      headerClassName: "items-center flex justify-center",
      cellClassName: "flex items-center justify-center",
      render: (row) => (
        <button
          type="button"
          onClick={() => handleStatusToggle(row)}
          disabled={togglingId === row.id}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            row.is_active ? 'bg-green' : 'bg-gray-300'
          } ${togglingId === row.id ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          title={row.is_active ? 'Active' : 'Inactive'}
        >
          <span
            className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
              row.is_active ? 'translate-x-[22px]' : 'translate-x-[3px]'
            }`}
          />
        </button>
      )
    },
    {
      id: 'actions',
      header: 'Actions',
      accessor: 'actions',
      minWidth: '80px',
      cellClassName: "flex justify-center text-center",
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className="flex justify-center">
          <button
            onClick={() => handleViewDetails(row)}
            className="text-dark border flex items-center gap-2 border-gray-200 px-4 py-1.5 rounded-xl hover:bg-gray-50 transition-colors text-sm cursor-pointer"
          >
            <Eye width={16} height={16} />
            View
          </button>
        </div>
      )
    }
  ];

  // ==========================================
  // REGIONAL SUPPLIERS LOGIC & STATS
  // ==========================================
  const pendingRegionalCount = useMemo(() => {
    return regionalSuppliers.filter(s => s.approval_status === 'Pending Approval').length;
  }, [regionalSuppliers]);

  const approvedRegionalCount = useMemo(() => {
    return regionalSuppliers.filter(s => s.approval_status === 'Approved').length;
  }, [regionalSuppliers]);

  const regionalBadges = useMemo(() => {
    const totalPurchases = regionalSuppliers.reduce((sum, s) => sum + (s.total_purchase || 0), 0);
    return [
      { title: "Total Regional Suppliers", value: regionalSuppliers.length },
      { title: "Approved Suppliers", value: approvedRegionalCount },
      { title: "Pending Approval", value: pendingRegionalCount },
      { title: "Total Regional Purchases", value: totalPurchases },
    ];
  }, [regionalSuppliers, approvedRegionalCount, pendingRegionalCount]);

  // Tab counts for standard Filter component in Regional view
  const regionalTabCounts = useMemo(() => {
    return {
      all: regionalSuppliers.length,
      approved: regionalSuppliers.filter(s => s.approval_status === 'Approved').length,
      pending: regionalSuppliers.filter(s => s.approval_status === 'Pending Approval').length,
      inactive: regionalSuppliers.filter(s => !s.is_active || s.approval_status === 'Rejected').length,
    };
  }, [regionalSuppliers]);

  const regionalFilterTabs = useMemo(() => [
    { id: 'all', label: 'All Regional', count: regionalTabCounts.all },
    { id: 'approved', label: 'Approved', count: regionalTabCounts.approved },
    { id: 'pending', label: 'Pending Approval', count: regionalTabCounts.pending },
    { id: 'inactive', label: 'Inactive / Rejected', count: regionalTabCounts.inactive },
  ], [regionalTabCounts]);

  const filteredRegionalSuppliers = useMemo(() => {
    let list = [...regionalSuppliers];

    // Filter by tab
    if (regionalActiveTab === 'approved') {
      list = list.filter(s => s.approval_status === 'Approved');
    } else if (regionalActiveTab === 'pending') {
      list = list.filter(s => s.approval_status === 'Pending Approval');
    } else if (regionalActiveTab === 'inactive') {
      list = list.filter(s => !s.is_active || s.approval_status === 'Rejected');
    }

    // Filter by search term
    if (regionalSearchTerm.trim()) {
      const q = regionalSearchTerm.toLowerCase();
      list = list.filter(s =>
        s.supp_name?.toLowerCase().includes(q) ||
        s.supp_email?.toLowerCase().includes(q) ||
        s.supp_mobile?.includes(q) ||
        s.supp_city?.toLowerCase().includes(q) ||
        s.category_name?.toLowerCase().includes(q)
      );
    }

    return list;
  }, [regionalSuppliers, regionalActiveTab, regionalSearchTerm]);

  // Handle Regional Approval Actions
  const handleOpenReviewModal = (supplier) => {
    setSelectedReviewSupplier(supplier);
    setRejectionReason('');
    setIsRejecting(false);
    setIsReviewModalOpen(true);
  };

  const handleApproveRegional = (id) => {
    const updated = updateRegionalSupplierApproval(id, 'Approved');
    setRegionalSuppliers(updated);
    setIsReviewModalOpen(false);
    setSelectedReviewSupplier(null);
    toast.success(`Supplier approved successfully! Now active for store orders.`);
  };

  const handleRejectRegional = (id) => {
    if (!rejectionReason.trim()) {
      toast.error('Please specify a rejection reason');
      return;
    }
    const updated = updateRegionalSupplierApproval(id, 'Rejected', rejectionReason.trim());
    setRegionalSuppliers(updated);
    setIsReviewModalOpen(false);
    setSelectedReviewSupplier(null);
    setIsRejecting(false);
    toast.error('Supplier registration request rejected.');
  };

  const handleToggleRegionalActive = (id) => {
    setTogglingRegionalId(id);
    setTimeout(() => {
      const updated = toggleRegionalSupplierActive(id);
      setRegionalSuppliers(updated);
      setTogglingRegionalId(null);
      toast.success('Regional supplier status updated');
    }, 250);
  };

  // Regional Table Columns
  const regionalColumns = [
    {
      id: 'supplier',
      header: 'SUPPLIER',
      accessor: 'supp_name',
      minWidth: '200px',
      cellClassName: "pl-3",
      headerClassName: "text-left pl-3",
      render: (row) => (
        <div className="flex items-center gap-3 py-1">
          <div className="w-9 h-9 rounded-full bg-emerald-100 text-[#008236] font-semibold text-xs flex items-center justify-center shrink-0 border border-emerald-200">
            {row.supp_name?.substring(0, 2).toUpperCase() || 'RS'}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-inter font-medium text-sm text-dark leading-5 truncate" title={row.supp_name}>
              {row.supp_name}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                (row.productType || row.materialType || '').toLowerCase().includes('loose')
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : 'bg-blue-50 text-blue-700 border-blue-200'
              }`}>
                {row.productType || (row.materialType === 'Loose Product' || row.materialType === 'Packaged Product' ? row.materialType : 'Packaged Product')}
              </span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'location',
      header: 'LOCATION',
      accessor: 'supp_city',
      minWidth: '140px',
      headerClassName: "text-left",
      render: (row) => (
        <div className="flex items-start gap-1.5">
          <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-0.5 flex-shrink-0" />
          <div className="flex flex-col">
            <span className="font-inter font-normal text-sm text-[#434241]">{row.supp_city || 'N/A'},</span>
            <span className="font-inter font-normal text-xs text-[#7E6F67]">{row.supp_pin || 'N/A'}</span>
          </div>
        </div>
      )
    },
    {
      id: 'contact',
      header: 'CONTACT',
      accessor: 'supp_mobile',
      minWidth: '180px',
      headerClassName: "text-left",
      render: (row) => (
        <div className="flex gap-2 items-start py-1">
          <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-0.5 flex-shrink-0" />
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${row.supp_mobile_verified ? 'bg-[#008236]' : 'bg-red-500'}`} />
              <span className="text-sm text-[#434241] font-normal">{row.supp_mobile || 'N/A'}</span>
            </div>
            <span className="text-xs text-[#7E6F67] truncate max-w-[150px] mt-0.5">{row.supp_email || 'N/A'}</span>
          </div>
        </div>
      )
    },
    {
      id: 'approval_status',
      header: 'APPROVAL STATUS',
      accessor: 'approval_status',
      minWidth: '150px',
      headerClassName: "text-center flex justify-center",
      cellClassName: "flex justify-center items-center",
      render: (row) => {
        if (row.approval_status === 'Approved') {
          return (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#DCFCE7] text-[#008236] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Approved
            </span>
          );
        }
        if (row.approval_status === 'Pending Approval') {
          return (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#FEF3C7] text-[#D97706] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Pending Approval
            </span>
          );
        }
        return (
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 flex items-center gap-1">
            <X className="w-3.5 h-3.5" />
            Rejected
          </span>
        );
      }
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'is_active',
      minWidth: '80px',
      headerClassName: "flex justify-center",
      cellClassName: "flex justify-center items-center",
      render: (row) => {
        const isApproved = row.approval_status === 'Approved';
        return (
          <button
            type="button"
            onClick={() => isApproved && handleToggleRegionalActive(row.id)}
            disabled={!isApproved || togglingRegionalId === row.id}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              row.is_active ? 'bg-green' : 'bg-gray-300'
            } ${!isApproved ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
            title={!isApproved ? 'Approval required to activate' : row.is_active ? 'Active' : 'Inactive'}
          >
            <span
              className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
                row.is_active ? 'translate-x-[22px]' : 'translate-x-[3px]'
              }`}
            />
          </button>
        );
      }
    },
    {
      id: 'actions',
      header: 'Actions',
      accessor: 'actions',
      minWidth: '80px',
      headerClassName: "flex justify-center",
      cellClassName: "flex justify-center items-center",
      render: (row) => (
        <div className="flex justify-center">
          <button
            onClick={() => {
              if (row.approval_status === 'Pending Approval') {
                handleOpenReviewModal(row);
              } else {
                handleViewDetails(row);
              }
            }}
            className="text-dark border flex items-center gap-2 border-gray-200 px-4 py-1.5 rounded-xl hover:bg-gray-50 transition-colors text-sm cursor-pointer"
          >
            <Eye width={16} height={16} />
            View
          </button>
        </div>
      )
    }
  ];

  const handleAdd = () => {
    navigate('/dashboard/suppliers-add-edit');
  };

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      {/* Top Main Navigation Tabs */}
      <div className="flex items-center justify-between">
        <div className="inline-flex gap-2 bg-[#E1E2E080] p-1.5 rounded-2xl">
          <button
            type="button"
            onClick={() => setMainTab('central')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
              mainTab === 'central'
                ? 'bg-white text-dark shadow-sm'
                : 'text-[#7E6F67] hover:text-dark'
            }`}
          >
            Central Suppliers
          </button>
          <button
            type="button"
            onClick={() => setMainTab('regional')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 relative cursor-pointer ${
              mainTab === 'regional'
                ? 'bg-white text-dark shadow-sm'
                : 'text-[#7E6F67] hover:text-dark'
            }`}
          >
            Regional Suppliers
            {pendingRegionalCount > 0 && (
              <span className="ml-2 px-2 py-0.5 text-xs font-semibold rounded-full bg-[#00A63E] text-white">
                {pendingRegionalCount}
              </span>
            )}
          </button>
        </div>

        {/* Add Supplier Button */}
        <HeaderButton
          title={'Add Supplier'}
          icon={<PlusIcon width={16} height={16} />}
          className={'bg-[#00C900] rounded-2xl px-4'}
          titleClass={'text-white font-normal text-sm leading-5'}
          hoverClass='hover:bg-green-600'
          onClick={() => handleAdd()}
        />
      </div>

      {/* ========================================================================= */}
      {/* CENTRAL SUPPLIERS VIEW                                                    */}
      {/* ========================================================================= */}
      {mainTab === 'central' && (
        <>
          {/* Header */}
          <div className='flex items-center justify-between px-1'>
            <Title title={'Suppliers'} des={'Manage central supplier database and relationships'} />
          </div>

          {/* Status Cards */}
          <div className='grid grid-cols-4 gap-4 mt-1'>
            {centralBadges.map((item, index) => (
              <div key={index} className='bg-white flex flex-col justify-between px-6 py-3 gap-2 w-full border-2 rounded-2xl border-gray-200'>
                <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
                <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
                  {item.title === "Total Purchases" ? `₹${item.value.toLocaleString()}` : item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Filter section */}
          <div className='flex gap-2 mt-2'>
            <div className='flex px-4 py-2 w-full border border-bordrColor rounded-xl bg-light items-center gap-2'>
              <SearchIcon />
              <input
                placeholder='Search suppliers by name, mobile, email...'
                className='font-inter font-normal text-dark text-sm placeholder:text-[#7E6F67] w-full outline-none bg-transparent'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="p-0.5 rounded-full hover:bg-gray-200 transition-colors shrink-0 cursor-pointer"
                  title="Clear search"
                >
                  <CrossIcon width={14} height={14} stroke={'#7E6F67'} />
                </button>
              )}
            </div>

            {/* Status Dropdown */}
            <div className="relative status-dropdown">
              <div
                className='flex items-center justify-between min-w-40 border border-bordrColor rounded-xl px-3 py-2 bg-white cursor-pointer hover:bg-gray-50 transition-colors'
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
              >
                <p className="text-sm text-dark">{statusFilter}</p>
                <ChevronDown width={16} height={16} stroke={'#251D18'} className={`transition-transform ${showStatusDropdown ? 'rotate-180' : ''}`} />
              </div>

              {showStatusDropdown && (
                <div className="absolute z-20 mt-1 w-full bg-white border border-bordrColor rounded-xl shadow-lg overflow-hidden">
                  {statusOptions.map((option) => (
                    <div
                      key={option}
                      className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 transition-colors ${statusFilter === option ? 'bg-green-50 text-green-600 font-medium' : 'text-dark'}`}
                      onClick={() => handleStatusChange(option)}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Reset Button */}
            <div
              onClick={handleResetFilters}
              className='flex items-center gap-2 border border-bordrColor rounded-xl px-3 py-2 bg-light cursor-pointer hover:bg-gray-50 transition-colors'
            >
              <CycleCountIcon />
              <h1 className='font-inter text-sm text-dark font-normal'>Reset</h1>
            </div>
          </div>

          {/* Central Data Table */}
          <div className='mt-2'>
            {loading ? (
              <Skeleton />
            ) : (
              <DataTable
                title="Suppliers List"
                data={suppliersData}
                columns={centralColumns}
                showPagination={true}
                currentPage={currentPage}
                totalPages={Math.ceil(totalResults / rowsPerPage) || 1}
                totalResults={totalResults}
                onPageChange={(p) => setCurrentPage(p)}
                emptyMessage="No central suppliers found"
                rowsPerPage={rowsPerPage}
                maxHeight="600px"
              />
            )}
          </div>
        </>
      )}

      {/* ========================================================================= */}
      {/* REGIONAL SUPPLIERS VIEW (CLIENT REQUIRED EXACT SECTION & SUBTITLE)        */}
      {/* ========================================================================= */}
      {mainTab === 'regional' && (
        <>
          {/* Header with Exact Client Required Subtitle */}
          <div className='flex items-center justify-between px-1'>
            <Title
              title={'Regional Suppliers'}
              des={'Here, you can find the list of suppliers added by the Store Admin and approved by the Super Admin.'}
            />
          </div>

          {/* Top 4 KPI Cards for Regional Suppliers */}
          <div className='grid grid-cols-4 gap-4 mt-1'>
            {regionalBadges.map((item, index) => (
              <div key={index} className='bg-white flex flex-col justify-between px-6 py-3 gap-2 w-full border-2 rounded-2xl border-gray-200'>
                <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
                <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
                  {item.title === "Total Regional Purchases" ? `₹${item.value.toLocaleString()}` : item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Standard Project Filter Component */}
          <div className="mt-2">
            <Filter
              tabs={regionalFilterTabs}
              defaultTab="all"
              onFilterChange={(filters) => {
                setRegionalActiveTab(filters.tab);
                setRegionalSearchTerm(filters.search || '');
                setRegionalCurrentPage(1);
              }}
              onSearch={(term) => {
                setRegionalSearchTerm(term);
                setRegionalCurrentPage(1);
              }}
              searchPlaceholder="Search regional suppliers by name, store, contact, city..."
            />
          </div>

          {/* Regional Suppliers Data Table */}
          <div className='mt-2'>
            <DataTable
              title="Regional Suppliers Directory"
              data={filteredRegionalSuppliers}
              columns={regionalColumns}
              showPagination={true}
              currentPage={regionalCurrentPage}
              totalPages={Math.ceil(filteredRegionalSuppliers.length / rowsPerPage) || 1}
              totalResults={filteredRegionalSuppliers.length}
              onPageChange={(p) => setRegionalCurrentPage(p)}
              emptyMessage="No regional suppliers found matching criteria"
              rowsPerPage={rowsPerPage}
              maxHeight="600px"
            />
          </div>
        </>
      )}

      {/* ========================================================================= */}
      {/* SUPER ADMIN APPROVAL / REVIEW MODAL                                       */}
      {/* ========================================================================= */}
      <Dialog
        isOpen={isReviewModalOpen}
        onClose={() => {
          setIsReviewModalOpen(false);
          setSelectedReviewSupplier(null);
          setIsRejecting(false);
        }}
        title="Review Regional Supplier Onboarding Request"
        size="lg"
      >
        {selectedReviewSupplier && (
          <div className="flex flex-col gap-4 text-dark font-inter">
            {/* Store Information Banner */}
            <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <StoreIcon width={18} height={18} stroke={'#008236'} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#101828]">
                    Initiated by: {selectedReviewSupplier.requested_by_admin || 'Central Hub Admin'}
                  </h4>
                  <p className="text-xs text-[#4A5565]">
                    Submitted on {selectedReviewSupplier.created_at || 'Recently'}
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FEF3C7] text-[#D97706] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Pending Verification
              </span>
            </div>

            {/* Supplier Details Grid */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex flex-col gap-1">
                <span className="text-xs text-[#6A7282]">Supplier Name</span>
                <span className="font-semibold text-[#101828] text-base">{selectedReviewSupplier.supp_name}</span>
                <span className="text-xs text-[#008236] font-medium">{selectedReviewSupplier.materialType} • {selectedReviewSupplier.category_name}</span>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex flex-col gap-1">
                <span className="text-xs text-[#6A7282]">Contact & Location</span>
                <span className="font-medium text-[#101828]">{selectedReviewSupplier.supp_mobile}</span>
                <span className="text-xs text-[#6A7282]">{selectedReviewSupplier.supp_email}</span>
                <span className="text-xs text-[#374151] mt-0.5">{selectedReviewSupplier.supp_city}, {selectedReviewSupplier.supp_state || ''} - {selectedReviewSupplier.supp_pin}</span>
              </div>
            </div>

            {/* Compliance & Banking Dossier */}
            <div className="border border-gray-200 rounded-xl p-3.5 bg-white">
              <h5 className="font-semibold text-xs text-[#4A5565] uppercase tracking-wider mb-2.5">
                Tax & Banking Compliance Verification
              </h5>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#6A7282]">GSTIN Number:</span>
                  <p className="font-mono font-medium text-sm text-[#101828] mt-0.5">{selectedReviewSupplier.supp_gst || 'Not Provided'}</p>
                </div>
                <div>
                  <span className="text-[#6A7282]">PAN Number:</span>
                  <p className="font-mono font-medium text-sm text-[#101828] mt-0.5">{selectedReviewSupplier.supp_pan || 'Not Provided'}</p>
                </div>
                <div>
                  <span className="text-[#6A7282]">Bank & Branch:</span>
                  <p className="font-medium text-[#101828] mt-0.5">{selectedReviewSupplier.supp_bank_name_branch || 'Not Provided'}</p>
                </div>
                <div>
                  <span className="text-[#6A7282]">Account & IFSC:</span>
                  <p className="font-medium text-[#101828] mt-0.5">
                    A/C: {selectedReviewSupplier.supp_bank_account_no || 'N/A'} • IFSC: {selectedReviewSupplier.supp_bank_ifsc || 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {/* Rejection input area if toggled */}
            {isRejecting && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex flex-col gap-2">
                <label className="text-xs font-semibold text-red-700">Reason for Rejection *</label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Explain why this regional supplier request is being rejected..."
                  className="w-full text-xs p-2.5 border border-red-300 rounded-lg bg-white outline-none focus:ring-1 focus:ring-red-500"
                  rows={2}
                />
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-200">
              <button
                type="button"
                onClick={() => {
                  setIsReviewModalOpen(false);
                  setSelectedReviewSupplier(null);
                  setIsRejecting(false);
                }}
                className="px-4 py-2 border border-gray-300 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Close
              </button>

              {!isRejecting ? (
                <button
                  type="button"
                  onClick={() => setIsRejecting(true)}
                  className="px-4 py-2 border border-red-300 bg-red-50 text-red-700 hover:bg-red-100 rounded-xl text-xs font-medium transition-colors cursor-pointer"
                >
                  Reject Request
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleRejectRegional(selectedReviewSupplier.id)}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-medium transition-colors cursor-pointer"
                >
                  Confirm Rejection
                </button>
              )}

              <button
                type="button"
                onClick={() => handleApproveRegional(selectedReviewSupplier.id)}
                className="px-5 py-2 bg-[#00A63E] hover:bg-green-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Approve Supplier
              </button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default Suppliers;

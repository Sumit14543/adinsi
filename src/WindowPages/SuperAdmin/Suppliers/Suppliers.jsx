import React, { useCallback, useEffect, useState, useRef, useMemo } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { PhoneIcon, LocationIcon, PlusIcon, SearchIcon, CycleCountIcon, CrossIcon, StoreIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Eye, ChevronDown, CheckCircle2, Clock, Check, X, ShieldAlert, MessageSquare, Building2, Store, Send, FileText, ExternalLink } from 'lucide-react';
import GST_Certificate from '../../../assets/images/gst-certificate.png';
import { useNavigate, useLocation } from 'react-router-dom';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import Filter from '../../../components/DeshBoardComponents/common/Filter';
import Cookies from 'js-cookie';
import { getAllSupplier } from '../../../lib/dummyData';
import { GetSuppliers, UpdateSupplierStatus } from '../../../lib/CS_Api';
import { getApiError } from '../../../lib/error';
import {
  getStoredRegionalSuppliers,
  updateRegionalSupplierApproval,
  toggleRegionalSupplierActive,
  addRegionalSupplierComment
} from './regionalSupplierData';
import { useAuth } from '../../../hooks/useAuth';

const Suppliers = ({
  embedded = false,
  defaultMainTab = 'central',
  hideCentralSuppliers = false,
  filterSource = null,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  let storedUserType = '';
  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    storedUserType = u?.user_type || u?.role || '';
  } catch (e) {}

  const rawRole = String(user?.user_type || user?.role || storedUserType || '').trim().toUpperCase();
  const isSuperAdmin = ['SA', 'SUPER_ADMIN'].includes(rawRole);
  const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER', 'CENTRAL_HUB'].includes(rawRole) ||
    (rawRole.includes('CENTRAL_HUB') && !rawRole.includes('INVENTORY')) ||
    rawRole === 'OM';
  const rowsPerPage = 10;

  // ==========================================
  // ==========================================
  // TOP MAIN TAB: 'central' | 'regional' | 'requests'
  // ==========================================
  const canAccessRequests = isSuperAdmin || isCentralHubAdmin;

  const [mainTab, setMainTab] = useState(() => {
    if (hideCentralSuppliers) return 'regional';
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('tab') || '').toLowerCase().trim();
      if (q === 'regional' || q === 'regional-suppliers' || q === 'regional_suppliers') return 'regional';
      if (canAccessRequests && (q === 'requests' || q === 'supplier-requests' || q === 'supplier_requests' || q === 'requested-suppliers' || q === 'requested_suppliers')) return 'requests';
      if (q === 'central' || q === 'central-suppliers') return 'central';

      if (!embedded) {
        const saved = sessionStorage.getItem('suppliers_main_tab');
        const allowedTabs = canAccessRequests ? ['central', 'regional', 'requests'] : ['central', 'regional'];
        if (saved && allowedTabs.includes(saved)) {
          return saved;
        }
      }
    } catch {}
    return defaultMainTab || (hideCentralSuppliers ? 'regional' : 'central');
  });

  // Effective tab to guarantee one tab is ALWAYS open by default and never blank
  const activeMainTab = useMemo(() => {
    if (hideCentralSuppliers) return 'regional';
    if (!canAccessRequests && mainTab === 'requests') {
      return 'central';
    }
    const allowed = ['central', 'regional'];
    if (canAccessRequests) allowed.push('requests');
    if (allowed.includes(mainTab)) {
      return mainTab;
    }
    return 'central';
  }, [mainTab, canAccessRequests, hideCentralSuppliers]);

  useEffect(() => {
    if (activeMainTab !== mainTab) {
      setMainTab(activeMainTab);
    }
  }, [activeMainTab, mainTab]);

  useEffect(() => {
    if (hideCentralSuppliers && defaultMainTab === 'central') {
      setMainTab('regional');
    } else if (defaultMainTab && embedded) {
      setMainTab(defaultMainTab);
    }
  }, [defaultMainTab, hideCentralSuppliers, embedded]);

  // Keep activeMainTab in sync with sessionStorage and URL search params when standalone
  useEffect(() => {
    if (embedded) return;
    try {
      sessionStorage.setItem('suppliers_main_tab', activeMainTab);
      const url = new URL(window.location.href);
      if (activeMainTab !== 'central') {
        url.searchParams.set('tab', activeMainTab);
      } else {
        url.searchParams.delete('tab');
      }
      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch (e) {}
  }, [activeMainTab, embedded]);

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
  const [regionalActiveTab, setRegionalActiveTab] = useState(() => {
    try {
      const saved = sessionStorage.getItem('regional_suppliers_subtab');
      if (saved && ['all', 'active', 'inactive'].includes(saved)) return saved;
    } catch {}
    return 'all';
  });

  useEffect(() => {
    try {
      sessionStorage.setItem('regional_suppliers_subtab', regionalActiveTab);
    } catch (e) {}
  }, [regionalActiveTab]);
  const [regionalSearchTerm, setRegionalSearchTerm] = useState('');
  const [regionalCurrentPage, setRegionalCurrentPage] = useState(1);

  // ==========================================
  // SUPPLIER REQUESTS STATE
  // ==========================================
  const [requestActiveTab, setRequestActiveTab] = useState(() => {
    try {
      const saved = sessionStorage.getItem('supplier_requests_subtab');
      if (saved && ['all', 'pending', 'rejected'].includes(saved)) return saved;
    } catch {}
    return 'all';
  });

  useEffect(() => {
    try {
      if (requestActiveTab === 'approved') {
        setRequestActiveTab('all');
      } else {
        sessionStorage.setItem('supplier_requests_subtab', requestActiveTab);
      }
    } catch (e) {}
  }, [requestActiveTab]);
  const [requestSearchTerm, setRequestSearchTerm] = useState('');
  const [requestCurrentPage, setRequestCurrentPage] = useState(1);
  const [selectedReviewSupplier, setSelectedReviewSupplier] = useState(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isRejecting, setIsRejecting] = useState(false);
  const [togglingRegionalId, setTogglingRegionalId] = useState(null);
  const [selectedCommentSupplier, setSelectedCommentSupplier] = useState(null);
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [newCommentText, setNewCommentText] = useState('');
  const [reviewCommentText, setReviewCommentText] = useState('');
  const [selectedRequestDetails, setSelectedRequestDetails] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);

  const handleViewSupplierDocument = (title, url, number, supplierName) => {
    setPreviewDoc({
      title: title || 'Supplier Document',
      url: url || null,
      number: number || 'N/A',
      supplierName: supplierName || selectedRequestDetails?.supp_name || selectedReviewSupplier?.supp_name || 'Supplier'
    });
  };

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
      const payload = response?.data || {};
      const list = Array.isArray(payload.data) ? payload.data : [];
      setSuppliersData(list);
      setTotalResults(payload.recordsFiltered ?? payload.recordsTotal ?? list.length);
    } catch (error) {
      console.error('Failed to fetch suppliers:', error);
      try {
        const fallback = await getAllSupplier({
          page,
          length: rowsPerPage,
          is_active: isActiveParam,
          search: term,
        });
        const fbPayload = fallback?.data || {};
        const fbList = Array.isArray(fbPayload.data) ? fbPayload.data : [];
        setSuppliersData(fbList);
        setTotalResults(fbPayload.recordsFiltered ?? fbPayload.recordsTotal ?? fbList.length);
      } catch (fallbackErr) {
        if (!silent) {
          setSuppliersData([]);
          setTotalResults(0);
        }
      }

      const token = Cookies.get("access-token") || localStorage.getItem("access-token");
      const isAuthOrMock = !token ||
        (typeof token === 'string' && (token.startsWith('mock_token_') || token.startsWith('mock_'))) ||
        error?.response?.data?.code === 'token_not_valid' ||
        error?.response?.status === 401;

      if (!isAuthOrMock && !silent) {
        toast.error(getApiError(error, 'Failed to load suppliers'));
      }
    } finally {
      if (!silent) setLoading(false);
      hasFetchedRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (activeMainTab === 'central') {
      fetchData(currentPage, statusFilter, debouncedSearch);
    }
  }, [fetchData, currentPage, statusFilter, debouncedSearch, activeMainTab]);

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
    const isFromCentralHub = location.pathname.includes('central-hub') || (embedded && filterSource && String(filterSource).toLowerCase().includes('hub'));
    const isFromStore = location.pathname.includes('store') || (embedded && filterSource && String(filterSource).toLowerCase().includes('store'));
    const originTab = isFromCentralHub ? 'central-hub' : isFromStore ? 'store' : '';

    const queryParams = new URLSearchParams();
    if (row.supp_slug) queryParams.set('slug', row.supp_slug);
    if (originTab) queryParams.set('from', originTab);
    const queryString = queryParams.toString() ? `?${queryParams.toString()}` : '';

    navigate(`/dashboard/suppliers-details${queryString}`, {
      state: {
        supplier_slug: row.supp_slug,
        supplier: row,
        fromTab: originTab,
        returnUrl: location.pathname + location.search
      }
    });
  };

  const handleStatusToggle = async (row) => {
    if (!isSuperAdmin) {
      toast.error('Only Super Admin can change central supplier status');
      return;
    }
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
      case "Total Requests":
        return "text-dark";
      case "Active Suppliers":
      case "Approved Suppliers":
      case "Approved Requests":
        return "text-[#00A63E]";
      case "Inactive Suppliers":
        return "text-[#4A5565]";
      case "Pending Approval":
        return "text-[#D97706]";
      case "Rejected Requests":
        return "text-[#DC2626]";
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
      minWidth: '240px',
      cellClassName: "text-sm pl-3 font-medium text-gray-900 min-w-0",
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
            <span className="font-inter font-medium text-sm text-dark leading-snug break-words" title={row.supp_name}>{row.supp_name || 'N/A'}</span>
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
              <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5 break-all'>
                {row.supp_email || 'N/A'}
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
          onClick={() => isSuperAdmin && handleStatusToggle(row)}
          disabled={!isSuperAdmin || togglingId === row.id}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            row.is_active ? 'bg-green' : 'bg-gray-300'
          } ${!isSuperAdmin || togglingId === row.id ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
          title={!isSuperAdmin ? 'Only Super Admin can change central supplier status' : row.is_active ? 'Active' : 'Inactive'}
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
  // REGIONAL SUPPLIERS (DIRECTORY / LIST)
  // Scoped to specific Store or Central Hub if filterSource is provided
  // ==========================================
  const scopedRegionalSuppliers = useMemo(() => {
    if (!filterSource || typeof filterSource !== 'string' || !filterSource.trim()) {
      return regionalSuppliers;
    }
    const cleanSource = filterSource.trim().toLowerCase();
    const keywords = cleanSource.split(/[\s,#/_-]+/).filter(w => w.length > 2);
    const matched = regionalSuppliers.filter(s => {
      const src = String(s.requested_by_source || '').toLowerCase();
      const city = String(s.supp_city || '').toLowerCase();
      return (
        src.includes(cleanSource) ||
        cleanSource.includes(src) ||
        keywords.some(kw => src.includes(kw) || (city && kw === city))
      );
    });
    if (matched.length > 0) return matched;
    const isHub = cleanSource.includes('hub');
    const roleFallback = regionalSuppliers.filter(s => 
      isHub ? s.requested_by_admin?.toLowerCase().includes('hub') : s.requested_by_admin?.toLowerCase().includes('store')
    );
    return roleFallback.length > 0 ? roleFallback : regionalSuppliers;
  }, [regionalSuppliers, filterSource]);

  const approvedRegionalSuppliers = useMemo(() => {
    return scopedRegionalSuppliers.filter(s => s.approval_status === 'Approved');
  }, [scopedRegionalSuppliers]);

  const activeRegionalCount = useMemo(() => {
    return approvedRegionalSuppliers.filter(s => s.is_active).length;
  }, [approvedRegionalSuppliers]);

  const inactiveRegionalCount = useMemo(() => {
    return approvedRegionalSuppliers.filter(s => !s.is_active).length;
  }, [approvedRegionalSuppliers]);

  const regionalBadges = useMemo(() => {
    const totalPurchases = approvedRegionalSuppliers.reduce((sum, s) => sum + (s.total_purchase || 0), 0);
    return [
      { title: "Total Regional Suppliers", value: approvedRegionalSuppliers.length },
      { title: "Active Suppliers", value: activeRegionalCount },
      { title: "Inactive Suppliers", value: inactiveRegionalCount },
      { title: "Total Regional Purchases", value: totalPurchases },
    ];
  }, [approvedRegionalSuppliers, activeRegionalCount, inactiveRegionalCount]);

  const regionalFilterTabs = useMemo(() => [
    { id: 'all', label: 'All Suppliers', count: approvedRegionalSuppliers.length },
    { id: 'active', label: 'Active', count: activeRegionalCount },
    { id: 'inactive', label: 'Inactive', count: inactiveRegionalCount },
  ], [approvedRegionalSuppliers, activeRegionalCount, inactiveRegionalCount]);

  const filteredRegionalSuppliers = useMemo(() => {
    let list = [...approvedRegionalSuppliers];

    if (regionalActiveTab === 'active') {
      list = list.filter(s => s.is_active);
    } else if (regionalActiveTab === 'inactive') {
      list = list.filter(s => !s.is_active);
    }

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
  }, [approvedRegionalSuppliers, regionalActiveTab, regionalSearchTerm]);

  // ==========================================
  // SUPPLIER REQUESTS (ONBOARDING & APPROVALS)
  // Shows requests submitted by Central Hub Admin & Store Admin
  // Only shows unapproved requests (Pending Approval & Rejected)
  // Approved requests automatically appear in Regional Suppliers tab
  // ==========================================
  const unapprovedRequests = useMemo(() => {
    return scopedRegionalSuppliers.filter(s => s.approval_status !== 'Approved');
  }, [scopedRegionalSuppliers]);

  const pendingRequestsCount = useMemo(() => {
    return unapprovedRequests.filter(s => s.approval_status === 'Pending Approval').length;
  }, [unapprovedRequests]);

  const rejectedRequestsCount = useMemo(() => {
    return unapprovedRequests.filter(s => s.approval_status === 'Rejected').length;
  }, [unapprovedRequests]);

  const requestBadges = useMemo(() => [
    { title: "Total Requests", value: unapprovedRequests.length },
    { title: "Pending Approval", value: pendingRequestsCount },
    { title: "Rejected Requests", value: rejectedRequestsCount },
  ], [unapprovedRequests.length, pendingRequestsCount, rejectedRequestsCount]);

  const requestFilterTabs = useMemo(() => [
    { id: 'all', label: 'All Requests', count: unapprovedRequests.length },
    { id: 'pending', label: 'Pending Approval', count: pendingRequestsCount },
    { id: 'rejected', label: 'Rejected', count: rejectedRequestsCount },
  ], [unapprovedRequests.length, pendingRequestsCount, rejectedRequestsCount]);

  const filteredRequestSuppliers = useMemo(() => {
    let list = [...unapprovedRequests];

    if (requestActiveTab === 'pending') {
      list = list.filter(s => s.approval_status === 'Pending Approval');
    } else if (requestActiveTab === 'rejected') {
      list = list.filter(s => s.approval_status === 'Rejected');
    }

    if (requestSearchTerm.trim()) {
      const q = requestSearchTerm.toLowerCase();
      list = list.filter(s =>
        s.supp_name?.toLowerCase().includes(q) ||
        s.supp_email?.toLowerCase().includes(q) ||
        s.supp_mobile?.includes(q) ||
        s.supp_city?.toLowerCase().includes(q) ||
        s.category_name?.toLowerCase().includes(q) ||
        s.requested_by_admin?.toLowerCase().includes(q) ||
        s.requested_by_source?.toLowerCase().includes(q)
      );
    }

    return list;
  }, [unapprovedRequests, requestActiveTab, requestSearchTerm]);

  // Handle Comment Modal
  const handleOpenCommentsModal = (supplier) => {
    setSelectedCommentSupplier(supplier);
    setNewCommentText('');
    setIsCommentModalOpen(true);
  };

  const handleAddCommentFromModal = () => {
    if (!newCommentText.trim()) {
      toast.error('Please enter a comment or note');
      return;
    }
    const updated = addRegionalSupplierComment(
      selectedCommentSupplier.id,
      newCommentText.trim(),
      'Super Admin',
      'Super Admin'
    );
    setRegionalSuppliers(updated);
    const fresh = updated.find(s => s.id === selectedCommentSupplier.id);
    if (fresh) setSelectedCommentSupplier(fresh);
    setNewCommentText('');
    toast.success('Comment added successfully!');
  };

  const handleAddReviewComment = () => {
    if (!reviewCommentText.trim()) {
      toast.error('Please enter a note or comment');
      return;
    }
    const updated = addRegionalSupplierComment(
      selectedReviewSupplier.id,
      reviewCommentText.trim(),
      'Super Admin',
      'Super Admin'
    );
    setRegionalSuppliers(updated);
    const fresh = updated.find(s => s.id === selectedReviewSupplier.id);
    if (fresh) setSelectedReviewSupplier(fresh);
    setReviewCommentText('');
    toast.success('Note added to request!');
  };

  // Handle Request Details Modal (View popup)
  const handleOpenRequestDetailsModal = (supplier) => {
    setSelectedRequestDetails(supplier);
    setIsDetailsModalOpen(true);
  };

  // Handle Regional Approval Actions
  const handleOpenReviewModal = (supplier) => {
    setSelectedReviewSupplier(supplier);
    setRejectionReason('');
    setIsRejecting(false);
    setReviewCommentText('');
    setIsReviewModalOpen(true);
  };

  const handleApproveRegional = (id) => {
    const updated = updateRegionalSupplierApproval(id, 'Approved');
    setRegionalSuppliers(updated);
    setIsReviewModalOpen(false);
    setSelectedReviewSupplier(null);
    setMainTab('regional');
    setRegionalActiveTab('all');
    setRegionalSearchTerm('');
    setRegionalCurrentPage(1);
    toast.success(`Supplier approved successfully! Moved to Regional Suppliers.`);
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

  // ==========================================
  // REGIONAL DIRECTORY COLUMNS (Approved suppliers list)
  // ==========================================
  const regionalDirectoryColumns = useMemo(() => {
    return [
      {
        id: 'supplier',
        header: 'SUPPLIER',
        accessor: 'supp_name',
        minWidth: '280px',
        cellClassName: "pl-3 min-w-0",
        headerClassName: "text-left pl-3",
        render: (row) => (
          <div className="flex items-center gap-3 py-1 min-w-0 w-full">
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-[#008236] font-semibold text-xs flex items-center justify-center shrink-0 border border-emerald-200">
              {row.supp_name?.substring(0, 2).toUpperCase() || 'RS'}
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <span className="font-inter font-medium text-sm text-dark leading-snug break-words" title={row.supp_name}>
                {row.supp_name}
              </span>
              <span className="font-inter text-xs text-[#7E6F67]">{row.category_name || 'Regional Supplier'}</span>
            </div>
          </div>
        )
      },
      {
        id: 'location',
        header: 'LOCATION',
        accessor: 'supp_city',
        minWidth: '150px',
        cellClassName: "min-w-0",
        headerClassName: "text-left",
        render: (row) => (
          <div className="flex items-start gap-1.5 min-w-0 overflow-hidden">
            <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-0.5 flex-shrink-0" />
            <div className="flex flex-col min-w-0 overflow-hidden">
              <span className="font-inter font-normal text-sm text-[#434241] truncate block">{row.supp_city || 'N/A'},</span>
              <span className="font-inter font-normal text-xs text-[#7E6F67] truncate block">{row.supp_pin || 'N/A'}</span>
            </div>
          </div>
        )
      },
      {
        id: 'contact',
        header: 'CONTACT',
        accessor: 'supp_mobile',
        minWidth: '220px',
        cellClassName: "min-w-0",
        headerClassName: "text-left",
        render: (row) => (
          <div className="flex gap-2 items-start py-1 min-w-0 overflow-hidden">
            <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-0.5 flex-shrink-0" />
            <div className="flex flex-col min-w-0 overflow-hidden">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${row.supp_mobile_verified ? 'bg-[#008236]' : 'bg-red-500'}`} />
                <span className="text-sm text-[#434241] font-normal truncate block">{row.supp_mobile || 'N/A'}</span>
              </div>
              <span className="text-xs text-[#7E6F67] truncate block mt-0.5 leading-tight">{row.supp_email || 'N/A'}</span>
            </div>
          </div>
        )
      },
      ...((!embedded && isSuperAdmin) ? [{
        id: 'requested_by',
        header: 'REQUESTED BY',
        accessor: 'requested_by_admin',
        minWidth: '160px',
        headerClassName: "text-left pl-3",
        cellClassName: "pl-3",
        render: (row) => {
          const isStoreAdmin = String(row.requested_by_admin || '').toLowerCase().includes('store');
          return (
            <div className="flex items-center py-1">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold w-fit border ${
                isStoreAdmin
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-purple-50 text-purple-700 border-purple-200'
              }`}>
                {isStoreAdmin ? (
                  <Store className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                )}
                {isStoreAdmin ? 'Store Admin' : 'Central Hub Admin'}
              </span>
            </div>
          );
        }
      }] : []),
      {
        id: 'total_purchase',
        header: 'TOTAL PURCHASES',
        accessor: 'total_purchase',
        minWidth: '140px',
        headerClassName: "text-left",
        render: (row) => (
          <span className="font-semibold text-sm text-dark font-inter">
            ₹{(row.total_purchase || 0).toLocaleString()}
          </span>
        )
      },
      ...(!embedded ? [{
        id: 'status',
        header: 'STATUS',
        accessor: 'is_active',
        minWidth: '80px',
        headerClassName: "flex justify-center",
        cellClassName: "flex justify-center items-center",
        render: (row) => {
          const canToggle = isSuperAdmin || isCentralHubAdmin;
          return (
            <button
              type="button"
              onClick={() => canToggle && handleToggleRegionalActive(row.id)}
              disabled={!canToggle || togglingRegionalId === row.id}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                row.is_active ? 'bg-green' : 'bg-gray-300'
              } ${!canToggle ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
              title={!canToggle ? 'Permission denied' : row.is_active ? 'Active' : 'Inactive'}
            >
              <span
                className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
                  row.is_active ? 'translate-x-[22px]' : 'translate-x-[3px]'
                }`}
              />
            </button>
          );
        }
      }] : []),
      {
        id: 'actions',
        header: 'Actions',
        accessor: 'actions',
        minWidth: '80px',
        headerClassName: "flex justify-center",
        cellClassName: "flex justify-center items-center",
        render: (row) => {
          const isFromCentralHub = location.pathname.includes('central-hub') || (embedded && filterSource && String(filterSource).toLowerCase().includes('hub'));
          return (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (isFromCentralHub) {
                    handleOpenRequestDetailsModal(row);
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
          );
        }
      }
    ];
  }, [isSuperAdmin, isCentralHubAdmin, togglingRegionalId, embedded, filterSource, location.pathname]);

  // ==========================================
  // REQUEST TABLE COLUMNS (Onboarding requests list)
  // ==========================================
  const requestTableColumns = useMemo(() => {
    const cols = [
      {
        id: 'supplier',
        header: 'SUPPLIER',
        accessor: 'supp_name',
        minWidth: '280px',
        cellClassName: "pl-3 min-w-0",
        headerClassName: "text-left pl-3",
        render: (row) => (
          <div className="flex items-center gap-3 py-1 min-w-0 w-full">
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-[#008236] font-semibold text-xs flex items-center justify-center shrink-0 border border-emerald-200">
              {row.supp_name?.substring(0, 2).toUpperCase() || 'RS'}
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <span className="font-inter font-medium text-sm text-dark leading-snug break-words" title={row.supp_name}>
                {row.supp_name}
              </span>
              <span className="font-inter text-xs text-[#7E6F67]">{row.category_name || 'Regional Supplier'}</span>
            </div>
          </div>
        )
      },
      {
        id: 'location',
        header: 'LOCATION',
        accessor: 'supp_city',
        minWidth: '150px',
        cellClassName: "min-w-0",
        headerClassName: "text-left",
        render: (row) => (
          <div className="flex items-start gap-1.5 min-w-0">
            <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-0.5 flex-shrink-0" />
            <div className="flex flex-col min-w-0">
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
        minWidth: '220px',
        cellClassName: "min-w-0",
        headerClassName: "text-left",
        render: (row) => (
          <div className="flex gap-2 items-start py-1 min-w-0">
            <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-0.5 flex-shrink-0" />
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${row.supp_mobile_verified ? 'bg-[#008236]' : 'bg-red-500'}`} />
                <span className="text-sm text-[#434241] font-normal">{row.supp_mobile || 'N/A'}</span>
              </div>
              <span className="text-xs text-[#7E6F67] break-all mt-0.5 leading-tight">{row.supp_email || 'N/A'}</span>
            </div>
          </div>
        )
      },
      ...((!embedded && isSuperAdmin) ? [{
        id: 'requested_by',
        header: 'REQUESTED BY',
        accessor: 'requested_by_admin',
        minWidth: '185px',
        headerClassName: "text-left pl-3",
        cellClassName: "pl-3 min-w-0",
        render: (row) => {
          const isStoreAdmin = String(row.requested_by_admin || '').toLowerCase().includes('store');
          const sourceName = row.requested_by_source || row.requested_by_store || (
            isStoreAdmin ? 'Koramangala Store #105' : 'Central Hub Pune'
          );
          return (
            <div className="flex flex-col items-start gap-1 py-1 min-w-0 overflow-hidden">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold w-fit border ${
                isStoreAdmin
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-purple-50 text-purple-700 border-purple-200'
              }`}>
                {isStoreAdmin ? (
                  <Store className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                )}
                {isStoreAdmin ? 'Store Admin' : 'Central Hub Admin'}
              </span>
              <span className="font-inter text-xs text-[#52525B] font-medium pl-0.5 truncate max-w-[185px] block" title={sourceName}>
                {sourceName}
              </span>
            </div>
          );
        }
      }] : []),
      {
        id: 'approval_status',
        header: 'APPROVAL STATUS',
        accessor: 'approval_status',
        minWidth: '160px',
        headerClassName: "text-center flex justify-center",
        cellClassName: "flex justify-center items-center min-w-0",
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
        id: 'actions',
        header: 'Actions',
        accessor: 'actions',
        minWidth: '110px',
        headerClassName: "flex justify-center",
        cellClassName: "flex justify-center items-center",
        render: (row) => (
          <div className="flex justify-center">
            {isSuperAdmin && row.approval_status === 'Pending Approval' ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenReviewModal(row);
                }}
                className="bg-[#00A63E] text-white flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl hover:bg-green-700 transition-colors text-xs font-semibold shadow-xs cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Review
              </button>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenRequestDetailsModal(row);
                }}
                className="text-dark border flex items-center gap-2 border-gray-200 px-4 py-1.5 rounded-xl hover:bg-gray-50 transition-colors text-sm cursor-pointer"
              >
                <Eye width={16} height={16} />
                View
              </button>
            )}
          </div>
        )
      }
    ];

    return cols;
  }, [isSuperAdmin, embedded]);

  const handleAdd = () => {
    navigate('/dashboard/suppliers-add-edit', {
      state: {
        defaultSupplierType: activeMainTab === 'regional' ? 'Regional Supplier' : 'Central Supplier'
      }
    });
  };

  return (
    <div className={`w-full ${embedded ? 'px-0 py-0 pb-6 bg-transparent' : 'h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'}`}>
      {/* Top Main Navigation Tabs */}
      {!embedded && (
      <div className="flex items-center justify-between">
        <div className="inline-flex gap-2 bg-[#E1E2E080] p-1.5 rounded-2xl">
          {!hideCentralSuppliers && (
          <button
            type="button"
            onClick={() => setMainTab('central')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
              activeMainTab === 'central'
                ? 'bg-white text-dark shadow-sm'
                : 'text-[#7E6F67] hover:text-dark'
            }`}
          >
            Central Suppliers
          </button>
          )}
          <button
            type="button"
            onClick={() => setMainTab('regional')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
              activeMainTab === 'regional'
                ? 'bg-white text-dark shadow-sm'
                : 'text-[#7E6F67] hover:text-dark'
            }`}
          >
            Regional Suppliers
          </button>
          {(isSuperAdmin || isCentralHubAdmin) && (
          <button
            type="button"
            onClick={() => setMainTab('requests')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 relative cursor-pointer ${
              activeMainTab === 'requests'
                ? 'bg-white text-dark shadow-sm'
                : 'text-[#7E6F67] hover:text-dark'
            }`}
          >
            {isCentralHubAdmin ? 'Requested Suppliers' : 'Supplier Requests'}
            {pendingRequestsCount > 0 && (
              <span className="ml-2 px-2 py-0.5 text-xs font-semibold rounded-full bg-[#00A63E] text-white">
                {pendingRequestsCount}
              </span>
            )}
          </button>
        )}
        </div>

        {/* Add / Request Supplier Button (Hidden specifically for Central Hub Admin on Central Suppliers tab and Requests tab) */}
        {!(isCentralHubAdmin && activeMainTab === 'central') && activeMainTab !== 'requests' && (
          <HeaderButton
            title={!isSuperAdmin ? 'Request Supplier' : 'Add Supplier'}
            icon={<PlusIcon width={16} height={16} />}
            className={'bg-[#00C900] rounded-2xl px-4'}
            titleClass={'text-white font-normal text-sm leading-5'}
            hoverClass='hover:bg-green-600'
            onClick={() => {
              if (!isSuperAdmin) {
                navigate('/dashboard/suppliers-add-edit', { state: { isRegionalRequest: true, requestedBy: 'Central Hub Admin' } });
              } else {
                handleAdd();
              }
            }}
          />
        )}
      </div>
      )}

      {/* ========================================================================= */}
      {/* CENTRAL SUPPLIERS VIEW                                                    */}
      {/* ========================================================================= */}
      {activeMainTab === 'central' && (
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
            <CustomDropdown
              value={statusFilter}
              onChange={handleStatusChange}
              options={statusOptions}
              className="min-w-40"
            />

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
      {/* REGIONAL SUPPLIERS DIRECTORY (VERIFIED & APPROVED REGIONAL SUPPLIERS ONLY) */}
      {/* ========================================================================= */}
      {activeMainTab === 'regional' && (
        <>
          {/* Header */}
          <div className='flex items-center justify-between px-1'>
            <Title
              title={'Regional Suppliers'}
              des={filterSource ? `Active and approved regional suppliers contracted for ${filterSource}.` : 'List of active and approved regional suppliers contracted with Central Hubs and Stores.'}
            />
          </div>

          {/* Top KPI Cards for Approved Regional Suppliers */}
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

          {/* Filter for Regional Directory */}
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
              searchPlaceholder="Search regional suppliers by name, contact, city..."
            />
          </div>

          {/* Regional Suppliers Directory Table */}
          <div className='mt-2'>
            <DataTable
              title="Regional Suppliers Directory"
              data={filteredRegionalSuppliers}
              columns={regionalDirectoryColumns}
              showPagination={true}
              currentPage={regionalCurrentPage}
              totalPages={Math.ceil(filteredRegionalSuppliers.length / rowsPerPage) || 1}
              totalResults={filteredRegionalSuppliers.length}
              onPageChange={(p) => setRegionalCurrentPage(p)}
              onRowClick={(row) => {
                const isFromCentralHub = location.pathname.includes('central-hub') || (embedded && filterSource && String(filterSource).toLowerCase().includes('hub'));
                if (isFromCentralHub) {
                  handleOpenRequestDetailsModal(row);
                }
              }}
              emptyMessage="No approved regional suppliers found matching criteria"
              rowsPerPage={rowsPerPage}
              maxHeight="600px"
            />
          </div>
        </>
      )}

      {/* ========================================================================= */}
      {/* SUPPLIER REQUESTS VIEW (ONBOARDING REQUESTS SUBMITTED FOR APPROVAL)         */}
      {/* ========================================================================= */}
      {(isSuperAdmin || isCentralHubAdmin) && activeMainTab === 'requests' && (
        <>
          {/* Header with Subtitle */}
          <div className='flex items-center justify-between px-1'>
            <Title
              title={isCentralHubAdmin ? 'Requested Suppliers' : 'Supplier Requests'}
              des={
                isCentralHubAdmin
                  ? 'Track and monitor supplier onboarding requests submitted for Super Admin review and approval.'
                  : 'Here, you can review and approve supplier onboarding requests submitted by Central Hub Admin and Store Admin.'
              }
            />
          </div>

          {/* Top KPI Cards for Supplier Requests */}
          <div className='grid grid-cols-3 gap-4 mt-1'>
            {requestBadges.map((item, index) => (
              <div key={index} className='bg-white flex flex-col justify-between px-6 py-3 gap-2 w-full border-2 rounded-2xl border-gray-200'>
                <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
                <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Filter for Requests */}
          <div className="mt-2">
            <Filter
              tabs={requestFilterTabs}
              defaultTab="all"
              onFilterChange={(filters) => {
                const targetTab = filters.tab === 'approved' ? 'all' : filters.tab;
                setRequestActiveTab(targetTab);
                setRequestSearchTerm(filters.search || '');
                setRequestCurrentPage(1);
              }}
              onSearch={(term) => {
                setRequestSearchTerm(term);
                setRequestCurrentPage(1);
              }}
              searchPlaceholder="Search requests by supplier name, store, hub, contact, city..."
            />
          </div>

          {/* Supplier Requests Data Table */}
          <div className='mt-2'>
            <DataTable
              title="Supplier Onboarding Requests"
              data={filteredRequestSuppliers}
              columns={requestTableColumns}
              showPagination={true}
              currentPage={requestCurrentPage}
              totalPages={Math.ceil(filteredRequestSuppliers.length / rowsPerPage) || 1}
              totalResults={filteredRequestSuppliers.length}
              onPageChange={(p) => setRequestCurrentPage(p)}
              onRowClick={(row) => handleOpenRequestDetailsModal(row)}
              emptyMessage="No supplier requests found matching criteria"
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
        {selectedReviewSupplier && (() => {
          const isHubReq = String(selectedReviewSupplier.requested_by_admin || '').toLowerCase().includes('hub') ||
            String(selectedReviewSupplier.requested_by_source || '').toLowerCase().includes('hub');
          const displayAdmin = isHubReq ? 'Central Hub Admin' : (selectedReviewSupplier.requested_by_admin || 'Store Admin');
          const displaySource = selectedReviewSupplier.requested_by_source || (isHubReq ? 'Bengaluru Central Hub' : 'Koramangala Store #105');

          return (
            <div className="flex flex-col gap-4 text-dark font-inter">
              {/* Store / Hub Information Banner */}
              <div className={`p-3.5 border rounded-xl flex items-center justify-between ${
                isHubReq ? 'bg-purple-50/70 border-purple-200' : 'bg-emerald-50/70 border-emerald-200'
              }`}>
                <div className="flex items-center gap-2.5">
                  <div className={`p-2 rounded-lg ${
                    isHubReq ? 'bg-purple-100 text-purple-700' : 'bg-emerald-100 text-[#008236]'
                  }`}>
                    {isHubReq ? (
                      <Building2 className="w-4 h-4 text-purple-700" />
                    ) : (
                      <Store className="w-4 h-4 text-[#008236]" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[#101828]">
                      Initiated by: {displayAdmin} ({displaySource})
                    </h4>
                    <p className="text-xs text-[#4A5565]">
                      Submitted on {selectedReviewSupplier.created_at || 'Recently'}
                    </p>
                  </div>
                </div>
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

            {/* Uploaded Verification Documents */}
            <div className="border border-gray-200 rounded-xl p-3.5 bg-white flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <h5 className="font-semibold text-xs text-[#4A5565] uppercase tracking-wider">
                  Uploaded Verification Documents
                </h5>
                <span className="text-[11px] text-gray-500">Submitted during onboarding request</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* GST Certificate */}
                <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200">
                      <FileText className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-gray-800 block truncate">GST Certificate</span>
                      <span className="text-[11px] font-mono text-gray-500 block truncate">{selectedReviewSupplier.supp_gst || 'GST Document'}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleViewSupplierDocument('GST Certificate', selectedReviewSupplier.supp_gst_document, selectedReviewSupplier.supp_gst, selectedReviewSupplier.supp_name)}
                    className="px-2.5 py-1 bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#008236] rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer border border-[#86efac]/40 shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                </div>

                {/* PAN Card */}
                <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200">
                      <FileText className="w-4 h-4 text-amber-600" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-gray-800 block truncate">PAN Card</span>
                      <span className="text-[11px] font-mono text-gray-500 block truncate">{selectedReviewSupplier.supp_pan || 'PAN Document'}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleViewSupplierDocument('PAN Card', selectedReviewSupplier.supp_pan_document, selectedReviewSupplier.supp_pan, selectedReviewSupplier.supp_name)}
                    className="px-2.5 py-1 bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#008236] rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer border border-[#86efac]/40 shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                </div>

                {/* Aadhaar / ID Proof */}
                <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 border border-purple-200">
                      <FileText className="w-4 h-4 text-purple-600" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-gray-800 block truncate">Aadhaar / ID Proof</span>
                      <span className="text-[11px] font-mono text-gray-500 block truncate">
                        {selectedReviewSupplier.supp_aadhaar ? `•••• •••• ${selectedReviewSupplier.supp_aadhaar.slice(-4)}` : 'ID Proof'}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleViewSupplierDocument('Aadhaar / ID Proof', selectedReviewSupplier.supp_aadhaar_document, selectedReviewSupplier.supp_aadhaar, selectedReviewSupplier.supp_name)}
                    className="px-2.5 py-1 bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#008236] rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer border border-[#86efac]/40 shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                </div>

                {/* Company Registration Certificate */}
                <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
                      <FileText className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-gray-800 block truncate">Company Registration</span>
                      <span className="text-[11px] font-mono text-gray-500 block truncate">{selectedReviewSupplier.supp_company_reg || 'Registration Certificate'}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleViewSupplierDocument('Company Registration Certificate', selectedReviewSupplier.supp_company_reg_document, selectedReviewSupplier.supp_company_reg, selectedReviewSupplier.supp_name)}
                    className="px-2.5 py-1 bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#008236] rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer border border-[#86efac]/40 shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Comments & Request Notes */}
            <div className="border border-gray-200 rounded-xl p-3.5 bg-gray-50/70 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <h5 className="font-semibold text-xs text-[#4A5565] uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-gray-600" />
                  Comments & Request Notes ({selectedReviewSupplier.comments?.length || 0})
                </h5>
              </div>

              {/* Comment list */}
              <div className="flex flex-col gap-2 max-h-[160px] overflow-y-auto">
                {Array.isArray(selectedReviewSupplier.comments) && selectedReviewSupplier.comments.length > 0 ? (
                  selectedReviewSupplier.comments.map((comm) => (
                    <div key={comm.id} className="p-2.5 bg-white border border-gray-200 rounded-lg text-xs">
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className={`font-semibold ${
                          String(comm.role || '').toLowerCase().includes('super')
                            ? 'text-emerald-700'
                            : String(comm.role || '').toLowerCase().includes('hub')
                            ? 'text-purple-700'
                            : 'text-blue-700'
                        }`}>
                          {comm.author} ({comm.role})
                        </span>
                        <span className="text-gray-400">{comm.date}</span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{comm.text}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-400 italic">No notes or comments added yet.</p>
                )}
              </div>

              {/* Add comment inside review modal */}
              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={reviewCommentText}
                  onChange={(e) => setReviewCommentText(e.target.value)}
                  placeholder="Add a review note or comment..."
                  className="w-full text-xs p-2 border border-gray-300 rounded-lg bg-white outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddReviewComment();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddReviewComment}
                  className="px-3 py-1.5 bg-gray-800 hover:bg-black text-white rounded-lg text-xs font-medium shrink-0 cursor-pointer flex items-center gap-1 transition-colors"
                >
                  <Send className="w-3 h-3" />
                  Add Note
                </button>
              </div>
            </div>

            {/* Rejection input area if toggled */}
            {isRejecting && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex flex-col gap-2">
                <label className="text-xs font-semibold text-red-700">Reason for Rejection *</label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Explain why this supplier request is being rejected..."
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

              {isSuperAdmin && (
                <>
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
                </>
              )}
            </div>
          </div>
        );
      })()}
      </Dialog>

      {/* ========================================================================= */}
      {/* DEDICATED COMMENTS MODAL                                                  */}
      {/* ========================================================================= */}
      <Dialog
        isOpen={isCommentModalOpen}
        onClose={() => {
          setIsCommentModalOpen(false);
          setSelectedCommentSupplier(null);
        }}
        title={`Supplier Request Comments: ${selectedCommentSupplier?.supp_name || ''}`}
        size="md"
      >
        {selectedCommentSupplier && (() => {
          const isHubReq = isCentralHubAdmin ||
            String(selectedCommentSupplier.requested_by_admin || '').toLowerCase().includes('hub') ||
            String(selectedCommentSupplier.requested_by_source || '').toLowerCase().includes('hub');
          const displayAdmin = isCentralHubAdmin
            ? 'Central Hub Admin'
            : (isHubReq ? 'Central Hub Admin' : (selectedCommentSupplier.requested_by_admin || 'Store Admin'));
          const displaySource = isCentralHubAdmin
            ? (user?.hub_name || user?.central_hub || (selectedCommentSupplier.requested_by_source?.toLowerCase().includes('hub') ? selectedCommentSupplier.requested_by_source : 'Bengaluru Central Hub'))
            : (selectedCommentSupplier.requested_by_source || (isHubReq ? 'Bengaluru Central Hub' : 'Koramangala Store #105'));

          return (
            <div className="flex flex-col gap-4 text-dark font-inter">
              {/* Request Info Bar */}
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    isHubReq
                      ? 'bg-purple-50 text-purple-700 border border-purple-200'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  }`}>
                    {isHubReq ? (
                      <Building2 className="w-3 h-3" />
                    ) : (
                      <Store className="w-3 h-3" />
                    )}
                    {displayAdmin}
                  </span>
                  <span className="text-xs text-gray-500 font-normal">
                    {displaySource}
                  </span>
                </div>
                <span className="text-xs text-gray-400">
                  {selectedCommentSupplier.created_at || 'Recent'}
                </span>
              </div>

            {/* Comments Stream */}
            <div className="flex flex-col gap-2.5 max-h-[300px] overflow-y-auto pr-1">
              {Array.isArray(selectedCommentSupplier.comments) && selectedCommentSupplier.comments.length > 0 ? (
                selectedCommentSupplier.comments.map((comm) => (
                  <div key={comm.id} className="p-3 bg-white border border-gray-200 rounded-xl shadow-xs flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          String(comm.role || '').toLowerCase().includes('super')
                            ? 'bg-emerald-100 text-emerald-800'
                            : String(comm.role || '').toLowerCase().includes('hub')
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {comm.author || comm.role || 'Admin'}
                        </span>
                      </div>
                      <span className="text-[11px] text-gray-400">{comm.date}</span>
                    </div>
                    <p className="text-xs text-gray-800 leading-relaxed mt-0.5">{comm.text}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-gray-400 text-xs">
                  No comments added yet for this supplier request. Be the first to add a note!
                </div>
              )}
            </div>

            {/* Add Comment Input */}
            <div className="flex flex-col gap-2 pt-2 border-t border-gray-200">
              <label className="text-xs font-semibold text-gray-700">Add a Comment / Note</label>
              <div className="flex gap-2">
                <textarea
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  placeholder="Type your comment or note regarding this supplier request..."
                  rows={2}
                  className="w-full text-xs p-2.5 border border-gray-300 rounded-xl outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 resize-none"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCommentModalOpen(false);
                    setSelectedCommentSupplier(null);
                  }}
                  className="px-3 py-1.5 border border-gray-200 rounded-xl text-xs font-medium text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleAddCommentFromModal}
                  className="px-4 py-1.5 bg-[#00A63E] hover:bg-green-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Post Comment
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </Dialog>

      {/* ========================================================================= */}
      {/* SUPPLIER REQUEST DETAILS MODAL (VIEW POPUP)                                */}
      {/* ========================================================================= */}
      <Dialog
        isOpen={isDetailsModalOpen}
        onClose={() => {
          setIsDetailsModalOpen(false);
          setSelectedRequestDetails(null);
        }}
        title="Supplier Request Details"
        size="lg"
      >
        {selectedRequestDetails && (() => {
          const isFromCentralHub = location.pathname.includes('central-hub') || (embedded && filterSource && String(filterSource).toLowerCase().includes('hub'));
          const isHubReq = isCentralHubAdmin ||
            isFromCentralHub ||
            String(selectedRequestDetails.requested_by_admin || '').toLowerCase().includes('hub') ||
            String(selectedRequestDetails.requested_by_source || '').toLowerCase().includes('hub');

          const displayAdmin = isCentralHubAdmin
            ? 'Central Hub Admin'
            : (selectedRequestDetails.requested_by_admin || (isFromCentralHub ? 'Central Hub Admin' : 'Store Admin'));

          let displaySource = selectedRequestDetails.requested_by_source || '';
          if (isCentralHubAdmin) {
            displaySource = user?.hub_name || user?.central_hub || (displaySource.toLowerCase().includes('hub') ? displaySource : (filterSource || 'Bengaluru Central Hub'));
          } else if (filterSource && String(filterSource).toLowerCase().includes('hub')) {
            displaySource = displaySource || filterSource;
          } else if (isHubReq) {
            displaySource = displaySource.toLowerCase().includes('hub') ? displaySource : (filterSource || 'Bengaluru Central Hub');
          } else if (!displaySource) {
            displaySource = filterSource || 'Koramangala Store #105';
          }

          return (
            <div className="flex flex-col gap-4 text-dark font-inter">
              {/* Header Status Banner */}
              <div className={`p-3.5 border rounded-xl flex items-center justify-between ${
                isHubReq ? 'bg-purple-50/70 border-purple-200' : 'bg-emerald-50/70 border-emerald-200'
              }`}>
                <div className="flex items-center gap-2.5">
                  <div className={`p-2 rounded-lg ${
                    isHubReq ? 'bg-purple-100 text-purple-700' : 'bg-emerald-100 text-[#008236]'
                  }`}>
                    {isHubReq ? (
                      <Building2 className="w-4 h-4 text-purple-700" />
                    ) : (
                      <Store className="w-4 h-4 text-[#008236]" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[#101828]">
                      Requested by: {displayAdmin} ({displaySource})
                    </h4>
                    <p className="text-xs text-[#4A5565]">
                      Submitted on {selectedRequestDetails.created_at || 'Recently'}
                    </p>
                  </div>
                </div>
                <div>
                  {selectedRequestDetails.approval_status === 'Approved' ? (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#DCFCE7] text-[#008236]">
                      Approved
                    </span>
                  ) : selectedRequestDetails.approval_status === 'Pending Approval' ? (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FEF3C7] text-[#D97706]">
                      Pending Approval
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                      Rejected
                    </span>
                  )}
                </div>
              </div>

              {/* Supplier Details Grid */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex flex-col gap-1">
                  <span className="text-xs text-[#6A7282]">Supplier Name</span>
                  <span className="font-semibold text-[#101828] text-base">{selectedRequestDetails.supp_name}</span>
                  <span className="text-xs text-[#008236] font-medium">{selectedRequestDetails.materialType || 'Regional'} • {selectedRequestDetails.category_name}</span>
                </div>

                <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex flex-col gap-1">
                  <span className="text-xs text-[#6A7282]">Contact & Location</span>
                  <span className="font-medium text-[#101828]">{selectedRequestDetails.supp_mobile}</span>
                  <span className="text-xs text-[#6A7282]">{selectedRequestDetails.supp_email}</span>
                  <span className="text-xs text-[#374151] mt-0.5">{selectedRequestDetails.supp_city}, {selectedRequestDetails.supp_state || ''} - {selectedRequestDetails.supp_pin}</span>
                </div>
              </div>

              {/* Compliance & Banking */}
              <div className="border border-gray-200 rounded-xl p-3.5 bg-white">
                <h5 className="font-semibold text-xs text-[#4A5565] uppercase tracking-wider mb-2.5">
                  Tax & Banking Information
                </h5>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[#6A7282]">GSTIN Number:</span>
                    <p className="font-mono font-medium text-sm text-[#101828] mt-0.5">{selectedRequestDetails.supp_gst || 'Not Provided'}</p>
                  </div>
                  <div>
                    <span className="text-[#6A7282]">PAN Number:</span>
                    <p className="font-mono font-medium text-sm text-[#101828] mt-0.5">{selectedRequestDetails.supp_pan || 'Not Provided'}</p>
                  </div>
                  <div>
                    <span className="text-[#6A7282]">Bank & Branch:</span>
                    <p className="font-medium text-[#101828] mt-0.5">{selectedRequestDetails.supp_bank_name_branch || 'Not Provided'}</p>
                  </div>
                  <div>
                    <span className="text-[#6A7282]">Account & IFSC:</span>
                    <p className="font-medium text-[#101828] mt-0.5">
                      A/C: {selectedRequestDetails.supp_bank_account_no || 'N/A'} • IFSC: {selectedRequestDetails.supp_bank_ifsc || 'N/A'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Uploaded Verification Documents */}
              <div className="border border-gray-200 rounded-xl p-3.5 bg-white flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <h5 className="font-semibold text-xs text-[#4A5565] uppercase tracking-wider">
                    Uploaded Verification Documents
                  </h5>
                  <span className="text-[11px] text-gray-500">Submitted during onboarding request</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* GST Certificate */}
                  <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200">
                        <FileText className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-gray-800 block truncate">GST Certificate</span>
                        <span className="text-[11px] font-mono text-gray-500 block truncate">{selectedRequestDetails.supp_gst || 'GST Document'}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleViewSupplierDocument('GST Certificate', selectedRequestDetails.supp_gst_document, selectedRequestDetails.supp_gst, selectedRequestDetails.supp_name)}
                      className="px-2.5 py-1 bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#008236] rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer border border-[#86efac]/40 shrink-0"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                  </div>

                  {/* PAN Card */}
                  <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200">
                        <FileText className="w-4 h-4 text-amber-600" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-gray-800 block truncate">PAN Card</span>
                        <span className="text-[11px] font-mono text-gray-500 block truncate">{selectedRequestDetails.supp_pan || 'PAN Document'}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleViewSupplierDocument('PAN Card', selectedRequestDetails.supp_pan_document, selectedRequestDetails.supp_pan, selectedRequestDetails.supp_name)}
                      className="px-2.5 py-1 bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#008236] rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer border border-[#86efac]/40 shrink-0"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                  </div>

                  {/* Aadhaar / ID Proof */}
                  <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 border border-purple-200">
                        <FileText className="w-4 h-4 text-purple-600" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-gray-800 block truncate">Aadhaar / ID Proof</span>
                        <span className="text-[11px] font-mono text-gray-500 block truncate">
                          {selectedRequestDetails.supp_aadhaar ? `•••• •••• ${selectedRequestDetails.supp_aadhaar.slice(-4)}` : 'ID Proof'}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleViewSupplierDocument('Aadhaar / ID Proof', selectedRequestDetails.supp_aadhaar_document, selectedRequestDetails.supp_aadhaar, selectedRequestDetails.supp_name)}
                      className="px-2.5 py-1 bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#008236] rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer border border-[#86efac]/40 shrink-0"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                  </div>

                  {/* Company Registration Certificate */}
                  <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
                        <FileText className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-gray-800 block truncate">Company Registration</span>
                        <span className="text-[11px] font-mono text-gray-500 block truncate">{selectedRequestDetails.supp_company_reg || 'Registration Certificate'}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleViewSupplierDocument('Company Registration Certificate', selectedRequestDetails.supp_company_reg_document, selectedRequestDetails.supp_company_reg, selectedRequestDetails.supp_name)}
                      className="px-2.5 py-1 bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#008236] rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer border border-[#86efac]/40 shrink-0"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Rejection remark if any */}
              {selectedRequestDetails.approval_status === 'Rejected' && selectedRequestDetails.rejection_reason && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800">
                  <span className="font-semibold">Rejection Reason: </span>
                  {selectedRequestDetails.rejection_reason}
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsDetailsModalOpen(false);
                    setSelectedRequestDetails(null);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          );
        })()}
      </Dialog>

      {/* ========================================================================= */}
      {/* SUPPLIER DOCUMENT PREVIEW MODAL                                          */}
      {/* ========================================================================= */}
      <Dialog
        isOpen={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc?.title || 'Document Preview'}
        size="lg"
      >
        {previewDoc && (
          <div className="font-inter text-dark">
            {previewDoc.title.includes('GST') ? (
              <div className="w-full flex flex-col items-center justify-center bg-white rounded-xl overflow-hidden border border-gray-200 p-2">
                <img
                  src={GST_Certificate}
                  alt="GST Certificate"
                  className="w-full h-auto max-h-[580px] object-contain rounded-lg"
                />
              </div>
            ) : previewDoc.title.includes('Company Registration') || previewDoc.title.includes('Registration') ? (
              <div className="w-full bg-[#fdfdfc] border-2 border-[#1e3a5f] rounded-xl p-6 sm:p-8 font-serif text-[#1e293b] shadow-xs select-none relative overflow-hidden">
                {/* Header */}
                <div className="text-center pb-4 border-b-2 border-double border-[#1e3a5f]/40">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-50 border border-amber-300 mb-1.5">
                    <Building2 className="w-6 h-6 text-[#1e3a5f]" />
                  </div>
                  <h3 className="text-xs uppercase tracking-widest font-bold text-gray-600">भारत सरकार / Government of India</h3>
                  <h2 className="text-sm uppercase tracking-wider font-extrabold text-[#1e3a5f] mt-0.5">Ministry of Corporate Affairs</h2>
                  <p className="text-[11px] text-gray-500 font-sans mt-0.5">Central Registration Centre • Registrar of Companies</p>
                </div>

                {/* Title */}
                <div className="text-center my-4">
                  <div className="inline-block px-3 py-0.5 bg-[#1e3a5f]/5 border border-[#1e3a5f]/20 rounded text-[10px] font-sans font-semibold text-[#1e3a5f] mb-1.5 uppercase tracking-wider">
                    Form INC-11
                  </div>
                  <h1 className="text-lg sm:text-xl font-bold text-[#1e3a5f] tracking-wide uppercase">Certificate of Incorporation</h1>
                  <p className="text-[10px] text-gray-500 font-sans italic mt-0.5 max-w-md mx-auto">
                    [Pursuant to sub-section (2) of section 7 of the Companies Act, 2013 and rule 18 the Companies (Incorporation) Rules, 2014]
                  </p>
                </div>

                {/* Body */}
                <div className="text-xs sm:text-sm font-sans leading-relaxed text-gray-800 space-y-3 my-5 text-justify">
                  <p>
                    I hereby certify that <span className="font-bold text-[#1e3a5f] underline decoration-dotted">{previewDoc.supplierName || 'THE COMPANY'}</span> is incorporated on this day under the Companies Act, 2013 (18 of 2013) and that the company is limited by shares.
                  </p>
                  <p>
                    The Corporate Identity Number (CIN) of the company is{' '}
                    <span className="font-mono font-bold text-gray-900 bg-gray-100 px-2 py-0.5 rounded border border-gray-300">
                      {previewDoc.number && previewDoc.number !== 'N/A' ? previewDoc.number : 'U74999MH2021PTC358921'}
                    </span>.
                  </p>
                  <p className="text-[11px] text-gray-500 italic">
                    Given under my hand at Mumbai / New Delhi under the seal of the Registrar of Companies.
                  </p>
                </div>

                {/* Seal & Signature */}
                <div className="pt-4 border-t border-dashed border-gray-300 flex items-center justify-between text-[11px] font-sans text-gray-600">
                  <div>
                    <p className="font-semibold text-gray-800">Registrar of Companies</p>
                    <p className="text-gray-500">Ministry of Corporate Affairs</p>
                    <p className="text-[10px] text-emerald-700 font-medium mt-0.5">✓ Digitally Signed Document</p>
                  </div>
                  <div className="w-16 h-16 rounded-full border-2 border-double border-[#1e3a5f]/40 flex flex-col items-center justify-center p-1 text-[8px] text-center uppercase tracking-tighter text-[#1e3a5f]/80">
                    <span className="font-bold leading-tight">SEAL OF ROC</span>
                    <span className="text-[7px]">GOVT OF INDIA</span>
                  </div>
                </div>
              </div>
            ) : previewDoc.title.includes('PAN') ? (
              <div className="w-full max-w-lg mx-auto bg-gradient-to-br from-[#cbe4f9] via-[#e2f1fd] to-[#b7dbf7] border-2 border-[#1e40af]/30 rounded-2xl p-5 sm:p-6 shadow-sm text-gray-800 font-sans select-none relative overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-[#1e40af]/20 pb-2.5">
                  <div>
                    <p className="text-[10px] font-bold text-[#1e40af] uppercase tracking-wider">आयकर विभाग</p>
                    <p className="text-xs font-black text-[#1e40af] uppercase tracking-wide">INCOME TAX DEPARTMENT</p>
                  </div>
                  <div className="text-center">
                    <div className="w-7 h-7 mx-auto rounded-full bg-[#1e40af]/10 flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-[#1e40af]" />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-[#1e40af] uppercase tracking-wider">भारत सरकार</p>
                    <p className="text-xs font-black text-[#1e40af] uppercase tracking-wide">GOVT. OF INDIA</p>
                  </div>
                </div>

                {/* Card Details */}
                <div className="grid grid-cols-3 gap-3 my-4 items-center">
                  <div className="col-span-2 space-y-2">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-gray-500 font-semibold block">Permanent Account Number (PAN)</span>
                      <span className="font-mono text-base sm:text-lg font-black tracking-widest text-[#1e3a8a] bg-white/70 px-2 py-0.5 rounded border border-[#93c5fd]">
                        {previewDoc.number && previewDoc.number !== 'N/A' ? previewDoc.number : 'AABCS9821M'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-gray-500 font-semibold block">Name / Entity</span>
                      <span className="text-xs sm:text-sm font-bold text-gray-900 block truncate">
                        {previewDoc.supplierName || 'BALAJI ENTERPRISES'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-gray-500 font-semibold block">Date of Incorporation</span>
                      <span className="text-xs font-semibold text-gray-700">14/06/2019</span>
                    </div>
                  </div>

                  {/* Photo / QR Placeholder */}
                  <div className="flex flex-col items-center justify-center gap-1">
                    <div className="w-20 h-24 bg-white/90 border border-[#93c5fd] rounded-lg shadow-2xs flex flex-col items-center justify-center text-gray-400 p-1">
                      <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center text-gray-500">
                        <Store className="w-6 h-6" />
                      </div>
                      <span className="text-[8px] font-mono text-gray-500 mt-1">AUTHORIZED</span>
                    </div>
                    <span className="text-[8px] text-gray-500 uppercase tracking-wider">Signature / Seal</span>
                  </div>
                </div>

                {/* Bottom strip */}
                <div className="pt-2 border-t border-[#1e40af]/20 flex items-center justify-between text-[9px] text-[#1e40af]/80">
                  <span className="font-mono tracking-widest">ITD-GOV-IND</span>
                  <span className="font-semibold text-emerald-800">✓ Valid PAN Record</span>
                </div>
              </div>
            ) : previewDoc.title.includes('Aadhaar') || previewDoc.title.includes('ID') ? (
              <div className="w-full max-w-lg mx-auto bg-white border-2 border-red-200 rounded-2xl shadow-sm overflow-hidden select-none font-sans">
                {/* Tricolor Bar */}
                <div className="h-2 bg-gradient-to-r from-orange-500 via-white to-green-600" />

                <div className="p-5 sm:p-6 bg-gradient-to-b from-orange-50/20 via-white to-green-50/20">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-gray-200 pb-2.5">
                    <div className="text-left">
                      <p className="text-[10px] font-bold text-gray-700">भारत सरकार</p>
                      <p className="text-xs font-black text-gray-900">Government of India</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center border border-red-200">
                      <div className="w-4 h-4 rounded-full bg-red-600" />
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-gray-700">भारतीय विशिष्ट पहचान प्राधिकरण</p>
                      <p className="text-[10px] font-black text-gray-900">UIDAI</p>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="grid grid-cols-3 gap-3 my-4 items-center">
                    <div className="w-20 h-24 bg-gray-100 border border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-400 p-1">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <span className="text-[8px] text-gray-500 mt-1">SIGNATORY</span>
                    </div>

                    <div className="col-span-2 space-y-1.5 pl-2">
                      <div>
                        <span className="text-[10px] text-gray-500 block">Name:</span>
                        <span className="text-xs sm:text-sm font-bold text-gray-900 block truncate">
                          Authorized Signatory - {previewDoc.supplierName}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-500 block">Year of Birth:</span>
                        <span className="text-xs font-semibold text-gray-800">1985</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-500 block">Gender:</span>
                        <span className="text-xs font-semibold text-gray-800">Male / Female</span>
                      </div>
                    </div>
                  </div>

                  {/* Aadhaar Number */}
                  <div className="text-center py-2.5 bg-gray-50 rounded-xl border border-gray-200 my-2">
                    <span className="font-mono text-base sm:text-lg font-bold text-red-600 tracking-widest">
                      {previewDoc.number && previewDoc.number !== 'N/A' && previewDoc.number.length >= 12
                        ? `${previewDoc.number.slice(0, 4)} ${previewDoc.number.slice(4, 8)} ${previewDoc.number.slice(8, 12)}`
                        : '•••• •••• 8921'}
                    </span>
                  </div>

                  <div className="h-1 bg-gradient-to-r from-orange-500 via-white to-green-600 rounded my-2" />
                  <p className="text-center text-[10px] font-semibold text-gray-600">
                    मेरा <span className="text-orange-600">आधार</span>, मेरी पहचान
                  </p>
                </div>
              </div>
            ) : previewDoc.url && (previewDoc.url.endsWith('.png') || previewDoc.url.endsWith('.jpg') || previewDoc.url.endsWith('.jpeg')) ? (
              <img
                src={previewDoc.url}
                alt={previewDoc.title}
                className="w-full max-h-[550px] object-contain rounded-xl shadow-xs mx-auto"
              />
            ) : (
              <div className="w-full bg-white border border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-center">
                <FileText className="w-16 h-16 text-gray-400 mb-2" />
                <h4 className="font-bold text-gray-800">{previewDoc.title}</h4>
                <p className="text-xs text-gray-500 font-mono mt-1">Ref: {previewDoc.number}</p>
              </div>
            )}
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default Suppliers;

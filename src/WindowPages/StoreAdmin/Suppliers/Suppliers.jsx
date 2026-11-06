import React, { useState, useEffect, useMemo } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import Filter from '../../../components/DeshBoardComponents/common/Filter';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { PhoneIcon, LocationIcon, PlusIcon, StoreIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Eye, Clock, CheckCircle2, X, MessageSquare, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { toast } from 'sonner';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import {
  getStoredRegionalSuppliers,
  addRegionalSupplierComment
} from '../../SuperAdmin/Suppliers/regionalSupplierData';
import { useAuth } from '../../../hooks/useAuth';

const Suppliers = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const currentStoreName = user?.store_name || user?.store || 'Koramangala Store #105';
  const rowsPerPage = 10;

  // Nested Section Tab: 'regional' | 'requests'
  const [activeSection, setActiveSection] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const tab = (params.get('tab') || '').toLowerCase().trim();
      if (tab === 'requests' || tab === 'supplier-requests' || tab === 'supplier_requests') return 'requests';
      const saved = sessionStorage.getItem('storeadmin_suppliers_section');
      if (saved && ['regional', 'requests'].includes(saved)) return saved;
    } catch {}
    return 'regional';
  });

  // Sync active section to URL & sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem('storeadmin_suppliers_section', activeSection);
      const url = new URL(window.location.href);
      if (activeSection === 'requests') {
        url.searchParams.set('tab', 'requests');
      } else {
        url.searchParams.delete('tab');
      }
      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch (e) {}
  }, [activeSection]);

  // Master Regional Suppliers state loaded from regionalSupplierData
  const [allRegionalSuppliers, setAllRegionalSuppliers] = useState(() => getStoredRegionalSuppliers());

  useEffect(() => {
    const handleSync = () => {
      setAllRegionalSuppliers(getStoredRegionalSuppliers());
    };
    window.addEventListener('storage', handleSync);
    window.addEventListener('focus', handleSync);
    return () => {
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('focus', handleSync);
    };
  }, []);

  // Filter regional suppliers associated with Store Admin
  const storeScopedSuppliers = useMemo(() => {
    const list = allRegionalSuppliers.filter(s => {
      const reqAdmin = String(s.requested_by_admin || '').toLowerCase();
      const isStoreAdmin = reqAdmin.includes('store');
      const matchesStoreName =
        s.requested_by_source === currentStoreName ||
        s.requested_by_store === currentStoreName;

      return isStoreAdmin || matchesStoreName;
    });

    return list.length > 0 ? list : allRegionalSuppliers.filter(s => s.requested_by_admin === 'Store Admin');
  }, [allRegionalSuppliers, currentStoreName]);

  // =========================================================================
  // SECTION 1: REGIONAL SUPPLIERS (Approved Directory)
  // =========================================================================
  const approvedSuppliers = useMemo(() => {
    return storeScopedSuppliers.filter(s => s.approval_status === 'Approved');
  }, [storeScopedSuppliers]);

  const [regionalSubTab, setRegionalSubTab] = useState('all');
  const [regionalSearch, setRegionalSearch] = useState('');
  const [regionalPage, setRegionalPage] = useState(1);

  const activeRegionalCount = useMemo(() => approvedSuppliers.filter(s => s.is_active).length, [approvedSuppliers]);
  const inactiveRegionalCount = useMemo(() => approvedSuppliers.filter(s => !s.is_active).length, [approvedSuppliers]);

  const regionalBadges = useMemo(() => {
    const totalPurchases = approvedSuppliers.reduce((sum, s) => sum + (s.total_purchase || 0), 0);
    const totalOrders = approvedSuppliers.reduce((sum, s) => sum + (s.supp_orders || 0), 0);
    return [
      { title: 'Total Regional Suppliers', value: approvedSuppliers.length },
      { title: 'Active Suppliers', value: activeRegionalCount },
      { title: 'Inactive Suppliers', value: inactiveRegionalCount },
      { title: 'Total Orders', value: totalOrders },
      { title: 'Total Purchases', value: totalPurchases },
    ];
  }, [approvedSuppliers, activeRegionalCount, inactiveRegionalCount]);

  const regionalFilterTabs = useMemo(() => [
    { id: 'all', label: 'All Suppliers', count: approvedSuppliers.length },
    { id: 'active', label: 'Active', count: activeRegionalCount },
    { id: 'inactive', label: 'Inactive', count: inactiveRegionalCount },
  ], [approvedSuppliers.length, activeRegionalCount, inactiveRegionalCount]);

  const filteredApprovedSuppliers = useMemo(() => {
    let list = [...approvedSuppliers];
    if (regionalSubTab === 'active') list = list.filter(s => s.is_active);
    if (regionalSubTab === 'inactive') list = list.filter(s => !s.is_active);

    if (regionalSearch.trim()) {
      const q = regionalSearch.toLowerCase().trim();
      list = list.filter(s =>
        s.supp_name?.toLowerCase().includes(q) ||
        s.supp_email?.toLowerCase().includes(q) ||
        s.supp_mobile?.includes(q) ||
        s.supp_city?.toLowerCase().includes(q) ||
        s.category_name?.toLowerCase().includes(q)
      );
    }
    return list;
  }, [approvedSuppliers, regionalSubTab, regionalSearch]);

  const regionalColumns = useMemo(() => [
    {
      id: 'supplier',
      header: 'SUPPLIER',
      accessor: 'supp_name',
      minWidth: '220px',
      cellClassName: 'pl-3',
      headerClassName: 'text-left pl-3',
      render: (row) => (
        <div className="flex items-center gap-3 py-1">
          <div className="w-9 h-9 rounded-full bg-emerald-100 text-[#008236] font-semibold text-xs flex items-center justify-center shrink-0 border border-emerald-200">
            {row.supp_name?.substring(0, 2).toUpperCase() || 'RS'}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-inter font-medium text-sm text-dark leading-5 truncate" title={row.supp_name}>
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
      headerClassName: 'text-left',
      render: (row) => (
        <div className="flex items-start gap-1.5">
          <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-0.5 flex-shrink-0" />
          <div className="flex flex-col">
            <span className="font-inter font-normal text-sm text-[#434241]">{row.supp_city || 'N/A'},</span>
            <span className="font-inter font-normal text-xs text-[#7E6F67]">{row.supp_state ? `${row.supp_state} - ` : ''}{row.supp_pin || ''}</span>
          </div>
        </div>
      )
    },
    {
      id: 'contact',
      header: 'CONTACT',
      accessor: 'supp_mobile',
      minWidth: '230px',
      headerClassName: 'text-left',
      render: (row) => (
        <div className="flex gap-2 items-start py-1">
          <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-0.5 flex-shrink-0" />
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${row.supp_mobile_verified ? 'bg-[#008236]' : 'bg-red-500'}`} />
              <span className="text-sm text-[#434241] font-normal">{row.supp_mobile || 'N/A'}</span>
            </div>
            <span className="text-xs text-[#7E6F67] break-all mt-0.5 leading-tight">{row.supp_email || 'N/A'}</span>
          </div>
        </div>
      )
    },
    {
      id: 'store',
      header: 'STORE',
      accessor: 'requested_by_source',
      minWidth: '160px',
      headerClassName: 'text-left',
      render: (row) => (
        <div className="flex items-center gap-1.5 text-xs text-[#374151]">
          <StoreIcon width={14} height={14} stroke={'#00A63E'} />
          <span className="font-medium truncate">{row.requested_by_source || currentStoreName}</span>
        </div>
      )
    },
    {
      id: 'total_orders',
      header: 'ORDERS',
      accessor: 'supp_orders',
      minWidth: '90px',
      headerClassName: 'text-center flex justify-center',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <span className="font-medium text-sm text-dark font-inter">{row.supp_orders || 0}</span>
      )
    },
    {
      id: 'total_purchase',
      header: 'TOTAL PURCHASES',
      accessor: 'total_purchase',
      minWidth: '140px',
      headerClassName: 'text-left',
      render: (row) => (
        <span className="font-semibold text-sm text-dark font-inter">
          ₹{(row.total_purchase || 0).toLocaleString()}
        </span>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'is_active',
      minWidth: '100px',
      headerClassName: 'flex justify-center',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block ${row.is_active ? 'bg-green-100 text-[#00A63E]' : 'bg-gray-100 text-gray-600'}`}>
          {row.is_active ? 'Active' : 'Inactive'}
        </span>
      )
    },
    {
      id: 'actions',
      header: 'ACTION',
      accessor: 'actions',
      minWidth: '90px',
      headerClassName: 'flex justify-center',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => navigate('/dashboard/suppliers-details', { state: { supplier: row, isRegional: true } })}
            className="text-dark border flex items-center gap-1.5 border-gray-200 px-3.5 py-1.5 rounded-xl hover:bg-gray-50 transition-colors text-xs font-medium cursor-pointer"
          >
            <Eye width={14} height={14} />
            View
          </button>
        </div>
      )
    }
  ], [navigate, currentStoreName]);

  // =========================================================================
  // SECTION 2: SUPPLIER REQUESTS (Submitted by Store for Approval)
  // =========================================================================
  const [requestSubTab, setRequestSubTab] = useState('all');
  const [requestSearch, setRequestSearch] = useState('');
  const [requestPage, setRequestPage] = useState(1);
  const [selectedRequestDetails, setSelectedRequestDetails] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedCommentSupplier, setSelectedCommentSupplier] = useState(null);
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [newCommentText, setNewCommentText] = useState('');

  const pendingRequestsCount = useMemo(() => storeScopedSuppliers.filter(s => s.approval_status === 'Pending Approval').length, [storeScopedSuppliers]);
  const approvedRequestsCount = useMemo(() => storeScopedSuppliers.filter(s => s.approval_status === 'Approved').length, [storeScopedSuppliers]);
  const rejectedRequestsCount = useMemo(() => storeScopedSuppliers.filter(s => s.approval_status === 'Rejected').length, [storeScopedSuppliers]);

  const requestBadges = useMemo(() => [
    { title: 'Total Requests', value: storeScopedSuppliers.length },
    { title: 'Pending Approval', value: pendingRequestsCount },
    { title: 'Approved Requests', value: approvedRequestsCount },
    { title: 'Rejected Requests', value: rejectedRequestsCount },
  ], [storeScopedSuppliers.length, pendingRequestsCount, approvedRequestsCount, rejectedRequestsCount]);

  const requestFilterTabs = useMemo(() => [
    { id: 'all', label: 'All Requests', count: storeScopedSuppliers.length },
    { id: 'pending', label: 'Pending Approval', count: pendingRequestsCount },
    { id: 'approved', label: 'Approved', count: approvedRequestsCount },
    { id: 'rejected', label: 'Rejected', count: rejectedRequestsCount },
  ], [storeScopedSuppliers.length, pendingRequestsCount, approvedRequestsCount, rejectedRequestsCount]);

  const filteredRequests = useMemo(() => {
    let list = [...storeScopedSuppliers];
    if (requestSubTab === 'pending') list = list.filter(s => s.approval_status === 'Pending Approval');
    if (requestSubTab === 'approved') list = list.filter(s => s.approval_status === 'Approved');
    if (requestSubTab === 'rejected') list = list.filter(s => s.approval_status === 'Rejected');

    if (requestSearch.trim()) {
      const q = requestSearch.toLowerCase().trim();
      list = list.filter(s =>
        s.supp_name?.toLowerCase().includes(q) ||
        s.supp_email?.toLowerCase().includes(q) ||
        s.supp_mobile?.includes(q) ||
        s.supp_city?.toLowerCase().includes(q) ||
        s.category_name?.toLowerCase().includes(q)
      );
    }
    return list;
  }, [storeScopedSuppliers, requestSubTab, requestSearch]);

  const handleOpenCommentsModal = (supplier) => {
    setSelectedCommentSupplier(supplier);
    setNewCommentText('');
    setIsCommentModalOpen(true);
  };

  const handleAddCommentFromModal = () => {
    if (!newCommentText.trim()) {
      toast.error('Please enter a note or message');
      return;
    }
    const updated = addRegionalSupplierComment(
      selectedCommentSupplier.id,
      newCommentText.trim(),
      'Store Admin',
      'Store Admin'
    );
    setAllRegionalSuppliers(updated);
    const fresh = updated.find(s => s.id === selectedCommentSupplier.id);
    if (fresh) setSelectedCommentSupplier(fresh);
    setNewCommentText('');
    toast.success('Note added successfully!');
  };

  const requestColumns = useMemo(() => [
    {
      id: 'supplier',
      header: 'SUPPLIER',
      accessor: 'supp_name',
      minWidth: '220px',
      cellClassName: 'pl-3',
      headerClassName: 'text-left pl-3',
      render: (row) => (
        <div className="flex items-center gap-3 py-1">
          <div className="w-9 h-9 rounded-full bg-emerald-100 text-[#008236] font-semibold text-xs flex items-center justify-center shrink-0 border border-emerald-200">
            {row.supp_name?.substring(0, 2).toUpperCase() || 'RS'}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-inter font-medium text-sm text-dark leading-5 truncate" title={row.supp_name}>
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
      headerClassName: 'text-left',
      render: (row) => (
        <div className="flex items-start gap-1.5">
          <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-0.5 flex-shrink-0" />
          <div className="flex flex-col">
            <span className="font-inter font-normal text-sm text-[#434241]">{row.supp_city || 'N/A'},</span>
            <span className="font-inter font-normal text-xs text-[#7E6F67]">{row.supp_state ? `${row.supp_state} - ` : ''}{row.supp_pin || ''}</span>
          </div>
        </div>
      )
    },
    {
      id: 'contact',
      header: 'CONTACT',
      accessor: 'supp_mobile',
      minWidth: '230px',
      headerClassName: 'text-left',
      render: (row) => (
        <div className="flex gap-2 items-start py-1">
          <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-0.5 flex-shrink-0" />
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${row.supp_mobile_verified ? 'bg-[#008236]' : 'bg-red-500'}`} />
              <span className="text-sm text-[#434241] font-normal">{row.supp_mobile || 'N/A'}</span>
            </div>
            <span className="text-xs text-[#7E6F67] break-all mt-0.5 leading-tight">{row.supp_email || 'N/A'}</span>
          </div>
        </div>
      )
    },
    {
      id: 'created_at',
      header: 'SUBMITTED ON',
      accessor: 'created_at',
      minWidth: '130px',
      headerClassName: 'text-left',
      render: (row) => (
        <span className="text-sm text-[#4A5565] font-inter">{row.created_at || 'Recently'}</span>
      )
    },
    {
      id: 'approval_status',
      header: 'APPROVAL STATUS',
      accessor: 'approval_status',
      minWidth: '160px',
      headerClassName: 'text-center flex justify-center',
      cellClassName: 'flex justify-center items-center',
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
      id: 'notes',
      header: 'NOTES',
      accessor: 'comments',
      minWidth: '100px',
      headerClassName: 'text-center flex justify-center',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleOpenCommentsModal(row)}
          className="relative p-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-[#4A5565] hover:text-green-600 transition cursor-pointer"
          title="View / Add Request Notes"
        >
          <MessageSquare className="w-4 h-4" />
          {Array.isArray(row.comments) && row.comments.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#00A63E] text-white text-[10px] font-bold flex items-center justify-center">
              {row.comments.length}
            </span>
          )}
        </button>
      )
    },
    {
      id: 'actions',
      header: 'ACTION',
      accessor: 'actions',
      minWidth: '100px',
      headerClassName: 'flex justify-center',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              setSelectedRequestDetails(row);
              setIsDetailsModalOpen(true);
            }}
            className="text-dark border flex items-center gap-1.5 border-gray-200 px-3.5 py-1.5 rounded-xl hover:bg-gray-50 transition-colors text-xs font-medium cursor-pointer"
          >
            <Eye width={14} height={14} />
            Details
          </button>
        </div>
      )
    }
  ], []);

  const getvalueColor = (title) => {
    switch (title) {
      case 'Total Regional Suppliers':
      case 'Total Requests':
        return 'text-dark';
      case 'Active Suppliers':
      case 'Approved Requests':
        return 'text-[#00A63E]';
      case 'Inactive Suppliers':
        return 'text-[#4A5565]';
      case 'Pending Approval':
        return 'text-[#D97706]';
      case 'Rejected Requests':
        return 'text-[#E7000B]';
      case 'Total Orders':
        return 'text-[#155DFC]';
      case 'Total Purchases':
        return 'text-[#9810FA]';
      default:
        return 'text-dark';
    }
  };

  const handleOpenAdd = () => {
    navigate('/dashboard/suppliers-add-edit');
  };

  return (
    <div className="w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100">
      {/* Header with Supplier Request Button */}
      <div className="flex items-center justify-between px-1">
        <Title
          title="Regional Suppliers"
          des="Manage regional suppliers associated with the store and track onboarding requests submitted for approval."
        />
        <HeaderButton
          title="Supplier Request"
          icon={<PlusIcon width={16} height={16} />}
          className="bg-[#00C900] rounded-2xl px-4"
          titleClass="text-white font-normal text-sm leading-5"
          hoverClass="hover:bg-green-600"
          onClick={handleOpenAdd}
        />
      </div>

      {/* Nested Navigation Tabs Switcher */}
      <div className="flex items-center gap-2 p-1.5 bg-gray-200/80 rounded-2xl w-fit">
        <button
          type="button"
          onClick={() => setActiveSection('regional')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
            activeSection === 'regional'
              ? 'bg-white text-dark shadow-sm'
              : 'text-[#7E6F67] hover:text-dark'
          }`}
        >
          Regional Suppliers
        </button>
        <button
          type="button"
          onClick={() => setActiveSection('requests')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 relative cursor-pointer ${
            activeSection === 'requests'
              ? 'bg-white text-dark shadow-sm'
              : 'text-[#7E6F67] hover:text-dark'
          }`}
        >
          Supplier Requests
          {pendingRequestsCount > 0 && (
            <span className="ml-2 px-2 py-0.5 text-xs font-semibold rounded-full bg-[#00A63E] text-white">
              {pendingRequestsCount}
            </span>
          )}
        </button>
      </div>

      {/* ========================================================================= */}
      {/* NESTED SECTION 1: REGIONAL SUPPLIERS (Store Associated Approved Suppliers) */}
      {/* ========================================================================= */}
      {activeSection === 'regional' && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 py-1 w-full">
            {regionalBadges.map((item, index) => (
              <div key={index} className="bg-white flex flex-col justify-between px-6 py-3 gap-2 w-full border-2 rounded-2xl border-gray-200">
                <h1 className="font-normal text-[#4A5565] text-sm leading-5">{item.title}</h1>
                <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
                  {item.title === 'Total Purchases' ? `₹${item.value.toLocaleString()}` : item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Filter Bar */}
          <Filter
            tabs={regionalFilterTabs}
            defaultTab="all"
            onFilterChange={(f) => {
              setRegionalSubTab(f.tab);
              setRegionalSearch(f.search || '');
              setRegionalPage(1);
            }}
            onSearch={(term) => {
              setRegionalSearch(term);
              setRegionalPage(1);
            }}
            showSearch={true}
            searchPlaceholder="Search regional suppliers by name, contact, city, category..."
            searchValue={regionalSearch}
            onClearSearch={() => {
              setRegionalSearch('');
              setRegionalPage(1);
            }}
          />

          {/* Table */}
          <div className="mt-1">
            <DataTable
              title="Regional Suppliers List"
              data={filteredApprovedSuppliers}
              columns={regionalColumns}
              showPagination={true}
              currentPage={regionalPage}
              totalPages={Math.ceil(filteredApprovedSuppliers.length / rowsPerPage) || 1}
              totalResults={filteredApprovedSuppliers.length}
              onPageChange={(p) => setRegionalPage(p)}
              emptyMessage="No regional suppliers associated with this store found"
              rowsPerPage={rowsPerPage}
              maxHeight="520px"
            />
          </div>
        </>
      )}

      {/* ========================================================================= */}
      {/* NESTED SECTION 2: SUPPLIER REQUESTS (Submitted for Super Admin Approval)  */}
      {/* ========================================================================= */}
      {activeSection === 'requests' && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-1 w-full">
            {requestBadges.map((item, index) => (
              <div key={index} className="bg-white flex flex-col justify-between px-6 py-3 gap-2 w-full border-2 rounded-2xl border-gray-200">
                <h1 className="font-normal text-[#4A5565] text-sm leading-5">{item.title}</h1>
                <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Filter Bar */}
          <Filter
            tabs={requestFilterTabs}
            defaultTab="all"
            onFilterChange={(f) => {
              setRequestSubTab(f.tab);
              setRequestSearch(f.search || '');
              setRequestPage(1);
            }}
            onSearch={(term) => {
              setRequestSearch(term);
              setRequestPage(1);
            }}
            showSearch={true}
            searchPlaceholder="Search requests by supplier name, contact, city..."
            searchValue={requestSearch}
            onClearSearch={() => {
              setRequestSearch('');
              setRequestPage(1);
            }}
          />

          {/* Table */}
          <div className="mt-1">
            <DataTable
              title="Supplier Onboarding Requests"
              data={filteredRequests}
              columns={requestColumns}
              showPagination={true}
              currentPage={requestPage}
              totalPages={Math.ceil(filteredRequests.length / rowsPerPage) || 1}
              totalResults={filteredRequests.length}
              onPageChange={(p) => setRequestPage(p)}
              emptyMessage="No supplier requests found matching criteria"
              rowsPerPage={rowsPerPage}
              maxHeight="520px"
            />
          </div>
        </>
      )}

      {/* ========================================================================= */}
      {/* REQUEST DETAILS MODAL                                                     */}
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
        {selectedRequestDetails && (
          <div className="flex flex-col gap-4 text-dark font-inter">
            {/* Header Status Banner */}
            <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-emerald-100 text-[#008236]">
                  <StoreIcon width={16} height={16} stroke={'#008236'} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#101828]">
                    Requested by: Store Admin ({selectedRequestDetails.requested_by_source || currentStoreName})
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
        )}
      </Dialog>

      {/* ========================================================================= */}
      {/* COMMENTS / NOTES MODAL                                                    */}
      {/* ========================================================================= */}
      <Dialog
        isOpen={isCommentModalOpen}
        onClose={() => {
          setIsCommentModalOpen(false);
          setSelectedCommentSupplier(null);
        }}
        title={`Supplier Request Notes: ${selectedCommentSupplier?.supp_name || ''}`}
        size="md"
      >
        {selectedCommentSupplier && (
          <div className="flex flex-col gap-4 text-dark font-inter">
            <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between text-xs">
              <span className="font-semibold text-gray-700">
                {selectedCommentSupplier.requested_by_source || currentStoreName}
              </span>
              <span className="text-gray-400">{selectedCommentSupplier.created_at || 'Recent'}</span>
            </div>

            {/* Comments Stream */}
            <div className="flex flex-col gap-2.5 max-h-[260px] overflow-y-auto pr-1">
              {Array.isArray(selectedCommentSupplier.comments) && selectedCommentSupplier.comments.length > 0 ? (
                selectedCommentSupplier.comments.map((comm) => (
                  <div key={comm.id} className="p-3 bg-white border border-gray-200 rounded-xl shadow-xs flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        String(comm.role || '').toLowerCase().includes('super')
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {comm.author || comm.role || 'Admin'}
                      </span>
                      <span className="text-[11px] text-gray-400">{comm.date}</span>
                    </div>
                    <p className="text-xs text-gray-800 leading-relaxed mt-0.5">{comm.text}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-gray-400 text-xs">
                  No notes or comments added yet.
                </div>
              )}
            </div>

            {/* Add Note Input */}
            <div className="flex flex-col gap-2 pt-2 border-t border-gray-200">
              <label className="text-xs font-semibold text-gray-700">Add Note / Request Message</label>
              <textarea
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder="Type note or comment for this supplier request..."
                rows={2}
                className="w-full text-xs p-2.5 border border-gray-300 rounded-xl outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 resize-none"
              />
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
                  Post Note
                </button>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default Suppliers;

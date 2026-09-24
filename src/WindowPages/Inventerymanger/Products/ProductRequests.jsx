import React, { useState, useMemo } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { SearchIcon, PlusIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Check, X, Filter, FileText, CheckCircle2, XCircle, Clock } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { toast } from 'sonner';

const ProductRequests = () => {
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Dialog State
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  // Initial Requests Mock Data including Product, Category & Subcategory requests
  const [requests, setRequests] = useState([
    {
      id: 'REQ-1001',
      type: 'Product',
      name: 'Organic Hass Avocado (500g)',
      category: 'Fresh Produce',
      subcategory: 'Fruits',
      requestedBy: 'Noida Cloud Store',
      applicantName: 'Rahul Sharma (Store Manager)',
      applicantEmail: 'noida.store@adinsi.com',
      applicantPhone: '+91 98765 43210',
      storeCode: 'ADN32SQ0X0337',
      date: '23 Sep 2026',
      status: 'PENDING',
      description: 'High demand from customers for organic Hass avocados in fresh produce segment.',
      suggestedPrice: '₹180',
      reason: 'Missing from current catalog'
    },
    {
      id: 'REQ-1002',
      type: 'Category',
      name: 'Exotic Drinks & Smoothies',
      category: 'Beverages',
      subcategory: 'N/A',
      requestedBy: 'New Cloud Store Name',
      applicantName: 'Ankit Verma (Category Lead)',
      applicantEmail: 'cloud.store@adinsi.com',
      applicantPhone: '+91 98123 45678',
      storeCode: 'ADN30ON9X8283',
      date: '22 Sep 2026',
      status: 'PENDING',
      description: 'New category required to organize cold-pressed juices & organic smoothies.',
      suggestedPrice: 'N/A',
      reason: 'Expansion of beverage section'
    },
    {
      id: 'REQ-1003',
      type: 'Subcategory',
      name: 'Greek Yogurt & Dips',
      category: 'Dairy & Eggs',
      subcategory: 'Yogurt',
      requestedBy: 'Pune Cloud Store',
      applicantName: 'Suresh Patil (Procurement Lead)',
      applicantEmail: 'pune.store@adinsi.com',
      applicantPhone: '+91 97654 32109',
      storeCode: 'ADN02RZ4N6447',
      date: '21 Sep 2026',
      status: 'PENDING',
      description: 'Subcategory needed for high-protein Greek yogurt brands.',
      suggestedPrice: 'N/A',
      reason: 'Customer demand for specialized dairy'
    },
    {
      id: 'REQ-1004',
      type: 'Product',
      name: 'Almond Milk Unsweetened (1L)',
      category: 'Dairy & Eggs',
      subcategory: 'Milk Substitutes',
      requestedBy: 'Adinsi Store HSR Layout',
      applicantName: 'Priya Nair (Store Executive)',
      applicantEmail: 'hsr.store@adinsi.com',
      applicantPhone: '+91 99887 76655',
      storeCode: 'ADN15HSR4921',
      date: '20 Sep 2026',
      status: 'APPROVED',
      approvedBy: 'Inventory Master Admin',
      approvedDate: '21 Sep 2026',
      approvalNotes: 'Approved and added to master catalog (SKU #ALM-MILK-1L).',
      description: 'Lactose-free alternative product request.',
      suggestedPrice: '₹240',
      reason: 'Catalog gap'
    },
    {
      id: 'REQ-1005',
      type: 'Product',
      name: 'Gluten-Free Oats 1kg',
      category: 'Breakfast Foods',
      subcategory: 'Cereals & Oats',
      requestedBy: 'Adinsi Store Whitefield',
      applicantName: 'Deepak Kumar (Category Manager)',
      applicantEmail: 'whitefield.store@adinsi.com',
      applicantPhone: '+91 91234 56789',
      storeCode: 'ADN11WHI3049',
      date: '19 Sep 2026',
      status: 'REJECTED',
      rejectedBy: 'Super Admin',
      rejectedDate: '19 Sep 2026',
      description: 'Organic rolled oats requirement.',
      suggestedPrice: '₹320',
      reason: 'Duplicate request',
      rejectionReason: 'Similar item (Item ID #PRD-882) is already available in master inventory catalog.'
    },
    {
      id: 'REQ-1006',
      type: 'Category',
      name: 'Vegan Frozen Snacks',
      category: 'Frozen Foods',
      subcategory: 'N/A',
      requestedBy: 'Adinsi Store Indiranagar',
      applicantName: 'Neha Gupta (Store Manager)',
      applicantEmail: 'indiranagar.store@adinsi.com',
      applicantPhone: '+91 98765 11223',
      storeCode: 'ADN22IND8432',
      date: '18 Sep 2026',
      status: 'PENDING',
      description: 'Category for plant-based frozen patties and nuggets.',
      suggestedPrice: 'N/A',
      reason: 'New category line'
    },
    {
      id: 'REQ-1007',
      type: 'Subcategory',
      name: 'Sparkling Mineral Water',
      category: 'Beverages',
      subcategory: 'Water',
      requestedBy: 'Adinsi Store Koramangala',
      applicantName: 'Vikas Reddy (Supply Chain Exec)',
      applicantEmail: 'koramangala.store@adinsi.com',
      applicantPhone: '+91 99445 56677',
      storeCode: 'ADN08KOR9210',
      date: '17 Sep 2026',
      status: 'APPROVED',
      approvedBy: 'Inventory Master Admin',
      approvedDate: '18 Sep 2026',
      approvalNotes: 'Subcategory approved and added under Beverages.',
      description: 'Subcategory for imported & domestic sparkling water.',
      suggestedPrice: 'N/A',
      reason: 'Organization under Beverages'
    }
  ]);

  // Handle Approve
  const handleApprove = (reqItem) => {
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    setRequests(prev =>
      prev.map(r =>
        r.id === reqItem.id
          ? {
              ...r,
              status: 'APPROVED',
              approvedBy: 'Inventory Master Admin',
              approvedDate: today,
              approvalNotes: `Request "${reqItem.name}" approved and added to catalog.`
            }
          : r
      )
    );
    toast.success(`${reqItem.type} Request "${reqItem.name}" approved successfully!`);
  };

  // Open Reject Modal
  const handleOpenReject = (reqItem) => {
    setSelectedRequest(reqItem);
    setRejectionReason('');
    setRejectModalOpen(true);
  };

  // Confirm Reject
  const handleConfirmReject = () => {
    if (!selectedRequest) return;
    if (!rejectionReason.trim()) {
      toast.error('Please enter a rejection reason');
      return;
    }

    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    setRequests(prev =>
      prev.map(r =>
        r.id === selectedRequest.id
          ? {
              ...r,
              status: 'REJECTED',
              rejectionReason,
              rejectedBy: 'Super Admin',
              rejectedDate: today
            }
          : r
      )
    );
    toast.info(`Request "${selectedRequest.name}" rejected`);
    setRejectModalOpen(false);
  };

  // View Details
  const handleViewDetails = (reqItem) => {
    setSelectedRequest(reqItem);
    setDetailModalOpen(true);
  };

  // Filtered requests
  const filteredRequests = useMemo(() => {
    const searchLower = searchTerm.trim().toLowerCase();

    return requests.filter(r => {
      const matchesStatus =
        statusFilter === 'All Status' || r.status === statusFilter;

      const matchesSearch =
        !searchLower ||
        r.id.toLowerCase().includes(searchLower) ||
        r.name.toLowerCase().includes(searchLower) ||
        r.category.toLowerCase().includes(searchLower) ||
        r.requestedBy.toLowerCase().includes(searchLower) ||
        (r.storeCode && r.storeCode.toLowerCase().includes(searchLower));

      return matchesStatus && matchesSearch;
    });
  }, [requests, statusFilter, searchTerm]);

  // Statistics
  const stats = useMemo(() => {
    const total = requests.length;
    const pending = requests.filter(r => r.status === 'PENDING').length;
    const approved = requests.filter(r => r.status === 'APPROVED').length;
    const rejected = requests.filter(r => r.status === 'REJECTED').length;
    return { total, pending, approved, rejected };
  }, [requests]);

  // Table Columns
  const columns = [
    {
      id: 'id',
      header: 'REQUEST ID',
      accessor: 'id',
      minWidth: '120px',
      headerClassName: 'text-left pl-4 whitespace-nowrap',
      cellClassName: 'text-sm font-semibold text-gray-900 pl-4 whitespace-nowrap',
      render: (row) => <span className="font-mono text-xs text-blue-600 font-bold">{row.id}</span>
    },
    {
      id: 'name',
      header: 'PRODUCT NAME',
      accessor: 'name',
      minWidth: '220px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap',
      render: (row) => (
        <span className="font-normal text-sm text-gray-900 whitespace-nowrap">{row.name}</span>
      )
    },
    {
      id: 'category',
      header: 'CATEGORY',
      accessor: 'category',
      minWidth: '150px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap',
      render: (row) => (
        <span className="text-sm font-normal text-gray-700 whitespace-nowrap">{row.category || '-'}</span>
      )
    },
    {
      id: 'subcategory',
      header: 'SUBCATEGORY',
      accessor: 'subcategory',
      minWidth: '150px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap',
      render: (row) => (
        <span className="text-sm text-gray-600 whitespace-nowrap">{row.subcategory && row.subcategory !== 'N/A' ? row.subcategory : '-'}</span>
      )
    },
    {
      id: 'requestedBy',
      header: 'STORE NAME',
      accessor: 'requestedBy',
      minWidth: '200px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap py-2',
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-normal text-sm text-[#1A1C1E] whitespace-nowrap">{row.requestedBy}</span>
          <span className="text-[12px] font-normal text-[#7E6F67] leading-4 whitespace-nowrap">{row.storeCode || 'ADN32SQ0X0337'}</span>
        </div>
      )
    },
    {
      id: 'date',
      header: 'DATE',
      accessor: 'date',
      minWidth: '110px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap',
      render: (row) => <span className="text-xs text-gray-600 whitespace-nowrap">{row.date}</span>
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      minWidth: '130px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap',
      render: (row) => {
        if (row.status === 'APPROVED') {
          return (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 whitespace-nowrap">
              <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
              Approved
            </span>
          );
        }
        if (row.status === 'REJECTED') {
          return (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 whitespace-nowrap">
              <XCircle className="w-3.5 h-3.5 text-red-600" />
              Rejected
            </span>
          );
        }
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-amber-100 text-amber-800 whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            Pending
          </span>
        );
      }
    },
    {
      id: 'actions',
      header: 'ACTIONS',
      minWidth: '190px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap',
      render: (row) => (
        <div className="flex items-center gap-2">
          {row.status === 'PENDING' ? (
            <>
              <button
                type="button"
                onClick={() => handleApprove(row)}
                className="px-2.5 py-1 text-xs font-medium bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-1 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                Approve
              </button>
              <button
                type="button"
                onClick={() => handleOpenReject(row)}
                className="px-2.5 py-1 text-xs font-medium bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Reject
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => handleViewDetails(row)}
              className="px-3 py-1 text-xs font-medium border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition cursor-pointer"
            >
              View Details
            </button>
          )}
        </div>
      )
    }
  ];

  const itemsPerPage = 10;
  const paginatedData = filteredRequests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.max(1, Math.ceil(filteredRequests.length / itemsPerPage));

  return (
    <div className="px-6 py-4 w-full h-full overflow-y-auto hide-scrollbar bg-gray-50">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Title
          title="Product Requests"
          des="Review & approve product, category and subcategory requests submitted by stores"
        />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
        <div className="bg-white p-4 border border-gray-200 rounded-2xl flex flex-col justify-between">
          <span className="text-xs font-medium text-gray-500">Total Requests</span>
          <span className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</span>
        </div>
        <div className="bg-white p-4 border border-amber-200 bg-amber-50/30 rounded-2xl flex flex-col justify-between">
          <span className="text-xs font-semibold text-amber-700">Pending Approval</span>
          <span className="text-2xl font-bold text-amber-800 mt-1">{stats.pending}</span>
        </div>
        <div className="bg-white p-4 border border-green-200 bg-green-50/30 rounded-2xl flex flex-col justify-between">
          <span className="text-xs font-semibold text-green-700">Approved</span>
          <span className="text-2xl font-bold text-green-800 mt-1">{stats.approved}</span>
        </div>
        <div className="bg-white p-4 border border-red-200 bg-red-50/30 rounded-2xl flex flex-col justify-between">
          <span className="text-xs font-semibold text-red-700">Rejected</span>
          <span className="text-2xl font-bold text-red-800 mt-1">{stats.rejected}</span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3 flex-wrap mt-6">
        <div className="flex-1 min-w-60 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white">
          <SearchIcon width={16} height={16} stroke="#99A1AF" />
          <input
            type="text"
            placeholder="Search by ID, product, category, or store..."
            className="w-full outline-none bg-transparent text-sm"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        {/* Status Dropdown Filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer min-w-40"
          >
            <option value="All Status">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
          <ChevronDown width={16} height={16} stroke="#000" className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Table */}
      <div className="mt-4 w-full overflow-x-auto">
        <DataTable
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredRequests.length}
          onPageChange={setCurrentPage}
          rowsPerPage={itemsPerPage}
          emptyMessage="No product or category requests found"
          maxHeight="600px"
          hideScrollBar={false}
        />
      </div>

      {/* Reject Modal */}
      <Dialog
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title={`Reject ${selectedRequest?.type || 'Item'} Request`}
        className="max-w-md"
      >
        <div className="p-4 space-y-4">
          <p className="text-sm text-gray-600">
            Please provide a reason for rejecting the request for <span className="font-semibold text-gray-900">{selectedRequest?.name}</span>:
          </p>
          <textarea
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Enter reason for rejection..."
            rows={4}
            className="w-full border border-gray-300 rounded-xl p-3 text-sm outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
          />
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setRejectModalOpen(false)}
              className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmReject}
              className="px-4 py-2 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700"
            >
              Confirm Rejection
            </button>
          </div>
        </div>
      </Dialog>

      {/* Details Modal */}
      <Dialog
        isOpen={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        title="Request Details"
        className="max-w-lg"
      >
        {selectedRequest && (
          <div className="p-4 space-y-3">
            <div className="grid grid-cols-2 gap-3 text-sm border-b pb-3">
              <div>
                <span className="text-xs text-gray-500">Request ID</span>
                <p className="font-semibold text-gray-900">{selectedRequest.id}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">Status</span>
                <div className="mt-0.5">
                  {selectedRequest.status === 'APPROVED' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      <CheckCircle2 className="w-3 h-3 text-green-600" /> Approved
                    </span>
                  )}
                  {selectedRequest.status === 'REJECTED' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                      <XCircle className="w-3 h-3 text-red-600" /> Rejected
                    </span>
                  )}
                  {selectedRequest.status === 'PENDING' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-amber-100 text-amber-800">
                      <Clock className="w-3 h-3 text-amber-600" /> Pending
                    </span>
                  )}
                </div>
              </div>
              <div>
                <span className="text-xs text-gray-500">Type</span>
                <p className="font-semibold text-gray-900">{selectedRequest.type}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">Item Name</span>
                <p className="font-semibold text-gray-900">{selectedRequest.name}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">Category</span>
                <p className="font-semibold text-gray-900">{selectedRequest.category}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">Subcategory</span>
                <p className="font-semibold text-gray-900">{selectedRequest.subcategory || '-'}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">Requested By</span>
                <p className="font-semibold text-gray-900">{selectedRequest.requestedBy}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">Store Code</span>
                <p className="font-semibold text-gray-900">{selectedRequest.storeCode || '-'}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">Contact / Applicant</span>
                <p className="font-semibold text-gray-900">{selectedRequest.applicantName || 'Store Manager'}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">Email / Phone</span>
                <p className="text-xs font-medium text-gray-700">
                  {selectedRequest.applicantEmail || 'store@adinsi.com'} | {selectedRequest.applicantPhone || '+91 98765 43210'}
                </p>
              </div>
              <div>
                <span className="text-xs text-gray-500">Date</span>
                <p className="font-semibold text-gray-900">{selectedRequest.date}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">Suggested Price</span>
                <p className="font-semibold text-gray-900">{selectedRequest.suggestedPrice || 'N/A'}</p>
              </div>
            </div>

            <div>
              <span className="text-xs text-gray-500">Description / Justification</span>
              <p className="text-sm text-gray-800 mt-0.5">{selectedRequest.description}</p>
            </div>

            {selectedRequest.status === 'APPROVED' && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-xl text-xs text-green-800 space-y-1">
                <p><span className="font-semibold">Approved By:</span> {selectedRequest.approvedBy || 'Inventory Master Admin'}</p>
                <p><span className="font-semibold">Approved Date:</span> {selectedRequest.approvedDate || selectedRequest.date}</p>
              </div>
            )}

            {selectedRequest.status === 'REJECTED' && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 space-y-1">
                <p><span className="font-semibold">Rejected By:</span> {selectedRequest.rejectedBy || 'Super Admin'}</p>
                <p><span className="font-semibold">Rejected Date:</span> {selectedRequest.rejectedDate || selectedRequest.date}</p>
                <p><span className="font-semibold">Rejection Reason:</span> {selectedRequest.rejectionReason || 'No specific reason provided.'}</p>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setDetailModalOpen(false)}
                className="px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default ProductRequests;

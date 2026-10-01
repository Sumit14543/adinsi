import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { toast } from 'sonner';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Check, 
  X, 
  FileText, 
  Building2, 
  CreditCard, 
  Eye,
  Package,
  Store
} from 'lucide-react';
import { 
  getProductRequestById, 
  updateProductRequestInStore, 
  initialProductRequests 
} from './productRequestsData';
import { CheckCircleIcon } from '../../../assets/SvgIcons/SvgIcons';

const ProductRequestDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const stateRequest = location.state?.request;
  const requestId = stateRequest?.id || location.state?.id || 'REQ-1001';

  const [request, setRequest] = useState(() => {
    return stateRequest || getProductRequestById(requestId) || initialProductRequests[0];
  });

  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  useEffect(() => {
    if (requestId) {
      const found = getProductRequestById(requestId);
      if (found) {
        setRequest(found);
      }
    }
  }, [requestId]);

  // Handle Approve
  const handleApprove = () => {
    if (!request) return;
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const updates = {
      status: 'APPROVED',
      approvedBy: 'Inventory Master Admin',
      approvedDate: today,
      approvalNotes: `Request "${request.name}" approved and added to catalog.`
    };
    updateProductRequestInStore(request.id, updates);
    setRequest(prev => ({ ...prev, ...updates }));
    toast.success(`Request "${request.id}" approved successfully!`);
  };

  // Handle Reject with Note / Reason
  const handleConfirmReject = () => {
    if (!request) return;
    if (!rejectionReason.trim()) {
      toast.error('Please enter a rejection reason / note');
      return;
    }
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const updates = {
      status: 'REJECTED',
      rejectionReason: rejectionReason.trim(),
      rejectedBy: 'Super Admin',
      rejectedDate: today
    };
    updateProductRequestInStore(request.id, updates);
    setRequest(prev => ({ ...prev, ...updates }));
    toast.info(`Request "${request.id}" rejected`);
    setRejectModalOpen(false);
  };

  // View Document Handler
  const handleViewDocument = (docName) => {
    toast.info(`Opening document: ${docName}`);
  };

  if (!request) {
    return (
      <div className="p-8 text-center bg-background-color min-h-screen font-inter">
        <p className="text-[#4A5565] mb-4 text-sm font-normal">Request details not found.</p>
        <button
          onClick={() => navigate('/dashboard/product-requests')}
          className="px-4 py-2 bg-[#008236] text-white rounded-xl text-sm font-medium hover:bg-[#006e2e] transition"
        >
          Back to Product Requests
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col gap-4 bg-background-color font-inter pb-16">
      {/* Top Header with BackButton, Title, Status & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <BackButton fallbackPath={location.state?.fallbackPath || "/dashboard/product-requests"} />
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <Title
                title={request.name || request.supplierName}
                des={`Request ID: ${request.id} • Submitted on ${request.date}`}
              />
              <div className="mt-1">
                {request.status === 'APPROVED' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-normal rounded-full bg-[#DCFCE7] text-[#008236] leading-4">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#008236]" />
                    Approved
                  </span>
                )}
                {request.status === 'REJECTED' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-normal rounded-full bg-[#FEE2E2] text-[#E7000B] leading-4">
                    <XCircle className="w-3.5 h-3.5 text-[#E7000B]" />
                    Rejected
                  </span>
                )}
                {request.status === 'PENDING' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-normal rounded-full bg-[#FEF3C7] text-[#D97706] leading-4">
                    <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                    Pending Approval
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Approve & Reject Options */}
        {request.status === 'PENDING' ? (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setRejectionReason('');
                setRejectModalOpen(true);
              }}
              className="px-4 py-2 border border-[#E7000B] text-[#E7000B] bg-white rounded-xl text-sm font-medium hover:bg-[#FEE2E2]/30 transition flex items-center gap-2 cursor-pointer shadow-xs font-inter"
            >
              <X className="w-4 h-4" />
              Reject
            </button>
            <button
              type="button"
              onClick={handleApprove}
              className="px-4 py-2 bg-[#00A63E] hover:bg-[#008f35] text-white rounded-xl text-sm font-medium transition flex items-center gap-2 cursor-pointer shadow-xs font-inter"
            >
              <CheckCircleIcon width={18} height={18} />
              Approve
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (location.state?.fallbackPath) {
                  navigate(location.state.fallbackPath, {
                    state: { store_id: location.state?.store_id, activeTab: 'Product Requests' }
                  });
                } else {
                  navigate('/dashboard/product-requests');
                }
              }}
              className="px-4 py-2 border border-gray-300 text-dark bg-white rounded-xl text-sm font-medium hover:bg-gray-50 transition cursor-pointer font-inter shadow-xs"
            >
              Back to Requests
            </button>
          </div>
        )}
      </div>

      {/* Decision Status Banner (if Approved / Rejected) */}
      {request.status === 'APPROVED' && (
        <div className="p-3.5 bg-[#DCFCE7]/40 border border-green-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#008236] flex-shrink-0" />
            <div>
              <p className="font-medium text-sm text-dark font-inter">Request Approved</p>
              <p className="text-xs font-normal text-[#4A5565] font-inter">
                Approved by {request.approvedBy || 'Inventory Master Admin'} on {request.approvedDate || request.date}
              </p>
            </div>
          </div>
          {request.approvalNotes && (
            <p className="text-xs font-normal text-[#008236] font-inter">{request.approvalNotes}</p>
          )}
        </div>
      )}

      {request.status === 'REJECTED' && (
        <div className="p-3.5 bg-[#FEE2E2]/40 border border-red-200 rounded-xl flex flex-col gap-2 shadow-xs">
          <div className="flex items-center gap-3">
            <XCircle className="w-5 h-5 text-[#E7000B] flex-shrink-0" />
            <div>
              <p className="font-medium text-sm text-dark font-inter">Request Rejected</p>
              <p className="text-xs font-normal text-[#4A5565] font-inter">
                Rejected by {request.rejectedBy || 'Super Admin'} on {request.rejectedDate || request.date}
              </p>
            </div>
          </div>
          <div className="mt-1 pl-8 text-xs font-normal text-[#E7000B] font-inter">
            <span className="font-medium">Rejection Note: </span>
            {request.rejectionReason || 'No specific note provided.'}
          </div>
        </div>
      )}

      {/* 1. Request & Product Details (exact fields from the Request Details popup) */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs">
        <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-gray-100">
          <Package className="w-4.5 h-4.5 text-[#008236]" />
          <h2 className="font-inter font-medium text-[16px] text-dark leading-6">Request Details</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-y-3.5 gap-x-6">
          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Request ID</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.id}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Status</span>
            <div className="mt-0.5">
              {request.status === 'APPROVED' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-normal rounded-full bg-[#DCFCE7] text-[#008236] leading-4">
                  <CheckCircle2 className="w-3 h-3 text-[#008236]" /> Approved
                </span>
              )}
              {request.status === 'REJECTED' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-normal rounded-full bg-[#FEE2E2] text-[#E7000B] leading-4">
                  <XCircle className="w-3 h-3 text-[#E7000B]" /> Rejected
                </span>
              )}
              {request.status === 'PENDING' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-normal rounded-full bg-[#FEF3C7] text-[#D97706] leading-4">
                  <Clock className="w-3 h-3 text-[#D97706]" /> Pending
                </span>
              )}
            </div>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Type</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.type || 'Product'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Item Name</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.name}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Category</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.category || 'N/A'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Subcategory</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.subcategory && request.subcategory !== 'N/A' ? request.subcategory : '-'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Variation</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.variation || '-'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Unit</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.unit || '-'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Product Tag</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.productTag || '-'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Suggested Price</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.suggestedPrice || 'N/A'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Requested By</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.requestedBy}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Store Code</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.storeCode || 'ADN32SQ0X0337'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Contact / Applicant</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.applicantName || 'Store Manager'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Email / Phone</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">
              {request.applicantEmail || 'store@adinsi.com'} | {request.applicantPhone || '+91 98765 43210'}
            </p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Date</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.date}</p>
          </div>

          <div className="col-span-2 sm:col-span-3 lg:col-span-4 pt-2.5 border-t border-gray-100">
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Description / Justification</span>
            <p className="text-sm font-normal text-dark mt-0.5 font-inter">{request.description || 'No description provided.'}</p>
          </div>
        </div>
      </div>

      {/* 2. Basic Information Section (matches Supplier onboarding form) */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs">
        <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-gray-100">
          <Building2 className="w-4.5 h-4.5 text-[#008236]" />
          <h2 className="font-inter font-medium text-[16px] text-dark leading-6">Basic Information (Supplier)</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-y-3.5 gap-x-6">
          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Supplier Name</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.supplierName || request.name}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Email Address</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.email || request.applicantEmail || 'email@example.com'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Phone Number</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.phone || request.applicantPhone || '+91 98765 43210'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Category</span>
            <div className="mt-0.5">
              <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-normal bg-[#DCFCE7] text-[#008236] leading-4">
                {request.category || 'Fresh Produce'}
              </span>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-3 lg:col-span-4">
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Address</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.address || 'Sector 62, Electronic City Phase 2'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">City</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.city || 'Noida'}</p>
          </div>
          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">State</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.state || 'Uttar Pradesh'}</p>
          </div>
          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Pincode</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.pincode || '201301'}</p>
          </div>
          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Country</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.country || 'India'}</p>
          </div>
        </div>
      </div>

      {/* 3. Business Details Section (matches Supplier onboarding form) */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs">
        <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-gray-100">
          <FileText className="w-4.5 h-4.5 text-[#008236]" />
          <h2 className="font-inter font-medium text-[16px] text-dark leading-6">Business Details</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-y-3.5 gap-x-6">
          {/* GST */}
          <div className="space-y-0.5">
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">GST Number</span>
            <p className="text-sm font-medium text-dark font-inter">{request.gstNumber || '27ABCDE1234F1Z5'}</p>
          </div>

          <div className="space-y-0.5">
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">PAN Number</span>
            <p className="text-sm font-medium text-dark font-inter">{request.panNumber || 'ABCDE1234F'}</p>
          </div>

          {/* Aadhaar Number */}
          <div className="space-y-0.5">
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Aadhaar Number</span>
            <p className="text-sm font-medium text-dark font-inter tracking-wide">{request.aadhaarNumber || '12-digit Aadhaar'}</p>
          </div>

          {/* Company Registration Number */}
          <div className="space-y-0.5">
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Company Registration Number</span>
            <p className="text-sm font-medium text-dark font-inter">{request.companyRegistrationNumber || 'U12345MH2020PTC123456'}</p>
          </div>

          {/* GST Document */}
          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter block">GST Document</span>
            <div className="mt-1">
              <button
                type="button"
                onClick={() => handleViewDocument(request.gstDocument || 'gst_certificate.pdf')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#008236] rounded-lg text-xs font-medium transition cursor-pointer border border-[#86efac]/40"
              >
                <Eye className="w-3.5 h-3.5 text-[#008236]" />
                <span>View</span>
              </button>
            </div>
          </div>

          {/* PAN Document */}
          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter block">PAN Document</span>
            <div className="mt-1">
              <button
                type="button"
                onClick={() => handleViewDocument(request.panDocument || 'pan_card_doc.pdf')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#008236] rounded-lg text-xs font-medium transition cursor-pointer border border-[#86efac]/40"
              >
                <Eye className="w-3.5 h-3.5 text-[#008236]" />
                <span>View</span>
              </button>
            </div>
          </div>

          {/* Aadhaar File */}
          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter block">Aadhaar File</span>
            <div className="mt-1">
              <button
                type="button"
                onClick={() => handleViewDocument(request.aadhaarFile || 'aadhaar_file.pdf')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#008236] rounded-lg text-xs font-medium transition cursor-pointer border border-[#86efac]/40"
              >
                <Eye className="w-3.5 h-3.5 text-[#008236]" />
                <span>View</span>
              </button>
            </div>
          </div>

          {/* Company Registration Document */}
          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter block">Company Reg. Document</span>
            <div className="mt-1">
              <button
                type="button"
                onClick={() => handleViewDocument(request.companyRegistrationDocument || 'registration_certificate.pdf')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#008236] rounded-lg text-xs font-medium transition cursor-pointer border border-[#86efac]/40"
              >
                <Eye className="w-3.5 h-3.5 text-[#008236]" />
                <span>View</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Banking Details Section (matches Supplier onboarding form) */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs">
        <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-gray-100">
          <CreditCard className="w-4.5 h-4.5 text-[#008236]" />
          <h2 className="font-inter font-medium text-[16px] text-dark leading-6">Banking Details</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-3.5 gap-x-6">
          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Bank Name & Branch</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.bankNameBranch || 'HDFC Bank - Pimpri Branch'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">Account Number</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.accountNumber || '50200012345678'}</p>
          </div>

          <div>
            <span className="text-xs font-normal text-[#7E6F67] leading-4 font-inter">IFSC Code</span>
            <p className="text-sm font-medium text-dark mt-0.5 font-inter">{request.ifscCode || 'HDFC0007899'}</p>
          </div>
        </div>
      </div>

      {/* Rejection Modal with Note / Reason */}
      <Dialog
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title="Reject Request"
        className="max-w-md font-inter"
      >
        <div className="p-4 space-y-4">
          <p className="text-sm font-normal text-dark font-inter">
            Please enter a rejection reason or note for rejecting this request:
          </p>
          <textarea
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Enter reason for rejection (e.g., Invalid GST document, mismatch in bank details)..."
            rows={4}
            className="w-full border border-gray-300 rounded-xl p-3 text-sm font-normal text-dark outline-none focus:border-[#E7000B] focus:ring-1 focus:ring-[#E7000B] font-inter"
            autoFocus
          />
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setRejectModalOpen(false)}
              className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-medium text-dark hover:bg-gray-50 transition cursor-pointer font-inter"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmReject}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-medium transition cursor-pointer font-inter shadow-xs"
            >
              Confirm Rejection
            </button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default ProductRequestDetails;

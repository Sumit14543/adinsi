import React, { useEffect, useState } from 'react'
import { NotificationIcon, AlertIcon, BellIcon2, WarningIcon } from '../../../assets/SvgIcons/SvgIcons'
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2';
import { getStoredRestockRequests, updateRestockRequestStatus } from './restockRequestsHelper';
import { useAuth } from '../../../hooks/useAuth';
import { Building2, CheckCircle2, Clock, X, MessageSquare, Package, ShoppingBag, Eye, Send } from 'lucide-react';
import { toast } from 'sonner';

const Notifications = () => {
    const { user } = useAuth();
    const normalizedRole = String(user?.user_type || '').toUpperCase();
    const isSuperAdmin = ['SA', 'SUPER_ADMIN'].includes(normalizedRole);

    const [loading, setLoading] = useState(false);
    const [restockRequests, setRestockRequests] = useState(() => getStoredRestockRequests());
    const [selectedReviewRequest, setSelectedReviewRequest] = useState(null);
    const [reviewActionNotes, setReviewActionNotes] = useState('');
    const [isActionModalOpen, setIsActionModalOpen] = useState(false);
    const [actionType, setActionType] = useState('approve'); // 'approve' | 'reject'

    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            setLoading(false);
        }, 500);

        const handleSync = () => {
            setRestockRequests(getStoredRestockRequests());
        };
        window.addEventListener('storage', handleSync);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('storage', handleSync);
        };
    }, []);

    // Generate standard threshold notifications
    const systemNotifications = [
        {
            id: 'sys-1',
            title: 'Amul Full Cream Milk',
            product: 'Amul Full Cream Milk',
            sku: 'MILK001',
            message: 'Stock is below minimum threshold (5/20). Only 0.3 days of stock remaining.',
            status: 'High',
            time: '13/1/2026, 9:15:00 am',
            read: false
        },
        {
            id: 'sys-2',
            title: 'Fresh Paneer',
            product: 'Fresh Paneer',
            sku: 'PNR001',
            message: 'Stock is critical (0/10). Out of stock! Immediate reorder required.',
            status: 'High',
            time: '12/1/2026, 4:45:00 pm',
            read: false
        },
        {
            id: 'sys-3',
            title: 'Aashirvaad Atta',
            product: 'Aashirvaad Atta',
            sku: 'ATA001',
            message: 'Stock is running low (15/25). Only 1.9 days of stock remaining.',
            status: 'Medium',
            time: '13/1/2026, 8:30:00 am',
            read: true
        }
    ];

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Critical':
            case 'High':
                return {
                    badgeBg: 'bg-red-50',
                    badgeBorder: 'border-red-200',
                    badgeText: 'text-red-700',
                    iconBg: 'bg-red-100',
                    iconStroke: '#DC2626',
                    dotColor: 'bg-red-500',
                    cardBorder: 'border-red-200',
                    cardBg: 'bg-red-50/20'
                };
            case 'Medium':
            case 'Low Stock':
                return {
                    badgeBg: 'bg-yellow-50',
                    badgeBorder: 'border-yellow-200',
                    badgeText: 'text-yellow-700',
                    iconBg: 'bg-yellow-100',
                    iconStroke: '#EAB308',
                    dotColor: 'bg-yellow-500',
                    cardBorder: 'border-yellow-200',
                    cardBg: 'bg-yellow-50/20'
                };
            default:
                return {
                    badgeBg: 'bg-green-50',
                    badgeBorder: 'border-green-200',
                    badgeText: 'text-green-700',
                    iconBg: 'bg-green-100',
                    iconStroke: '#22C55E',
                    dotColor: 'bg-green-500',
                    cardBorder: 'border-green-200',
                    cardBg: 'bg-white'
                };
        }
    };

    const handleOpenActionModal = (request, type) => {
        setSelectedReviewRequest(request);
        setActionType(type);
        setReviewActionNotes('');
        setIsActionModalOpen(true);
    };

    const handleConfirmAction = () => {
        if (!selectedReviewRequest) return;
        const newStatus = actionType === 'approve' ? 'Approved' : 'Rejected';
        const updated = updateRestockRequestStatus(
            selectedReviewRequest.id,
            newStatus,
            reviewActionNotes.trim()
        );
        setRestockRequests(updated);
        setIsActionModalOpen(false);
        setSelectedReviewRequest(null);
        if (actionType === 'approve') {
            toast.success(`Restock Request ${selectedReviewRequest.id} approved! Generated PO notification sent to hub.`);
        } else {
            toast.error(`Restock Request ${selectedReviewRequest.id} rejected.`);
        }
    };

    if (loading) {
        return <Skeleton2 />;
    }

    return (
        <div className='pb-30 mt-4 space-y-6'>
            {/* SECTION 1: Central Hub Inventory Manager Restock Requests */}
            <div className='space-y-4'>
                <div className='flex items-center justify-between'>
                    <div>
                        <h2 className='font-inter font-bold text-base text-gray-900'>
                            Central Hub Restock Requests ({restockRequests.length})
                        </h2>
                        <p className='text-xs text-gray-500'>
                            Requests sent by Central Hub Inventory Manager requiring Super Admin review & replenishment
                        </p>
                    </div>
                    {restockRequests.some(r => r.status === 'Pending Super Admin Approval') && (
                        <span className='px-2.5 py-1 text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 rounded-full flex items-center gap-1.5'>
                            <Clock className='w-3.5 h-3.5 text-amber-600' />
                            {restockRequests.filter(r => r.status === 'Pending Super Admin Approval').length} Pending Review
                        </span>
                    )}
                </div>

                {restockRequests.length === 0 ? (
                    <div className='bg-white border border-gray-200 rounded-2xl p-6 text-center text-gray-500 text-sm'>
                        No restock requests currently received.
                    </div>
                ) : (
                    <div className='space-y-4'>
                        {restockRequests.map((req) => {
                            const isPending = req.status === 'Pending Super Admin Approval';
                            const isApproved = req.status === 'Approved';

                            return (
                                <div
                                    key={req.id}
                                    className={`bg-white border rounded-2xl p-5 shadow-xs transition-all ${
                                        isPending ? 'border-amber-300 bg-amber-50/10' : 'border-gray-200'
                                    }`}
                                >
                                    {/* Header Row */}
                                    <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3 mb-3'>
                                        <div className='flex items-center gap-2.5 flex-wrap'>
                                            <span className='font-mono font-bold text-sm text-gray-900 bg-gray-100 px-2.5 py-0.5 rounded-md'>
                                                {req.id}
                                            </span>
                                            <span className='inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200'>
                                                <Building2 className='w-3.5 h-3.5' />
                                                {req.hubStore || 'Central Hub'}
                                            </span>
                                            <span className='text-xs text-gray-500'>
                                                Requested by <strong className='text-gray-800'>{req.requestedBy}</strong> ({req.userRole || 'CH-Inventory Manager'})
                                            </span>
                                        </div>

                                        <div className='flex items-center gap-2'>
                                            <span className={`px-2.5 py-1 text-xs font-semibold rounded-full flex items-center gap-1 ${
                                                isPending
                                                    ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                                    : isApproved
                                                    ? 'bg-green-100 text-green-800 border border-green-200'
                                                    : 'bg-red-100 text-red-800 border border-red-200'
                                            }`}>
                                                {isPending && <Clock className='w-3 h-3' />}
                                                {isApproved && <CheckCircle2 className='w-3 h-3' />}
                                                {req.status}
                                            </span>
                                            <span className='text-xs text-gray-400'>
                                                {req.displayDate || new Date(req.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Inventory Items Grid */}
                                    <div className='mb-3'>
                                        <div className='text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide flex items-center gap-1.5'>
                                            <Package className='w-3.5 h-3.5 text-[#00A63E]' />
                                            Requested Items & Inventory Status:
                                        </div>
                                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5'>
                                            {req.items?.map((it, idx) => (
                                                <div key={idx} className='bg-gray-50 border border-gray-200 rounded-xl p-3 flex flex-col justify-between'>
                                                    <div>
                                                        <div className='flex items-start justify-between gap-1'>
                                                            <span className='font-semibold text-xs text-gray-900 line-clamp-1' title={it.product}>
                                                                {it.product}
                                                            </span>
                                                            <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                                                                it.status === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-800'
                                                            }`}>
                                                                {it.status}
                                                            </span>
                                                        </div>
                                                        <span className='text-[11px] font-mono text-gray-500 block'>{it.sku}</span>
                                                    </div>

                                                    <div className='mt-2 pt-2 border-t border-gray-200/60 flex items-center justify-between text-xs'>
                                                        <span className='text-gray-500'>
                                                            Stock: <strong className='text-red-600 font-bold'>{it.stockLevel}</strong> / {it.minStock} {it.stockUnit}
                                                        </span>
                                                        <span className='font-bold text-[#00A63E] bg-green-50 px-2 py-0.5 rounded border border-green-200'>
                                                            Order: {it.orderQty} {it.stockUnit}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Mandatory Comment / Reason Box */}
                                    <div className='p-3 bg-blue-50/70 border border-blue-200 rounded-xl flex items-start gap-2.5 text-xs text-blue-900 mb-3'>
                                        <MessageSquare className='w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5' />
                                        <div className='flex-1'>
                                            <span className='font-bold text-blue-950 block mb-0.5'>Manager Comment / Justification:</span>
                                            <p className='text-blue-900 leading-relaxed font-normal'>
                                                {req.comments || req.notes || 'No specific comment provided.'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Action row for Super Admin */}
                                    <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2'>
                                        <div className='text-xs text-gray-500 flex items-center gap-3'>
                                            <span>Total Items: <strong className='text-gray-900'>{req.totalItems}</strong></span>
                                            <span>•</span>
                                            <span>Total Units: <strong className='text-[#00A63E]'>{req.totalUnits}</strong></span>
                                            {req.superAdminNotes && (
                                                <>
                                                    <span>•</span>
                                                    <span className='text-gray-600'>Super Admin Note: <em>{req.superAdminNotes}</em></span>
                                                </>
                                            )}
                                        </div>

                                        {isSuperAdmin && isPending && (
                                            <div className='flex items-center gap-2 w-full sm:w-auto justify-end'>
                                                <button
                                                    type='button'
                                                    onClick={() => handleOpenActionModal(req, 'reject')}
                                                    className='px-3.5 py-1.5 rounded-xl border border-red-300 text-red-600 hover:bg-red-50 text-xs font-semibold transition cursor-pointer flex items-center gap-1.5'
                                                >
                                                    <X className='w-3.5 h-3.5' />
                                                    Reject Request
                                                </button>
                                                <button
                                                    type='button'
                                                    onClick={() => handleOpenActionModal(req, 'approve')}
                                                    className='px-4 py-1.5 rounded-xl bg-[#00A63E] hover:bg-green-700 text-white text-xs font-bold transition shadow-xs cursor-pointer flex items-center gap-1.5'
                                                >
                                                    <CheckCircle2 className='w-3.5 h-3.5' />
                                                    Approve & Restock
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* SECTION 2: Standard Stock System Alerts */}
            <div className='pt-4 border-t border-gray-200'>
                <div className='flex items-center justify-between mb-4'>
                    <h2 className='font-inter font-medium text-[16px] text-dark leading-6'>
                        Automated System Stock Alerts ({systemNotifications.length})
                    </h2>
                    <span className='text-xs text-gray-500'>Rule-based threshold alerts</span>
                </div>

                <div className='space-y-3'>
                    {systemNotifications.map((notification) => {
                        const styles = getStatusStyles(notification.status);

                        return (
                            <div
                                key={notification.id}
                                className={`${notification.status === 'High' ? 'bg-[#B84F0A0D] border-[#B84F0A80]':'bg-white border-bordrColor'} border ${!notification.read ? styles.cardBg : ''} 
                                          px-5 py-4 rounded-2xl flex gap-4 transition-all`}
                            >
                                <div className={`w-8 h-8 rounded-xl flex justify-center items-center ${styles.iconBg} flex-shrink-0`}>
                                    <AlertIcon width={16} height={16} stroke={styles.iconStroke} />
                                </div>

                                <div className='flex-1'>
                                    <div className='flex items-center gap-3 flex-wrap'>
                                        <span className='font-inter font-medium text-[16px] text-dark leading-6'>
                                            {notification.product}
                                        </span>
                                        <span className='text-xs text-gray-500 font-mono'>{notification.sku}</span>
                                        <div className={`${styles.badgeBg} border ${styles.badgeBorder} px-3 py-1 ${styles.badgeText} text-[12px] rounded-full`}>
                                            {notification.status}
                                        </div>
                                    </div>

                                    <div className='font-inter font-normal text-sm text-[#7E6F67] leading-5 mt-1'>
                                        {notification.message}
                                    </div>

                                    <div className='flex items-center gap-3 mt-2 text-xs text-[#7E6F67]'>
                                        <span>{notification.time}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Action Confirmation Modal for Super Admin */}
            {isActionModalOpen && selectedReviewRequest && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-2xs animate-in fade-in duration-150">
                    <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-gray-100">
                        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                            <h3 className="text-base font-bold text-gray-900 font-inter flex items-center gap-2">
                                {actionType === 'approve' ? (
                                    <>
                                        <CheckCircle2 className="w-5 h-5 text-[#00A63E]" />
                                        Approve Restock Request ({selectedReviewRequest.id})
                                    </>
                                ) : (
                                    <>
                                        <X className="w-5 h-5 text-red-600" />
                                        Reject Restock Request ({selectedReviewRequest.id})
                                    </>
                                )}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setIsActionModalOpen(false)}
                                className="text-gray-400 hover:text-gray-600 text-lg cursor-pointer"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="py-4 space-y-3">
                            <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs space-y-1.5">
                                <div><strong>Requesting Hub:</strong> {selectedReviewRequest.hubStore}</div>
                                <div><strong>Requested By:</strong> {selectedReviewRequest.requestedBy}</div>
                                <div><strong>Items:</strong> {selectedReviewRequest.totalItems} products ({selectedReviewRequest.totalUnits} units)</div>
                                <div><strong>Manager Comment:</strong> "{selectedReviewRequest.comments}"</div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-700 mb-1">
                                    {actionType === 'approve' ? 'Optional Note for Central Hub:' : 'Reason for Rejection (Required):'}
                                </label>
                                <textarea
                                    rows={3}
                                    value={reviewActionNotes}
                                    onChange={(e) => setReviewActionNotes(e.target.value)}
                                    placeholder={actionType === 'approve' ? 'e.g. Approved and supplier purchase orders initiated.' : 'Please enter rejection reason...'}
                                    className="w-full p-3 text-xs border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-[#00A63E] resize-none"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
                            <button
                                type="button"
                                onClick={() => setIsActionModalOpen(false)}
                                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 border border-gray-300 hover:bg-gray-50 cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleConfirmAction}
                                disabled={actionType === 'reject' && !reviewActionNotes.trim()}
                                className={`px-5 py-2 rounded-xl text-xs font-bold text-white transition shadow-xs cursor-pointer ${
                                    actionType === 'approve' ? 'bg-[#00A63E] hover:bg-green-700' : 'bg-red-600 hover:bg-red-700 disabled:opacity-50'
                                }`}
                            >
                                {actionType === 'approve' ? 'Confirm Approval' : 'Confirm Rejection'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Notifications;
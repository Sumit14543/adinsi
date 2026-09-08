import React, { useEffect, useRef, useState } from 'react';
import Dialog from '../../../../components/DeshBoardComponents/common/Dialog';
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton';
import { toast } from 'sonner';

const SETTLEMENT_METHODS = [
    { name: 'UPI', desc: 'GPay / PhonePe / Paytm', icon: '⚡' },
    { name: 'Bank Transfer', desc: 'NEFT / RTGS / IMPS', icon: '🏦' },
    { name: 'Cash', desc: 'Cash in hand', icon: '💵' },
    { name: 'Net Banking', desc: 'All major banks', icon: '💳' },
];

const SettlePayoutModal = ({ isOpen, onClose, payout, onSuccess }) => {
    const [method, setMethod] = useState('UPI');
    const [reference, setReference] = useState('');
    const [note, setNote] = useState('');
    const [proof, setProof] = useState(null); // File
    const [proofPreview, setProofPreview] = useState('');
    const [loading, setLoading] = useState(false);
    const fileRef = useRef(null);

    useEffect(() => {
        if (isOpen && payout) {
            setMethod(payout.method || 'UPI');
            setReference('');
            setNote('');
            setProof(null);
            setProofPreview('');
            setLoading(false);
        }
    }, [isOpen, payout]);

    useEffect(() => {
        return () => {
            if (proofPreview && proofPreview.startsWith('blob:')) URL.revokeObjectURL(proofPreview);
        };
    }, [proofPreview]);

    if (!payout) return null;

    const handleFile = (file) => {
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            toast.error('Please attach an image file only');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error('Image must be less than 5MB');
            return;
        }
        if (proofPreview && proofPreview.startsWith('blob:')) URL.revokeObjectURL(proofPreview);
        setProof(file);
        setProofPreview(URL.createObjectURL(file));
    };

    const handleSettle = () => {
        if (!method) return toast.error('Please select settlement method');
        if (!reference.trim()) return toast.error('Please enter reference / UTR number');
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success(`Payout ${payout.id} settled via ${method}`);
            onSuccess?.({ ...payout, method, reference: reference.trim(), note: note.trim(), proof });
            onClose();
        }, 900);
    };

    return (
        <Dialog
            isOpen={isOpen}
            onClose={() => !loading && onClose()}
            title=""
            size="xl"
            showCloseButton={false}
            footer={
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-end">
                    <HeaderButton
                        title="Cancel"
                        onClick={onClose}
                        className="bg-white border-2 border-bordrColor rounded-xl text-dark justify-center"
                        titleClass="text-black"
                        hoverClass="hover:bg-gray-50"
                        disabled={loading}
                    />
                    <button
                        onClick={handleSettle}
                        disabled={loading}
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#16A34A] to-[#65A30D] text-white font-inter font-semibold text-[15px] hover:opacity-90 transition disabled:opacity-50"
                    >
                        {loading ? 'Settling...' : `Mark as Settled • ₹${Number(payout.amount || 0).toLocaleString('en-IN')}`}
                    </button>
                </div>
            }
        >
            {/* Header band */}
            <div className="rounded-2xl p-5 mb-4 bg-gradient-to-r from-[#F0FDF4] via-[#FFFBEB] to-[#EFF6FF] border border-[#E9E9E9]">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h2 className="font-inter font-bold text-[20px] text-dark leading-6">Settle Payout</h2>
                        <p className="font-inter text-[13px] text-[#7E6F67] mt-1">
                            Verify details • select settlement method • mark as settled
                        </p>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full bg-white border border-[#E9E9E9] flex items-center justify-center hover:bg-gray-50 shrink-0">✕</button>
                </div>
            </div>

            {/* 1. Payout details */}
            <p className="font-inter font-semibold text-[14px] text-dark mb-2">1. Payout details</p>
            <div className="rounded-2xl p-4 bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
                <div className="flex items-center gap-3">
                    {payout.image && (
                        <img src={payout.image} alt={payout.id} className="w-14 h-14 object-cover rounded-xl border border-[#E9E9E9]" />
                    )}
                    <div>
                        <p className="font-inter font-bold text-[18px] text-dark leading-6">₹{Number(payout.amount || 0).toLocaleString('en-IN')}</p>
                        <p className="font-inter text-[12px] text-[#7E6F67] mt-0.5">{payout.id} • {payout.payee}</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1 sm:max-w-[60%]">
                    <div className="bg-white rounded-xl border border-[#E9E9E9] px-3 py-2">
                        <p className="text-[11px] uppercase tracking-wide text-[#7E6F67]">Date</p>
                        <p className="text-[13px] font-medium text-dark mt-0.5">{payout.date}</p>
                    </div>
                    <div className="bg-white rounded-xl border border-[#E9E9E9] px-3 py-2">
                        <p className="text-[11px] uppercase tracking-wide text-[#7E6F67]">Payee</p>
                        <p className="text-[13px] font-medium text-dark mt-0.5 truncate">{payout.payee}</p>
                    </div>
                    <div className="bg-white rounded-xl border border-[#E9E9E9] px-3 py-2">
                        <p className="text-[11px] uppercase tracking-wide text-[#7E6F67]">Reference</p>
                        <p className="text-[13px] font-medium text-dark mt-0.5 truncate">{payout.reference}</p>
                    </div>
                    <div className="bg-white rounded-xl border border-[#E9E9E9] px-3 py-2">
                        <p className="text-[11px] uppercase tracking-wide text-[#7E6F67]">Status</p>
                        <p className="text-[13px] font-medium text-dark mt-0.5">{payout.status}</p>
                    </div>
                </div>
            </div>

            {/* 2. Settlement method */}
            <p className="font-inter font-semibold text-[14px] text-dark mt-4 mb-2">2. Settlement method</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {SETTLEMENT_METHODS.map((m) => {
                    const active = method === m.name;
                    return (
                        <button
                            key={m.name}
                            onClick={() => setMethod(m.name)}
                            className={`rounded-2xl p-3.5 border-2 text-left transition ${active ? 'border-green-500 ring-2 ring-green-200 bg-green-50' : 'bg-white border-[#E9E9E9] hover:shadow-sm'}`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-[22px]">{m.icon}</span>
                                <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[12px] ${active ? 'border-green-600 bg-green-600 text-white' : 'border-gray-300 bg-white text-transparent'}`}>✓</span>
                            </div>
                            <p className="font-inter font-semibold text-[13px] text-dark mt-2">{m.name}</p>
                            <p className="font-inter text-[11px] text-[#7E6F67]">{m.desc}</p>
                        </button>
                    );
                })}
            </div>

            {/* 3. Reference + proof */}
            <p className="font-inter font-semibold text-[14px] text-dark mt-4 mb-2">3. Confirmation</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex flex-col gap-3">
                    <label className="bg-white rounded-xl border border-[#E9E9E9] p-3 block">
                        <span className="font-inter text-[11px] uppercase tracking-wide text-[#7E6F67]">Reference / UTR number *</span>
                        <input
                            value={reference}
                            onChange={(e) => setReference(e.target.value)}
                            placeholder="e.g. UPI-88213 / BTR-99120"
                            className="mt-1 w-full text-[14px] font-medium text-dark outline-none bg-transparent placeholder:text-gray-400 placeholder:font-normal"
                        />
                    </label>
                    <label className="bg-white rounded-xl border border-[#E9E9E9] p-3 block">
                        <span className="font-inter text-[11px] uppercase tracking-wide text-[#7E6F67]">Note (optional)</span>
                        <input
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Add a note for records"
                            className="mt-1 w-full text-[14px] font-medium text-dark outline-none bg-transparent placeholder:text-gray-400 placeholder:font-normal"
                        />
                    </label>
                </div>
                <div className="bg-white rounded-xl border border-dashed border-[#CBD5E1] p-3 flex flex-col">
                    <span className="font-inter text-[11px] uppercase tracking-wide text-[#7E6F67]">Attach proof image (optional)</span>
                    <input
                        ref={fileRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFile(e.target.files?.[0])}
                    />
                    {proofPreview ? (
                        <div className="mt-2 flex items-start gap-3">
                            <img src={proofPreview} alt="proof" className="w-20 h-20 object-cover rounded-xl border border-[#E9E9E9]" />
                            <div className="flex-1 min-w-0">
                                <p className="text-[13px] font-medium text-dark truncate">{proof?.name}</p>
                                <p className="text-[12px] text-[#7E6F67]">{proof ? `${(proof.size / 1024).toFixed(1)} KB` : ''}</p>
                                <div className="flex gap-2 mt-2">
                                    <button onClick={() => fileRef.current?.click()} className="text-[12px] font-medium px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-dark">Change</button>
                                    <button
                                        onClick={() => { setProof(null); setProofPreview(''); if (fileRef.current) fileRef.current.value = ''; }}
                                        className="text-[12px] font-medium px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-[#E7000B]"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <button
                            onClick={() => fileRef.current?.click()}
                            className="mt-2 flex-1 min-h-[96px] rounded-xl bg-[#F8FAFC] hover:bg-gray-100 border border-[#E9E9E9] flex flex-col items-center justify-center gap-1 transition"
                        >
                            <span className="text-[22px]">📎</span>
                            <span className="text-[13px] font-medium text-dark">Click to upload receipt</span>
                            <span className="text-[11px] text-[#7E6F67]">PNG / JPG up to 5MB</span>
                        </button>
                    )}
                </div>
            </div>
        </Dialog>
    );
};

export default SettlePayoutModal;

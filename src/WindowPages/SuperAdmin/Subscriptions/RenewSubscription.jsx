import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { toast } from 'sonner';

const PLANS = [
    {
        name: 'Starter Plan',
        price: 1999,
        cycle: 'Half-yearly',
        tag: 'Basic',
        bg: 'bg-[#FFFBEB]',
        border: 'border-[#FDE68A]',
        activeRing: 'border-amber-400 ring-2 ring-amber-200 bg-[#FFFBEB]',
        badge: 'bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]',
        desc: 'For small stores',
        features: ['Up to 500 products', '2 staff accounts', 'Basic reports', 'Email support'],
    },
    {
        name: 'Growth Plan',
        price: 4999,
        cycle: 'Half-yearly',
        tag: 'Popular',
        bg: 'bg-[#EFF6FF]',
        border: 'border-[#BFDBFE]',
        activeRing: 'border-blue-400 ring-2 ring-blue-200 bg-[#EFF6FF]',
        badge: 'bg-[#DBEAFE] text-[#1E40AF] border border-[#BFDBFE]',
        desc: 'For growing businesses',
        features: ['Up to 5,000 products', '10 staff accounts', 'Advanced analytics', 'Priority support'],
    },
    {
        name: 'Pro Plan',
        price: 9999,
        cycle: 'Half-yearly',
        tag: 'Best value',
        bg: 'bg-[#F0FDF4]',
        border: 'border-[#BBF7D0]',
        activeRing: 'border-green-400 ring-2 ring-green-200 bg-[#F0FDF4]',
        badge: 'bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0]',
        desc: 'For large / multi-store businesses',
        features: ['Unlimited products', 'Unlimited staff', 'API + analytics', '24x7 support'],
    },
];

const PAYMENTS = [
    { name: 'UPI', desc: 'GPay / PhonePe / Paytm', bg: 'bg-[#F5F3FF]', border: 'border-[#DDD6FE]', active: 'border-violet-400 ring-2 ring-violet-200 bg-[#F5F3FF]', icon: '⚡' },
    { name: 'Card', desc: 'Credit / Debit card', bg: 'bg-[#EFF6FF]', border: 'border-[#BFDBFE]', active: 'border-blue-400 ring-2 ring-blue-200 bg-[#EFF6FF]', icon: '💳' },
    { name: 'Net Banking', desc: 'All major banks', bg: 'bg-[#FFFBEB]', border: 'border-[#FDE68A]', active: 'border-amber-400 ring-2 ring-amber-200 bg-[#FFFBEB]', icon: '🏦' },
    { name: 'Wallet', desc: 'Store wallet balance', bg: 'bg-[#F0FDF4]', border: 'border-[#BBF7D0]', active: 'border-green-400 ring-2 ring-green-200 bg-[#F0FDF4]', icon: '👛' },
];

const DURATIONS = [
    { label: '1 Month', months: 1 },
    { label: '3 Months', months: 3 },
    { label: '6 Months', months: 6 },
    { label: '12 Months', months: 12 },
];

const toISO = (d) => d.toISOString().slice(0, 10);
const addMonths = (iso, months) => {
    if (!iso) return '';
    const d = new Date(iso);
    d.setMonth(d.getMonth() + months);
    return toISO(d);
};
const fmt = (iso) => {
    if (!iso) return '-';
    return new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

const RenewSubscription = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const passed = location.state?.subscription || location.state?.currentPlan || null;

    const initialPlan = passed?.plan || 'Pro Plan';
    const initialPayment = passed?.paymentMethod || 'UPI';

    const [selectedPlan, setSelectedPlan] = useState(initialPlan);
    const [paymentMethod, setPaymentMethod] = useState(initialPayment);
    const [months, setMonths] = useState(6);
    const [startDate, setStartDate] = useState(toISO(new Date()));
    const [endDate, setEndDate] = useState(addMonths(toISO(new Date()), 6));
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const today = toISO(new Date());
        setSelectedPlan(passed?.plan || 'Pro Plan');
        setPaymentMethod(passed?.paymentMethod || 'UPI');
        setMonths(6);
        setStartDate(today);
        setEndDate(addMonths(today, 6));
    }, [passed?.plan, passed?.paymentMethod]);

    const plan = useMemo(() => PLANS.find((p) => p.name === selectedPlan) || PLANS[2], [selectedPlan]);
    const amount = Math.round((plan.price / 6) * months);
    const days = useMemo(() => {
        if (!startDate || !endDate) return 0;
        return Math.max(Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)), 0);
    }, [startDate, endDate]);

    const handleStartChange = (v) => {
        setStartDate(v);
        if (v) setEndDate(addMonths(v, months));
    };
    const handleDuration = (m) => {
        setMonths(m);
        if (startDate) setEndDate(addMonths(startDate, m));
    };

    const handleRenew = () => {
        if (!selectedPlan) return toast.error('Please select a plan');
        if (!startDate || !endDate) return toast.error('Please select start & end date');
        if (new Date(endDate) <= new Date(startDate)) return toast.error('End date must be after start date');
        if (!paymentMethod) return toast.error('Please select payment method');
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success(selectedPlan + ' renewed • ' + fmt(startDate) + ' - ' + fmt(endDate) + ' • ₹' + amount.toLocaleString('en-IN') + ' via ' + paymentMethod + (passed?.store ? ' for ' + passed.store : ''));
            navigate('/dashboard/subscriptions', { replace: true });
        }, 900);
    };

    const headerDes = useMemo(() => {
        if (!passed) return 'Select a plan • set dates • choose payment method and renew';
        const parts = [];
        if (passed.store) parts.push(passed.store);
        if (passed.storeCode) parts.push('• ' + passed.storeCode);
        if (passed.plan) parts.push('• Renewing ' + passed.plan);
        const txt = parts.join(' ').trim();
        return txt || 'Select a plan • set dates • choose payment method and renew';
    }, [passed]);

    return (
        <div className="w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50 pb-10">
            {/* Header */}
            <div className="flex items-center gap-4 mb-4">
                <BackButton fallbackPath="/dashboard/subscriptions" />
                <Title title="Renew Subscription" des={headerDes} />
            </div>

            {/* Passed subscription summary if available */}
            {passed && (
                <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4 mb-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                    <div className="flex items-center gap-3">
                        {passed.image && <img src={passed.image} alt={passed.plan} className="w-14 h-14 rounded-xl object-cover" />}
                        <div>
                            <p className="font-inter font-semibold text-[14px] text-dark">{passed.store || 'Store'} <span className="font-normal text-[#7E6F67]">• {passed.storeCode || passed.id}</span></p>
                            <p className="font-inter text-[13px] text-[#7E6F67]">Current: {passed.plan} • {passed.validTill || passed.nextBilling} • <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${passed.status === 'Active' ? 'bg-[#E3FFF3] text-[#00A63E]' : 'bg-[#FEE2E2] text-[#E7000B]'}`}>{passed.status}</span></p>
                        </div>
                    </div>
                    <div className="text-left md:text-right">
                        <p className="font-inter text-[11px] text-[#7E6F67] uppercase">Current plan</p>
                        <p className="font-inter font-bold text-[16px] text-dark">{passed.plan} • ₹{passed.amount?.toLocaleString()}</p>
                    </div>
                </div>
            )}

            {/* Header band */}
            <div className="rounded-2xl p-5 mb-4 bg-gradient-to-r from-[#F0FDF4] via-[#FFFBEB] to-[#EFF6FF] border border-[#E9E9E9]">
                <h2 className="font-inter font-bold text-[18px] text-dark leading-6">Renew Subscription</h2>
                <p className="font-inter text-[13px] text-[#7E6F67] mt-1">Select a plan • set dates • choose a payment method and renew</p>
            </div>

            {/* 1. Select plan */}
            <p className="font-inter font-semibold text-[14px] text-dark mb-2">1. Select plan</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PLANS.map((p) => {
                    const active = selectedPlan === p.name;
                    return (
                        <button
                            key={p.name}
                            onClick={() => setSelectedPlan(p.name)}
                            className={`text-left rounded-2xl p-4 border-2 transition ${active ? p.activeRing : `${p.bg} ${p.border} hover:shadow-sm`}`}
                        >
                            <div className="flex items-center justify-between">
                                <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${p.badge}`}>{p.tag}</span>
                                <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[12px] ${active ? 'border-green-600 bg-green-600 text-white' : 'border-gray-300 bg-white text-transparent'}`}>✓</span>
                            </div>
                            <p className="font-inter font-bold text-[16px] text-dark mt-2">{p.name}</p>
                            <p className="font-inter text-[12px] text-[#7E6F67]">{p.desc}</p>
                            <p className="font-inter font-bold text-[20px] text-dark mt-1">₹{p.price.toLocaleString('en-IN')}<span className="text-[11px] font-normal text-[#7E6F67]"> /6 mo</span></p>
                            <ul className="mt-2 flex flex-col gap-1">
                                {p.features.map((f, i) => (
                                    <li key={i} className="flex items-center gap-1.5 text-[12px] text-dark">
                                        <span className="w-4 h-4 rounded-full bg-white border border-green-200 text-green-700 flex items-center justify-center text-[10px] font-bold">✓</span>{f}
                                    </li>
                                ))}
                            </ul>
                        </button>
                    );
                })}
            </div>

            {/* 2. Dates */}
            <div className="rounded-2xl p-4 mt-4 bg-[#FFF7ED] border border-[#FDBA74]/50">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <p className="font-inter font-semibold text-[14px] text-dark">2. Billing period</p>
                    <div className="flex flex-wrap gap-2">
                        {DURATIONS.map((d) => (
                            <button
                                key={d.label}
                                onClick={() => handleDuration(d.months)}
                                className={`text-[12px] font-medium px-3 py-1.5 rounded-full border transition ${months === d.months ? 'bg-[#9A3412] text-white border-[#9A3412]' : 'bg-white text-[#9A3412] border-[#FDBA74]'}`}
                            >
                                {d.label}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className="bg-white rounded-xl border border-[#FDBA74]/60 p-3 block">
                        <span className="font-inter text-[11px] uppercase tracking-wide text-[#9A3412]">Start date</span>
                        <input type="date" value={startDate} onChange={(e) => handleStartChange(e.target.value)} className="mt-1 w-full text-[14px] font-medium text-dark outline-none bg-transparent" />
                    </label>
                    <label className="bg-white rounded-xl border border-[#FDBA74]/60 p-3 block">
                        <span className="font-inter text-[11px] uppercase tracking-wide text-[#9A3412]">End date</span>
                        <input type="date" value={endDate} min={startDate} onChange={(e) => setEndDate(e.target.value)} className="mt-1 w-full text-[14px] font-medium text-dark outline-none bg-transparent" />
                    </label>
                    <div className="bg-[#9A3412] rounded-xl p-3 text-white flex flex-col justify-center">
                        <span className="text-[11px] uppercase tracking-wide text-white/80">{months} months • {days} days</span>
                        <span className="font-inter font-semibold text-[13px] mt-1">{fmt(startDate)} → {fmt(endDate)}</span>
                    </div>
                </div>
            </div>

            {/* 3. Payment */}
            <p className="font-inter font-semibold text-[14px] text-dark mt-4 mb-2">3. Payment method</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {PAYMENTS.map((m) => {
                    const active = paymentMethod === m.name;
                    return (
                        <button
                            key={m.name}
                            onClick={() => setPaymentMethod(m.name)}
                            className={`rounded-2xl p-3.5 border-2 text-left transition ${active ? m.active : `${m.bg} ${m.border}`}`}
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

            {/* Summary */}
            <div className="rounded-2xl p-4 mt-4 bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                <div>
                    <p className="font-inter font-semibold text-[14px] text-dark">{plan.name} • {months} months</p>
                    <p className="font-inter text-[12px] text-[#7E6F67] mt-0.5">Valid from {fmt(startDate)} to {fmt(endDate)} • via {paymentMethod}</p>
                </div>
                <div className="text-left sm:text-right">
                    <p className="font-inter text-[11px] text-[#7E6F67] uppercase">Total payable</p>
                    <p className="font-inter font-bold text-[22px] text-dark">₹{amount.toLocaleString('en-IN')}</p>
                </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-end mt-6">
                <HeaderButton
                    title="Cancel"
                    onClick={() => navigate('/dashboard/subscriptions')}
                    className="bg-white border-2 border-bordrColor rounded-xl text-dark justify-center"
                    titleClass="text-black"
                    hoverClass="hover:bg-gray-50"
                    disabled={loading}
                />
                <button
                    onClick={handleRenew}
                    disabled={loading}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#16A34A] to-[#65A30D] text-white font-inter font-semibold text-[15px] hover:opacity-90 transition disabled:opacity-50"
                >
                    {loading ? 'Processing...' : `Pay ₹${amount.toLocaleString('en-IN')} & Renew`}
                </button>
            </div>
        </div>
    );
};

export default RenewSubscription;

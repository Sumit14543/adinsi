import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { toast } from 'sonner';
import { addCustomPlan } from './plansStore';

const COLOR_OPTIONS = [
    { label: 'Amber', bg: 'bg-[#FFFBEB]', border: 'border-[#FDE68A]', activeRing: 'border-amber-400 ring-2 ring-amber-200 bg-[#FFFBEB]', badge: 'bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]', dot: 'bg-amber-400' },
    { label: 'Blue', bg: 'bg-[#EFF6FF]', border: 'border-[#BFDBFE]', activeRing: 'border-blue-400 ring-2 ring-blue-200 bg-[#EFF6FF]', badge: 'bg-[#DBEAFE] text-[#1E40AF] border border-[#BFDBFE]', dot: 'bg-blue-400' },
    { label: 'Green', bg: 'bg-[#F0FDF4]', border: 'border-[#BBF7D0]', activeRing: 'border-green-400 ring-2 ring-green-200 bg-[#F0FDF4]', badge: 'bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0]', dot: 'bg-green-400' },
    { label: 'Violet', bg: 'bg-[#F5F3FF]', border: 'border-[#DDD6FE]', activeRing: 'border-violet-400 ring-2 ring-violet-200 bg-[#F5F3FF]', badge: 'bg-[#EDE9FE] text-[#5B21B6] border border-[#DDD6FE]', dot: 'bg-violet-500' },
    { label: 'Orange', bg: 'bg-[#FFF7ED]', border: 'border-[#FDBA74]', activeRing: 'border-orange-400 ring-2 ring-orange-200 bg-[#FFF7ED]', badge: 'bg-[#FFEDD5] text-[#9A3412] border border-[#FDBA74]', dot: 'bg-orange-400' },
    { label: 'Rose', bg: 'bg-[#FFF1F2]', border: 'border-[#FECDD3]', activeRing: 'border-rose-400 ring-2 ring-rose-200 bg-[#FFF1F2]', badge: 'bg-[#FFE4E6] text-[#9F1239] border border-[#FECDD3]', dot: 'bg-rose-400' },
    { label: 'Emerald', bg: 'bg-[#ECFDF5]', border: 'border-[#6EE7B7]', activeRing: 'border-emerald-400 ring-2 ring-emerald-200 bg-[#ECFDF5]', badge: 'bg-[#D1FAE5] text-[#065F46] border border-[#6EE7B7]', dot: 'bg-emerald-400' },
    { label: 'Slate', bg: 'bg-[#F8FAFC]', border: 'border-[#CBD5E1]', activeRing: 'border-slate-400 ring-2 ring-slate-200 bg-[#F8FAFC]', badge: 'bg-[#F1F5F9] text-[#334155] border border-[#CBD5E1]', dot: 'bg-slate-400' },
];

const CreateSubscription = () => {
    const navigate = useNavigate();
    const [planName, setPlanName] = useState('');
    const [price, setPrice] = useState('');
    const [cycle, setCycle] = useState('Half-yearly');
    const [tag, setTag] = useState('New');
    const [desc, setDesc] = useState('');
    const [features, setFeatures] = useState(['', '', '', '']);
    const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[3]); // default Violet
    const [loading, setLoading] = useState(false);

    const handleFeatureChange = (idx, val) => {
        const next = [...features];
        next[idx] = val;
        setFeatures(next);
    };
    const addFeatureField = () => setFeatures([...features, '']);
    const removeFeatureField = (idx) => {
        if (features.length <= 1) return;
        setFeatures(features.filter((_, i) => i !== idx));
    };

    const handleCreate = () => {
        const name = planName.trim();
        if (!name) return toast.error('Please enter plan name');
        if (!price || isNaN(Number(price)) || Number(price) <= 0) return toast.error('Please enter valid price');
        if (!cycle) return toast.error('Please select billing cycle');
        const cleanFeatures = features.map(f => f.trim()).filter(Boolean);
        if (cleanFeatures.length === 0) return toast.error('Please add at least one feature');

        const newPlan = {
            name,
            price: Number(price),
            cycle,
            tag: tag.trim() || 'New',
            bg: selectedColor.bg,
            border: selectedColor.border,
            activeRing: selectedColor.activeRing,
            badge: selectedColor.badge,
            desc: desc.trim() || `Custom ${name}`,
            features: cleanFeatures,
            popular: false,
        };

        try {
            addCustomPlan(newPlan);
        } catch (e) {
            return toast.error(e.message);
        }

        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success(`${name} created • ₹${Number(price).toLocaleString('en-IN')} / ${cycle} • will appear in Available Subscriptions`);
            navigate('/dashboard/subscriptions', { replace: true });
        }, 700);
    };

    const previewPlan = {
        name: planName || 'Your Plan',
        price: price ? Number(price) : 0,
        cycle,
        tag: tag || 'New',
        desc: desc || 'Custom plan description',
        features: features.map(f => f.trim()).filter(Boolean).length ? features.map(f => f.trim()).filter(Boolean) : ['Feature preview'],
        bg: selectedColor.bg,
        border: selectedColor.border,
        badge: selectedColor.badge,
    };

    return (
        <div className="w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50 pb-10">
            {/* Header */}
            <div className="flex items-center gap-4 mb-4">
                <BackButton fallbackPath="/dashboard/subscriptions" />
                <Title title="Create Subscription Plan" des="Define a new plan • choose color • it will appear in Available Subscriptions at /dashboard/subscriptions" />
            </div>

            {/* Header band */}
            <div className="rounded-2xl p-5 mb-4 bg-gradient-to-r from-[#F0FDF4] via-[#FFFBEB] to-[#EFF6FF] border border-[#E9E9E9]">
                <h2 className="font-inter font-bold text-[18px] text-dark leading-6">New Subscription Plan</h2>
                <p className="font-inter text-[13px] text-[#7E6F67] mt-1">Create a custom plan — pick a color — it will show alongside Starter / Growth / Pro in Available Subscriptions</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Form */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E9E9E9] p-5 md:p-6 flex flex-col gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <label className="block">
                            <span className="font-inter text-[11px] uppercase tracking-wide text-[#7E6F67]">Plan Name *</span>
                            <input
                                value={planName}
                                onChange={(e) => setPlanName(e.target.value)}
                                placeholder="e.g. Enterprise Plan"
                                className="mt-1 w-full border border-bordrColor rounded-xl px-3 py-2.5 bg-white text-[14px] font-medium text-dark outline-none placeholder:text-[#9CA3AF]"
                            />
                        </label>
                        <label className="block">
                            <span className="font-inter text-[11px] uppercase tracking-wide text-[#7E6F67]">Price (₹) *</span>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                placeholder="e.g. 14999"
                                className="mt-1 w-full border border-bordrColor rounded-xl px-3 py-2.5 bg-white text-[14px] font-medium text-dark outline-none placeholder:text-[#9CA3AF]"
                            />
                        </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <label className="block">
                            <span className="font-inter text-[11px] uppercase tracking-wide text-[#7E6F67]">Billing Cycle *</span>
                            <select
                                value={cycle}
                                onChange={(e) => setCycle(e.target.value)}
                                className="mt-1 w-full border border-bordrColor rounded-xl px-3 py-2.5 bg-white text-[14px] font-medium text-dark outline-none"
                            >
                                <option>Half-yearly</option>
                                <option>Monthly</option>
                                <option>Quarterly</option>
                                <option>Yearly</option>
                            </select>
                        </label>
                        <label className="block">
                            <span className="font-inter text-[11px] uppercase tracking-wide text-[#7E6F67]">Tag</span>
                            <input
                                value={tag}
                                onChange={(e) => setTag(e.target.value)}
                                placeholder="e.g. New, Custom, Enterprise"
                                className="mt-1 w-full border border-bordrColor rounded-xl px-3 py-2.5 bg-white text-[14px] font-medium text-dark outline-none placeholder:text-[#9CA3AF]"
                            />
                        </label>
                    </div>

                    <label className="block">
                        <span className="font-inter text-[11px] uppercase tracking-wide text-[#7E6F67]">Description</span>
                        <textarea
                            value={desc}
                            onChange={(e) => setDesc(e.target.value)}
                            placeholder="For large teams with custom needs"
                            rows={2}
                            className="mt-1 w-full border border-bordrColor rounded-xl px-3 py-2.5 bg-white text-[14px] font-medium text-dark outline-none placeholder:text-[#9CA3AF] resize-none"
                        />
                    </label>

                    {/* Color selection */}
                    <div>
                        <span className="font-inter text-[11px] uppercase tracking-wide text-[#7E6F67]">Select Color *</span>
                        <div className="mt-2 grid grid-cols-4 sm:grid-cols-8 gap-2">
                            {COLOR_OPTIONS.map((c) => {
                                const active = selectedColor.label === c.label;
                                return (
                                    <button
                                        key={c.label}
                                        type="button"
                                        onClick={() => setSelectedColor(c)}
                                        className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border-2 transition ${active ? c.activeRing : `${c.bg} ${c.border} hover:shadow-sm`}`}
                                        title={c.label}
                                    >
                                        <span className={`w-7 h-7 rounded-full ${c.dot} border-2 border-white shadow-sm flex items-center justify-center`}>
                                            {active && <span className="w-2 h-2 rounded-full bg-white"></span>}
                                        </span>
                                        <span className="font-inter text-[11px] font-medium text-dark">{c.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                        <p className="font-inter text-[11px] text-[#7E6F67] mt-2">Card background, border and badge will use this color. Preview updates instantly.</p>
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className="font-inter text-[11px] uppercase tracking-wide text-[#7E6F67]">Features *</span>
                            <button onClick={addFeatureField} type="button" className="text-[12px] font-medium px-3 py-1 rounded-full bg-[#E3FFF3] text-[#00A63E] border border-[#BBF7D0] hover:bg-[#D1FAE5]">+ Add feature</button>
                        </div>
                        <div className="flex flex-col gap-2">
                            {features.map((f, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                    <span className="w-6 h-6 rounded-full bg-[#E3FFF3] text-[#00A63E] flex items-center justify-center text-[12px] font-bold shrink-0">✓</span>
                                    <input
                                        value={f}
                                        onChange={(e) => handleFeatureChange(idx, e.target.value)}
                                        placeholder={`Feature ${idx + 1} e.g. Unlimited products`}
                                        className="flex-1 border border-bordrColor rounded-xl px-3 py-2 bg-white text-[13px] font-medium text-dark outline-none placeholder:text-[#9CA3AF]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeFeatureField(idx)}
                                        className="w-8 h-8 rounded-full border border-[#E9E9E9] bg-white flex items-center justify-center text-[#7E6F67] hover:bg-[#FEE2E2] hover:text-[#E7000B] hover:border-[#FECACA] shrink-0"
                                        title="Remove"
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                        <p className="font-inter text-[11px] text-[#7E6F67] mt-2">At least one feature required. These will be shown in the plan card.</p>
                    </div>

                    {/* Footer actions */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-end mt-2 pt-4 border-t border-[#E9E9E9]">
                        <HeaderButton
                            title="Cancel"
                            onClick={() => navigate('/dashboard/subscriptions')}
                            className="bg-white border-2 border-bordrColor rounded-xl text-dark justify-center"
                            titleClass="text-black"
                            hoverClass="hover:bg-gray-50"
                            disabled={loading}
                        />
                        <button
                            onClick={handleCreate}
                            disabled={loading}
                            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#16A34A] to-[#65A30D] text-white font-inter font-semibold text-[14px] hover:opacity-90 transition disabled:opacity-50"
                        >
                            {loading ? 'Creating...' : 'Create Plan'}
                        </button>
                    </div>
                </div>

                {/* Preview */}
                <div className="lg:col-span-1">
                    <p className="font-inter font-semibold text-[13px] text-dark mb-2">Preview</p>
                    <div className={`rounded-2xl p-5 border-2 flex flex-col ${previewPlan.bg} ${previewPlan.border}`}>
                        <div className="flex items-center justify-between">
                            <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${previewPlan.badge}`}>{previewPlan.tag}</span>
                            <span className="text-[11px] font-semibold px-2 py-1 rounded-full bg-[#E3FFF3] text-[#00A63E] border border-[#BBF7D0]">Preview</span>
                        </div>
                        <h4 className="font-inter font-bold text-[18px] text-dark mt-3">{previewPlan.name}</h4>
                        <p className="font-inter text-[12px] text-[#7E6F67] mt-0.5">{previewPlan.desc}</p>
                        <p className="font-inter font-bold text-[28px] text-dark mt-3">₹{previewPlan.price ? previewPlan.price.toLocaleString('en-IN') : '0'}<span className="text-[12px] font-normal text-[#7E6F67]"> /{previewPlan.cycle === 'Half-yearly' ? '6 mo' : previewPlan.cycle}</span></p>
                        <p className="font-inter text-[11px] text-[#7E6F67]">{previewPlan.cycle} billing</p>
                        <ul className="mt-4 flex flex-col gap-2">
                            {previewPlan.features.map((f, i) => (
                                <li key={i} className="flex items-center gap-2 text-[13px] text-dark">
                                    <span className="w-5 h-5 rounded-full bg-white border border-green-200 text-green-700 flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
                                    <span className="font-inter">{f}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-5 w-full py-2.5 rounded-xl bg-green text-white font-inter font-semibold text-[14px] text-center">Choose {previewPlan.name.split(' ')[0] || 'Plan'}</div>
                        <p className="text-center font-inter text-[11px] text-[#7E6F67] mt-2">Will appear in Available Subscriptions</p>
                    </div>
                    <div className="mt-4 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] p-3">
                        <p className="font-inter text-[12px] font-semibold text-[#92400E]">Where will it show?</p>
                        <p className="font-inter text-[12px] text-[#7E6F67] mt-1">After creation, open <span className="font-semibold text-dark">/dashboard/subscriptions</span> → <span className="font-semibold text-dark">Available Subscriptions</span> tab. Your new plan will be listed with Starter/Growth/Pro.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateSubscription;

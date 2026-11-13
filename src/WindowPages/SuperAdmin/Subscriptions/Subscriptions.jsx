import React, {useMemo, useState, useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { PlusIcon, SearchIcon } from '../../../assets/SvgIcons/SvgIcons';
import RenewSubscriptionModal from '../store/components/RenewSubscriptionModal';
import { toast } from 'sonner';
import { getAllPlans, getAllPlanFeatures } from './plansStore';

const DemoPagedTable = ({ data, columns, onRowClick, emptyMessage, pageSize = 10 }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const totalResults = data.length;
    const totalPages = Math.max(Math.ceil(totalResults / pageSize), 1);

    React.useEffect(() => {
        if (currentPage > totalPages) setCurrentPage(1);
    }, [currentPage, totalPages]);

    const startIndex = (currentPage - 1) * pageSize;
    const paginatedData = data.slice(startIndex, startIndex + pageSize);

    return (
        <DataTable
            data={paginatedData}
            columns={columns}
            showPagination={true}
            currentPage={currentPage}
            totalPages={totalPages}
            totalResults={totalResults}
            onPageChange={setCurrentPage}
            rowsPerPage={pageSize}
            emptyMessage={emptyMessage}
            onRowClick={onRowClick}
        />
    );
};

const PLAN_FEATURES = {
    'Starter Plan': [
        'Up to 500 products',
        '2 staff accounts',
        'Basic sales reports',
        'Email support',
        '1 store location',
    ],
    'Growth Plan': [
        'Up to 5,000 products',
        '10 staff accounts',
        'Advanced analytics & reports',
        'Priority chat + email support',
        'Up to 3 store locations',
        'Offers, coupons & promotions',
    ],
    'Pro Plan': [
        'Unlimited products & orders',
        'Unlimited staff accounts',
        'All analytics + API access',
        '24x7 dedicated support',
        'Multi-store management',
        'Custom integrations & POS',
    ],
};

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
        popular: false,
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
        popular: true,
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
        popular: false,
    },
];

const subscriptionsDataSeed = [
    { id: 'S-312', store: 'Mumbai Central Store', storeCode: 'MUM-CS-001', plan: 'Pro Plan', startDate: '08 Sep 2026', validTill: '08 Oct 2026', nextBilling: '08 Oct 2026', amount: 9999, status: 'Active', paymentMethod: 'UPI', txnId: 'UPI-90225', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub12/80/80' },
    { id: 'S-310', store: 'Delhi South Store', storeCode: 'DEL-CS-003', plan: 'Pro Plan', startDate: '14 Jun 2026', nextBilling: '20 Sep 2026', validTill: '20 Sep 2026', amount: 9999, status: 'Active', paymentMethod: 'Card', txnId: 'CARD-44102', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub10/80/80' },
    { id: 'S-303', store: 'Bangalore East Store', storeCode: 'BLR-CS-007', plan: 'Pro Plan', startDate: '20 Jun 2026', nextBilling: '20 Dec 2026', validTill: '20 Dec 2026', amount: 9999, status: 'Active', paymentMethod: 'Net Banking', txnId: 'NB-77811', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub3/80/80' },
    { id: 'S-302', store: 'Pune City Store', storeCode: 'PUN-CS-002', plan: 'Growth Plan', startDate: '15 May 2026', nextBilling: '15 Nov 2026', validTill: '15 Nov 2026', amount: 4999, status: 'Active', paymentMethod: 'UPI', txnId: 'UPI-77120', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub2/80/80' },
    { id: 'S-307', store: 'Chennai North Store', storeCode: 'CHE-CS-005', plan: 'Starter Plan', startDate: '05 Mar 2026', nextBilling: '25 Sep 2026', validTill: '25 Sep 2026', amount: 1999, status: 'Active', paymentMethod: 'Wallet', txnId: 'WLT-33018', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub7/80/80' },
    { id: 'S-301', store: 'Kolkata West Store', storeCode: 'KOL-CS-009', plan: 'Starter Plan', startDate: '01 Apr 2026', nextBilling: '01 Oct 2026', validTill: '01 Oct 2026', amount: 1999, status: 'Active', paymentMethod: 'Card', txnId: 'CARD-11980', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub1/80/80' },
    { id: 'S-304', store: 'Hyderabad Gachibowli', storeCode: 'HYD-CS-011', plan: 'Starter Plan', startDate: '10 Jan 2026', nextBilling: '10 Apr 2026', validTill: '10 Jul 2026', amount: 1999, status: 'Expired', paymentMethod: 'UPI', txnId: 'UPI-55190', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub4/80/80' },
    { id: 'S-305', store: 'Jaipur Central', storeCode: 'JAI-CS-004', plan: 'Growth Plan', startDate: '12 Feb 2026', nextBilling: '12 May 2026', validTill: '12 Aug 2026', amount: 4999, status: 'Expired', paymentMethod: 'Card', txnId: 'CARD-66234', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub5/80/80' },
    { id: 'S-306', store: 'Mumbai Central Store', storeCode: 'MUM-CS-001', plan: 'Pro Plan', startDate: '25 Aug 2025', nextBilling: '25 Feb 2026', validTill: '25 Feb 2026', amount: 9999, status: 'Expired', paymentMethod: 'Net Banking', txnId: 'NB-20871', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub6/80/80' },
    { id: 'S-308', store: 'Ahmedabad One', storeCode: 'AMD-CS-006', plan: 'Growth Plan', startDate: '18 Jul 2025', nextBilling: '18 Jan 2026', validTill: '18 Jan 2026', amount: 4999, status: 'Expired', paymentMethod: 'UPI', txnId: 'UPI-40912', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub8/80/80' },
    { id: 'S-309', store: 'Lucknow Downtown', storeCode: 'LKO-CS-008', plan: 'Starter Plan', startDate: '22 Apr 2025', nextBilling: '22 Oct 2025', validTill: '22 Oct 2025', amount: 1999, status: 'Expired', paymentMethod: 'Wallet', txnId: 'WLT-18765', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub9/80/80' },
    { id: 'S-311', store: 'Indore Trade Center', storeCode: 'IND-CS-010', plan: 'Growth Plan', startDate: '30 Nov 2025', nextBilling: '30 May 2026', validTill: '30 May 2026', amount: 4999, status: 'Expired', paymentMethod: 'Card', txnId: 'CARD-77345', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub11/80/80' },
];

const Subscriptions = () => {
    const navigate = useNavigate();
    const [subscriptionsData] = useState(subscriptionsDataSeed);
    const [selectedSubscription, setSelectedSubscription] = useState(null);
    const [showRenewDialog, setShowRenewDialog] = useState(false);
    const [renewTargetPlan, setRenewTargetPlan] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [selectedSubTab, setSelectedSubTab] = useState(() => {
        try {
            const params = new URLSearchParams(window.location.search);
            const q = (params.get('tab') || '').toLowerCase().trim();
            if (q === 'history' || q === 'subscription-history') return 'Subscription History';
            if (q === 'available' || q === 'available-subscriptions') return 'Available Subscriptions';
            const saved = sessionStorage.getItem('subscriptions_subtab');
            if (saved && (saved === 'Available Subscriptions' || saved === 'Subscription History')) return saved;
        } catch {}
        return 'Available Subscriptions';
    });

    React.useEffect(() => {
        try {
            sessionStorage.setItem('subscriptions_subtab', selectedSubTab);
            const url = new URL(window.location.href);
            if (selectedSubTab === 'Subscription History') url.searchParams.set('tab', 'history');
            else url.searchParams.delete('tab');
            window.history.replaceState(window.history.state, '', url.pathname + url.search);
        } catch {}
    }, [selectedSubTab]);
    const [allPlans, setAllPlans] = useState(() => getAllPlans());
    const allPlanFeatures = useMemo(() => getAllPlanFeatures(), [allPlans]);

    // Refresh plans when tab switches or when coming back from create page
    React.useEffect(() => {
        setAllPlans(getAllPlans());
    }, [selectedSubTab]);

    React.useEffect(() => {
        const onFocus = () => setAllPlans(getAllPlans());
        window.addEventListener('focus', onFocus);
        window.addEventListener('storage', onFocus);
        return () => {
            window.removeEventListener('focus', onFocus);
            window.removeEventListener('storage', onFocus);
        };
    }, []);

    const currentPlan = subscriptionsData.find((s) => s.status === 'Active') || subscriptionsData[0];
    // For Renew modal: if user clicked a specific plan from Available tab, use that, else fallback to currentPlan
    const renewPlan = renewTargetPlan ? subscriptionsData.find((s) => s.plan === renewTargetPlan) || { plan: renewTargetPlan, paymentMethod: 'UPI' } : currentPlan;

    const getDaysLeft = (validTill) => {
        if (!validTill) return '-';
        const diff = Math.ceil((new Date(validTill) - new Date()) / (1000 * 60 * 60 * 24));
        if (isNaN(diff)) return '-';
        if (diff < 0) return 'Expired';
        return `${diff} days left`;
    };

    const handleChoosePlan = (planName) => {
        setRenewTargetPlan(planName);
        setShowRenewDialog(true);
    };

    const handleRenewClose = () => {
        setShowRenewDialog(false);
        // keep target for next open? reset after close timeout
        setTimeout(() => setRenewTargetPlan(null), 300);
    };

    const stats = useMemo(() => {
        const active = subscriptionsData.filter((s) => s.status === 'Active').length;
        const expired = subscriptionsData.filter((s) => s.status === 'Expired').length;
        const totalRevenue = subscriptionsData.reduce((acc, s) => acc + s.amount, 0);
        const proCount = subscriptionsData.filter((s) => s.plan === 'Pro Plan').length;
        return { total: subscriptionsData.length, active, expired, totalRevenue, proCount };
    }, [subscriptionsData]);

    const filteredData = useMemo(() => {
        let data = [...subscriptionsData];
        if (statusFilter !== 'All') {
            data = data.filter((s) => s.status === statusFilter);
        }
        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase();
            data = data.filter((s) =>
                s.plan.toLowerCase().includes(term) ||
                s.store.toLowerCase().includes(term) ||
                s.storeCode.toLowerCase().includes(term) ||
                s.id.toLowerCase().includes(term) ||
                s.paymentMethod.toLowerCase().includes(term) ||
                s.txnId.toLowerCase().includes(term)
            );
        }
        return data;
    }, [subscriptionsData, searchTerm, statusFilter]);

    const subscriptionsColumns = [
        {
            header: 'STORE',
            accessor: 'store',
            minWidth: '170px',
            render: (row) => (
                <div className="flex flex-col px-2">
                    <span className="font-medium text-dark text-[13px]">{row.store}</span>
                    <span className="text-[11px] text-[#7E6F67]">{row.storeCode} • {row.id}</span>
                </div>
            ),
        },
        { header: 'PLAN', accessor: 'plan', minWidth: '140px', render: (row) => <span className="font-medium text-dark">{row.plan}</span> },
        { header: 'PURCHASED ON', accessor: 'startDate', minWidth: '120px', render: (row) => <span className="text-[#7E6F67] text-[13px]">{row.startDate}</span> },
        { header: 'VALID TILL', accessor: 'validTill', minWidth: '120px', render: (row) => <span className="text-[#7E6F67] text-[13px]">{row.validTill || row.nextBilling}</span> },
        {
            header: 'DAYS LEFT',
            accessor: 'daysLeft',
            minWidth: '130px',
            render: (row) => {
                const raw = row.validTill || row.nextBilling;
                if (!raw) return <span className="text-[#7E6F67] text-[12px]">-</span>;
                const diff = Math.ceil((new Date(raw) - new Date()) / (1000 * 60 * 60 * 24));
                if (isNaN(diff)) return <span className="text-[#7E6F67] text-[12px]">-</span>;
                if (diff < 0) {
                    return <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-[#FEE2E2] text-[#E7000B] border border-[#FECACA]">Expired</span>;
                }
                if (diff <= 10) {
                    return <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-[#FEE2E2] text-[#E7000B] border border-[#FECACA]">{diff} days left</span>;
                }
                if (diff <= 30) {
                    return <span className="text-[12px] font-medium px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">{diff} days left</span>;
                }
                return <span className="text-[12px] font-medium px-2.5 py-1 rounded-full bg-[#E3FFF3] text-[#00A63E] border border-[#BBF7D0]">{diff} days left</span>;
            },
        },
        { header: 'AMOUNT', accessor: 'amount', render: (row) => <span className="font-medium">₹{row.amount.toLocaleString()}</span> },
        { header: 'PAYMENT', accessor: 'paymentMethod', minWidth: '110px', render: (row) => <span className="text-xs font-medium px-2 py-1 rounded-lg bg-[#F1F5F9] text-[#334155] border border-[#E2E8F0]">{row.paymentMethod || '-'}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    Active: 'text-[#00A63E] bg-[#E3FFF3]',
                    Expired: 'text-[#E7000B] bg-[#FEE2E2]',
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            },
        },
        {
            header: 'ACTION',
            accessor: 'action',
            minWidth: '110px',
            render: (row) => (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate('/dashboard/subscriptions/renew', { state: { subscription: row } });
                    }}
                    className="px-4 py-1.5 rounded-xl bg-green text-white text-[12px] font-semibold hover:bg-green-600 transition"
                >
                    Renew
                </button>
            ),
        },
    ];

    const subTabs = [
        { title: 'Available Subscriptions', count: allPlans.length },
        { title: 'Store Subscriptions', count: subscriptionsData.length },
    ];
    const selectedIndex = Math.max(subTabs.findIndex(t => t.title === selectedSubTab), 0);

    return (
        <div className="w-full h-full px-6 py-4 overflow-y-auto hide-scrollbar flex flex-col bg-gray-50">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
                <Title
                    title="Subscriptions"
                    des="Manage all store subscriptions • plans, validity, and payment history"
                />
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate('/dashboard/subscriptions/create')}
                        className="px-5 py-2.5 rounded-xl bg-green text-white font-inter font-medium text-[14px] hover:bg-green-600 transition-colors flex items-center gap-2"
                    >
                        <PlusIcon width={16} height={16} stroke={'#fff'} />
                        Create Subscription
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="bg-white rounded-xl p-4 border border-bordrColor">
                    <div className="flex items-center justify-between mb-1">
                        <span className="text-2xl font-bold text-[#0F766E]">{stats.total}</span>
                        <span className="w-9 h-9 rounded-xl bg-[#CCFBF1] flex items-center justify-center text-[16px]">📦</span>
                    </div>
                    <span className="text-sm font-normal text-[#7E6F67]">Total Subscriptions</span>
                </div>
                <div className="bg-white rounded-xl p-4 border border-bordrColor">
                    <div className="flex items-center justify-between mb-1">
                        <span className="text-2xl font-bold text-[#00A63E]">{stats.active}</span>
                        <span className="w-9 h-9 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[16px]">✓</span>
                    </div>
                    <span className="text-sm font-normal text-[#7E6F67]">Active Plans</span>
                </div>
                <div className="bg-white rounded-xl p-4 border border-bordrColor">
                    <div className="flex items-center justify-between mb-1">
                        <span className="text-2xl font-bold text-[#E7000B]">{stats.expired}</span>
                        <span className="w-9 h-9 rounded-xl bg-[#FEE2E2] flex items-center justify-center text-[16px]">⏰</span>
                    </div>
                    <span className="text-sm font-normal text-[#7E6F67]">Expired / Due</span>
                </div>
                <div className="bg-white rounded-xl p-4 border border-bordrColor">
                    <div className="flex items-center justify-between mb-1">
                        <span className="text-2xl font-bold text-dark">₹{stats.totalRevenue.toLocaleString()}</span>
                        <span className="w-9 h-9 rounded-xl bg-[#FEF3C7] flex items-center justify-center text-[16px]">₹</span>
                    </div>
                    <span className="text-sm font-normal text-[#7E6F67]">Total Revenue (All Plans)</span>
                </div>
            </div>

            {/* Sub Tabs inside Subscriptions - fixed small width */}
            <div className="inline-flex gap-2 bg-[#E1E2E080] p-1 rounded-2xl mb-4 w-fit">
                {subTabs.map((item) => (
                    <button
                        key={item.title}
                        onClick={() => setSelectedSubTab(item.title)}
                        className={`px-5 py-2 rounded-xl text-[13px] font-medium transition-colors flex items-center justify-center gap-2 whitespace-nowrap min-w-[170px] ${selectedSubTab === item.title ? 'bg-white text-dark shadow-sm' : 'text-[#7E6F67] hover:text-dark'}`}
                    >
                        <span>{item.title}</span>
                        <span className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-full ${selectedSubTab === item.title ? 'bg-[#E3FFF3] text-[#00A63E]' : 'bg-white/60 text-[#7E6F67]'}`}>{item.count}</span>
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            {selectedSubTab === 'Available Subscriptions' && (
                <div className="flex flex-col gap-4">
                    <div className="bg-white rounded-xl border border-[#E9E9E9] p-5 md:p-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
                            <div>
                                <h3 className="font-inter font-semibold text-[16px] text-dark">Available Subscriptions</h3>
                                <p className="font-inter text-[13px] text-[#7E6F67] mt-0.5">Choose a plan that fits your store • All plans are half-yearly • Renew anytime</p>
                            </div>
                            <p className="font-inter text-[12px] text-[#7E6F67] bg-[#F8FAF8] border border-[#EEF2EE] rounded-full px-3 py-1.5">{allPlans.length} plans • UPI • Card • Net Banking • Wallet</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {allPlans.map((p) => {
                                const isCurrent = currentPlan?.plan === p.name;
                                return (
                                    <div
                                        key={p.name}
                                        className={`relative rounded-2xl p-5 border-2 flex flex-col ${p.bg} ${p.border} ${isCurrent ? 'ring-2 ring-green-200' : ''} hover:shadow-md transition-shadow`}
                                    >
                                        {p.popular && (
                                            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#2563EB] text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow">★ Most Popular</span>
                                        )}
                                        <div className="flex items-center justify-between">
                                            <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${p.badge}`}>{p.tag}</span>
                                            {isCurrent && <span className="text-[11px] font-semibold px-2 py-1 rounded-full bg-[#00A63E] text-white">● Current</span>}
                                        </div>
                                        <h4 className="font-inter font-bold text-[18px] text-dark mt-3">{p.name}</h4>
                                        <p className="font-inter text-[12px] text-[#7E6F67] mt-0.5">{p.desc}</p>
                                        <p className="font-inter font-bold text-[28px] text-dark mt-3">₹{p.price.toLocaleString()}<span className="text-[12px] font-normal text-[#7E6F67]"> /6 mo</span></p>
                                        <p className="font-inter text-[11px] text-[#7E6F67]">{p.cycle} billing</p>
                                        <ul className="mt-4 flex flex-col gap-2 flex-1">
                                            {p.features.map((f, i) => (
                                                <li key={i} className="flex items-center gap-2 text-[13px] text-dark">
                                                    <span className="w-5 h-5 rounded-full bg-white border border-green-200 text-green-700 flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
                                                    <span className="font-inter">{f}</span>
                                                </li>
                                            ))}
                                            {/* extra features from PLAN_FEATURES for completeness */}
                                            {(allPlanFeatures[p.name] || p.features || []).slice(p.features.length).map((f, i) => (
                                                <li key={`extra-${i}`} className="flex items-center gap-2 text-[13px] text-dark">
                                                    <span className="w-5 h-5 rounded-full bg-white border border-green-200 text-green-700 flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
                                                    <span className="font-inter">{f}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <button
                                            onClick={() => handleChoosePlan(p.name)}
                                            className={`mt-5 w-full py-2.5 rounded-xl font-inter font-semibold text-[14px] transition-colors ${isCurrent ? 'bg-white border-2 border-green-300 text-green-700 hover:bg-green-50' : 'bg-green text-white hover:bg-green-600'}`}
                                        >
                                            {isCurrent ? 'Renew Again' : `Choose ${p.name.split(' ')[0]}`}
                                        </button>
                                        <p className="text-center font-inter text-[11px] text-[#7E6F67] mt-2">Half-yearly • Cancel anytime</p>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="mt-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                            <div>
                                <p className="font-inter font-semibold text-[13px] text-dark">Need help choosing?</p>
                                <p className="font-inter text-[12px] text-[#7E6F67] mt-0.5">Compare features • Starter for 500 products, Growth for 5k, Pro for unlimited + API.</p>
                            </div>
                            <button onClick={() => toast.info('Contact sales: support@adinsi.com')} className="px-4 py-2 rounded-xl bg-white border border-bordrColor text-dark font-medium text-[13px] hover:bg-gray-50 shrink-0">Contact Sales</button>
                        </div>
                    </div>
                </div>
            )}

            {selectedSubTab === 'Store Subscriptions' && (
                <div className="bg-white rounded-xl border border-[#E9E9E9] p-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
                        <div>
                            <h1 className="font-inter font-medium text-[18px] text-dark leading-6">Store Subscriptions</h1>
                            <p className="font-inter text-[12px] text-[#7E6F67] mt-0.5">{filteredData.length} of {subscriptionsData.length} records • Plan details, validity, and payment method • Click row for details</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-2 border border-bordrColor rounded-xl px-3 py-2 bg-white">
                                <SearchIcon />
                                <input
                                    placeholder="Search store, plan, txn..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="font-inter text-[13px] outline-none bg-transparent w-44 md:w-56 placeholder:text-[#9CA3AF]"
                                />
                            </div>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="border border-bordrColor rounded-xl px-3 py-2 bg-white text-[13px] font-medium text-dark outline-none"
                            >
                                <option value="All">All Status</option>
                                <option value="Active">Active</option>
                                <option value="Expired">Expired</option>
                            </select>
                        </div>
                    </div>
                    <DemoPagedTable
                        data={filteredData}
                        columns={subscriptionsColumns}
                        emptyMessage="No subscriptions found"
                        onRowClick={(row) => setSelectedSubscription(row)}
                    />
                </div>
            )}

            {/* Details Dialog */}
            {selectedSubscription && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedSubscription(null)}
                    title="Subscription Details"
                    size="xl"
                >
                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="md:w-1/2 bg-[#F7F7F7] rounded-2xl flex flex-col items-center justify-center p-6 gap-3">
                            <img
                                src={selectedSubscription.image}
                                alt={selectedSubscription.plan}
                                className="w-24 h-24 object-cover rounded-2xl"
                            />
                            <p className="font-inter font-bold text-[24px] text-dark leading-8">{selectedSubscription.plan}</p>
                            <p className="font-inter font-normal text-[13px] text-[#7E6F67]">₹{selectedSubscription.amount.toLocaleString()}/half-year • {selectedSubscription.store}</p>
                            <div className="w-full bg-white rounded-xl p-3 border border-[#E9E9E9] mt-2">
                                <p className="font-inter font-medium text-[12px] text-dark mb-2">Features included</p>
                                <ul className="flex flex-col gap-1.5">
                                    {(allPlanFeatures[selectedSubscription.plan] || []).map((f, i) => (
                                        <li key={i} className="flex items-start gap-2 text-[12px] text-[#7E6F67]">
                                            <span className="w-4 h-4 rounded-full bg-[#E3FFF3] text-[#00A63E] flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="md:w-1/2 flex flex-col gap-4">
                            <div>
                                <p className="font-inter font-medium text-[24px] text-dark leading-7">{selectedSubscription.plan}</p>
                                <p className="font-inter font-normal text-[13px] text-[#7E6F67] mt-1">{selectedSubscription.id} • {selectedSubscription.billingCycle || 'Half-yearly'} • {selectedSubscription.storeCode}</p>
                                <p className="font-inter font-normal text-[12px] text-[#7E6F67] mt-0.5">{selectedSubscription.store}</p>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <div className="flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]">
                                    <p className="font-inter font-normal text-[12px] text-[#7E6F67]">Purchased On</p>
                                    <p className="font-inter font-medium text-[14px] text-dark mt-1">{selectedSubscription.startDate}</p>
                                </div>
                                <div className="flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]">
                                    <p className="font-inter font-normal text-[12px] text-[#7E6F67]">Valid Till</p>
                                    <p className="font-inter font-medium text-[14px] text-dark mt-1">{selectedSubscription.validTill || selectedSubscription.nextBilling}</p>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <div className="flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]">
                                    <p className="font-inter font-normal text-[12px] text-[#7E6F67]">Days Left</p>
                                    {(() => {
                                        const raw = selectedSubscription.validTill || selectedSubscription.nextBilling;
                                        const diff = Math.ceil((new Date(raw) - new Date()) / (1000 * 60 * 60 * 24));
                                        if (!raw || isNaN(diff)) return <p className="font-inter font-medium text-[14px] text-dark mt-1">-</p>;
                                        if (diff < 0) return <span className="inline-block mt-1 text-xs font-semibold px-2 py-1 rounded-full bg-[#FEE2E2] text-[#E7000B] border border-[#FECACA]">Expired</span>;
                                        if (diff <= 10) return <span className="inline-block mt-1 text-xs font-semibold px-2 py-1 rounded-full bg-[#FEE2E2] text-[#E7000B] border border-[#FECACA]">{diff} days left</span>;
                                        if (diff <= 30) return <span className="inline-block mt-1 text-xs font-medium px-2 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">{diff} days left</span>;
                                        return <span className="inline-block mt-1 text-xs font-medium px-2 py-1 rounded-full bg-[#E3FFF3] text-[#00A63E] border border-[#BBF7D0]">{diff} days left</span>;
                                    })()}
                                </div>
                                <div className="flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]">
                                    <p className="font-inter font-normal text-[12px] text-[#7E6F67]">Amount</p>
                                    <p className="font-inter font-medium text-[14px] text-dark mt-1">₹{selectedSubscription.amount.toLocaleString()}</p>
                                </div>
                                <div className="flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]">
                                    <p className="font-inter font-normal text-[12px] text-[#7E6F67]">Status</p>
                                    <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedSubscription.status === 'Active' ? 'text-[#00A63E] bg-[#E3FFF3]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                        {selectedSubscription.status}
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <div className="flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]">
                                    <p className="font-inter font-normal text-[12px] text-[#7E6F67]">Payment Method</p>
                                    <p className="font-inter font-medium text-[14px] text-dark mt-1">{selectedSubscription.paymentMethod || '-'}</p>
                                </div>
                                <div className="flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]">
                                    <p className="font-inter font-normal text-[12px] text-[#7E6F67]">Transaction ID</p>
                                    <p className="font-inter font-medium text-[14px] text-dark mt-1">{selectedSubscription.txnId || '-'}</p>
                                </div>
                            </div>
                            <div className="flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3">
                                <p className="font-inter font-normal text-[12px] text-[#7E6F67]">Store</p>
                                <p className="font-inter font-medium text-[14px] text-dark mt-1">{selectedSubscription.store} ({selectedSubscription.storeCode})</p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            <RenewSubscriptionModal
                isOpen={showRenewDialog}
                onClose={handleRenewClose}
                currentPlan={renewPlan}
                onSuccess={handleRenewClose}
            />
        </div>
    );
};

export default Subscriptions;

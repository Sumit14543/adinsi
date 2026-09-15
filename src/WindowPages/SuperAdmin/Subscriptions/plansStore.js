export const DEFAULT_PLANS = [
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

export const DEFAULT_PLAN_FEATURES = {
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

const STORAGE_KEY = 'customSubscriptionPlans';

export const getCustomPlans = () => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

export const getAllPlans = () => {
    return [...DEFAULT_PLANS, ...getCustomPlans()];
};

export const getAllPlanFeatures = () => {
    const custom = getCustomPlans();
    const map = { ...DEFAULT_PLAN_FEATURES };
    custom.forEach(p => {
        if (p.name && Array.isArray(p.features)) {
            map[p.name] = p.features;
        }
    });
    return map;
};

export const addCustomPlan = (plan) => {
    const custom = getCustomPlans();
    // prevent duplicate name
    if (custom.some(p => p.name.toLowerCase() === plan.name.toLowerCase()) || DEFAULT_PLANS.some(p => p.name.toLowerCase() === plan.name.toLowerCase())) {
        throw new Error('Plan name already exists');
    }
    const updated = [...custom, plan];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
};

// Helper to generate style for custom plan based on price or index
export const getCustomPlanStyle = (index) => {
    const styles = [
        {
            bg: 'bg-[#F5F3FF]',
            border: 'border-[#DDD6FE]',
            activeRing: 'border-violet-400 ring-2 ring-violet-200 bg-[#F5F3FF]',
            badge: 'bg-[#EDE9FE] text-[#5B21B6] border border-[#DDD6FE]',
        },
        {
            bg: 'bg-[#FFF7ED]',
            border: 'border-[#FDBA74]',
            activeRing: 'border-orange-400 ring-2 ring-orange-200 bg-[#FFF7ED]',
            badge: 'bg-[#FFEDD5] text-[#9A3412] border border-[#FDBA74]',
        },
        {
            bg: 'bg-[#FEF2F2]',
            border: 'border-[#FECACA]',
            activeRing: 'border-red-400 ring-2 ring-red-200 bg-[#FEF2F2]',
            badge: 'bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA]',
        },
        {
            bg: 'bg-[#ECFDF5]',
            border: 'border-[#6EE7B7]',
            activeRing: 'border-emerald-400 ring-2 ring-emerald-200 bg-[#ECFDF5]',
            badge: 'bg-[#D1FAE5] text-[#065F46] border border-[#6EE7B7]',
        },
    ];
    return styles[index % styles.length];
};

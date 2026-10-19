import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import { ClipBoardIcon, CheckCircleIcon, UserIcon, StoreIcon, PhoneIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../../hooks/useAuth';

// Sample product dataset mapped by Order ID (as Picklist ID)
const defaultProductsByOrder = {
    'ORD-2024-1234': [
        { name: 'Organic Hass Avocado (500g)', category: 'Fresh Produce', sku: 'SKU-AVO-001', qty: '1 Pcs', status: 'Picked' },
        { name: 'Almond Milk Unsweetened (1L)', category: 'Dairy & Alternatives', sku: 'SKU-ALM-102', qty: '1 L', status: 'Picked' },
        { name: 'Greek Yogurt & Dips (250g)', category: 'Dairy & Chilled', sku: 'SKU-YOG-025', qty: '1 Pack', status: 'Picked' }
    ],
    'ORD-2024-1235': [
        { name: 'Fresh Farm Eggs (Pack of 12)', category: 'Dairy & Eggs', sku: 'SKU-EGG-012', qty: '1 Pack', status: 'Pending' },
        { name: 'Whole Wheat Bread (400g)', category: 'Bakery', sku: 'SKU-BRD-004', qty: '1 Pcs', status: 'Pending' }
    ],
    'ORD-2024-1236': [
        { name: 'Premium Basmati Rice (5kg)', category: 'Grains & Rice', sku: 'SKU-RIC-501', qty: '1 Bag', status: 'Picked' },
        { name: 'Extra Virgin Olive Oil (1L)', category: 'Oils & Cooking', sku: 'SKU-OIL-100', qty: '1 Bottle', status: 'Picked' }
    ],
    'ORD-2024-1237': [
        { name: 'Organic Green Apples (1kg)', category: 'Fresh Produce', sku: 'SKU-APP-101', qty: '1 Pack', status: 'Picked' }
    ],
    'ORD-2024-1238': [
        { name: 'Arabica Coffee Beans (250g)', category: 'Beverages', sku: 'SKU-COF-250', qty: '2 Pcs', status: 'Pending' },
        { name: 'Oat Milk Barista Blend (1L)', category: 'Dairy & Alternatives', sku: 'SKU-OAT-100', qty: '1 L', status: 'Pending' }
    ],
    'ORD-2024-1239': [
        { name: 'Fresh Paneer (200g)', category: 'Dairy & Chilled', sku: 'SKU-PAN-200', qty: '1 Pack', status: 'Picked' }
    ],
    'ORD-2024-1240': [
        { name: 'Organic Hass Avocado (500g)', category: 'Fresh Produce', sku: 'SKU-AVO-001', qty: '1 Pcs', status: 'Picked' },
        { name: 'Almond Milk Unsweetened (1L)', category: 'Dairy & Alternatives', sku: 'SKU-ALM-102', qty: '1 L', status: 'Picked' },
        { name: 'Whole Wheat Bread (400g)', category: 'Bakery', sku: 'SKU-BRD-004', qty: '1 Pcs', status: 'Picked' }
    ],
    // Backwards compatibility with any legacy picklist keys
    'PL-2024-001': [
        { name: 'Organic Hass Avocado (500g)', category: 'Fresh Produce', sku: 'SKU-AVO-001', qty: '1 Pcs', status: 'Picked' },
        { name: 'Almond Milk Unsweetened (1L)', category: 'Dairy & Alternatives', sku: 'SKU-ALM-102', qty: '1 L', status: 'Picked' },
        { name: 'Greek Yogurt & Dips (250g)', category: 'Dairy & Chilled', sku: 'SKU-YOG-025', qty: '1 Pack', status: 'Picked' }
    ]
};

// Fallback dummy picklist if user navigates directly
const fallbackPicklist = {
    id: 1,
    order: 'ORD-2024-1234',
    picklist: 'ORD-2024-1234',
    store: 'Mumbai Central Store',
    storeCode: 'STR-MUM-01',
    storePhone: '+91 98765 43210',
    storeAddress: 'Unit 4, Phoenix Marketcity, Kurla, Mumbai - 400070',
    customer: {
        name: 'Rahul Sharma',
        phone: '+91 98765 43210'
    },
    items: { picked: 3, total: 3 },
    assignedTo: 'Picker 1',
    priority: 'HIGH',
    status: 'Packing',
    action: 'Pick'
};

const PicklistDetails = () => {
    const location = useLocation();
    const { user } = useAuth();
    const normalizedRole = String(user?.user_type || '').toUpperCase();
    const isSuperAdminOnly = Boolean(user && (normalizedRole === 'SUPER_ADMIN' || normalizedRole === 'SA'));

    const picklist = location.state?.picklist || fallbackPicklist;
    const fallbackPath = location.state?.from || '/dashboard/picklist-packing';

    // Status state initialized from picklist or localStorage
    const [currentStatus, setCurrentStatus] = useState(() => {
        try {
            const saved = localStorage.getItem('ch_picklist_statuses');
            if (saved) {
                const parsed = JSON.parse(saved);
                if (parsed[picklist.order]) {
                    return parsed[picklist.order];
                }
            }
        } catch (e) {
            console.error('Error reading saved status', e);
        }
        return picklist.status || 'Packing';
    });

    const handleStatusChange = (newStatus) => {
        setCurrentStatus(newStatus);
        try {
            const saved = localStorage.getItem('ch_picklist_statuses');
            const parsed = saved ? JSON.parse(saved) : {};
            parsed[picklist.order] = newStatus;
            localStorage.setItem('ch_picklist_statuses', JSON.stringify(parsed));
        } catch (e) {
            console.error('Error saving status', e);
        }
        toast.success(`Picklist status for ${picklist.order} updated to "${newStatus}"`);
    };

    // Get products for this order
    const products = picklist.products ||
        defaultProductsByOrder[picklist.order] ||
        defaultProductsByOrder[picklist.picklist] || [
        { name: 'Organic Hass Avocado (500g)', category: 'Fresh Produce', sku: 'SKU-AVO-001', qty: '1 Pcs', status: 'Picked' },
        { name: 'Almond Milk Unsweetened (1L)', category: 'Dairy & Alternatives', sku: 'SKU-ALM-102', qty: '1 L', status: 'Picked' },
        { name: 'Greek Yogurt & Dips (250g)', category: 'Dairy & Chilled', sku: 'SKU-YOG-025', qty: '1 Pack', status: 'Picked' }
    ];

    const pickedCount = products.filter(p => p.status === 'Picked').length;
    const totalCount = products.length;
    const progressPercent = totalCount > 0 ? Math.round((pickedCount / totalCount) * 100) : 0;

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Packed':
            case 'Dispatched':
            case 'Picked':
                return 'text-[#00A63E] bg-[#E3FFF3] border-[#00A63E]/30';
            case 'Packing':
                return 'text-[#1447E6] bg-[#DBEAFE] border-[#1447E6]/30';
            case 'Pending':
                return 'text-[#D97706] bg-[#FEF3C7] border-[#D97706]/30';
            case 'Picking':
                return 'text-[#DC2626] bg-[#FEE2E2] border-[#DC2626]/30';
            default:
                return 'text-gray-700 bg-gray-100 border-gray-300';
        }
    };

    // Summary Cards: Role-aware
    const summaryCards = [
        {
            title: isSuperAdminOnly ? 'Customer Details' : 'Store Details',
            value: isSuperAdminOnly
                ? (picklist.customer?.name || 'Customer Name')
                : (picklist.store || 'Mumbai Central Store'),
            subValue: isSuperAdminOnly
                ? (picklist.customer?.phone || '-')
                : (picklist.storeCode
                    ? `${picklist.storeCode} • ${picklist.storePhone || '+91 98765 43210'}`
                    : (picklist.storePhone || '+91 98765 43210')),
            icon: isSuperAdminOnly
                ? <PhoneIcon width={20} height={20} stroke={'#2563EB'} />
                : <StoreIcon width={20} height={20} stroke={'#2563EB'} />,
            color: 'text-dark text-base',
            iconBg: 'bg-blue-50'
        },
        {
            title: 'Picking Status',
            value: `${pickedCount} / ${totalCount} Items`,
            subValue: `${progressPercent}% Completed`,
            icon: <CheckCircleIcon width={20} height={20} stroke={'#00A63E'} />,
            color: 'text-[#00A63E] text-base',
            iconBg: 'bg-green-50'
        },
        {
            title: 'Assigned Picker',
            value: picklist.assignedTo || 'Unassigned',
            subValue: picklist.assignedTo ? 'Status: Assigned' : 'Awaiting Assignment',
            icon: <UserIcon width={20} height={20} stroke={'#CA8A04'} />,
            color: 'text-dark text-base',
            iconBg: 'bg-amber-50'
        },
        {
            title: 'Order Reference',
            value: picklist.order,
            subValue: `Priority: ${picklist.priority || 'NORMAL'} • ${totalCount} items`,
            icon: <ClipBoardIcon width={20} height={20} stroke={'#8B5CF6'} />,
            color: 'text-dark text-base',
            iconBg: 'bg-purple-50'
        }
    ];

    return (
        <div className="w-full h-full px-5 py-3 pb-30 overflow-y-auto hide-scrollbar bg-gray-50 font-inter">
            {/* Header Section */}
            <div className="flex items-center gap-4 mb-6">
                <BackButton fallbackPath={fallbackPath} />
                <div className="flex-1 flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <div className="flex items-center gap-2.5">
                            <Title
                                title={`Picklist Details`}
                                titleClassName="font-inter font-bold text-2xl text-dark"
                            />
                            <span className="font-inter font-bold text-base text-gray-700 bg-white border border-gray-200 px-2.5 py-0.5 rounded-lg shadow-2xs">
                                {isSuperAdminOnly ? (picklist.picklist || picklist.order) : picklist.order}
                            </span>
                        </div>
                    </div>

                    {/* Central Hub Admin Status Update Selector (available for Central Hub Admin) */}
                    {!isSuperAdminOnly && (
                        <div className="flex items-center gap-2.5 bg-white border border-gray-200 px-3 py-2 rounded-xl shadow-2xs font-inter">
                            <span className="text-xs font-semibold text-gray-600 font-inter">Update Status:</span>
                            <div className="relative inline-block font-inter">
                                <select
                                    value={currentStatus}
                                    onChange={(e) => handleStatusChange(e.target.value)}
                                    className={`font-inter text-xs font-semibold px-3 py-1.5 rounded-lg border appearance-none pr-7 cursor-pointer transition-colors outline-none focus:ring-2 focus:ring-[#00A63E]/30 ${getStatusStyle(currentStatus)}`}
                                    title="Change picklist status"
                                >
                                    <option value="Pending" className="text-dark bg-white font-inter">Pending</option>
                                    <option value="Picking" className="text-dark bg-white font-inter">Picking</option>
                                    <option value="Packing" className="text-dark bg-white font-inter">Packing</option>
                                    <option value="Packed" className="text-dark bg-white font-inter">Packed</option>
                                    <option value="Dispatched" className="text-dark bg-white font-inter">Dispatched</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-current opacity-70">
                                    <ChevronDown width={12} height={12} />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Overview KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {summaryCards.map((card, index) => (
                    <div
                        key={index}
                        className="bg-white border border-gray-200 rounded-xl p-4 flex items-start justify-between shadow-2xs hover:shadow-xs transition-shadow"
                    >
                        <div className="flex-1 min-w-0 pr-2">
                            <p className="font-inter text-xs font-medium text-gray-500 mb-1 truncate">{card.title}</p>
                            <p className={`font-inter font-bold truncate ${card.color}`}>{card.value}</p>
                            {card.subValue && (
                                <p className="font-inter text-xs text-gray-400 mt-1 truncate">{card.subValue}</p>
                            )}
                        </div>
                        <div className={`p-2.5 rounded-xl flex-shrink-0 flex items-center justify-center ${card.iconBg}`}>
                            {card.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Picked Products & SKU Details Table Card */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 font-inter">
                <div className="mb-4">
                    <h3 className="font-inter font-bold text-lg text-dark">
                        Picked Products & SKU Details
                    </h3>
                    <p className="font-inter text-xs text-gray-500 mt-0.5">
                        Detailed list of all products, SKU identification, required quantities, and fulfillment status
                    </p>
                </div>

                {/* Responsive Table */}
                <div className="w-full overflow-x-auto rounded-xl border border-gray-200 font-inter">
                    <table className="min-w-full divide-y divide-gray-200 font-inter">
                        <thead>
                            <tr className="bg-[#BFE9F6]">
                                <th scope="col" className="px-4 py-3.5 text-left text-xs font-inter font-semibold text-dark uppercase tracking-wider w-16">
                                    #
                                </th>
                                <th scope="col" className="px-4 py-3.5 text-left text-xs font-inter font-semibold text-dark uppercase tracking-wider min-w-[260px]">
                                    Product Name
                                </th>
                                <th scope="col" className="px-4 py-3.5 text-left text-xs font-inter font-semibold text-dark uppercase tracking-wider min-w-[180px]">
                                    SKU Number
                                </th>
                                <th scope="col" className="px-4 py-3.5 text-left text-xs font-inter font-semibold text-dark uppercase tracking-wider min-w-[130px]">
                                    Quantity
                                </th>
                                <th scope="col" className="px-4 py-3.5 text-left text-xs font-inter font-semibold text-dark uppercase tracking-wider min-w-[140px]">
                                    Status
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100 font-inter">
                            {products.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-4 py-8 text-center text-sm font-inter text-gray-500">
                                        No products found in this picklist.
                                    </td>
                                </tr>
                            ) : (
                                products.map((prod, idx) => {
                                    const isPicked = prod.status === 'Picked';
                                    return (
                                        <tr key={idx} className="hover:bg-gray-50/80 transition-colors">
                                             {/* # Column */}
                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-inter font-bold text-xs ${
                                                    isPicked
                                                        ? 'bg-green-100 text-[#00A63E]'
                                                        : 'bg-gray-100 text-gray-600'
                                                }`}>
                                                    #{idx + 1}
                                                </span>
                                            </td>

                                            {/* Product Name Column */}
                                            <td className="px-4 py-3.5">
                                                <div className="flex flex-col">
                                                    <span className="font-inter font-semibold text-dark text-sm">
                                                        {prod.name}
                                                    </span>
                                                    {prod.category && (
                                                        <span className="font-inter text-xs text-gray-500 mt-0.5">
                                                            {prod.category}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            {/* SKU Number Column */}
                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <span className="font-inter text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md inline-block">
                                                    {prod.sku}
                                                </span>
                                            </td>

                                            {/* Quantity Column */}
                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <span className="font-inter text-xs font-medium text-gray-700 bg-white border border-gray-200 px-2.5 py-1 rounded-lg shadow-2xs inline-block">
                                                    {prod.qty}
                                                </span>
                                            </td>

                                            {/* Status Column */}
                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <span className={`inline-flex items-center gap-1.5 text-xs font-inter font-semibold px-2.5 py-1 rounded-full border ${getStatusStyle(prod.status)}`}>
                                                    {isPicked && <CheckCircleIcon width={13} height={13} stroke="#00A63E" />}
                                                    {prod.status || 'Pending'}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PicklistDetails;

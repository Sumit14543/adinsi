import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import { PhoneIcon, ClipBoardIcon, CheckCircleIcon, UserIcon } from '../../../assets/SvgIcons/SvgIcons';

// Sample product dataset mapping by picklist code
const defaultProductsByPicklist = {
    'PL-2024-001': [
        { name: 'Organic Hass Avocado (500g)', category: 'Fresh Produce', sku: 'SKU-AVO-001', qty: '1 Pcs', status: 'Picked' },
        { name: 'Almond Milk Unsweetened (1L)', category: 'Dairy & Alternatives', sku: 'SKU-ALM-102', qty: '1 L', status: 'Picked' },
        { name: 'Greek Yogurt & Dips (250g)', category: 'Dairy & Chilled', sku: 'SKU-YOG-025', qty: '1 Pack', status: 'Picked' }
    ],
    'PL-2024-002': [
        { name: 'Fresh Farm Eggs (Pack of 12)', category: 'Dairy & Eggs', sku: 'SKU-EGG-012', qty: '1 Pack', status: 'Pending' },
        { name: 'Whole Wheat Bread (400g)', category: 'Bakery', sku: 'SKU-BRD-004', qty: '1 Pcs', status: 'Pending' }
    ],
    'PL-2024-003': [
        { name: 'Premium Basmati Rice (5kg)', category: 'Grains & Rice', sku: 'SKU-RIC-501', qty: '1 Bag', status: 'Picked' },
        { name: 'Extra Virgin Olive Oil (1L)', category: 'Oils & Cooking', sku: 'SKU-OIL-100', qty: '1 Bottle', status: 'Picked' }
    ],
    'PL-2024-004': [
        { name: 'Organic Green Apples (1kg)', category: 'Fresh Produce', sku: 'SKU-APP-101', qty: '1 Pack', status: 'Picked' }
    ],
    'PL-2024-005': [
        { name: 'Arabica Coffee Beans (250g)', category: 'Beverages', sku: 'SKU-COF-250', qty: '2 Pcs', status: 'Pending' },
        { name: 'Oat Milk Barista Blend (1L)', category: 'Dairy & Alternatives', sku: 'SKU-OAT-100', qty: '1 L', status: 'Pending' }
    ],
    'PL-2024-006': [
        { name: 'Fresh Paneer (200g)', category: 'Dairy & Chilled', sku: 'SKU-PAN-200', qty: '1 Pack', status: 'Picked' }
    ],
    'PL-2024-008': [
        { name: 'Organic Hass Avocado (500g)', category: 'Fresh Produce', sku: 'SKU-AVO-001', qty: '1 Pcs', status: 'Picked' },
        { name: 'Almond Milk Unsweetened (1L)', category: 'Dairy & Alternatives', sku: 'SKU-ALM-102', qty: '1 L', status: 'Picked' },
        { name: 'Whole Wheat Bread (400g)', category: 'Bakery', sku: 'SKU-BRD-004', qty: '1 Pcs', status: 'Picked' }
    ]
};

// Fallback dummy picklist if user navigates directly
const fallbackPicklist = {
    id: 1,
    store: 'Mumbai Central Store',
    picklist: 'PL-2024-001',
    order: 'ORD-2024-1234',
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
    const navigate = useNavigate();

    const picklist = location.state?.picklist || fallbackPicklist;
    const fallbackPath = location.state?.from || '/dashboard/picklist-packing';

    // Get products for this picklist
    const products = picklist.products || defaultProductsByPicklist[picklist.picklist] || [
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
            default:
                return 'text-gray-700 bg-gray-100 border-gray-300';
        }
    };

    const summaryCards = [
        {
            title: 'Customer Details',
            value: picklist.customer?.name || 'Customer Name',
            subValue: picklist.customer?.phone || '-',
            icon: <PhoneIcon width={20} height={20} stroke={'#2563EB'} />,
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
            subValue: picklist.store || 'Central Hub',
            icon: <ClipBoardIcon width={20} height={20} />,
            color: 'text-dark text-base',
            iconBg: 'bg-purple-50'
        }
    ];

    return (
        <div className="w-full h-full px-5 py-3 pb-30 overflow-y-auto hide-scrollbar bg-gray-50">
            {/* Header Section */}
            <div className="flex items-center gap-4 mb-6">
                <BackButton fallbackPath={fallbackPath} />
                <div>
                    <div className="flex items-center gap-2.5">
                        <Title
                            title={`Picklist Details`}
                            titleClassName="font-bold text-2xl text-dark"
                        />
                        <span className="font-bold text-base text-gray-700 bg-white border border-gray-200 px-2.5 py-0.5 rounded-lg shadow-2xs font-mono">
                            {picklist.picklist}
                        </span>
                    </div>
                    <p className="text-sm text-[#4A5565] mt-0.5">
                        Order: <span className="font-semibold text-dark">{picklist.order}</span>
                        {picklist.store && (
                            <span> • Central Hub: <span className="font-medium text-dark">{picklist.store}</span></span>
                        )}
                    </p>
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
                            <p className="text-xs font-medium text-gray-500 mb-1 truncate">{card.title}</p>
                            <p className={`font-bold truncate ${card.color}`}>{card.value}</p>
                            {card.subValue && (
                                <p className="text-xs text-gray-400 mt-1 truncate">{card.subValue}</p>
                            )}
                        </div>
                        <div className={`p-2.5 rounded-xl flex-shrink-0 flex items-center justify-center ${card.iconBg}`}>
                            {card.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Picked Products & SKU Details Table Card */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5">
                <div className="mb-4">
                    <h3 className="font-bold text-lg text-dark">
                        Picked Products & SKU Details
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                        Detailed list of all products, SKU identification, required quantities, and fulfillment status
                    </p>
                </div>

                {/* Responsive Table */}
                <div className="w-full overflow-x-auto rounded-xl border border-gray-200">
                    <table className="min-w-full divide-y divide-gray-200">
                        {/* Themed Header with #BFE9F6 matching the rest of the application */}
                        <thead>
                            <tr className="bg-[#BFE9F6]">
                                <th scope="col" className="px-4 py-3.5 text-left text-xs font-semibold text-dark uppercase tracking-wider w-16">
                                    #
                                </th>
                                <th scope="col" className="px-4 py-3.5 text-left text-xs font-semibold text-dark uppercase tracking-wider min-w-[260px]">
                                    Product Name
                                </th>
                                <th scope="col" className="px-4 py-3.5 text-left text-xs font-semibold text-dark uppercase tracking-wider min-w-[180px]">
                                    SKU Number
                                </th>
                                <th scope="col" className="px-4 py-3.5 text-left text-xs font-semibold text-dark uppercase tracking-wider min-w-[130px]">
                                    Quantity
                                </th>
                                <th scope="col" className="px-4 py-3.5 text-left text-xs font-semibold text-dark uppercase tracking-wider min-w-[140px]">
                                    Status
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {products.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-4 py-8 text-center text-sm text-gray-500">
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
                                                <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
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
                                                    <span className="font-semibold text-dark text-sm">
                                                        {prod.name}
                                                    </span>
                                                    {prod.category && (
                                                        <span className="text-xs text-gray-500 mt-0.5">
                                                            {prod.category}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            {/* SKU Number Column */}
                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <span className="font-mono text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md inline-block">
                                                    {prod.sku}
                                                </span>
                                            </td>

                                            {/* Quantity Column */}
                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <span className="text-xs font-medium text-gray-700 bg-white border border-gray-200 px-2.5 py-1 rounded-lg shadow-2xs inline-block">
                                                    {prod.qty}
                                                </span>
                                            </td>

                                            {/* Status Column */}
                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${getStatusStyle(prod.status)}`}>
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

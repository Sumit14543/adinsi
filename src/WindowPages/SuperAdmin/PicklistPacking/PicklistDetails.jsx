import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import { ClipBoardIcon, CheckCircleIcon, UserIcon, StoreIcon, PhoneIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Printer } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../../hooks/useAuth';
import { escapeHtml } from '../../../lib/escapeHtml';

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

    // Store Admin delivers to customer, while Central Hub / Super Admin always fulfills and delivers to Stores
    const isStoreCustomerDelivery = Boolean(
        fallbackPath.includes('/dashboard/picklist') &&
        !fallbackPath.includes('picklist-packing') &&
        (normalizedRole === 'STORE_ADMIN' || normalizedRole === 'STORE_INVENTORY_MANAGER' || normalizedRole === 'AD' || normalizedRole === 'IM')
    );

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

    // Generate SVG barcode pattern for print label
    const generateBarcodeSvg = (code) => {
        const text = String(code || 'ORD-2024-1241');
        const bars = [];
        let x = 12;
        for (let i = 0; i < text.length; i++) {
            const charCode = text.charCodeAt(i);
            const w1 = ((charCode * 3) % 4) + 1.5;
            const w2 = ((charCode * 5) % 3) + 1.2;
            bars.push(`<rect x="${x}" y="0" width="${w1}" height="42" fill="#000" />`);
            x += w1 + 2;
            bars.push(`<rect x="${x}" y="0" width="${w2}" height="42" fill="#000" />`);
            x += w2 + 2.5;
        }
        return `<svg width="${x + 12}" height="42" viewBox="0 0 ${x + 12} 42" xmlns="http://www.w3.org/2000/svg">${bars.join('')}</svg>`;
    };

    // Print the exact same Packing Station Shipping Label
    const handlePrintPackingLabel = () => {
        const printWindow = window.open('', '', 'width=750,height=800');
        if (!printWindow) {
            toast.error('Please allow popups to print the shipping label');
            return;
        }

        const orderId = picklist.order || picklist.picklist || 'ORD-2024-1241';
        const customerName = picklist.customer?.name || picklist.customerName || 'Rahul Sharma';
        const customerPhone = picklist.customer?.phone || picklist.customerPhone || '+91 98765 43210';
        const customerAddress = picklist.customer?.address || picklist.shippingAddress || '34 Electronic City Phase 2, Bangalore - 560100';
        const storeName = picklist.store || 'Indiranagar Central Store';
        const storeCode = picklist.storeCode || 'STR-BLR-01';
        const storePhone = picklist.storePhone || '+91 98765 43210';
        const storeAddress = picklist.storeAddress || '100ft Road, Indiranagar, Bangalore - 560038';
        const itemCount = totalCount || 4;
        const boxType = itemCount <= 4 ? 'Small Box ×1' : (itemCount <= 8 ? 'Medium Box ×1' : 'Large Box ×1');
        const packageWeight = (Math.max(itemCount * 0.38, 1.5)).toFixed(1);

        const dateStr = new Date().toLocaleString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        const itemsRows = products.map((item, idx) => `
            <tr style="border-bottom: 1px dashed #d1d5db;">
                <td style="padding: 6px 8px; font-size: 11px; color: #111;">${idx + 1}. ${escapeHtml(item.name)}</td>
                <td style="padding: 6px 8px; font-size: 11px; color: #555; font-family: monospace;">${escapeHtml(item.sku)}</td>
                <td style="padding: 6px 8px; font-size: 11px; text-align: center; font-weight: bold; color: #111;">${escapeHtml(item.qty)}</td>
                <td style="padding: 6px 8px; font-size: 11px; text-align: right; color: #008236; font-weight: 600;">✓ PACKED</td>
            </tr>
        `).join('');

        const labelHtml = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8" />
            <title>Shipping Label - ${escapeHtml(orderId)}</title>
            <style>
                @page {
                    size: auto;
                    margin: 8mm;
                }
                * {
                    box-sizing: border-box;
                    margin: 0;
                    padding: 0;
                }
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Space Mono', monospace;
                    background: #fff;
                    color: #000;
                    display: flex;
                    justify-content: center;
                    padding: 16px;
                }
                .label-container {
                    width: 440px;
                    border: 2.5px solid #000;
                    border-radius: 8px;
                    padding: 20px;
                    background: #fff;
                }
                .header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    border-bottom: 2px solid #000;
                    padding-bottom: 12px;
                }
                .brand {
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 0.5px;
                    color: #4b5563;
                    text-transform: uppercase;
                    font-family: 'Space Mono', monospace;
                }
                .order-id {
                    font-size: 22px;
                    font-weight: 800;
                    letter-spacing: -0.5px;
                    color: #000;
                    font-family: 'Space Mono', monospace;
                    margin-top: 2px;
                }
                .barcode-wrap {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 12px 0 8px 0;
                    border-bottom: 1.5px dashed #000;
                }
                .barcode-text {
                    font-size: 10px;
                    letter-spacing: 3px;
                    margin-top: 4px;
                    font-family: monospace;
                    color: #374151;
                }
                .section {
                    padding: 12px 0;
                    border-bottom: 1.5px solid #000;
                }
                .section-title {
                    font-size: 10px;
                    font-weight: 800;
                    color: #6b7280;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    margin-bottom: 4px;
                    font-family: 'Space Mono', monospace;
                }
                .store-name {
                    font-size: 15px;
                    font-weight: 700;
                    color: #000;
                    margin-bottom: 2px;
                    font-family: 'Space Mono', monospace;
                }
                .store-meta {
                    font-size: 11px;
                    font-weight: 600;
                    color: #374151;
                    margin-bottom: 3px;
                    font-family: 'Space Mono', monospace;
                }
                .store-address {
                    font-size: 11px;
                    color: #4b5563;
                    line-height: 1.4;
                    font-family: 'Space Mono', monospace;
                }
                .metrics-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 10px 0;
                    border-bottom: 1.5px solid #000;
                    font-size: 12px;
                    font-weight: 700;
                    color: #111;
                    font-family: 'Space Mono', monospace;
                }
                .badge {
                    display: inline-block;
                    background: #f3f4f6;
                    border: 1px solid #d1d5db;
                    padding: 3px 8px;
                    border-radius: 4px;
                    font-size: 11px;
                }
                .items-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 8px;
                }
                .items-table th {
                    text-align: left;
                    font-size: 10px;
                    text-transform: uppercase;
                    color: #6b7280;
                    padding: 4px 8px;
                    border-bottom: 1.5px solid #000;
                    background: #f9fafb;
                    font-family: 'Space Mono', monospace;
                }
                .footer {
                    margin-top: 12px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-size: 9px;
                    color: #6b7280;
                    border-top: 1px solid #e5e7eb;
                    padding-top: 8px;
                    font-family: 'Space Mono', monospace;
                }
                .verified-stamp {
                    display: inline-block;
                    font-size: 10px;
                    font-weight: 800;
                    color: #008236;
                    border: 1.5px solid #008236;
                    padding: 2px 6px;
                    border-radius: 4px;
                    letter-spacing: 0.5px;
                }
            </style>
        </head>
        <body>
            <div class="label-container">
                <div class="header">
                    <div>
                        <div class="brand">ADINSI QUICK COMMERCE</div>
                        <div class="order-id">${escapeHtml(orderId)}</div>
                    </div>
                    <div style="text-align: right;">
                        <span class="verified-stamp">SEALED & PACKED</span>
                    </div>
                </div>

                <div class="barcode-wrap">
                    ${generateBarcodeSvg(orderId)}
                    <div class="barcode-text">* ${escapeHtml(orderId)} *</div>
                </div>

                ${isStoreCustomerDelivery ? `
                <div class="section">
                    <div class="section-title">DELIVER TO CUSTOMER:</div>
                    <div class="store-name" style="font-size: 16px; font-weight: 800; color: #000; margin-bottom: 3px; font-family: 'Space Mono', monospace;">${escapeHtml(customerName)}</div>
                    <div class="store-meta" style="font-size: 11px; font-weight: 700; color: #1f2937; margin-bottom: 4px; font-family: 'Space Mono', monospace;">ORDER ID: <strong>${escapeHtml(orderId)}</strong> • ${escapeHtml(customerPhone)}</div>
                    <div class="store-address" style="font-size: 11px; color: #4b5563; line-height: 1.4; font-family: 'Space Mono', monospace;">${escapeHtml(customerAddress)}</div>
                </div>
                ` : `
                <div class="section">
                    <div class="section-title">DELIVER TO STORE:</div>
                    <div class="store-name" style="font-size: 16px; font-weight: 800; color: #000; margin-bottom: 3px; font-family: 'Space Mono', monospace;">${escapeHtml(storeName)}</div>
                    <div class="store-meta" style="font-size: 11px; font-weight: 700; color: #1f2937; margin-bottom: 4px; font-family: 'Space Mono', monospace;">STORE CODE: <strong>${escapeHtml(storeCode)}</strong> • ${escapeHtml(storePhone)}</div>
                    <div class="store-address" style="font-size: 11px; color: #4b5563; line-height: 1.4; font-family: 'Space Mono', monospace;">${escapeHtml(storeAddress)}</div>
                </div>
                `}

                <div class="metrics-row">
                    <span class="badge">${escapeHtml(itemCount)} items</span>
                    <span class="badge">Wt: ${escapeHtml(packageWeight)} kg</span>
                    <span class="badge">${escapeHtml(boxType)}</span>
                </div>

                <div style="margin-top: 10px;">
                    <div class="section-title">PACKED ITEMS MANIFEST:</div>
                    <table class="items-table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>SKU</th>
                                <th style="text-align: center;">Qty</th>
                                <th style="text-align: right;">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${itemsRows}
                        </tbody>
                    </table>
                </div>

                <div class="footer">
                    <span>Generated: ${dateStr}</span>
                    <span>PACKING STATION VERIFIED</span>
                </div>
            </div>
        </body>
        </html>
        `;

        printWindow.document.write(labelHtml);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
        }, 300);
    };

    const statusOptions = [
        { 
            value: 'Pending', 
            label: 'Pending',
            icon: <span className="w-2 h-2 rounded-full bg-[#D97706]" />
        },
        { 
            value: 'Picking', 
            label: 'Picking',
            icon: <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
        },
        { 
            value: 'Packing', 
            label: 'Packing',
            icon: <span className="w-2 h-2 rounded-full bg-[#1447E6]" />
        },
        { 
            value: 'Packed', 
            label: 'Packed',
            icon: <span className="w-2 h-2 rounded-full bg-[#00A63E]" />
        },
        { 
            value: 'Dispatched', 
            label: 'Dispatched',
            icon: <span className="w-2 h-2 rounded-full bg-[#00A63E]" />
        }
    ];

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Packed':
            case 'Dispatched':
            case 'Picked':
                return '!text-[#00A63E] !bg-[#E3FFF3] !border-[#00A63E]/30';
            case 'Packing':
                return '!text-[#1447E6] !bg-[#DBEAFE] !border-[#1447E6]/30';
            case 'Pending':
                return '!text-[#D97706] !bg-[#FEF3C7] !border-[#D97706]/30';
            case 'Picking':
                return '!text-[#DC2626] !bg-[#FEE2E2] !border-[#DC2626]/30';
            default:
                return '!text-gray-700 !bg-gray-100 !border-gray-300';
        }
    };

    // Summary Cards: Role-aware
    const summaryCards = [
        {
            title: isStoreCustomerDelivery ? 'Customer Details' : 'Store Details',
            value: isStoreCustomerDelivery
                ? (picklist.customer?.name || 'Customer Name')
                : (picklist.store || picklist.storeName || 'Mumbai Central Store'),
            subValue: isStoreCustomerDelivery
                ? (picklist.customer?.phone || '-')
                : (picklist.storeCode
                    ? `${picklist.storeCode} • ${picklist.storePhone || '+91 98765 43210'}`
                    : (picklist.storePhone || '+91 98765 43210')),
            icon: isStoreCustomerDelivery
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
            subValue: `${totalCount} items`,
            icon: <ClipBoardIcon width={20} height={20} stroke={'#8B5CF6'} />,
            color: 'text-dark text-base',
            iconBg: 'bg-purple-50'
        }
    ];

    return (
        <div className="w-full h-full px-5 py-3 pb-30 overflow-y-auto hide-scrollbar bg-gray-50 font-inter">
            {/* Header Section */}
            <div className="flex items-center gap-4 mb-6">
                <div className="print:hidden">
                    <BackButton fallbackPath={fallbackPath} />
                </div>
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

                    {/* Actions: Print Button & Status Dropdown */}
                    <div className="flex items-center gap-3 print:hidden">
                        <button
                            type="button"
                            onClick={handlePrintPackingLabel}
                            className="flex items-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3.5 py-2 rounded-xl shadow-2xs font-inter text-xs font-semibold transition-colors cursor-pointer"
                            title="Print Shipping Label"
                        >
                            <Printer className="w-4 h-4 text-gray-600" />
                            <span>Print</span>
                        </button>

                        {!isSuperAdminOnly && (
                            <div className="flex items-center gap-2.5 bg-white border border-gray-200 px-3 py-1.5 rounded-xl shadow-2xs font-inter">
                                <span className="text-xs font-semibold text-gray-600 font-inter">Update Status:</span>
                                <CustomDropdown
                                    value={currentStatus}
                                    onChange={(val) => handleStatusChange(val)}
                                    options={statusOptions}
                                    showCheckmark={true}
                                    className="min-w-[140px]"
                                    triggerClassName={`!py-1.5 !px-3 !text-xs !font-semibold !rounded-lg !border ${getStatusStyle(currentStatus)}`}
                                    menuClassName="min-w-[150px] right-0 left-auto"
                                />
                            </div>
                        )}
                    </div>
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

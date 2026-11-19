import { toast } from 'sonner';
import { escapeHtml } from '../../../../lib/escapeHtml';

export const defaultProductsByOrder = {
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
    'ORD-2024-1241': [
        { name: 'Fresh Carrots 500g', category: 'Fresh Produce', sku: 'VEG-CAR-001', qty: '2 Pcs', status: 'Picked' },
        { name: 'Capsicum (Green)', category: 'Fresh Produce', sku: 'VEG-CAP-001', qty: '1 Pcs', status: 'Picked' },
        { name: 'Cucumber 500g', category: 'Fresh Produce', sku: 'VEG-CUC-001', qty: '2 Pcs', status: 'Picked' },
        { name: 'Amul Paneer 200g', category: 'Dairy & Chilled', sku: 'DAI-PNR-001', qty: '2 Pcs', status: 'Picked' }
    ],
    'ORD-2024-1242': [
        { name: 'Whole Milk 1L', category: 'Dairy', sku: 'DAI-MLK-001', qty: '1 Bottle', status: 'Picked' },
        { name: 'Brown Bread 400g', category: 'Bakery', sku: 'BAK-BRD-002', qty: '1 Pack', status: 'Picked' }
    ],
    'ORD-2024-1243': [
        { name: 'Red Apples 1kg', category: 'Fresh Produce', sku: 'VEG-APP-003', qty: '1 Bag', status: 'Picked' },
        { name: 'Orange Juice 1L', category: 'Beverages', sku: 'BEV-JUC-004', qty: '1 Bottle', status: 'Picked' },
        { name: 'Salted Butter 100g', category: 'Dairy', sku: 'DAI-BUT-005', qty: '1 Pack', status: 'Picked' },
        { name: 'Rolled Oats 500g', category: 'Breakfast', sku: 'BRK-OAT-006', qty: '1 Pack', status: 'Picked' }
    ],
    'ORD-2024-1244': [
        { name: 'Organic Honey 250g', category: 'Pantry', sku: 'PAN-HON-001', qty: '1 Jar', status: 'Picked' },
        { name: 'Almond Butter 200g', category: 'Pantry', sku: 'PAN-ALM-002', qty: '1 Jar', status: 'Picked' },
        { name: 'Flax Seeds 200g', category: 'Healthy Foods', sku: 'HLT-FLX-003', qty: '1 Pkt', status: 'Picked' }
    ],
    'ORD-2024-1245': [
        { name: 'Organic Hass Avocado (500g)', category: 'Fresh Produce', sku: 'SKU-AVO-001', qty: '2 Pcs', status: 'Picked' },
        { name: 'Greek Yogurt & Dips (250g)', category: 'Dairy & Chilled', sku: 'SKU-YOG-025', qty: '1 Pack', status: 'Picked' },
        { name: 'Fresh Farm Eggs (Pack of 12)', category: 'Dairy & Eggs', sku: 'SKU-EGG-012', qty: '1 Pack', status: 'Picked' }
    ]
};

export const generateBarcodeSvg = (code) => {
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

export const printCustomerShippingLabel = ({
    orderId = 'ORD-2024-1241',
    picklistId = 'PL-2024-001',
    customerName = 'Rahul Sharma',
    customerPhone = '+91 98765 43210',
    customerAddress = '34 Electronic City Phase 2, Bangalore - 560100',
    items = null,
    totalCount = 0,
    boxType = null,
    packageWeight = null
} = {}) => {
    const printWindow = window.open('', '', 'width=750,height=800');
    if (!printWindow) {
        toast.error('Please allow popups to print the shipping label');
        return;
    }

    const resolvedItems = (items && items.length > 0)
        ? items
        : (defaultProductsByOrder[orderId] || defaultProductsByOrder[picklistId] || [
            { name: 'Fresh Produce Assorted', category: 'Fresh Produce', sku: 'SKU-GEN-001', qty: '1 Pack', status: 'Picked' },
            { name: 'Dairy & Pantry Item', category: 'Dairy', sku: 'SKU-GEN-002', qty: '1 Pcs', status: 'Picked' }
        ]);

    const count = totalCount || resolvedItems.length || 3;
    const resolvedBox = boxType || (count <= 3 ? 'Small Box ×1' : (count <= 6 ? 'Medium Box ×1' : 'Large Box ×1'));
    const resolvedWeight = packageWeight || (Math.max(count * 0.38, 1.5)).toFixed(1);

    const dateStr = new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    const itemsRows = resolvedItems.map((item, idx) => `
        <tr style="border-bottom: 1px dashed #d1d5db;">
            <td style="padding: 6px 8px; font-size: 11px; color: #111;">${idx + 1}. ${escapeHtml(item.name || item.product || 'Product Item')}</td>
            <td style="padding: 6px 8px; font-size: 11px; color: #555; font-family: monospace;">${escapeHtml(item.sku || 'SKU-GEN')}</td>
            <td style="padding: 6px 8px; font-size: 11px; text-align: center; font-weight: bold; color: #111;">${escapeHtml(item.qty || '1 Pcs')}</td>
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
            .customer-name {
                font-size: 16px;
                font-weight: 800;
                color: #000;
                margin-bottom: 3px;
                font-family: 'Space Mono', monospace;
            }
            .customer-meta {
                font-size: 11px;
                font-weight: 700;
                color: #1f2937;
                margin-bottom: 4px;
                font-family: 'Space Mono', monospace;
            }
            .customer-address {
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
                    ${picklistId ? `<div style="font-size: 10px; color: #6b7280; font-family: monospace; margin-top: 4px;">PL: ${escapeHtml(picklistId)}</div>` : ''}
                </div>
            </div>

            <div class="barcode-wrap">
                ${generateBarcodeSvg(orderId)}
                <div class="barcode-text">* ${escapeHtml(orderId)} *</div>
            </div>

            <div class="section">
                <div class="section-title">DELIVER TO CUSTOMER:</div>
                <div class="customer-name">${escapeHtml(customerName)}</div>
                <div class="customer-meta">ORDER ID: <strong>${escapeHtml(orderId)}</strong> • ${escapeHtml(customerPhone)}</div>
                <div class="customer-address">${escapeHtml(customerAddress)}</div>
            </div>

            <div class="metrics-row">
                <span class="badge">${escapeHtml(count)} items</span>
                <span class="badge">Wt: ${escapeHtml(resolvedWeight)} kg</span>
                <span class="badge">${escapeHtml(resolvedBox)}</span>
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
                <span>CUSTOMER ORDER • DISPATCH READY</span>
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

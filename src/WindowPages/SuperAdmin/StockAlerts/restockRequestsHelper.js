// restockRequestsHelper.js
// Storage and notification helper for Central Hub Inventory Manager Restock Requests & Super Admin Reviews

export const initialRestockRequests = [
  {
    id: 'RR-884102',
    requestedBy: 'OM Sharma',
    userRole: 'CH-Inventory Manager',
    hubStore: 'Bengaluru Central Hub (CH-BLR-01)',
    createdAt: '2026-10-12T09:30:00.000Z',
    displayDate: '12 Oct 2026 at 09:30 AM',
    items: [
      {
        id: 1,
        product: 'Amul Taza Milk 1L',
        sku: 'AMU-MLK-001',
        supplier: 'Amul Dairy',
        stockLevel: 4,
        minStock: 20,
        maxStock: 100,
        stockUnit: 'Litre',
        orderQty: 60,
        unitPrice: 54,
        daysOfStock: '0.4 days',
        status: 'Critical'
      },
      {
        id: 3,
        product: 'Fortune Sunlite Refined Sunflower Oil 1L',
        sku: 'SKU-OIL-1024',
        supplier: 'Adani Wilmar Ltd',
        stockLevel: 0,
        minStock: 20,
        maxStock: 120,
        stockUnit: 'Litre',
        orderQty: 50,
        unitPrice: 145,
        daysOfStock: '0.0 days',
        status: 'Critical'
      }
    ],
    totalItems: 2,
    totalUnits: 110,
    estimatedAmount: 10490,
    priority: 'Critical',
    comments: 'Critical inventory run-out at Bengaluru Hub! Fresh milk stock is depleted and cooking oil is at zero units. Immediate replenishment required before morning dispatch.',
    status: 'Pending Super Admin Approval' // 'Pending Super Admin Approval' | 'Approved' | 'Rejected'
  },
  {
    id: 'RR-884099',
    requestedBy: 'OM Sharma',
    userRole: 'CH-Inventory Manager',
    hubStore: 'Bengaluru Central Hub (CH-BLR-01)',
    createdAt: '2026-10-11T14:15:00.000Z',
    displayDate: '11 Oct 2026 at 02:15 PM',
    items: [
      {
        id: 2,
        product: 'Aashirvaad Select Sharbati Atta 5kg',
        sku: 'SKU-ATT-5082',
        supplier: 'ITC Limited',
        stockLevel: 12,
        minStock: 25,
        maxStock: 150,
        stockUnit: 'kg',
        orderQty: 80,
        unitPrice: 285,
        daysOfStock: '1.5 days',
        status: 'Low Stock'
      }
    ],
    totalItems: 1,
    totalUnits: 80,
    estimatedAmount: 22800,
    priority: 'High',
    comments: 'Weekly staple buffer reached below minimum safety threshold. Requesting 80 bags for weekend store fulfillments.',
    status: 'Approved',
    approvedBy: 'Super Admin',
    approvedAt: '2026-10-11T16:00:00.000Z',
    superAdminNotes: 'PO-9812 created with ITC Limited. Estimated delivery 14 Oct.'
  }
];

export const getStoredRestockRequests = () => {
  try {
    const raw = localStorage.getItem('restock_alert_requests');
    if (!raw) {
      localStorage.setItem('restock_alert_requests', JSON.stringify(initialRestockRequests));
      return initialRestockRequests;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse restock_alert_requests from storage', e);
    return initialRestockRequests;
  }
};

export const saveRestockRequest = (newRequest) => {
  try {
    const current = getStoredRestockRequests();
    const updated = [newRequest, ...current];
    localStorage.setItem('restock_alert_requests', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
    return updated;
  } catch (e) {
    console.error('Failed to save restock request', e);
    return [];
  }
};

export const updateRestockRequestStatus = (requestId, newStatus, superAdminNotes = '') => {
  try {
    const current = getStoredRestockRequests();
    const updated = current.map(req => {
      if (req.id === requestId) {
        return {
          ...req,
          status: newStatus,
          approvedBy: newStatus === 'Approved' ? 'Super Admin' : undefined,
          rejectedBy: newStatus === 'Rejected' ? 'Super Admin' : undefined,
          actionAt: new Date().toISOString(),
          superAdminNotes: superAdminNotes || req.superAdminNotes
        };
      }
      return req;
    });
    localStorage.setItem('restock_alert_requests', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
    return updated;
  } catch (e) {
    console.error('Failed to update restock request status', e);
    return [];
  }
};

export const updateRestockRequest = (updatedReq) => {
  try {
    const current = getStoredRestockRequests();
    const updated = current.map(req => (req.id === updatedReq.id ? updatedReq : req));
    localStorage.setItem('restock_alert_requests', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
    return updated;
  } catch (e) {
    console.error('Failed to update restock request', e);
    return [];
  }
};

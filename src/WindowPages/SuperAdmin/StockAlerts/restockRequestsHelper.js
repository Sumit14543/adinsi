// restockRequestsHelper.js
// Storage and notification helper for Central Hub Inventory Manager Restock Requests & Super Admin Reviews

export const initialRestockRequests = [
  {
    id: 'RR-884102',
    requestedBy: 'Priya Sharma',
    userRole: 'Store Inventory Manager',
    hubStore: 'Noida Sector 62 Cloud Store',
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
    comments: 'Critical inventory run-out at Noida Store! Fresh milk stock is depleted and cooking oil is at zero units. Immediate replenishment required before morning dispatch.',
    status: 'Pending Super Admin Approval' // 'Pending Super Admin Approval' | 'Approved' | 'Rejected'
  },
  {
    id: 'RR-884099',
    requestedBy: 'Priya Sharma',
    userRole: 'Store Inventory Manager',
    hubStore: 'Noida Sector 62 Cloud Store',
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

export const autoCreatePOFromRestockRequest = (req) => {
  if (!req || String(req.status || '').toLowerCase() !== 'approved') return;
  try {
    const existingPOs = JSON.parse(localStorage.getItem('generated_purchase_orders') || '[]');
    const reqId = req.id || req.requestId || 'REQ';
    const poNumber = `SO-${reqId}`;

    // Check if PO already exists for this restock request
    const alreadyExists = existingPOs.some(po => po.poNumber === poNumber || po.sourceRequestId === reqId);
    if (alreadyExists) return;

    const reqItems = (req.items && req.items.length > 0)
      ? req.items
      : (req.itemsList && req.itemsList.length > 0)
        ? req.itemsList
        : [];

    const processedItems = reqItems.map((item, idx) => ({
      name: item.product || item.name || 'Restock Product',
      sku: item.sku || (item.product ? item.product.substring(0, 3).toUpperCase() + '-SKU-' + (idx + 1) : `SKU-00${idx + 1}`),
      quantity: Number(item.orderQty || item.quantity || item.qty || item.requestedQty || 1),
      orderedQty: Number(item.orderQty || item.quantity || item.qty || item.requestedQty || 1),
      unit: item.stockUnit || item.unit || 'kg',
      price: Number(item.unitPrice || item.price || 100)
    }));

    const totalAmount = processedItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);

    let storeName = 'Noida Sector 62 Cloud Store';
    try {
      const u = JSON.parse(localStorage.getItem('user') || '{}');
      if (u?.store_name || u?.store) storeName = u.store_name || u.store;
    } catch (e) {}

    const grnNumber = `GRN-${reqId.replace('RR-', '')}`;

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 3);
    const expectedDelivery = futureDate.toISOString().split('T')[0];

    const newPO = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      poNumber,
      grnNumber,
      sourceRequestId: reqId,
      store: storeName,
      supplier: 'Central Hub',
      supplierDetails: {
        name: 'Central Hub',
        contact: 'Central Hub Operations Manager',
        email: 'hub.operations@adinsi.com',
        phone: '+91 98765 00001'
      },
      items: processedItems.map(i => i.name).filter(Boolean).join(', ') || 'Store Replenishment Products',
      itemsList: processedItems,
      itemsCount: processedItems.length,
      createdDate: new Date().toISOString().split('T')[0],
      expectedDelivery,
      status: 'pending',
      totalAmount: totalAmount || req.estimatedAmount || 15000,
      priority: req.priority || 'Medium',
      department: 'Store Operations',
      notes: req.comments || `Auto-created from approved restock request ${reqId}`
    };

    localStorage.setItem('generated_purchase_orders', JSON.stringify([newPO, ...existingPOs]));

    // Automatically create corresponding GRN entry
    try {
      const existingUpdated = JSON.parse(localStorage.getItem('updated_grns') || '{}');
      existingUpdated[grnNumber] = {
        id: newPO.id,
        grnNumber: grnNumber,
        poNumber: poNumber,
        supplier: 'Central Hub',
        store: storeName,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        items: newPO.itemsCount,
        expectedQty: processedItems.reduce((acc, i) => acc + (i.quantity || 0), 0),
        receivedQty: 0,
        amount: `₹${newPO.totalAmount.toLocaleString()}`,
        status: 'Pending',
        itemsList: newPO.itemsList
      };
      localStorage.setItem('updated_grns', JSON.stringify(existingUpdated));
    } catch (err) {
      console.error('Error auto-creating GRN:', err);
    }
  } catch (err) {
    console.error('Error auto-creating PO from restock request:', err);
  }
};

export const getStoredRestockRequests = () => {
  try {
    const raw = localStorage.getItem('restock_alert_requests');
    if (!raw) {
      localStorage.setItem('restock_alert_requests', JSON.stringify(initialRestockRequests));
      initialRestockRequests.forEach(r => {
        if (r.status === 'Approved') autoCreatePOFromRestockRequest(r);
      });
      return initialRestockRequests;
    }
    const parsed = JSON.parse(raw);
    const updated = parsed.map(r => {
      if (!r.requestedBy || r.requestedBy.toLowerCase().includes('store') || r.requestedBy.toLowerCase().includes('cloud') || r.requestedBy === 'OM Sharma') {
        return { ...r, requestedBy: 'Priya Sharma', userRole: 'Store Inventory Manager' };
      }
      return r;
    });

    // Automatically sync all approved requests to Purchase Orders
    updated.forEach(r => {
      if (r.status === 'Approved') autoCreatePOFromRestockRequest(r);
    });

    return updated;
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
    let approvedItem = null;
    const updated = current.map(req => {
      if (req.id === requestId) {
        const item = {
          ...req,
          status: newStatus,
          approvedBy: newStatus === 'Approved' ? 'Super Admin' : undefined,
          rejectedBy: newStatus === 'Rejected' ? 'Super Admin' : undefined,
          actionAt: new Date().toISOString(),
          superAdminNotes: superAdminNotes || req.superAdminNotes
        };
        if (newStatus === 'Approved') approvedItem = item;
        return item;
      }
      return req;
    });
    localStorage.setItem('restock_alert_requests', JSON.stringify(updated));

    // Automatically create Purchase Order if approved
    if (approvedItem) {
      autoCreatePOFromRestockRequest(approvedItem);
    }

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

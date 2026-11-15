// Raw Material Packing Management System - Shared Data Layer
// Implements functional requirements for Super Admin & Central Hub Portals

export const initialRawMaterialProducts = [
  {
    id: 1,
    name: 'Premium Sharbati Wheat (Loose Grain)',
    sku: 'RM-WHT-001',
    supplier: 'Malwa Agri Commodities Pvt Ltd',
    base_unit: 'kg',
    packet_sizes: [
      { id: 'size-1', size: 5, unit: 'kg' },
      { id: 'size-2', size: 10, unit: 'kg' },
      { id: 'size-3', size: 25, unit: 'kg' }
    ]
  },
  {
    id: 2,
    name: 'Organic Unpolished Toor Dal (Loose)',
    sku: 'RM-DAL-002',
    supplier: 'Latur Kisan Agro Producers',
    base_unit: 'kg',
    packet_sizes: [
      { id: 'size-4', size: 1, unit: 'kg' },
      { id: 'size-5', size: 2, unit: 'kg' },
      { id: 'size-6', size: 5, unit: 'kg' }
    ]
  },
  {
    id: 3,
    name: 'Cold Pressed Mustard Oil (Loose Bulk)',
    sku: 'RM-OIL-003',
    supplier: 'Bharat Agro Oil Mills',
    base_unit: 'Litre',
    packet_sizes: [
      { id: 'size-7', size: 1, unit: 'Litre' },
      { id: 'size-8', size: 2, unit: 'Litre' },
      { id: 'size-9', size: 5, unit: 'Litre' },
      { id: 'size-10', size: 15, unit: 'Litre' }
    ]
  },
  {
    id: 4,
    name: 'Royal Dehraduni Basmati Rice (Loose)',
    sku: 'RM-RIC-004',
    supplier: 'Himalayan Harvest Syndicate',
    base_unit: 'kg',
    packet_sizes: [
      { id: 'size-11', size: 1, unit: 'kg' },
      { id: 'size-12', size: 5, unit: 'kg' },
      { id: 'size-13', size: 10, unit: 'kg' },
      { id: 'size-14', size: 25, unit: 'kg' }
    ]
  },
  {
    id: 5,
    name: 'Organic MP Desi Chana (Loose Raw)',
    sku: 'RM-CHN-005',
    supplier: 'Narmada Organic Farmer Producer Co.',
    base_unit: 'kg',
    packet_sizes: [
      { id: 'size-15', size: 0.5, unit: 'kg', label: '500 g' },
      { id: 'size-16', size: 1, unit: 'kg' },
      { id: 'size-17', size: 2, unit: 'kg' },
      { id: 'size-18', size: 5, unit: 'kg' }
    ]
  }
];

export const initialAllocations = [
  {
    id: 'ALLOC-2026-101',
    central_hub: 'Bengaluru Central Hub',
    hub_id: 'CH-BLR-01',
    product_id: 1,
    product_name: 'Premium Sharbati Wheat (Loose Grain)',
    supplier: 'Malwa Agri Commodities Pvt Ltd',
    received_qty: 1200,
    base_unit: 'kg',
    allocations: [
      { size_id: 'size-1', size_label: '5 kg', size_value: 5, required_count: 120, packed_count: 90 },
      { size_id: 'size-2', size_label: '10 kg', size_value: 10, required_count: 40, packed_count: 40 },
      { size_id: 'size-3', size_label: '25 kg', size_value: 25, required_count: 8, packed_count: 4 }
    ],
    packing_status: 'In Progress',
    created_at: '2026-11-01',
    updated_at: '2026-11-03'
  },
  {
    id: 'ALLOC-2026-102',
    central_hub: 'Delhi NCR Central Hub',
    hub_id: 'CH-DEL-01',
    product_id: 2,
    product_name: 'Organic Unpolished Toor Dal (Loose)',
    supplier: 'Latur Kisan Agro Producers',
    received_qty: 800,
    base_unit: 'kg',
    allocations: [
      { size_id: 'size-4', size_label: '1 kg', size_value: 1, required_count: 300, packed_count: 300 },
      { size_id: 'size-5', size_label: '2 kg', size_value: 2, required_count: 150, packed_count: 150 },
      { size_id: 'size-6', size_label: '5 kg', size_value: 5, required_count: 40, packed_count: 40 }
    ],
    packing_status: 'Completed',
    created_at: '2026-10-28',
    updated_at: '2026-10-31'
  },
  {
    id: 'ALLOC-2026-103',
    central_hub: 'Mumbai Metro Central Hub',
    hub_id: 'CH-BOM-01',
    product_id: 3,
    product_name: 'Cold Pressed Mustard Oil (Loose Bulk)',
    supplier: 'Bharat Agro Oil Mills',
    received_qty: 600,
    base_unit: 'Litre',
    allocations: [
      { size_id: 'size-7', size_label: '1 Litre', size_value: 1, required_count: 200, packed_count: 50 },
      { size_id: 'size-8', size_label: '2 Litre', size_value: 2, required_count: 100, packed_count: 20 },
      { size_id: 'size-9', size_label: '5 Litre', size_value: 5, required_count: 40, packed_count: 0 }
    ],
    packing_status: 'In Progress',
    created_at: '2026-11-04',
    updated_at: '2026-11-05'
  },
  {
    id: 'ALLOC-2026-104',
    central_hub: 'Bengaluru Central Hub',
    hub_id: 'CH-BLR-01',
    product_id: 4,
    product_name: 'Royal Dehraduni Basmati Rice (Loose)',
    supplier: 'Himalayan Harvest Syndicate',
    received_qty: 1500,
    base_unit: 'kg',
    allocations: [
      { size_id: 'size-11', size_label: '1 kg', size_value: 1, required_count: 500, packed_count: 0 },
      { size_id: 'size-12', size_label: '5 kg', size_value: 5, required_count: 140, packed_count: 0 },
      { size_id: 'size-13', size_label: '10 kg', size_value: 10, required_count: 30, packed_count: 0 }
    ],
    packing_status: 'Pending',
    created_at: '2026-11-05',
    updated_at: '2026-11-05'
  },
  {
    id: 'ALLOC-2026-105',
    central_hub: 'Delhi NCR Central Hub',
    hub_id: 'CH-DEL-01',
    product_id: 5,
    product_name: 'Organic MP Desi Chana (Loose Raw)',
    supplier: 'Narmada Organic Farmer Producer Co.',
    received_qty: 500,
    base_unit: 'kg',
    allocations: [
      { size_id: 'size-15', size_label: '500 g', size_value: 0.5, required_count: 200, packed_count: 200 },
      { size_id: 'size-16', size_label: '1 kg', size_value: 1, required_count: 250, packed_count: 250 },
      { size_id: 'size-17', size_label: '2 kg', size_value: 2, required_count: 50, packed_count: 50 },
      { size_id: 'size-18', size_label: '5 kg', size_value: 5, required_count: 10, packed_count: 10 }
    ],
    packing_status: 'Completed',
    created_at: '2026-10-26',
    updated_at: '2026-10-29'
  }
];

const PRODUCTS_KEY = 'adinsi_raw_material_products_doc_v3';
const ALLOCATIONS_KEY = 'adinsi_raw_material_allocations_doc_v3';

// Clean legacy v1 storage keys if any
try {
  localStorage.removeItem('adinsi_raw_material_products_doc_v1');
  localStorage.removeItem('adinsi_raw_material_allocations_doc_v1');
  localStorage.removeItem('adinsi_raw_material_products_doc_v2');
  localStorage.removeItem('adinsi_raw_material_allocations_doc_v2');
} catch (e) {}

// Get Products
export const getStoredRawMaterialProducts = () => {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((p, idx) => ({
          ...p,
          sku: p.sku || `RM-${(p.name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(p.id || idx + 1).padStart(3, '0')}`
        }));
      }
    }
  } catch (e) {
    console.error('Error reading raw material products:', e);
  }
  return initialRawMaterialProducts;
};

// Save Products
export const saveStoredRawMaterialProducts = (data) => {
  try {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving raw material products:', e);
  }
};

// Add new packet size to product without duplicate product
export const addPacketSizeToProduct = (productId, newPacketSize) => {
  const products = getStoredRawMaterialProducts();
  const updated = products.map(p => {
    if (p.id === productId) {
      const existingSizes = p.packet_sizes || [];
      const newId = `size-${Date.now()}`;
      return {
        ...p,
        packet_sizes: [
          ...existingSizes,
          {
            id: newId,
            size: Number(newPacketSize.size),
            unit: newPacketSize.unit || p.base_unit,
            label: newPacketSize.label || `${newPacketSize.size} ${newPacketSize.unit || p.base_unit}`
          }
        ]
      };
    }
    return p;
  });
  saveStoredRawMaterialProducts(updated);
  return updated;
};

// Get Allocations
export const getStoredPackingAllocations = () => {
  try {
    const raw = localStorage.getItem(ALLOCATIONS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((a, idx) => ({
          ...a,
          sku: a.sku || `RM-${(a.product_name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(a.product_id || idx + 1).padStart(3, '0')}`
        }));
      }
    }
  } catch (e) {
    console.error('Error reading packing allocations:', e);
  }
  return initialAllocations;
};

// Save Allocations
export const saveStoredPackingAllocations = (data) => {
  try {
    localStorage.setItem(ALLOCATIONS_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving packing allocations:', e);
  }
};

// Update actual packing counts from Central Hub
export const updatePackingProgress = (allocationId, updatedAllocationsList, options = {}) => {
  const currentList = getStoredPackingAllocations();
  const updated = currentList.map(item => {
    if (item.id === allocationId) {
      const totalRequired = updatedAllocationsList.reduce((sum, a) => sum + (Number(a.required_count) || 0), 0);
      const totalPacked = updatedAllocationsList.reduce((sum, a) => sum + (Number(a.packed_count) || 0), 0);

      let newStatus = 'Pending';
      if (options.forcedStatus) {
        newStatus = options.forcedStatus;
      } else if (totalPacked >= totalRequired && totalRequired > 0) {
        newStatus = 'Completed';
      } else if (totalPacked > 0) {
        newStatus = 'In Progress';
      }

      return {
        ...item,
        allocations: updatedAllocationsList,
        packing_status: newStatus,
        comment: options.comment !== undefined ? options.comment : (item.comment || ''),
        updated_at: new Date().toISOString().split('T')[0]
      };
    }
    return item;
  });

  saveStoredPackingAllocations(updated);
  return updated;
};

// Add new raw material product
export const addRawMaterialProduct = (productData) => {
  const products = getStoredRawMaterialProducts();
  const newId = Date.now();
  const baseUnit = productData.base_unit || 'kg';
  
  const sizes = (productData.packet_sizes || []).map((s, idx) => ({
    id: s.id || `size-${newId}-${idx + 1}`,
    size: Number(s.size) || 1,
    unit: s.unit || baseUnit,
    label: s.label || `${s.size} ${s.unit || baseUnit}`
  }));

  const cleanName = productData.name.trim();
  const defaultSku = `RM-${cleanName.replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(products.length + 1).padStart(3, '0')}`;

  const newProduct = {
    id: newId,
    name: cleanName,
    sku: productData.sku ? productData.sku.trim() : defaultSku,
    supplier: (productData.supplier || 'Direct Farm Source').trim(),
    base_unit: baseUnit,
    packet_sizes: sizes.length > 0 ? sizes : [
      { id: `size-${newId}-1`, size: 1, unit: baseUnit, label: `1 ${baseUnit}` }
    ]
  };

  const updated = [newProduct, ...products];
  saveStoredRawMaterialProducts(updated);
  return { newProduct, updatedList: updated };
};

// Create new packing allocation for a Central Hub
export const createPackingAllocation = (allocationData) => {
  const allocations = getStoredPackingAllocations();
  const newId = `ALLOC-2026-${String(allocations.length + 101).padStart(3, '0')}`;
  
  const newAlloc = {
    id: newId,
    central_hub: allocationData.central_hub,
    hub_id: allocationData.central_hub.includes('Bengaluru') ? 'CH-BLR-01' : allocationData.central_hub.includes('Delhi') ? 'CH-DEL-01' : 'CH-BOM-01',
    product_id: allocationData.product_id,
    product_name: allocationData.product_name,
    sku: allocationData.sku || '',
    supplier: allocationData.supplier,
    received_qty: Number(allocationData.received_qty) || 0,
    base_unit: allocationData.base_unit || 'kg',
    allocations: allocationData.allocations || [],
    packing_status: 'Pending',
    created_at: new Date().toISOString().split('T')[0],
    updated_at: new Date().toISOString().split('T')[0]
  };

  const updated = [newAlloc, ...allocations];
  saveStoredPackingAllocations(updated);
  return { newAllocation: newAlloc, updatedList: updated };
};

// Update existing raw material product
export const updateRawMaterialProduct = (productId, updatedData) => {
  const products = getStoredRawMaterialProducts();
  const baseUnit = updatedData.base_unit || 'kg';
  const sizes = (updatedData.packet_sizes || []).map((s, idx) => ({
    id: s.id || `size-${productId}-${idx + 1}`,
    size: Number(s.size) || 1,
    unit: s.unit || baseUnit,
    label: s.label || `${s.size} ${s.unit || baseUnit}`
  }));

  const updated = products.map(p => {
    if (p.id === productId) {
      return {
        ...p,
        name: updatedData.name.trim(),
        sku: updatedData.sku !== undefined ? updatedData.sku.trim() : (p.sku || ''),
        supplier: (updatedData.supplier || p.supplier).trim(),
        base_unit: baseUnit,
        packet_sizes: sizes.length > 0 ? sizes : p.packet_sizes
      };
    }
    return p;
  });

  saveStoredRawMaterialProducts(updated);
  return updated;
};

// Delete raw material product
export const deleteRawMaterialProduct = (productId) => {
  const products = getStoredRawMaterialProducts();
  const updated = products.filter(p => p.id !== productId);
  saveStoredRawMaterialProducts(updated);
  return updated;
};

// For backward compatibility
export const getStoredLooseProducts = getStoredRawMaterialProducts;
export const saveStoredLooseProducts = saveStoredRawMaterialProducts;

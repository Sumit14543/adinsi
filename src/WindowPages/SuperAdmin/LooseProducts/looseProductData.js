// Raw Material Packing Management System - Shared Data Layer
// Implements functional requirements for Super Admin & Central Hub Portals

export const initialRawMaterialProducts = [
  {
    id: 1,
    name: 'Raw Wheat Grain (Loose)',
    supplier: 'Kisan Agro Traders',
    base_unit: 'kg',
    packet_sizes: [
      { id: 'size-1', size: 1, unit: 'kg' },
      { id: 'size-2', size: 5, unit: 'kg' },
      { id: 'size-3', size: 10, unit: 'kg' },
      { id: 'size-4', size: 25, unit: 'kg' }
    ]
  },
  {
    id: 2,
    name: 'Raw Carrots (Loose)',
    supplier: 'Green Valley Farms',
    base_unit: 'kg',
    packet_sizes: [
      { id: 'size-5', size: 0.5, unit: 'kg', label: '500 g' },
      { id: 'size-6', size: 1, unit: 'kg' },
      { id: 'size-7', size: 2, unit: 'kg' },
      { id: 'size-8', size: 5, unit: 'kg' }
    ]
  },
  {
    id: 3,
    name: 'Raw Mustard Oil (Loose)',
    supplier: 'Shree Agro Mills',
    base_unit: 'Litre',
    packet_sizes: [
      { id: 'size-9', size: 0.5, unit: 'Litre', label: '500 ml' },
      { id: 'size-10', size: 1, unit: 'Litre' },
      { id: 'size-11', size: 5, unit: 'Litre' },
      { id: 'size-12', size: 15, unit: 'Litre' }
    ]
  },
  {
    id: 4,
    name: 'Raw Basmati Rice (Loose)',
    supplier: 'Punjab Agro Exports',
    base_unit: 'kg',
    packet_sizes: [
      { id: 'size-13', size: 1, unit: 'kg' },
      { id: 'size-14', size: 5, unit: 'kg' },
      { id: 'size-15', size: 10, unit: 'kg' },
      { id: 'size-16', size: 25, unit: 'kg' }
    ]
  }
];

export const initialAllocations = [
  {
    id: 'ALLOC-2026-001',
    central_hub: 'Bengaluru Central Hub',
    hub_id: 'CH-BLR-01',
    product_id: 1,
    product_name: 'Raw Wheat Grain (Loose)',
    supplier: 'Kisan Agro Traders',
    received_qty: 100,
    base_unit: 'kg',
    allocations: [
      { size_id: 'size-1', size_label: '1 kg', size_value: 1, required_count: 20, packed_count: 20 },
      { size_id: 'size-2', size_label: '5 kg', size_value: 5, required_count: 10, packed_count: 6 },
      { size_id: 'size-3', size_label: '10 kg', size_value: 10, required_count: 3, packed_count: 1 }
    ],
    // Total required = 20 + 10 + 3 = 33 packets (allocated qty = 20*1 + 10*5 + 3*10 = 100 kg)
    // Total packed = 20 + 6 + 1 = 27 packets (27 / 33 packed)
    packing_status: 'In Progress',
    created_at: '2026-10-30',
    updated_at: '2026-11-01'
  },
  {
    id: 'ALLOC-2026-002',
    central_hub: 'Delhi NCR Central Hub',
    hub_id: 'CH-DEL-01',
    product_id: 2,
    product_name: 'Raw Carrots (Loose)',
    supplier: 'Green Valley Farms',
    received_qty: 150,
    base_unit: 'kg',
    allocations: [
      { size_id: 'size-5', size_label: '500 g', size_value: 0.5, required_count: 40, packed_count: 40 },
      { size_id: 'size-6', size_label: '1 kg', size_value: 1, required_count: 80, packed_count: 80 },
      { size_id: 'size-8', size_label: '5 kg', size_value: 5, required_count: 10, packed_count: 10 }
    ],
    // Total required = 40 + 80 + 10 = 130 packets (allocated qty = 40*0.5 + 80*1 + 10*5 = 150 kg)
    // Total packed = 130 packets -> Completed
    packing_status: 'Completed',
    created_at: '2026-10-25',
    updated_at: '2026-10-28'
  },
  {
    id: 'ALLOC-2026-003',
    central_hub: 'Mumbai Metro Central Hub',
    hub_id: 'CH-BOM-01',
    product_id: 3,
    product_name: 'Raw Mustard Oil (Loose)',
    supplier: 'Shree Agro Mills',
    received_qty: 200,
    base_unit: 'Litre',
    allocations: [
      { size_id: 'size-10', size_label: '1 Litre', size_value: 1, required_count: 100, packed_count: 0 },
      { size_id: 'size-11', size_label: '5 Litre', size_value: 5, required_count: 20, packed_count: 0 }
    ],
    // Total required = 100 + 20 = 120 packets (allocated qty = 100*1 + 20*5 = 200 Litre)
    // Total packed = 0 -> Pending
    packing_status: 'Pending',
    created_at: '2026-11-01',
    updated_at: '2026-11-01'
  },
  {
    id: 'ALLOC-2026-004',
    central_hub: 'Bengaluru Central Hub',
    hub_id: 'CH-BLR-01',
    product_id: 4,
    product_name: 'Raw Basmati Rice (Loose)',
    supplier: 'Punjab Agro Exports',
    received_qty: 250,
    base_unit: 'kg',
    allocations: [
      { size_id: 'size-14', size_label: '5 kg', size_value: 5, required_count: 30, packed_count: 0 },
      { size_id: 'size-15', size_label: '10 kg', size_value: 10, required_count: 10, packed_count: 0 }
    ],
    packing_status: 'Pending',
    created_at: '2026-11-02',
    updated_at: '2026-11-02'
  }
];

const PRODUCTS_KEY = 'adinsi_raw_material_products_doc_v1';
const ALLOCATIONS_KEY = 'adinsi_raw_material_allocations_doc_v1';

// Get Products
export const getStoredRawMaterialProducts = () => {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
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
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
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
export const updatePackingProgress = (allocationId, updatedAllocationsList) => {
  const currentList = getStoredPackingAllocations();
  const updated = currentList.map(item => {
    if (item.id === allocationId) {
      const totalRequired = updatedAllocationsList.reduce((sum, a) => sum + (Number(a.required_count) || 0), 0);
      const totalPacked = updatedAllocationsList.reduce((sum, a) => sum + (Number(a.packed_count) || 0), 0);

      let newStatus = 'Pending';
      if (totalPacked >= totalRequired && totalRequired > 0) {
        newStatus = 'Completed';
      } else if (totalPacked > 0) {
        newStatus = 'In Progress';
      }

      return {
        ...item,
        allocations: updatedAllocationsList,
        packing_status: newStatus,
        updated_at: new Date().toISOString().split('T')[0]
      };
    }
    return item;
  });

  saveStoredPackingAllocations(updated);
  return updated;
};

// For backward compatibility
export const getStoredLooseProducts = getStoredRawMaterialProducts;
export const saveStoredLooseProducts = saveStoredRawMaterialProducts;

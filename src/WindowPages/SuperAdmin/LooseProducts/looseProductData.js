export const initialLooseProducts = [
  {
    id: 1,
    slug: 'raw-carrots-loose',
    name: 'Raw Carrots (Loose)',
    sku: 'RAW-CAR-001',
    barcode: '8901234567890',
    supplier_name: 'Green Valley Farms',
    supplier_type: 'Raw Material',
    supplier_city: 'Nashik',
    base_unit: 'Kg',
    loose_stock: 450,
    central_hub: 'Bengaluru Central Hub',
    hub_id: 'CH-BLR-01',
    total_packed_units: 320,
    last_packed_date: '2026-10-24',
    status: 'Active'
  },
  {
    id: 2,
    slug: 'raw-potatoes-loose',
    name: 'Raw Potatoes (Loose)',
    sku: 'RAW-POT-002',
    barcode: '8901234567891',
    supplier_name: 'FreshPro Organics',
    supplier_type: 'Raw Material',
    supplier_city: 'Bengaluru',
    base_unit: 'Kg',
    loose_stock: 620,
    central_hub: 'Bengaluru Central Hub',
    hub_id: 'CH-BLR-01',
    total_packed_units: 540,
    last_packed_date: '2026-10-23',
    status: 'Active'
  },
  {
    id: 3,
    slug: 'raw-wheat-grain-loose',
    name: 'Raw Wheat Grain (Loose)',
    sku: 'RAW-WHT-003',
    barcode: '8901234567892',
    supplier_name: 'Kisan Agro Traders',
    supplier_type: 'Raw Material',
    supplier_city: 'Indore',
    base_unit: 'Kg',
    loose_stock: 1200,
    central_hub: 'Mumbai Metro Central Hub',
    hub_id: 'CH-BOM-01',
    total_packed_units: 850,
    last_packed_date: '2026-10-22',
    status: 'Active'
  },
  {
    id: 4,
    slug: 'raw-mustard-oil-loose',
    name: 'Raw Mustard Oil (Loose)',
    sku: 'RAW-OIL-004',
    barcode: '8901234567893',
    supplier_name: 'Shree Agro Mills',
    supplier_type: 'Raw Material',
    supplier_city: 'Jaipur',
    base_unit: 'Litre',
    loose_stock: 350,
    central_hub: 'Delhi NCR Central Hub',
    hub_id: 'CH-DEL-01',
    total_packed_units: 210,
    last_packed_date: '2026-10-21',
    status: 'Active'
  }
];

const STORAGE_KEY = 'adinsi_raw_material_packing_v3';

export const getStoredLooseProducts = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.error('Error reading loose products from storage:', e);
  }
  return initialLooseProducts;
};

export const saveStoredLooseProducts = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving loose products to storage:', e);
  }
};

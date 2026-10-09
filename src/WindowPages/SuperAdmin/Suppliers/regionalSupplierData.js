// Mock and persistent data helper for Regional Suppliers in Super Admin
// Displays suppliers approved by Super Admin based on requests from Central Hub Admin, and directly added by Super Admin

export const initialRegionalSuppliers = [
  {
    id: 'REG-101',
    supp_name: 'Green Valley Farms',
    supp_slug: 'green-valley-farms',
    category_name: 'Fresh Produce & Vegetables',
    materialType: 'Fresh Produce',
    requested_by_admin: 'Central Hub Admin',
    added_by: 'Central Hub Admin',
    supp_city: 'Nashik',
    supp_state: 'Maharashtra',
    supp_pin: '422001',
    supp_mobile: '+91 9876500003',
    supp_mobile_verified: true,
    supp_email: 'contact@greenvalley.in',
    supp_email_verified: true,
    supp_gst: '27AABCG2580L1ZB',
    supp_pan: 'AABCG2580L',
    supp_bank_name_branch: 'SBI, Nashik',
    supp_bank_account_no: '11223344556677',
    supp_bank_ifsc: 'SBIN0001234',
    approval_status: 'Approved',
    approved_by: 'Super Admin',
    approved_at: '2026-08-10',
    is_active: true,
    total_purchase: 310000,
    supp_orders: 15,
    created_at: '2026-08-05'
  },
  {
    id: 'REG-102',
    supp_name: 'FreshPro Organics',
    supp_slug: 'freshpro-organics',
    category_name: 'Organic Vegetables',
    materialType: 'Organic',
    requested_by_admin: 'Central Hub Admin',
    added_by: 'Central Hub Admin',
    supp_city: 'Bengaluru',
    supp_state: 'Karnataka',
    supp_pin: '560066',
    supp_mobile: '+91 9876500005',
    supp_mobile_verified: true,
    supp_email: 'hello@freshpro.com',
    supp_email_verified: true,
    supp_gst: '29AAACF4113P1ZK',
    supp_pan: 'AAACF4113P',
    supp_bank_name_branch: 'Kotak, Whitefield',
    supp_bank_account_no: '334455667788',
    supp_bank_ifsc: 'KKBK0000567',
    approval_status: 'Approved',
    approved_by: 'Super Admin',
    approved_at: '2026-08-15',
    is_active: true,
    total_purchase: 125000,
    supp_orders: 9,
    created_at: '2026-08-12'
  },
  {
    id: 'REG-103',
    supp_name: 'Metro Artisanal Bakers',
    supp_slug: 'metro-artisanal-bakers',
    category_name: 'Bakery & Confectionery',
    materialType: 'Bakery',
    requested_by_admin: 'Central Hub Admin',
    added_by: 'Central Hub Admin',
    supp_city: 'Pune',
    supp_state: 'Maharashtra',
    supp_pin: '411014',
    supp_mobile: '+91 9876500018',
    supp_mobile_verified: true,
    supp_email: 'orders@metrobakers.in',
    supp_email_verified: false,
    supp_gst: '27AABCM9012F1Z4',
    supp_pan: 'AABCM9012F',
    supp_bank_name_branch: 'HDFC, Viman Nagar',
    supp_bank_account_no: '50100445566778',
    supp_bank_ifsc: 'HDFC0000456',
    approval_status: 'Pending Approval',
    approved_by: null,
    approved_at: null,
    is_active: false,
    total_purchase: 0,
    supp_orders: 0,
    created_at: '2026-10-02'
  },
  {
    id: 'REG-104',
    supp_name: 'Kisan Fresh Milk & Dairy',
    supp_slug: 'kisan-fresh-dairy',
    category_name: 'Dairy & Milk',
    materialType: 'Dairy',
    requested_by_admin: 'Central Hub Admin',
    added_by: 'Central Hub Admin',
    supp_city: 'Bengaluru',
    supp_state: 'Karnataka',
    supp_pin: '560034',
    supp_mobile: '+91 9876500025',
    supp_mobile_verified: true,
    supp_email: 'support@kisandairy.co',
    supp_email_verified: true,
    supp_gst: '29AABCK3344P1Z8',
    supp_pan: 'AABCK3344P',
    supp_bank_name_branch: 'Canara Bank, Koramangala',
    supp_bank_account_no: '0412101099887',
    supp_bank_ifsc: 'CNRB0000412',
    approval_status: 'Pending Approval',
    approved_by: null,
    approved_at: null,
    is_active: false,
    total_purchase: 0,
    supp_orders: 0,
    created_at: '2026-10-01'
  },
  {
    id: 'REG-105',
    supp_name: 'Deccan Packaging Solutions',
    supp_slug: 'deccan-packaging',
    category_name: 'Packaging Materials',
    materialType: 'Raw Material',
    requested_by_admin: 'Super Admin',
    added_by: 'Super Admin',
    supp_city: 'Bengaluru',
    supp_state: 'Karnataka',
    supp_pin: '560066',
    supp_mobile: '+91 9876500033',
    supp_mobile_verified: true,
    supp_email: 'contact@deccanpack.in',
    supp_email_verified: true,
    supp_gst: '29AABCD5566Q1Z9',
    supp_pan: 'AABCD5566Q',
    supp_bank_name_branch: 'Axis Bank, ITPL',
    supp_bank_account_no: '91802005544332',
    supp_bank_ifsc: 'UTIB0000234',
    approval_status: 'Approved',
    approved_by: 'Super Admin',
    approved_at: '2026-07-25',
    is_active: true,
    total_purchase: 84000,
    supp_orders: 7,
    created_at: '2026-07-20'
  }
];

const STORAGE_KEY = 'regional_suppliers_list';

export const getStoredRegionalSuppliers = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialRegionalSuppliers));
      return initialRegionalSuppliers;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialRegionalSuppliers));
      return initialRegionalSuppliers;
    }
    return parsed.map(item => {
      const clean = { ...item };
      delete clean.requested_by_store;
      if (clean.requested_by_admin && clean.requested_by_admin.includes('Store Admin')) {
        clean.requested_by_admin = 'Central Hub Admin';
      }
      return clean;
    });
  } catch (err) {
    console.error('Error reading regional suppliers from localStorage:', err);
    return initialRegionalSuppliers;
  }
};

export const saveRegionalSupplier = (supplier) => {
  try {
    const current = getStoredRegionalSuppliers();
    const updated = [supplier, ...current];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Error saving regional supplier:', err);
    return getStoredRegionalSuppliers();
  }
};

export const updateRegionalSupplierApproval = (id, newApprovalStatus, reason = '') => {
  try {
    const current = getStoredRegionalSuppliers();
    const updated = current.map(item => {
      if (item.id === id || item.supp_slug === id) {
        return {
          ...item,
          approval_status: newApprovalStatus,
          approved_by: newApprovalStatus === 'Approved' ? 'Super Admin' : null,
          approved_at: newApprovalStatus === 'Approved' ? new Date().toISOString().split('T')[0] : null,
          is_active: newApprovalStatus === 'Approved' ? true : false,
          rejection_reason: newApprovalStatus === 'Rejected' ? reason : null
        };
      }
      return item;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Error updating regional supplier approval:', err);
    return getStoredRegionalSuppliers();
  }
};

export const toggleRegionalSupplierActive = (id) => {
  try {
    const current = getStoredRegionalSuppliers();
    const updated = current.map(item => {
      if (item.id === id || item.supp_slug === id) {
        return {
          ...item,
          is_active: !item.is_active
        };
      }
      return item;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Error toggling regional supplier active:', err);
    return getStoredRegionalSuppliers();
  }
};

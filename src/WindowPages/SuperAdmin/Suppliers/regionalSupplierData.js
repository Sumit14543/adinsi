// Mock and persistent data helper for Regional Suppliers / Supplier Requests in Super Admin
// Displays suppliers requested by Central Hub Admin and Store Admin for Super Admin approval

export const initialRegionalSuppliers = [
  {
    id: 'REG-107',
    supp_name: 'Koramangala Fresh Dairy Products',
    supp_slug: 'koramangala-fresh-dairy',
    category_name: 'Dairy & Milk',
    materialType: 'FMGC',
    requested_by_admin: 'Store Admin',
    requested_by_source: 'Koramangala Store #105',
    added_by: 'Store Admin',
    supp_city: 'Bengaluru',
    supp_state: 'Karnataka',
    supp_pin: '560034',
    supp_mobile: '+91 9876500055',
    supp_mobile_verified: true,
    supp_email: 'koramangala.dairy@gmail.com',
    supp_email_verified: true,
    supp_gst: '29AABCK9988M1Z3',
    supp_pan: 'AABCK9988M',
    supp_bank_name_branch: 'HDFC, Koramangala 4th Block',
    supp_bank_account_no: '50100223344556',
    supp_bank_ifsc: 'HDFC0000184',
    approval_status: 'Approved',
    approved_by: 'Super Admin',
    approved_at: '2026-08-20',
    is_active: true,
    total_purchase: 168000,
    supp_orders: 14,
    created_at: '2026-08-15',
    comments: [
      {
        id: 'c107-1',
        author: 'Store Admin',
        role: 'Store Admin',
        text: 'Direct daily delivery of pasteurised milk and organic paneer for Koramangala store customers.',
        date: '2026-08-15 11:00'
      },
      {
        id: 'c107-2',
        author: 'Super Admin',
        role: 'Super Admin',
        text: 'Cold chain compliance verified. Approved for store direct intake.',
        date: '2026-08-20 14:00'
      }
    ]
  },
  {
    id: 'REG-108',
    supp_name: 'Pune Fresh Produce & Agro',
    supp_slug: 'pune-fresh-produce',
    category_name: 'Fresh Fruits & Vegetables',
    materialType: 'Raw Material',
    requested_by_admin: 'Central Hub Admin',
    requested_by_source: 'Central Hub Pune',
    added_by: 'Central Hub Admin',
    supp_city: 'Pune',
    supp_state: 'Maharashtra',
    supp_pin: '411014',
    supp_mobile: '+91 9876500066',
    supp_mobile_verified: true,
    supp_email: 'punefresh@agro.co.in',
    supp_email_verified: true,
    supp_gst: '27AABCP7766K1Z1',
    supp_pan: 'AABCP7766K',
    supp_bank_name_branch: 'ICICI, Viman Nagar',
    supp_bank_account_no: '001105009988',
    supp_bank_ifsc: 'ICIC0000011',
    approval_status: 'Approved',
    approved_by: 'Super Admin',
    approved_at: '2026-09-05',
    is_active: true,
    total_purchase: 420000,
    supp_orders: 22,
    created_at: '2026-08-28',
    comments: [
      {
        id: 'c108-1',
        author: 'Central Hub Admin',
        role: 'Central Hub Admin',
        text: 'Farm aggregated seasonal vegetables supplier for western Maharashtra hub distribution.',
        date: '2026-08-28 10:15'
      },
      {
        id: 'c108-2',
        author: 'Super Admin',
        role: 'Super Admin',
        text: 'Direct farm sourcing contract validated. Approved.',
        date: '2026-09-05 16:30'
      }
    ]
  },

  {
    id: 'REG-101',
    supp_name: 'Green Valley Farms',
    supp_slug: 'green-valley-farms',
    category_name: 'Fresh Produce & Vegetables',
    materialType: 'Raw Material',
    requested_by_admin: 'Central Hub Admin',
    requested_by_source: 'Central Hub Moradabad',
    added_by: 'Central Hub Admin',
    supp_city: 'Nashik',
    supp_state: 'Maharashtra',
    supp_pin: '422001',
    supp_mobile: '+91 9876500003',
    supp_mobile_verified: true,
    supp_email: 'contact@greenvalley.in',
    supp_email_verified: true,
    supp_gst: '27AABCG2580L1ZB',
    supp_gst_document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    supp_pan: 'AABCG2580L',
    supp_pan_document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    supp_aadhaar: '891234567890',
    supp_aadhaar_document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    supp_company_reg: 'U01111MH2021PTC367890',
    supp_company_reg_document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    supp_bank_name_branch: 'SBI, Nashik',
    supp_bank_account_no: '11223344556677',
    supp_bank_ifsc: 'SBIN0001234',
    approval_status: 'Approved',
    approved_by: 'Super Admin',
    approved_at: '2026-08-10',
    is_active: true,
    total_purchase: 310000,
    supp_orders: 15,
    created_at: '2026-08-05',
    comments: [
      {
        id: 'c101-1',
        author: 'Central Hub Admin',
        role: 'Central Hub Admin',
        text: 'Bulk vegetable vendor onboarding request for regional warehouse distribution.',
        date: '2026-08-05 14:10'
      },
      {
        id: 'c101-2',
        author: 'Super Admin',
        role: 'Super Admin',
        text: 'Rate contract and GST certificate verified. Approved for hub operations.',
        date: '2026-08-10 11:30'
      }
    ]
  },
  {
    id: 'REG-102',
    supp_name: 'FreshPro Organics',
    supp_slug: 'freshpro-organics',
    category_name: 'Organic Vegetables',
    materialType: 'Both',
    requested_by_admin: 'Store Admin',
    requested_by_source: 'Indiranagar Store #102',
    added_by: 'Store Admin',
    supp_city: 'Bengaluru',
    supp_state: 'Karnataka',
    supp_pin: '560066',
    supp_mobile: '+91 9876500005',
    supp_mobile_verified: true,
    supp_email: 'hello@freshpro.com',
    supp_email_verified: true,
    supp_gst: '29AAACF4113P1ZK',
    supp_gst_document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    supp_pan: 'AAACF4113P',
    supp_pan_document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    supp_aadhaar: '782345678901',
    supp_aadhaar_document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    supp_company_reg: 'U01403KA2022PTC159012',
    supp_company_reg_document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    supp_bank_name_branch: 'Kotak, Whitefield',
    supp_bank_account_no: '334455667788',
    supp_bank_ifsc: 'KKBK0000567',
    approval_status: 'Approved',
    approved_by: 'Super Admin',
    approved_at: '2026-08-15',
    is_active: true,
    total_purchase: 125000,
    supp_orders: 9,
    created_at: '2026-08-12',
    comments: [
      {
        id: 'c102-1',
        author: 'Store Admin',
        role: 'Store Admin',
        text: 'High local customer demand for fresh certified organic veggies in Indiranagar store.',
        date: '2026-08-12 10:45'
      },
      {
        id: 'c102-2',
        author: 'Super Admin',
        role: 'Super Admin',
        text: 'Organic certification validated. Approved for local store procurement.',
        date: '2026-08-15 16:20'
      }
    ]
  },
  {
    id: 'REG-103',
    supp_name: 'Metro Artisanal Bakers',
    supp_slug: 'metro-artisanal-bakers',
    category_name: 'Bakery & Confectionery',
    materialType: 'FMGC',
    requested_by_admin: 'Central Hub Admin',
    requested_by_source: 'Central Hub Pune',
    added_by: 'Central Hub Admin',
    supp_city: 'Pune',
    supp_state: 'Maharashtra',
    supp_pin: '411014',
    supp_mobile: '+91 9876500018',
    supp_mobile_verified: true,
    supp_email: 'orders@metrobakers.in',
    supp_email_verified: false,
    supp_gst: '27AABCM9012F1Z4',
    supp_gst_document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    supp_pan: 'AABCM9012F',
    supp_pan_document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    supp_aadhaar: '673456789012',
    supp_aadhaar_document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    supp_company_reg: 'U15400PN2020PTC192834',
    supp_company_reg_document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    supp_bank_name_branch: 'HDFC, Viman Nagar',
    supp_bank_account_no: '50100445566778',
    supp_bank_ifsc: 'HDFC0000456',
    approval_status: 'Pending Approval',
    approved_by: null,
    approved_at: null,
    is_active: false,
    total_purchase: 0,
    supp_orders: 0,
    created_at: '2026-10-02',
    comments: [
      {
        id: 'c103-1',
        author: 'Central Hub Admin',
        role: 'Central Hub Admin',
        text: 'Requested by Central Hub for daily artisanal bakery supply across Maharashtra dark stores.',
        date: '2026-10-02 16:30'
      }
    ]
  },
  {
    id: 'REG-104',
    supp_name: 'Kisan Fresh Milk & Dairy',
    supp_slug: 'kisan-fresh-dairy',
    category_name: 'Dairy & Milk',
    materialType: 'FMGC',
    requested_by_admin: 'Central Hub Admin',
    requested_by_source: 'Bengaluru Central Hub',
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
    created_at: '2026-10-01',
    comments: [
      {
        id: 'c104-1',
        author: 'Central Hub Admin',
        role: 'Central Hub Admin',
        text: 'Daily morning cow milk and curd supply required for Bengaluru Central Hub network. FSSAI & GST attached.',
        date: '2026-10-01 09:15'
      }
    ]
  },
  {
    id: 'REG-105',
    supp_name: 'Deccan Packaging Solutions',
    supp_slug: 'deccan-packaging',
    category_name: 'Packaging Materials',
    materialType: 'Raw Material',
    requested_by_admin: 'Central Hub Admin',
    requested_by_source: 'Central Hub Moradabad',
    added_by: 'Central Hub Admin',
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
    created_at: '2026-07-20',
    comments: [
      {
        id: 'c105-1',
        author: 'Central Hub Admin',
        role: 'Central Hub Admin',
        text: 'Supplier for corrugated dispatch boxes and thermal bubble pouches for central hub outbound orders.',
        date: '2026-07-20 13:00'
      }
    ]
  },
  {
    id: 'REG-106',
    supp_name: 'Shree Balaji Spices & Grains',
    supp_slug: 'shree-balaji-spices',
    category_name: 'Spices & Condiments',
    materialType: 'FMGC',
    requested_by_admin: 'Central Hub Admin',
    requested_by_source: 'Bengaluru Central Hub',
    added_by: 'Central Hub Admin',
    supp_city: 'Bengaluru',
    supp_state: 'Karnataka',
    supp_pin: '560066',
    supp_mobile: '+91 9876500041',
    supp_mobile_verified: true,
    supp_email: 'balajispices@gmail.com',
    supp_email_verified: true,
    supp_gst: '29AABCS8899R1Z2',
    supp_pan: 'AABCS8899R',
    supp_bank_name_branch: 'SBI, Whitefield',
    supp_bank_account_no: '203344556677',
    supp_bank_ifsc: 'SBIN0004567',
    approval_status: 'Pending Approval',
    approved_by: null,
    approved_at: null,
    is_active: false,
    total_purchase: 0,
    supp_orders: 0,
    created_at: '2026-10-08',
    comments: [
      {
        id: 'c106-1',
        author: 'Store Admin',
        role: 'Store Admin',
        text: 'Local vendor requested for traditional spices and organic whole pulses.',
        date: '2026-10-08 15:20'
      }
    ]
  },
  {
    id: 'REG-109',
    supp_name: 'Apex Corrugated & Packaging Solutions',
    supp_slug: 'apex-corrugated-packaging',
    category_name: 'Packaging Materials',
    materialType: 'Raw Material',
    requested_by_admin: 'Central Hub Admin',
    requested_by_source: 'Central Hub Pune',
    added_by: 'Central Hub Admin',
    supp_city: 'Pune',
    supp_state: 'Maharashtra',
    supp_pin: '411019',
    supp_mobile: '+91 9823011223',
    supp_mobile_verified: true,
    supp_email: 'sales@apexpack.co.in',
    supp_email_verified: true,
    supp_gst: '27AAACA1234F1Z5',
    supp_pan: 'AAACA1234F',
    supp_bank_name_branch: 'HDFC Bank, Chinchwad',
    supp_bank_account_no: '50200034567890',
    supp_bank_ifsc: 'HDFC0000125',
    approval_status: 'Pending Approval',
    approved_by: null,
    approved_at: null,
    is_active: false,
    total_purchase: 0,
    supp_orders: 0,
    created_at: '2026-11-10',
    comments: [
      {
        id: 'c109-1',
        author: 'Central Hub Admin',
        role: 'Central Hub Admin',
        text: 'Urgent onboarding for heavy-duty 5-ply cartons and bubble wrap rolls for dark store dispatches.',
        date: '2026-11-10 11:30'
      }
    ]
  },
  {
    id: 'REG-110',
    supp_name: 'Sahyadri Agro Farmers Collective',
    supp_slug: 'sahyadri-agro-farmers',
    category_name: 'Fresh Fruits & Vegetables',
    materialType: 'Raw Material',
    requested_by_admin: 'Central Hub Admin',
    requested_by_source: 'Central Hub Moradabad',
    added_by: 'Central Hub Admin',
    supp_city: 'Nashik',
    supp_state: 'Maharashtra',
    supp_pin: '422003',
    supp_mobile: '+91 9876543210',
    supp_mobile_verified: true,
    supp_email: 'procurement@sahyadriagro.in',
    supp_email_verified: true,
    supp_gst: '27AABCS9876K1Z9',
    supp_pan: 'AABCS9876K',
    supp_bank_name_branch: 'SBI, Nashik Agri Branch',
    supp_bank_account_no: '334411223344',
    supp_bank_ifsc: 'SBIN0000456',
    approval_status: 'Pending Approval',
    approved_by: null,
    approved_at: null,
    is_active: false,
    total_purchase: 0,
    supp_orders: 0,
    created_at: '2026-11-11',
    comments: [
      {
        id: 'c110-1',
        author: 'Central Hub Admin',
        role: 'Central Hub Admin',
        text: 'Direct farm aggregation for seasonal onions, potatoes and tomatoes directly into regional hub.',
        date: '2026-11-11 09:45'
      }
    ]
  },
  {
    id: 'REG-111',
    supp_name: 'Snowline Cold Chain Logistics',
    supp_slug: 'snowline-cold-chain',
    category_name: 'Dairy & Frozen Logistics',
    materialType: 'FMGC',
    requested_by_admin: 'Central Hub Admin',
    requested_by_source: 'Central Hub Pune',
    added_by: 'Central Hub Admin',
    supp_city: 'Pune',
    supp_state: 'Maharashtra',
    supp_pin: '411028',
    supp_mobile: '+91 9765432109',
    supp_mobile_verified: true,
    supp_email: 'dispatch@snowlinecold.com',
    supp_email_verified: true,
    supp_gst: '27AAACS4321P1Z2',
    supp_pan: 'AAACS4321P',
    supp_bank_name_branch: 'ICICI Bank, Hadapsar',
    supp_bank_account_no: '003205012345',
    supp_bank_ifsc: 'ICIC0000032',
    approval_status: 'Pending Approval',
    approved_by: null,
    approved_at: null,
    is_active: false,
    total_purchase: 0,
    supp_orders: 0,
    created_at: '2026-11-12',
    comments: [
      {
        id: 'c111-1',
        author: 'Central Hub Admin',
        role: 'Central Hub Admin',
        text: 'Reefer vehicle and cold storage vendor for temperature-controlled dairy and frozen foods distribution.',
        date: '2026-11-12 14:15'
      }
    ]
  },
  {
    id: 'REG-112',
    supp_name: 'Malabar Premium Spices Ltd',
    supp_slug: 'malabar-premium-spices',
    category_name: 'Spices & Condiments',
    materialType: 'FMGC',
    requested_by_admin: 'Central Hub Admin',
    requested_by_source: 'Central Hub Moradabad',
    added_by: 'Central Hub Admin',
    supp_city: 'Kochi',
    supp_state: 'Kerala',
    supp_pin: '682001',
    supp_mobile: '+91 9447012345',
    supp_mobile_verified: true,
    supp_email: 'sales@malabarspices.com',
    supp_email_verified: true,
    supp_gst: '32AAACM5544R1Z7',
    supp_pan: 'AAACM5544R',
    supp_bank_name_branch: 'Federal Bank, Marine Drive',
    supp_bank_account_no: '100102003004',
    supp_bank_ifsc: 'FDRL0001001',
    approval_status: 'Rejected',
    approved_by: null,
    approved_at: null,
    rejection_reason: 'FSSAI License document expired and GST turnover certificate missing. Please re-submit with updated certificates.',
    is_active: false,
    total_purchase: 0,
    supp_orders: 0,
    created_at: '2026-10-25',
    comments: [
      {
        id: 'c112-1',
        author: 'Central Hub Admin',
        role: 'Central Hub Admin',
        text: 'Bulk spice seasoning supplier onboarding request.',
        date: '2026-10-25 10:00'
      },
      {
        id: 'c112-2',
        author: 'Super Admin',
        role: 'Super Admin',
        text: 'FSSAI validity expired in September. Rejected pending fresh certificate upload.',
        date: '2026-10-28 16:00'
      }
    ]
  },
  {
    id: 'REG-113',
    supp_name: 'Kaveri Bio-Packaging & Trays',
    supp_slug: 'kaveri-bio-packaging',
    category_name: 'Packaging Materials',
    materialType: 'Raw Material',
    requested_by_admin: 'Central Hub Admin',
    requested_by_source: 'Central Hub Pune',
    added_by: 'Central Hub Admin',
    supp_city: 'Bengaluru',
    supp_state: 'Karnataka',
    supp_pin: '560058',
    supp_mobile: '+91 9845012345',
    supp_mobile_verified: true,
    supp_email: 'orders@kaveripack.com',
    supp_email_verified: false,
    supp_gst: '29AABCK8877L1Z4',
    supp_pan: 'AABCK8877L',
    supp_bank_name_branch: 'Canara Bank, Peenya',
    supp_bank_account_no: '0420101088776',
    supp_bank_ifsc: 'CNRB0000420',
    approval_status: 'Rejected',
    approved_by: null,
    approved_at: null,
    rejection_reason: 'Mandatory CPCB bio-degradable test certificate not attached.',
    is_active: false,
    total_purchase: 0,
    supp_orders: 0,
    created_at: '2026-10-18',
    comments: [
      {
        id: 'c113-1',
        author: 'Central Hub Admin',
        role: 'Central Hub Admin',
        text: 'Eco-friendly biodegradable meal boxes and salad punnets for distribution.',
        date: '2026-10-18 12:20'
      },
      {
        id: 'c113-2',
        author: 'Super Admin',
        role: 'Super Admin',
        text: 'Rejected: CPCB certificate required for all bio-packaging vendors.',
        date: '2026-10-20 15:45'
      }
    ]
  },
  {
    id: 'REG-114',
    supp_name: 'Deccan Organic Pulses & Millets',
    supp_slug: 'deccan-organic-millets',
    category_name: 'Staples & Grains',
    materialType: 'Both',
    requested_by_admin: 'Central Hub Admin',
    requested_by_source: 'Central Hub Pune',
    added_by: 'Central Hub Admin',
    supp_city: 'Hyderabad',
    supp_state: 'Telangana',
    supp_pin: '500034',
    supp_mobile: '+91 9885054321',
    supp_mobile_verified: true,
    supp_email: 'info@deccanmillets.org',
    supp_email_verified: true,
    supp_gst: '36AABCD3322K1Z8',
    supp_pan: 'AABCD3322K',
    supp_bank_name_branch: 'SBI, Banjara Hills',
    supp_bank_account_no: '204400556677',
    supp_bank_ifsc: 'SBIN0001534',
    approval_status: 'Pending Approval',
    approved_by: null,
    approved_at: null,
    is_active: false,
    total_purchase: 0,
    supp_orders: 0,
    created_at: '2026-11-05',
    comments: [
      {
        id: 'c114-1',
        author: 'Central Hub Admin',
        role: 'Central Hub Admin',
        text: 'Direct farm sourcing of unpolished millets and organic pulses for regional dark stores.',
        date: '2026-11-05 15:30'
      }
    ]
  }
];

const STORAGE_KEY = 'regional_suppliers_list_v3';

export const getStoredRegionalSuppliers = () => {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Migrate from v2 if present
      raw = localStorage.getItem('regional_suppliers_list_v2');
    }

    let parsed = null;
    if (raw) {
      try {
        parsed = JSON.parse(raw);
      } catch (e) {
        parsed = null;
      }
    }

    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialRegionalSuppliers));
      return initialRegionalSuppliers;
    }

    // Merge any missing initial items (so new requests are always available)
    const existingIds = new Set(parsed.map(item => item.id));
    const missingItems = initialRegionalSuppliers.filter(item => !existingIds.has(item.id));
    const hasUnapproved = parsed.some(item => item.approval_status !== 'Approved');

    let shouldUpdateStorage = false;

    if (missingItems.length > 0) {
      parsed = [...parsed, ...missingItems];
      shouldUpdateStorage = true;
    }

    // If all items were approved in prior tests, restore default pending and rejected requests so table has data
    if (!hasUnapproved) {
      const defaultRequests = initialRegionalSuppliers.filter(item => item.approval_status !== 'Approved');
      const approvedItems = parsed.filter(item => item.approval_status === 'Approved');
      parsed = [...approvedItems, ...defaultRequests];
      shouldUpdateStorage = true;
    }

    if (shouldUpdateStorage) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }

    // Ensure all items have requested_by_admin properly formatted and comments initialized
    const cleanedList = parsed.map(item => {
      const clean = { ...item };
      // Maintain proper requested_by_admin
      if (clean.id === 'REG-104' || clean.supp_name?.includes('Kisan Fresh')) {
        clean.requested_by_admin = 'Central Hub Admin';
        clean.requested_by_source = 'Bengaluru Central Hub';
      } else if (clean.id === 'REG-106' || clean.supp_name?.includes('Balaji')) {
        clean.requested_by_admin = 'Central Hub Admin';
        clean.requested_by_source = 'Bengaluru Central Hub';
      } else if (clean.id === 'REG-102') {
        clean.requested_by_admin = 'Store Admin';
        clean.requested_by_source = 'Indiranagar Store #102';
      } else if (!clean.requested_by_admin) {
        clean.requested_by_admin = 'Central Hub Admin';
      }

      // Ensure requested_by_source always has specific Central Hub or Store name
      if (!clean.requested_by_source) {
        if (clean.requested_by_store) {
          clean.requested_by_source = clean.requested_by_store;
        } else if (clean.id === 'REG-101') {
          clean.requested_by_source = 'Central Hub Moradabad';
        } else if (clean.id === 'REG-102') {
          clean.requested_by_source = 'Indiranagar Store #102';
        } else if (clean.id === 'REG-103' || clean.supp_name?.includes('Metro')) {
          clean.requested_by_source = 'Central Hub Pune';
        } else if (clean.id === 'REG-104' || clean.supp_name?.includes('Kisan Fresh')) {
          clean.requested_by_source = 'Bengaluru Central Hub';
        } else if (clean.id === 'REG-105') {
          clean.requested_by_source = 'Central Hub Moradabad';
        } else if (clean.id === 'REG-106' || clean.supp_name?.includes('Balaji')) {
          clean.requested_by_source = 'Bengaluru Central Hub';
        } else {
          clean.requested_by_source = clean.requested_by_admin === 'Store Admin' ? 'Indiranagar Store #102' : 'Central Hub Pune';
        }
      }

      if (!Array.isArray(clean.comments)) {
        clean.comments = [];
      }

      // Normalize materialType strictly to form options: 'FMGC', 'Raw Material', or 'Both'
      const rawMat = String(clean.materialType || clean.material_type || '').toUpperCase();
      if (rawMat.includes('BOTH')) {
        clean.materialType = 'Both';
      } else if (rawMat.includes('RAW')) {
        clean.materialType = 'Raw Material';
      } else {
        clean.materialType = 'FMGC';
      }

      return clean;
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanedList));
    return cleanedList;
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
    let approvedSupplier = null;
    const remaining = [];

    for (const item of current) {
      if (item.id === id || item.supp_slug === id) {
        const comments = Array.isArray(item.comments) ? [...item.comments] : [];
        if (newApprovalStatus === 'Approved') {
          comments.push({
            id: 'c_' + Date.now(),
            author: 'Super Admin',
            role: 'Super Admin',
            text: 'Supplier onboarding request approved by Super Admin.',
            date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
          });
        } else if (newApprovalStatus === 'Rejected' && reason) {
          comments.push({
            id: 'c_' + Date.now(),
            author: 'Super Admin',
            role: 'Super Admin',
            text: `Rejection Remark: ${reason}`,
            date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
          });
        }

        approvedSupplier = {
          ...item,
          approval_status: newApprovalStatus,
          approved_by: newApprovalStatus === 'Approved' ? 'Super Admin' : null,
          approved_at: newApprovalStatus === 'Approved' ? new Date().toISOString().split('T')[0] : null,
          is_active: newApprovalStatus === 'Approved' ? true : false,
          rejection_reason: newApprovalStatus === 'Rejected' ? reason : null,
          comments
        };
      } else {
        remaining.push(item);
      }
    }

    const updated = approvedSupplier ? [approvedSupplier, ...remaining] : current;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('storage'));
      window.dispatchEvent(new CustomEvent('regional_suppliers_updated', { detail: { id, status: newApprovalStatus } }));
    }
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

export const addRegionalSupplierComment = (id, commentText, author = 'Super Admin', role = 'Super Admin') => {
  try {
    const current = getStoredRegionalSuppliers();
    const updated = current.map(item => {
      if (item.id === id || item.supp_slug === id) {
        const existingComments = Array.isArray(item.comments) ? [...item.comments] : [];
        const newComment = {
          id: 'c_' + Date.now(),
          author: author || 'Super Admin',
          role: role || 'Super Admin',
          text: commentText.trim(),
          date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
        };
        return {
          ...item,
          comments: [...existingComments, newComment]
        };
      }
      return item;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Error adding regional supplier comment:', err);
    return getStoredRegionalSuppliers();
  }
};

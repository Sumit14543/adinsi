export const dummyStores = [
    {
        cs__id: 1,
        id: 1,
        cs__cs_name: 'Noida Cloud Store',
        cs__cs_code: 'ADN32SQ0X0337',
        cs_name: 'Noida Cloud Store',
        cs_code: 'ADN32SQ0X0337',
        cs__cs_city: 'Noida',
        cs_city: 'Noida',
        cs__cs_pin: '411001',
        cs_pin: '411001',
        cs_state: 'Uttar Pradesh',
        cs_addr: 'Sector 62, Noida',
        cs_email: 'cs3@adinsi.com',
        mobile: '+91 9876543216',
        is_mobile_verified: true,
        is_email_verified: true,
        time: '7:00–22:00',
        order: 0,
        order_count: 0,
        revenue: 0,
        rating: 0,
        radius: 25,
        cs_radius: 25,
        first_name: 'Tom Store',
        last_name: 'Admin',
        facility: 0,
        delivery_partners: 0,
        cs__is_active: true,
        cs_is_active: true,
        is_active: true,
        created_at: '2024-01-15T10:00:00Z'
    },
    {
        cs__id: 2,
        id: 2,
        cs__cs_name: 'New Cloud Store Name',
        cs__cs_code: 'ADN30ON9X8283',
        cs_name: 'New Cloud Store Name',
        cs_code: 'ADN30ON9X8283',
        cs__cs_city: 'Pune',
        cs_city: 'Pune',
        cs__cs_pin: '411001',
        cs_pin: '411001',
        cs_state: 'Maharashtra',
        cs_addr: 'FC Road, Pune',
        cs_email: 'cs2@adinsi.com',
        mobile: '+91 9876543215',
        is_mobile_verified: true,
        is_email_verified: true,
        time: '8:00–22:00',
        order: 0,
        order_count: 0,
        revenue: 0,
        rating: 0,
        radius: 20,
        cs_radius: 20,
        first_name: 'Rohit',
        last_name: 'Patil',
        facility: 0,
        delivery_partners: 0,
        cs__is_active: true,
        cs_is_active: true,
        is_active: true,
        created_at: '2024-02-20T10:00:00Z'
    },
    {
        cs__id: 3,
        id: 3,
        cs__cs_name: 'Pune Cloud Store',
        cs__cs_code: 'ADN02RZ4N6447',
        cs_name: 'Pune Cloud Store',
        cs_code: 'ADN02RZ4N6447',
        cs__cs_city: 'Pune',
        cs_city: 'Pune',
        cs__cs_pin: '411001',
        cs_pin: '411001',
        cs_state: 'Maharashtra',
        cs_addr: 'Viman Nagar, Pune',
        cs_email: 'cs1@adinsi.com',
        mobile: '+91 9876543214',
        is_mobile_verified: true,
        is_email_verified: true,
        time: '7:00–23:00',
        order: 0,
        order_count: 0,
        revenue: 0,
        rating: 0,
        radius: 25,
        cs_radius: 25,
        first_name: 'Rohit Store',
        last_name: 'Admin',
        facility: 0,
        delivery_partners: 0,
        cs__is_active: true,
        cs_is_active: true,
        is_active: true,
        created_at: '2024-03-05T10:00:00Z'
    }
];

export const dummyProfile = {
    username: 'superadmin',
    first_name: 'Faizan',
    last_name: 'Khan',
    mobile: '9876543210',
    email: 'superadmin@adinsi.com',
    user_type: 'SA',
    is_mobile_verified: true,
    is_email_verified: true,
    is_cs_admin: true,
    image: null,
    image_url: null,
    cs: 'SUP-ADM-001'
};

export const getDummyStoreById = (id) => {
    const store = dummyStores.find(s => String(s.id) === String(id) || String(s.cs__id) === String(id));
    return store || dummyStores[0];
};

// ============================================================================
// INVENTORY MANAGER DUMMY DATA & MOCK API (replaces Im_Api for demo purposes)
// Full API reference is preserved in src/lib/Im_Api.example.js
// ============================================================================

const placeholderImg = (text, w = 200, h = 200) =>
    `https://placehold.co/${w}x${h}/F3F4F6/9CA3AF?text=${encodeURIComponent(text)}`;

export const dummyUnits = [
    { id: 1, unit_name: 'Gram', unit_value: 1, unit_type: 'gm', description: 'Base unit for weight', used: true },
    { id: 2, unit_name: 'Kilogram', unit_value: 1000, unit_type: 'gm', description: '1000 grams', used: true },
    { id: 3, unit_name: 'Milliliter', unit_value: 1, unit_type: 'ml', description: 'Base unit for volume', used: true },
    { id: 4, unit_name: 'Litre', unit_value: 1000, unit_type: 'ml', description: '1000 milliliters', used: true },
    { id: 5, unit_name: 'Piece', unit_value: 1, unit_type: 'nos', description: 'Countable items', used: true },
    { id: 6, unit_name: 'Pack', unit_value: 1, unit_type: 'nos', description: 'Single pack', used: false },
];

export const dummyBrands = [
    { id: 1, brand_name: 'Amul', brand_code: 'AMU', brand_value: 10, brand_type: 'Dairy', description: 'Premium Indian dairy brand', brand_images: [], brand_image_url: [placeholderImg('Amul')], products: 6 },
    { id: 2, brand_name: 'Tata', brand_code: 'TAT', brand_value: 8, brand_type: 'FMCG', description: 'Trusted consumer goods brand', brand_images: [], brand_image_url: [placeholderImg('Tata')], products: 5 },
    { id: 3, brand_name: 'Britannia', brand_code: 'BRT', brand_value: 7, brand_type: 'Bakery', description: 'Leading bakery products', brand_images: [], brand_image_url: [placeholderImg('Britannia')], products: 4 },
    { id: 4, brand_name: 'Nestle', brand_code: 'NES', brand_value: 9, brand_type: 'FMCG', description: 'Global food and beverage brand', brand_images: [], brand_image_url: [placeholderImg('Nestle')], products: 3 },
    { id: 5, brand_name: 'Organic Valley', brand_code: 'OVL', brand_value: 6, brand_type: 'Organic', description: 'Organic farm produce', brand_images: [], brand_image_url: [placeholderImg('Organic')], products: 2 },
    { id: 6, brand_name: 'Himalayan', brand_code: 'HIM', brand_value: 5, brand_type: 'Organic', description: 'Natural & organic products', brand_images: [], brand_image_url: [], products: 0 },
];

export const dummyCategories = [
    { id: 1, category_name: 'Dairy', description: 'Milk, cheese, butter and other dairy products', image: null, image_url: placeholderImg('Dairy'), products: 5 },
    { id: 2, category_name: 'Beverages', description: 'Juices, drinks, coffee and tea', image: null, image_url: placeholderImg('Beverages'), products: 3 },
    { id: 3, category_name: 'Snacks', description: 'Chips, namkeen and ready to eat snacks', image: null, image_url: placeholderImg('Snacks'), products: 4 },
    { id: 4, category_name: 'Bakery', description: 'Breads, biscuits and baked goods', image: null, image_url: placeholderImg('Bakery'), products: 2 },
    { id: 5, category_name: 'Organic', description: 'Certified organic grocery items', image: null, image_url: placeholderImg('Organic'), products: 1 },
];

export const dummySubcategories = [
    { id: 1, sub_category_name: 'Milk & Cream', category: 1, category__id: 1, description: 'Fresh milk and cream products', image: null, image_url: null },
    { id: 2, sub_category_name: 'Cheese & Butter', category: 1, category__id: 1, description: 'Cheese, butter and spreads', image: null, image_url: null },
    { id: 3, sub_category_name: 'Juices', category: 2, category__id: 2, description: 'Fruit juices and drinks', image: null, image_url: null },
    { id: 4, sub_category_name: 'Coffee & Tea', category: 2, category__id: 2, description: 'Coffee, tea and beverages', image: null, image_url: null },
    { id: 5, sub_category_name: 'Chips & Namkeen', category: 3, category__id: 3, description: 'Crispy snacks and namkeen', image: null, image_url: null },
    { id: 6, sub_category_name: 'Chocolates', category: 3, category__id: 3, description: 'Chocolate and confectionery', image: null, image_url: null },
    { id: 7, sub_category_name: 'Breads', category: 4, category__id: 4, description: 'Fresh breads and buns', image: null, image_url: null },
    { id: 8, sub_category_name: 'Biscuits', category: 4, category__id: 4, description: 'Biscuits and cookies', image: null, image_url: null },
    { id: 9, sub_category_name: 'Honey & Grains', category: 5, category__id: 5, description: 'Organic honey and grains', image: null, image_url: null },
];

export const dummyProducts = [
    {
        id: 1, slug: 'amul-taza-milk-1l', name: 'Amul Taza Milk 1L', product_sku: 'AMU-MLK-001',
        category__category_name: 'Dairy', subcategory__sub_category_name: 'Milk & Cream',
        brand__brand_name: 'Amul', unit__unit_name: 'Litre', category: 1, subcategory: 1, brand: 1, unit: 4,
        stock: 120, selling_price: 62, original_price: 68, tags: ['milk', 'dairy', 'fresh'],
        image_urls: [placeholderImg('Milk')], images: [], expire_date: '2026-08-25',
        seller_name: 'Amul Dairy', seller_email: 'sales@amul.com', dietary_preference: 'Veg',
        description: 'Fresh pasteurized toned milk', highlights: ['Fresh daily'], ingredients: ['milk'],
        allergens: ['milk'], nutrition_info: ['Calories: 120'], manufacturer_name: 'Amul', country_of_origin: 'India', shelf_life_months: 1
    },
    {
        id: 2, slug: 'amul-cheese-cubes-200g', name: 'Amul Cheese Cubes 200g', product_sku: 'AMU-CHS-002',
        category__category_name: 'Dairy', subcategory__sub_category_name: 'Cheese & Butter',
        brand__brand_name: 'Amul', unit__unit_name: 'Gram', category: 1, subcategory: 2, brand: 1, unit: 1,
        stock: 45, selling_price: 120, original_price: 135, tags: ['cheese', 'dairy'],
        image_urls: [placeholderImg('Cheese')], images: [], expire_date: '2026-09-10',
        seller_name: 'Amul Dairy', seller_email: 'sales@amul.com', dietary_preference: 'Veg',
        description: 'Processed cheese cubes', highlights: ['High calcium'], ingredients: ['cheese'],
        allergens: ['milk'], nutrition_info: ['Calories: 300'], manufacturer_name: 'Amul', country_of_origin: 'India', shelf_life_months: 6
    },
    {
        id: 3, slug: 'tata-tea-gold-500g', name: 'Tata Tea Gold 500g', product_sku: 'TAT-TEA-003',
        category__category_name: 'Beverages', subcategory__sub_category_name: 'Coffee & Tea',
        brand__brand_name: 'Tata', unit__unit_name: 'Gram', category: 2, subcategory: 4, brand: 2, unit: 1,
        stock: 200, selling_price: 310, original_price: 330, tags: ['tea', 'beverage'],
        image_urls: [placeholderImg('Tea')], images: [], expire_date: '2027-02-01',
        seller_name: 'Tata Consumer', seller_email: 'supply@tata.com', dietary_preference: 'Veg',
        description: 'Premium CTC leaf tea', highlights: ['Rich aroma'], ingredients: ['tea'],
        allergens: [], nutrition_info: [], manufacturer_name: 'Tata Consumer', country_of_origin: 'India', shelf_life_months: 12
    },
    {
        id: 4, slug: 'britannia-goodday-1kg', name: 'Britannia Good Day 1kg', product_sku: 'BRT-BSC-004',
        category__category_name: 'Bakery', subcategory__sub_category_name: 'Biscuits',
        brand__brand_name: 'Britannia', unit__unit_name: 'Kilogram', category: 4, subcategory: 8, brand: 3, unit: 2,
        stock: 8, selling_price: 240, original_price: 260, tags: ['biscuit', 'cookie'],
        image_urls: [placeholderImg('GoodDay')], images: [], expire_date: '2026-10-15',
        seller_name: 'Britannia', seller_email: 'b2b@britannia.in', dietary_preference: 'Veg',
        description: 'Cashew cookies pack', highlights: ['Crunchy'], ingredients: ['maida', 'sugar', 'cashew'],
        allergens: ['gluten', 'nuts'], nutrition_info: ['Calories: 480'], manufacturer_name: 'Britannia', country_of_origin: 'India', shelf_life_months: 6
    },
    {
        id: 5, slug: 'nestle-maggi-noodles-70g', name: 'Nestle Maggi Noodles 70g', product_sku: 'NES-MGG-005',
        category__category_name: 'Snacks', subcategory__sub_category_name: 'Chips & Namkeen',
        brand__brand_name: 'Nestle', unit__unit_name: 'Piece', category: 3, subcategory: 5, brand: 4, unit: 5,
        stock: 0, selling_price: 14, original_price: 15, tags: ['noodles', 'instant'],
        image_urls: [placeholderImg('Maggi')], images: [], expire_date: '2027-01-20',
        seller_name: 'Nestle India', seller_email: 'b2b@nestle.in', dietary_preference: 'Veg',
        description: 'Instant masala noodles', highlights: ['2 min cook'], ingredients: ['maida', 'masala'],
        allergens: ['gluten'], nutrition_info: ['Calories: 310'], manufacturer_name: 'Nestle', country_of_origin: 'India', shelf_life_months: 9
    },
    {
        id: 6, slug: 'organic-valley-honey-500g', name: 'Organic Valley Honey 500g', product_sku: 'OVL-HON-006',
        category__category_name: 'Organic', subcategory__sub_category_name: 'Honey & Grains',
        brand__brand_name: 'Organic Valley', unit__unit_name: 'Gram', category: 5, subcategory: 9, brand: 5, unit: 1,
        stock: 35, selling_price: 420, original_price: 450, tags: ['honey', 'organic'],
        image_urls: [placeholderImg('Honey')], images: [], expire_date: '2027-05-10',
        seller_name: 'Organic Valley', seller_email: 'hello@organicvalley.com', dietary_preference: 'Vegan',
        description: 'Raw unprocessed organic honey', highlights: ['100% organic'], ingredients: ['honey'],
        allergens: [], nutrition_info: ['Calories: 340'], manufacturer_name: 'Organic Valley', country_of_origin: 'India', shelf_life_months: 24
    },
    {
        id: 7, slug: 'tata-salt-1kg', name: 'Tata Salt 1kg', product_sku: 'TAT-SLT-007',
        category__category_name: 'Snacks', subcategory__sub_category_name: 'Chips & Namkeen',
        brand__brand_name: 'Tata', unit__unit_name: 'Kilogram', category: 3, subcategory: 5, brand: 2, unit: 2,
        stock: 150, selling_price: 28, original_price: 30, tags: ['salt', 'iodized'],
        image_urls: [placeholderImg('Salt')], images: [], expire_date: '2027-12-01',
        seller_name: 'Tata Consumer', seller_email: 'supply@tata.com', dietary_preference: 'Veg',
        description: 'Iodized crystal salt', highlights: ['Iodized'], ingredients: ['salt'],
        allergens: [], nutrition_info: [], manufacturer_name: 'Tata Consumer', country_of_origin: 'India', shelf_life_months: 24
    },
    {
        id: 8, slug: 'britannia-cheese-spread-200g', name: 'Britannia Cheese Spread 200g', product_sku: 'BRT-CHS-008',
        category__category_name: 'Dairy', subcategory__sub_category_name: 'Cheese & Butter',
        brand__brand_name: 'Britannia', unit__unit_name: 'Gram', category: 1, subcategory: 2, brand: 3, unit: 1,
        stock: 3, selling_price: 135, original_price: 145, tags: ['cheese', 'spread'],
        image_urls: [placeholderImg('Spread')], images: [], expire_date: '2026-08-30',
        seller_name: 'Britannia', seller_email: 'b2b@britannia.in', dietary_preference: 'Veg',
        description: 'Creamy cheese spread', highlights: ['Creamy'], ingredients: ['cheese', 'cream'],
        allergens: ['milk'], nutrition_info: ['Calories: 280'], manufacturer_name: 'Britannia', country_of_origin: 'India', shelf_life_months: 3
    },
    {
        id: 9, slug: 'nestle-curd-500g', name: 'Nestle Curd 500g', product_sku: 'NES-CRD-009',
        category__category_name: 'Dairy', subcategory__sub_category_name: 'Milk & Cream',
        brand__brand_name: 'Nestle', unit__unit_name: 'Gram', category: 1, subcategory: 1, brand: 4, unit: 1,
        stock: 60, selling_price: 55, original_price: 60, tags: ['curd', 'dairy'],
        image_urls: [placeholderImg('Curd')], images: [], expire_date: '2026-08-20',
        seller_name: 'Nestle India', seller_email: 'b2b@nestle.in', dietary_preference: 'Veg',
        description: 'Fresh set curd', highlights: ['Fresh'], ingredients: ['milk', 'culture'],
        allergens: ['milk'], nutrition_info: ['Calories: 90'], manufacturer_name: 'Nestle', country_of_origin: 'India', shelf_life_months: 1
    },
    {
        id: 10, slug: 'amul-butter-500g', name: 'Amul Butter 500g', product_sku: 'AMU-BTR-010',
        category__category_name: 'Dairy', subcategory__sub_category_name: 'Cheese & Butter',
        brand__brand_name: 'Amul', unit__unit_name: 'Gram', category: 1, subcategory: 2, brand: 1, unit: 1,
        stock: 12, selling_price: 275, original_price: 290, tags: ['butter', 'dairy'],
        image_urls: [placeholderImg('Butter')], images: [], expire_date: '2026-09-05',
        seller_name: 'Amul Dairy', seller_email: 'sales@amul.com', dietary_preference: 'Veg',
        description: 'Salted butter block', highlights: ['Premium taste'], ingredients: ['butter'],
        allergens: ['milk'], nutrition_info: ['Calories: 720'], manufacturer_name: 'Amul', country_of_origin: 'India', shelf_life_months: 3
    },
    {
        id: 11, slug: 'tata-tea-premium-250g', name: 'Tata Tea Premium 250g', product_sku: 'TAT-TEA-011',
        category__category_name: 'Beverages', subcategory__sub_category_name: 'Coffee & Tea',
        brand__brand_name: 'Tata', unit__unit_name: 'Gram', category: 2, subcategory: 4, brand: 2, unit: 1,
        stock: 90, selling_price: 175, original_price: 185, tags: ['tea', 'premium'],
        image_urls: [placeholderImg('PremiumTea')], images: [], expire_date: '2027-03-15',
        seller_name: 'Tata Consumer', seller_email: 'supply@tata.com', dietary_preference: 'Veg',
        description: 'Premium quality tea', highlights: ['Strong brew'], ingredients: ['tea'],
        allergens: [], nutrition_info: [], manufacturer_name: 'Tata Consumer', country_of_origin: 'India', shelf_life_months: 12
    },
    {
        id: 12, slug: 'britannia-milk-bikis-1kg', name: 'Britannia Milk Bikis 1kg', product_sku: 'BRT-BSC-012',
        category__category_name: 'Bakery', subcategory__sub_category_name: 'Biscuits',
        brand__brand_name: 'Britannia', unit__unit_name: 'Kilogram', category: 4, subcategory: 8, brand: 3, unit: 2,
        stock: 25, selling_price: 260, original_price: 275, tags: ['biscuit', 'milk'],
        image_urls: [placeholderImg('MilkBikis')], images: [], expire_date: '2026-11-01',
        seller_name: 'Britannia', seller_email: 'b2b@britannia.in', dietary_preference: 'Veg',
        description: 'Milk flavoured biscuits', highlights: ['Milk flavour'], ingredients: ['maida', 'milk'],
        allergens: ['gluten', 'milk'], nutrition_info: ['Calories: 450'], manufacturer_name: 'Britannia', country_of_origin: 'India', shelf_life_months: 6
    },
];

export const dummyStockAlerts = dummyProducts
    .filter(p => p.stock <= 20)
    .map(p => ({
        name: p.name,
        product_sku: p.product_sku,
        category__category_name: p.category__category_name,
        subcategory__sub_category_name: p.subcategory__sub_category_name,
        brand__brand_name: p.brand__brand_name,
        unit__unit_name: p.unit__unit_name,
        stock: p.stock,
        selling_price: p.selling_price,
        original_price: p.original_price,
        image_urls: p.image_urls,
        images: p.images,
        expire_date: p.expire_date,
        seller_name: p.seller_name,
        dietary_preference: p.dietary_preference,
    }));

export const dummyBanners = [
    {
        id: 1, banner_name: 'Summer Dairy Sale', banner_slug: 'summer-dairy-sale',
        image_url: placeholderImg('Dairy Sale', 800, 250), banner_image: null,
        product_list: [dummyProducts[0], dummyProducts[1], dummyProducts[8], dummyProducts[9]],
        priority: 1, start_time: '2026-07-01T00:00:00Z', expiry_time: '2026-12-31T00:00:00Z', is_active: true,
    },
    {
        id: 2, banner_name: 'Morning Tea Combo', banner_slug: 'morning-tea-combo',
        image_url: placeholderImg('Tea Combo', 800, 250), banner_image: null,
        product_list: [dummyProducts[2], dummyProducts[10]],
        priority: 2, start_time: '2026-01-01T00:00:00Z', expiry_time: '2026-06-30T00:00:00Z', is_active: false,
    },
    {
        id: 3, banner_name: 'Snack Time Special', banner_slug: 'snack-time-special',
        image_url: placeholderImg('Snacks', 800, 250), banner_image: null,
        product_list: [dummyProducts[4], dummyProducts[6], dummyProducts[7], dummyProducts[11]],
        priority: 0, start_time: '2026-08-01T00:00:00Z', expiry_time: '2026-10-31T00:00:00Z', is_active: true,
    },
    {
        id: 4, banner_name: 'Organic Essentials', banner_slug: 'organic-essentials',
        image_url: placeholderImg('Organic', 800, 250), banner_image: null,
        product_list: [dummyProducts[5]],
        priority: 3, start_time: null, expiry_time: null, is_active: true,
    },
];

// ----------------------------------------------------------------------------
// In-memory copies so add/edit/delete feels real during the session
// ----------------------------------------------------------------------------
let _units = [...dummyUnits];
let _brands = [...dummyBrands];
let _categories = [...dummyCategories];
export const dummyProductTags = [
    { id: 1, name: 'Food' },
    { id: 2, name: 'Grocery' },
    { id: 3, name: 'Organic Food' },
    { id: 4, name: 'Healthy Diet' },
    { id: 5, name: 'Utensils' },
];

let _subcategories = [...dummySubcategories];
let _products = [...dummyProducts];
let _banners = [...dummyBanners];
let _productTags = [...dummyProductTags];
let _idSeq = { unit: 100, brand: 100, category: 100, subcategory: 100, product: 100, banner: 100, tag: 100 };

const ok = (data = {}, status = 200) => ({ status, data });
const delay = () => new Promise(r => setTimeout(r, 150));

const paginate = (arr, params = {}) => {
    let list = [...arr];
    const search = params.search || params.unit_name || params.brand_name || params.category_name || params.sub_category_name || params.name;
    if (search) {
        const q = String(search).toLowerCase();
        list = list.filter(item => JSON.stringify(Object.values(item)).toLowerCase().includes(q));
    }
    if (params.category) list = list.filter(i => String(i.category) === String(params.category));
    if (params.category_name) list = list.filter(i => String(i.category__category_name || i.category_name) === String(params.category_name));
    if (params.subcategory_name) list = list.filter(i => String(i.subcategory__sub_category_name || i.sub_category_name) === String(params.subcategory_name));
    if (params.category_id) list = list.filter(i => String(i.category__id || i.category) === String(params.category_id));
    if (params.subcategory_id) list = list.filter(i => String(i.subcategory__id || i.subcategory) === String(params.subcategory_id));
    if (params.brand_id) list = list.filter(i => String(i.brand__id || i.brand) === String(params.brand_id));
    if (params.dietary_preference) list = list.filter(i => String(i.dietary_preference || '') === String(params.dietary_preference));
    if (params.is_expire && params.is_expire !== 'false') list = list.filter(i => i.expire_date && new Date(i.expire_date) <= new Date());
    const page = parseInt(params.page) || 1;
    const length = parseInt(params.length) || list.length;
    return {
        data: list.slice((page - 1) * length, page * length),
        recordsTotal: list.length,
        page,
    };
};

// --- Units ----------------------------------------------------------------
export const getUnits = async (params = {}) => { await delay(); return ok(paginate(_units, params)); };
export const addUnit = async (unit_name, unit_value, unit_type, description) => {
    await delay();
    _units.unshift({ id: _idSeq.unit++, unit_name, unit_value, unit_type, description, used: false });
    return ok({ message: 'Unit added' }, 201);
};
export const updateUnit = async (id, data) => { await delay(); _units = _units.map(u => u.id === id ? { ...u, ...data } : u); return ok({ message: 'Unit updated' }); };
export const deleteUnit = async (id) => { await delay(); _units = _units.filter(u => u.id !== id); return ok({ message: 'Unit deleted' }); };

// --- Brands ---------------------------------------------------------------
export const getBrands = async (params = {}) => { await delay(); return ok(paginate(_brands, params)); };
export const addBrand = async (payload) => {
    await delay();
    _brands.unshift({ id: _idSeq.brand++, brand_code: `BRD-${_idSeq.brand}`, products: 0, brand_images: payload.brand_images || [], brand_image_url: [], ...payload });
    return ok({ message: 'Brand added' }, 201);
};
export const updateBrand = async (id, data) => {
    await delay();
    _brands = _brands.map(b => b.id === id ? { ...b, ...data, brand_images: data.brand_images || b.brand_images } : b);
    return ok({ message: 'Brand updated' });
};
export const deleteBrand = async (id) => { await delay(); _brands = _brands.filter(b => b.id !== id); return ok({ message: 'Brand deleted' }); };

// --- Category Requests (Store Admin -> Super Admin Approval Workflow) ---
let _categoryRequests = [
    {
        id: 101,
        type: 'Category',
        requested_by_store: 'Store #101 - Downtown',
        category_name: 'Organic & Herbal',
        sub_category_name: null,
        description: 'Certified organic food items, herbal teas, and natural spices.',
        image: null,
        image_url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300',
        status: 'PENDING',
        rejection_reason: null,
        created_at: '2026-09-20T09:15:00Z'
    },
    {
        id: 103,
        type: 'Category',
        requested_by_store: 'Store #102 - Uptown Hub',
        category_name: 'Pet Care & Food',
        sub_category_name: null,
        description: 'Complete pet care products including food, treats, grooming, and toys.',
        image: null,
        image_url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=300',
        status: 'PENDING',
        rejection_reason: null,
        created_at: '2026-09-20T14:30:00Z'
    },
    {
        id: 104,
        type: 'Category',
        requested_by_store: 'Store #105 - Metro Plaza',
        category_name: 'Baby & Kids Essentials',
        sub_category_name: null,
        description: 'Baby food, diapers, skincare, and kids nutritional supplements.',
        image: null,
        image_url: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=300',
        status: 'PENDING',
        rejection_reason: null,
        created_at: '2026-09-21T08:10:00Z'
    },
    {
        id: 105,
        type: 'Category',
        requested_by_store: 'Store #103 - Central Market',
        category_name: 'Gourmet & Imported',
        sub_category_name: null,
        description: 'Imported cheeses, dark chocolates, and specialty artisan sauces.',
        image: null,
        image_url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300',
        status: 'APPROVED',
        rejection_reason: null,
        created_at: '2026-09-18T10:00:00Z'
    },
    {
        id: 106,
        type: 'Category',
        requested_by_store: 'Store #101 - Downtown',
        category_name: 'Frozen Meals & Desserts',
        sub_category_name: null,
        description: 'Ready-to-eat frozen meals, ice creams, and frozen appetizers.',
        image: null,
        image_url: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300',
        status: 'REJECTED',
        rejection_reason: 'Duplicate category request already in evaluation',
        created_at: '2026-09-17T16:20:00Z'
    },
    {
        id: 102,
        type: 'Subcategory',
        requested_by_store: 'Store #104 - Westside',
        category_name: 'Beverages',
        sub_category_name: 'Cold Pressed Juices',
        description: 'Fresh organic cold-pressed fruit & vegetable juices.',
        image: null,
        image_url: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?w=300',
        status: 'PENDING',
        rejection_reason: null,
        created_at: '2026-09-20T11:45:00Z'
    },
    {
        id: 107,
        type: 'Subcategory',
        requested_by_store: 'Store #101 - Downtown',
        category_name: 'Snacks & Munchies',
        sub_category_name: 'Energy & Protein Bars',
        description: 'High-protein whey bars and plant-based energy snack bars.',
        image: null,
        image_url: 'https://images.unsplash.com/photo-1622484210800-885068222649?w=300',
        status: 'PENDING',
        rejection_reason: null,
        created_at: '2026-09-20T15:20:00Z'
    },
    {
        id: 108,
        type: 'Subcategory',
        requested_by_store: 'Store #102 - Uptown Hub',
        category_name: 'Beverages',
        sub_category_name: 'Sparkling Water & Sodas',
        description: 'Zero-calorie sparkling waters and artisanal craft sodas.',
        image: null,
        image_url: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=300',
        status: 'PENDING',
        rejection_reason: null,
        created_at: '2026-09-21T09:00:00Z'
    },
    {
        id: 109,
        type: 'Subcategory',
        requested_by_store: 'Store #103 - Central Market',
        category_name: 'Fruits & Vegetables',
        sub_category_name: 'Exotic Fruits',
        description: 'Dragon fruit, imported avocados, passion fruit, and fresh berries.',
        image: null,
        image_url: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=300',
        status: 'APPROVED',
        rejection_reason: null,
        created_at: '2026-09-19T11:10:00Z'
    },
    {
        id: 110,
        type: 'Subcategory',
        requested_by_store: 'Store #104 - Westside',
        category_name: 'Dairy & Bakery',
        sub_category_name: 'Plant-Based Milk',
        description: 'Almond milk, oat milk, soy milk, and coconut milk blends.',
        image: null,
        image_url: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300',
        status: 'APPROVED',
        rejection_reason: null,
        created_at: '2026-09-18T14:45:00Z'
    },
    {
        id: 111,
        type: 'Subcategory',
        requested_by_store: 'Store #105 - Metro Plaza',
        category_name: 'Dairy & Bakery',
        sub_category_name: 'Gluten-Free Breads',
        description: 'Artisanal gluten-free loaves and almond flour muffins.',
        image: null,
        image_url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300',
        status: 'REJECTED',
        rejection_reason: 'Already covered under existing Bakery section',
        created_at: '2026-09-16T13:00:00Z'
    }
];

export const getCategoryRequests = async (params = {}) => {
    await delay();
    return ok(paginate(_categoryRequests, params));
};

export const requestCategory = async (payload) => {
    await delay();
    const newReq = {
        id: _idSeq.category++,
        type: payload.type || (payload.sub_category_name ? 'Subcategory' : 'Category'),
        requested_by_store: payload.requested_by_store || 'Store Admin',
        category_name: payload.category_name,
        sub_category_name: payload.sub_category_name || null,
        description: payload.description || '',
        image: payload.image || null,
        image_url: payload.image ? placeholderImg(payload.category_name || payload.sub_category_name) : null,
        status: 'PENDING',
        rejection_reason: null,
        created_at: new Date().toISOString()
    };
    _categoryRequests.unshift(newReq);
    return ok({ message: 'Category request submitted to Super Admin for approval' }, 201);
};

export const approveCategoryRequest = async (id) => {
    await delay();
    const reqIndex = _categoryRequests.findIndex(r => r.id === id);
    if (reqIndex !== -1) {
        const req = _categoryRequests[reqIndex];
        _categoryRequests[reqIndex].status = 'APPROVED';
        _categoryRequests[reqIndex].reviewed_at = new Date().toISOString();

        if (req.type === 'Subcategory') {
            const parentCat = _categories.find(c => c.category_name?.toLowerCase() === (req.category_name || '').toLowerCase());
            _subcategories.unshift({
                id: _idSeq.subcategory++,
                category__id: parentCat ? parentCat.id : 1,
                category_name: req.category_name || 'Beverages',
                sub_category_name: req.sub_category_name,
                description: req.description,
                image: req.image,
                image_url: req.image_url,
                products: 0,
                is_active: true
            });
        } else {
            _categories.unshift({
                id: _idSeq.category++,
                category_name: req.category_name,
                description: req.description,
                image: req.image,
                image_url: req.image_url,
                products: 0,
                priority_number: 1,
                is_active: true
            });
        }
        return ok({ message: 'Request approved and added to master catalog' });
    }
    return ok({ message: 'Request not found' }, 404);
};

export const rejectCategoryRequest = async (id, reason = '') => {
    await delay();
    const reqIndex = _categoryRequests.findIndex(r => r.id === id);
    if (reqIndex !== -1) {
        _categoryRequests[reqIndex].status = 'REJECTED';
        _categoryRequests[reqIndex].rejection_reason = reason;
        _categoryRequests[reqIndex].reviewed_at = new Date().toISOString();
        return ok({ message: 'Category request rejected' });
    }
    return ok({ message: 'Request not found' }, 404);
};

// --- Categories -----------------------------------------------------------
export const getCategories = async (params = {}) => { await delay(); return ok(paginate(_categories, params)); };
export const addCategory = async (payload) => {
    await delay();
    _categories.unshift({ id: _idSeq.category++, image: payload.image || null, image_url: payload.image ? placeholderImg(payload.category_name) : null, products: 0, priority_number: 1, is_active: true, ...payload });
    return ok({ message: 'Category added' }, 201);
};
export const updateCategory = async (id, data) => {
    await delay();
    _categories = _categories.map(c => c.id === id ? { ...c, ...data, image: data.image || c.image } : c);
    return ok({ message: 'Category updated' });
};
export const deleteCategory = async (id) => { await delay(); _categories = _categories.filter(c => c.id !== id); return ok({ message: 'Category deleted' }); };

// --- Subcategories --------------------------------------------------------
export const getSubcategories = async (params = {}) => { await delay(); return ok(paginate(_subcategories, params)); };
export const addSubcategory = async (payload) => {
    await delay();
    _subcategories.unshift({ id: _idSeq.subcategory++, category__id: payload.category, image: payload.image || null, image_url: payload.image ? placeholderImg(payload.sub_category_name) : null, products: 0, is_active: true, ...payload });
    return ok({ message: 'Subcategory added' }, 201);
};
export const updateSubcategory = async (id, data) => {
    await delay();
    _subcategories = _subcategories.map(s => s.id === id ? { ...s, ...data, category__id: data.category || s.category__id, image: data.image || s.image } : s);
    return ok({ message: 'Subcategory updated' });
};
export const deleteSubcategory = async (id) => { await delay(); _subcategories = _subcategories.filter(s => s.id !== id); return ok({ message: 'Subcategory deleted' }); };

// --- Product Tags ---------------------------------------------------------
export const getProductTags = async (params = {}) => { await delay(); return ok(paginate(_productTags, params)); };
export const addProductTag = async (payload) => {
    await delay();
    _productTags.unshift({ id: _idSeq.tag++, ...payload });
    return ok({ message: 'Product tag added' }, 201);
};
export const updateProductTag = async (id, data) => { await delay(); _productTags = _productTags.map(t => t.id === id ? { ...t, ...data } : t); return ok({ message: 'Product tag updated' }); };
export const deleteProductTag = async (id) => { await delay(); _productTags = _productTags.filter(t => t.id !== id); return ok({ message: 'Product tag deleted' }); };

// --- Suggestion -----------------------------------------------------------
export const getSuggestion = async (payload = {}) => {
    await delay();
    return ok({
        categories: _categories,
        subcategories: _subcategories,
        brands: _brands,
        units: _units,
        suppliers: [
            { id: 1, supp_name: 'Amul Dairy', supp_email: 'sales@amul.com' },
            { id: 2, supp_name: 'Tata Consumer', supp_email: 'supply@tata.com' },
            { id: 3, supp_name: 'Britannia', supp_email: 'b2b@britannia.in' },
        ],
        dietary: [['Veg'], ['Non-Veg'], ['Vegan']],
    });
};

// --- Products -------------------------------------------------------------
export const getProducts = async (params = {}) => { await delay(); return ok(paginate(_products, params)); };
export const addProduct = async (payload) => {
    await delay();
    const cat = _categories.find(c => String(c.id) === String(payload.category));
    const sub = _subcategories.find(s => String(s.id) === String(payload.subcategory));
    const br = _brands.find(b => String(b.id) === String(payload.brand));
    const un = _units.find(u => String(u.id) === String(payload.unit));
    _products.unshift({
        id: _idSeq.product++,
        slug: `${String(payload.name).toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${_idSeq.product}`,
        product_sku: `SKU-${_idSeq.product}`,
        category__category_name: cat?.category_name || '',
        subcategory__sub_category_name: sub?.sub_category_name || '',
        brand__brand_name: br?.brand_name || '',
        unit__unit_name: un?.unit_name || '',
        image_urls: [], images: payload.images || [],
        ...payload,
    });
    return ok({ message: 'Product added' }, 201);
};
export const updateProduct = async (id, payload, slug = '') => {
    await delay();
    _products = _products.map(p => String(p.id) === String(id) ? { ...p, ...payload } : p);
    return ok({ message: 'Product updated' });
};
export const deleteProduct = async (id, slug = '') => { await delay(); _products = _products.filter(p => String(p.id) !== String(id)); return ok({ message: 'Product deleted' }); };
export const getProductByIdAndSlug = async (id, slug) => {
    await delay();
    const product = _products.find(p => String(p.id) === String(id)) || _products[0];
    return ok({ data: product });
};
export const getProductBySlug = async (slug) => {
    await delay();
    const product = _products.find(p => String(p.slug) === String(slug)) || _products[0];
    return ok({ data: product });
};

// --- Stock Alerts ---------------------------------------------------------
export const getStockAlert = async (payload = {}) => {
    await delay();
    const params = payload.params || payload || {};
    const list = paginate(dummyStockAlerts, params);
    return ok({ data: list.data, recordsTotal: list.recordsTotal, page: list.page });
};

// --- Banner Products ------------------------------------------------------
export const getBannerProducts = async (payload = {}) => {
    await delay();
    const params = payload.params || payload || {};
    const list = paginate(_products, params);
    return ok({ products: list.data, recordsTotal: list.recordsTotal, page: list.page });
};

// --- Banners --------------------------------------------------------------
export const getAllBanner = async (payload = {}) => {
    await delay();
    const params = payload.params || payload || {};
    return ok(paginate(_banners, params));
};
export const createBanner = async (payload) => {
    await delay();
    _banners.unshift({
        id: _idSeq.banner++,
        banner_slug: `${String(payload.banner_name).toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${_idSeq.banner}`,
        image_url: payload.banner_image ? placeholderImg(payload.banner_name, 800, 250) : null,
        is_active: true,
        ...payload,
    });
    return ok({ message: 'Banner created' }, 201);
};
export const deleteBanner = async (payload = {}) => {
    await delay();
    const ids = payload?.banner_ids || [];
    _banners = _banners.filter(b => !ids.includes(b.id));
    return ok({ message: 'Banner deleted' });
};
export const updateBanner = async (slug, payload) => {
    await delay();
    _banners = _banners.map(b => b.banner_slug === slug ? { ...b, ...payload } : b);
    return ok({ data: _banners.find(b => b.banner_slug === slug) || _banners[0] });
};
export const getBannerDetail = async (slug, config = {}) => {
    await delay();
    const banner = _banners.find(b => b.banner_slug === slug) || _banners[0];
    return ok({ ...banner, product_items: (banner.product_list || []).map(p => ({
        id: p.id,
        name: p.name,
        product_sku: p.product_sku,
        category__category_name: p.category__category_name,
        selling_price: p.selling_price,
        image_urls: p.image_urls || [],
        image_url: p.image_urls?.[0] || null,
    })) });
};

// --- S3 Upload mock -------------------------------------------------------
export const S3_Uplaod_Photo = async (file) => {
    await delay();
    const key = `dummy/${Date.now()}-${file.name}`;
    const presigned_url = file ? URL.createObjectURL(file) : null;
    return ok({ key, presigned_url });
};

// ----------------------------------------------------------------------------
// StoreAdmin - Suppliers / Users / Delivery Partners
// ----------------------------------------------------------------------------
const dummySuppliers = [
    {
        id: 1, supp_name: 'Amul Dairy', supp_slug: 'amul-dairy', supp_email: 'sales@amul.com', supp_mobile: '9876500001',
        supp_address: 'Amul Dairy Rd, Anand', supp_city: 'Anand', supp_state: 'Gujarat', supp_pin: '388001', supp_country: 'India',
        category: [{ id: 1, category_name: 'Dairy' }], rating: 4.6, initial_rating: 4.5, supp_orders: 42, total_purchase: 1250000,
        is_active: true, is_blocked: false, supp_gst: '24AABCA1321K1Z2', supp_pan: 'AABCA1321K',
        supp_bank_name_branch: 'HDFC Bank, Anand', supp_bank_account_no: '50100012345678', supp_bank_ifsc: 'HDFC0001234',
        created_at: '2025-06-10T09:00:00Z', updated_at: '2026-08-01T10:00:00Z',
    },
    {
        id: 2, supp_name: 'Tata Consumer Products', supp_slug: 'tata-consumer-products', supp_email: 'supply@tatacp.com', supp_mobile: '9876500002',
        supp_address: 'M.G. Road, Mumbai', supp_city: 'Mumbai', supp_state: 'Maharashtra', supp_pin: '400001', supp_country: 'India',
        category: [{ id: 2, category_name: 'FMCG' }, { id: 3, category_name: 'Beverages' }], rating: 4.2, initial_rating: 4.0, supp_orders: 28, total_purchase: 890000,
        is_active: true, is_blocked: false, supp_gst: '27AAACT1357N1Z1', supp_pan: 'AAACT1357N',
        supp_bank_name_branch: 'ICICI Bank, Fort', supp_bank_account_no: '0023456789012', supp_bank_ifsc: 'ICIC0000234',
        created_at: '2025-07-02T09:00:00Z', updated_at: '2026-07-20T10:00:00Z',
    },
    {
        id: 3, supp_name: 'Green Valley Farms', supp_slug: 'green-valley-farms', supp_email: 'contact@greenvalley.in', supp_mobile: '9876500003',
        supp_address: 'NH-44, Nashik', supp_city: 'Nashik', supp_state: 'Maharashtra', supp_pin: '422001', supp_country: 'India',
        category: [{ id: 4, category_name: 'Vegetables' }, { id: 5, category_name: 'Fruits' }], rating: 3.8, initial_rating: 4.0, supp_orders: 15, total_purchase: 310000,
        is_active: true, is_blocked: false, supp_gst: '27AABCG2580L1ZB', supp_pan: 'AABCG2580L',
        supp_bank_name_branch: 'SBI, Nashik', supp_bank_account_no: '11223344556677', supp_bank_ifsc: 'SBIN0001234',
        created_at: '2025-09-15T09:00:00Z', updated_at: '2026-08-05T10:00:00Z',
    },
    {
        id: 4, supp_name: 'Britannia Industries', supp_slug: 'britannia-industries', supp_email: 'b2b@britannia.in', supp_mobile: '9876500004',
        supp_address: '15/1 Ho Chi Minh Sarani', supp_city: 'Kolkata', supp_state: 'West Bengal', supp_pin: '700071', supp_country: 'India',
        category: [{ id: 2, category_name: 'FMCG' }], rating: 4.4, initial_rating: 4.5, supp_orders: 33, total_purchase: 745000,
        is_active: true, is_blocked: false, supp_gst: '19AAACB2309E1ZY', supp_pan: 'AAACB2309E',
        supp_bank_name_branch: 'Axis Bank, Park Street', supp_bank_account_no: '91801008112233', supp_bank_ifsc: 'UTIB0000091',
        created_at: '2025-08-20T09:00:00Z', updated_at: '2026-07-28T10:00:00Z',
    },
    {
        id: 5, supp_name: 'FreshPro Organics', supp_slug: 'freshpro-organics', supp_email: 'hello@freshpro.com', supp_mobile: '9876500005',
        supp_address: 'Whitefield, Bengaluru', supp_city: 'Bengaluru', supp_state: 'Karnataka', supp_pin: '560066', supp_country: 'India',
        category: [{ id: 4, category_name: 'Vegetables' }], rating: 3.5, initial_rating: 3.8, supp_orders: 9, total_purchase: 125000,
        is_active: false, is_blocked: false, supp_gst: '29AAACF4113P1ZK', supp_pan: 'AAACF4113P',
        supp_bank_name_branch: 'Kotak, Whitefield', supp_bank_account_no: '334455667788', supp_bank_ifsc: 'KKBK0000567',
        created_at: '2026-01-05T09:00:00Z', updated_at: '2026-06-12T10:00:00Z',
    },
    {
        id: 6, supp_name: 'Blocked Traders Ltd', supp_slug: 'blocked-traders-ltd', supp_email: 'info@blockedtrader.com', supp_mobile: '9876500006',
        supp_address: 'Sadar Bazar, Delhi', supp_city: 'Delhi', supp_state: 'Delhi', supp_pin: '110006', supp_country: 'India',
        category: [{ id: 2, category_name: 'FMCG' }], rating: 2.1, initial_rating: 3.0, supp_orders: 4, total_purchase: 56000,
        is_active: false, is_blocked: true, supp_gst: '07AABCB4455R1ZH', supp_pan: 'AABCB4455R',
        supp_bank_name_branch: 'PNB, Chandni Chowk', supp_bank_account_no: '998877665544', supp_bank_ifsc: 'PUNB0000789',
        created_at: '2025-05-01T09:00:00Z', updated_at: '2026-03-18T10:00:00Z',
    },
];

const dummyCSUsers = [
    { id: 1, first_name: 'Rohit', last_name: 'Sharma', email: 'rohit.sharma@adinsi.com', mobile: '9000010001', user_type: 'AD', department: 'Store Operations', location: 'Mumbai Central Store, Unit 4', is_active: true, is_mobile_verified: true, is_email_verified: true, join_date: '2024-01-15', last_active: '2026-08-10 09:12:00', last_update: '2026-08-10 09:12:00', created_at: '2024-01-15T09:00:00Z' },
    { id: 2, first_name: 'Priya', last_name: 'Patel', email: 'priya.patel@adinsi.com', mobile: '9000010002', user_type: 'IM', department: 'Inventory Management', location: 'Andheri Hub, Store 2', is_active: true, is_mobile_verified: true, is_email_verified: false, join_date: '2024-03-22', last_active: '2026-08-10 08:45:00', last_update: '2026-08-10 08:45:00', created_at: '2024-03-22T09:00:00Z' },
    { id: 3, first_name: 'Amit', last_name: 'Verma', email: 'amit.verma@adinsi.com', mobile: '9000010003', user_type: 'IM', department: 'Inventory Management', location: 'Borivali Store, Sector 5', is_active: false, is_mobile_verified: true, is_email_verified: true, join_date: '2024-06-10', last_active: '2026-07-28 14:20:00', last_update: '2026-07-28 14:20:00', created_at: '2024-06-10T09:00:00Z' },
    { id: 4, first_name: 'Sneha', last_name: 'Iyer', email: 'sneha.iyer@adinsi.com', mobile: '9000010004', user_type: 'AD', department: 'Store Administration', location: 'Bandra West Branch', is_active: true, is_mobile_verified: false, is_email_verified: true, join_date: '2024-09-01', last_active: '2026-08-09 18:30:00', last_update: '2026-08-09 18:30:00', created_at: '2024-09-01T09:00:00Z' },
    { id: 5, first_name: 'Vikram', last_name: 'Singh', email: 'vikram.singh@adinsi.com', mobile: '9000010005', user_type: 'IM', department: 'Stock Audits', location: 'Thane Central Warehouse', is_active: true, is_mobile_verified: true, is_email_verified: true, join_date: '2025-01-20', last_active: '2026-08-10 10:05:00', last_update: '2026-08-10 10:05:00', created_at: '2025-01-20T09:00:00Z' },
    { id: 6, first_name: 'Kavya', last_name: 'Reddy', email: 'kavya.reddy@adinsi.com', mobile: '9000010006', user_type: 'AD', department: 'Store Operations', location: 'Navi Mumbai Hub', is_active: false, is_mobile_verified: true, is_email_verified: false, join_date: '2025-02-11', last_active: '2026-06-30 12:00:00', last_update: '2026-06-30 12:00:00', created_at: '2025-02-11T09:00:00Z' },
    { id: 7, first_name: 'Arjun', last_name: 'Nair', email: 'arjun.nair@adinsi.com', mobile: '9000010007', user_type: 'DM', department: 'Logistics', location: 'Koramangala, Bengaluru', is_active: true, is_mobile_verified: true, is_email_verified: true, join_date: '2025-04-05', last_active: '2026-08-10 11:40:00', last_update: '2026-08-10 11:40:00', created_at: '2025-04-05T09:00:00Z' },
    { id: 8, first_name: 'Neha', last_name: 'Gupta', email: 'neha.gupta@adinsi.com', mobile: '9000010008', user_type: 'DM', department: 'Logistics', location: 'Indiranagar, Bengaluru', is_active: true, is_mobile_verified: true, is_email_verified: true, join_date: '2025-05-17', last_active: '2026-08-10 08:15:00', last_update: '2026-08-10 08:15:00', created_at: '2025-05-17T09:00:00Z' },
    { id: 9, first_name: 'Rahul', last_name: 'Das', email: 'rahul.das@adinsi.com', mobile: '9000010009', user_type: 'DM', department: 'Logistics', location: 'Salt Lake, Kolkata', is_active: false, is_mobile_verified: false, is_email_verified: true, join_date: '2025-07-02', last_active: '2026-07-15 16:50:00', last_update: '2026-07-15 16:50:00', created_at: '2025-07-02T09:00:00Z' },
    { id: 10, first_name: 'Pooja', last_name: 'Kulkarni', email: 'pooja.k@adinsi.com', mobile: '9000010010', user_type: 'IM', department: 'Inventory Management', location: 'Pune Shivaji Nagar', is_active: true, is_mobile_verified: true, is_email_verified: true, join_date: '2025-09-28', last_active: '2026-08-09 20:00:00', last_update: '2026-08-09 20:00:00', created_at: '2025-09-28T09:00:00Z' },
];

const dummyDeliveryPartners = [
    { id: 7, first_name: 'Arjun', last_name: 'Nair', mobile: '9000010007', email: 'arjun.nair@adinsi.com', user_type: 'DM', is_active: true, is_online: true, is_approved: true, active_orders: 3, cash_in_hand: 5400, address: 'Koramangala, Bengaluru', is_mobile_verified: true, is_email_verified: true },
    { id: 8, first_name: 'Neha', last_name: 'Gupta', mobile: '9000010008', email: 'neha.gupta@adinsi.com', user_type: 'DM', is_active: true, is_online: false, is_approved: true, active_orders: 1, cash_in_hand: 1800, address: 'Indiranagar, Bengaluru', is_mobile_verified: true, is_email_verified: true },
    { id: 9, first_name: 'Rahul', last_name: 'Das', mobile: '9000010009', email: 'rahul.das@adinsi.com', user_type: 'DM', is_active: false, is_online: false, is_approved: true, active_orders: 0, cash_in_hand: 950, address: 'Salt Lake, Kolkata', is_mobile_verified: false, is_email_verified: true },
    { id: 11, first_name: 'Suresh', last_name: 'Kumar', mobile: '9000010011', email: 'suresh.kumar@adinsi.com', user_type: 'DM', is_active: true, is_online: true, is_approved: true, active_orders: 5, cash_in_hand: 7200, address: 'Andheri West, Mumbai', is_mobile_verified: true, is_email_verified: true },
    { id: 12, first_name: 'Meera', last_name: 'Joshi', mobile: '9000010012', email: 'meera.joshi@adinsi.com', user_type: 'DM', is_active: true, is_online: false, is_approved: true, active_orders: 0, cash_in_hand: 0, address: 'Baner, Pune', is_mobile_verified: true, is_email_verified: false },
    { id: 13, first_name: 'Deepak', last_name: 'Yadav', mobile: '9000010013', email: 'deepak.yadav@adinsi.com', user_type: 'DM', is_active: false, is_online: false, is_approved: false, active_orders: 0, cash_in_hand: 400, address: 'Noida Sector 62', is_mobile_verified: false, is_email_verified: false },
];

let _suppliers = [...dummySuppliers];
let _csUsers = [...dummyCSUsers];
let _deliveryPartners = [...dummyDeliveryPartners];
let _csIdSeq = { supplier: 100, user: 100 };

// --- Suppliers -------------------------------------------------------------
export const getAllSupplier = async (payload) => {
    await delay();
    const params = payload?.params || payload || {};
    let list = [..._suppliers];
    if (params.search) {
        const q = String(params.search).toLowerCase();
        list = list.filter(s => JSON.stringify(Object.values(s)).toLowerCase().includes(q));
    }
    if (params.is_active !== undefined && params.is_active !== null) list = list.filter(s => s.is_active === (params.is_active === true || params.is_active === 'true'));
    if (params.is_blocked) list = list.filter(s => s.is_blocked === true);
    const recordsTotal = _suppliers.length;
    const recordsFiltered = list.length;
    const page = parseInt(params.page) || 1;
    const length = parseInt(params.length) || list.length;
    return ok({ data: list.slice((page - 1) * length, page * length), recordsTotal, recordsFiltered });
};
export const addSupplier = async (payload) => {
    await delay();
    const id = _csIdSeq.supplier++;
    _suppliers.unshift({
        id,
        supp_slug: String(payload.supp_name).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        rating: payload.initial_rating || 0,
        supp_orders: 0,
        total_purchase: 0,
        is_active: true,
        is_blocked: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        ...payload,
    });
    return ok({ message: 'Supplier added successfully' });
};
export const updateSupplier = async (supplierId, data) => {
    await delay();
    _suppliers = _suppliers.map(s => (String(s.supp_slug) === String(supplierId) || String(s.id) === String(supplierId)) ? { ...s, ...data, updated_at: new Date().toISOString() } : s);
    return ok({ message: 'Supplier updated successfully' });
};
export const deleteSupplier = async (supplierId) => {
    await delay();
    _suppliers = _suppliers.filter(s => String(s.supp_slug) !== String(supplierId) && String(s.id) !== String(supplierId));
    return ok({ message: 'Supplier deleted successfully' });
};
export const getSupplierById = async (slug) => {
    await delay();
    const supplier = _suppliers.find(s => String(s.supp_slug) === String(slug) || String(s.id) === String(slug));
    return ok({ data: supplier || _suppliers[0] });
};

// --- Users (Admin / Inventory Manager) --------------------------------------
export const CsUserReg = async (first_name, last_name, email, mobile, user_type, department = 'Inventory Management', location = 'Mumbai Central Store', join_date = null, is_active = true) => {
    await delay();
    _csUsers.unshift({
        id: _csIdSeq.user++,
        first_name, last_name, email, mobile, user_type,
        department: department || 'Inventory Management',
        location: location || 'Mumbai Central Store',
        address: location || 'Mumbai Central Store',
        is_active: is_active ?? true,
        is_mobile_verified: false,
        is_email_verified: false,
        join_date: join_date || new Date().toISOString().slice(0, 10),
        last_active: '—',
        last_update: new Date().toISOString(),
        created_at: new Date().toISOString(),
    });
    return ok({ message: 'User created successfully' }, 201);
};
export const CSgetAllusers = async (page = 1, length = 10, filters = {}) => {
    await delay();
    let list = [..._csUsers];
    if (filters.user_name) list = list.filter(u => `${u.first_name} ${u.last_name}`.toLowerCase().includes(String(filters.user_name).toLowerCase()));
    if (filters.mobile) list = list.filter(u => String(u.mobile).includes(String(filters.mobile)));
    if (filters.email) list = list.filter(u => String(u.email).toLowerCase().includes(String(filters.email).toLowerCase()));
    const results = list.slice((page - 1) * length, page * length);
    return ok({ results, count: list.length });
};
export const CSupdateUser = async ({ id, first_name, last_name, user_type, is_active, email, mobile, department, location, join_date }) => {
    await delay();
    const update = { first_name, last_name, user_type, last_update: new Date().toISOString() };
    if (email !== undefined) update.email = email;
    if (mobile !== undefined) update.mobile = mobile;
    if (department !== undefined) update.department = department;
    if (location !== undefined) {
        update.location = location;
        update.address = location;
    }
    if (join_date !== undefined) update.join_date = join_date;
    if (is_active !== undefined) update.status = is_active;
    if (is_active === true || is_active === 'ACTIVE') update.is_active = true;
    else if (is_active === false || is_active === 'INACTIVE') update.is_active = false;
    _csUsers = _csUsers.map(u => String(u.id) === String(id) ? { ...u, ...update } : u);
    _deliveryPartners = _deliveryPartners.map(p => String(p.id) === String(id) ? { ...p, ...update } : p);
    return ok({ message: 'User updated successfully' });
};
export const CsUserById = async (payload) => {
    await delay();
    const id = payload?.id;
    const user = _csUsers.find(u => String(u.id) === String(id)) || _deliveryPartners.find(p => String(p.id) === String(id));
    return ok({ data: user || _csUsers[0] });
};

// --- Delivery Partners ------------------------------------------------------
export const CsGetAllDeliveryBoys = async (payload) => {
    await delay();
    const params = payload?.params || payload || {};
    let list = [..._deliveryPartners];
    if (params.search) {
        const q = String(params.search).toLowerCase();
        list = list.filter(p => JSON.stringify(Object.values(p)).toLowerCase().includes(q));
    }
    if (params.status && params.status !== 'All Status') {
        if (params.status === 'Active') list = list.filter(p => p.is_active === true && p.is_approved === true);
        else if (params.status === 'Inactive') list = list.filter(p => p.is_active === false);
        else if (params.status === 'Suspended') list = list.filter(p => p.is_active === false && p.is_approved === true);
        else if (params.status === 'Pending Approval') list = list.filter(p => p.is_approved === false);
    }
    if (params.availability && params.availability !== 'All Availability') {
        const online = params.availability === 'Online';
        list = list.filter(p => p.is_online === online);
    }
    const page = parseInt(params.page) || 1;
    const length = parseInt(params.length) || list.length;
    return ok({ data: list.slice((page - 1) * length, page * length), count: list.length, page, length });
};

// --- Central Hubs (Super Admin Module) --------------------------------------
export const dummyCentralHubs = [
    {
        id: 1,
        hub_id: 1,
        hub_name: 'Bengaluru Central Hub',
        hub_code: 'CH-BLR-01',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560100',
        address: 'Plot 42, Electronic City Phase 1, Bengaluru',
        email: 'ch.bengaluru@adinsi.com',
        phone: '+91 98765 41001',
        is_mobile_verified: true,
        is_email_verified: true,
        manager_name: 'Rohit Sharma',
        operating_hours: '06:00 - 23:00',
        capacity_sqft: '45,000 sq.ft',
        total_stores_served: 8,
        total_skus: 1420,
        active_staff: 24,
        is_active: true,
        created_at: '2024-01-10T09:00:00Z',
    },
    {
        id: 2,
        hub_id: 2,
        hub_name: 'Mumbai Metro Central Hub',
        hub_code: 'CH-BOM-02',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400072',
        address: 'Bldg 7, Logistics Park, Andheri East, Mumbai',
        email: 'ch.mumbai@adinsi.com',
        phone: '+91 98765 41002',
        is_mobile_verified: true,
        is_email_verified: true,
        manager_name: 'Aditya Kulkarni',
        operating_hours: '06:00 - 23:00',
        capacity_sqft: '60,000 sq.ft',
        total_stores_served: 12,
        total_skus: 1850,
        active_staff: 32,
        is_active: true,
        created_at: '2024-02-15T09:00:00Z',
    },
    {
        id: 3,
        hub_id: 3,
        hub_name: 'Delhi NCR Central Hub',
        hub_code: 'CH-DEL-03',
        city: 'Noida',
        state: 'Uttar Pradesh',
        pincode: '201301',
        address: 'Sector 63, Industrial Area, Noida, NCR',
        email: 'ch.delhi@adinsi.com',
        phone: '+91 98765 41003',
        is_mobile_verified: true,
        is_email_verified: true,
        manager_name: 'Vikram Singh',
        operating_hours: '06:00 - 23:00',
        capacity_sqft: '52,000 sq.ft',
        total_stores_served: 10,
        total_skus: 1640,
        active_staff: 28,
        is_active: true,
        created_at: '2024-03-01T09:00:00Z',
    },
];

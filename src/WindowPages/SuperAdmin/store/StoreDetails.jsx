import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import React, {useEffect, useRef, useState, useMemo} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { ClockIcon, CubeIcon, CustomersIcon, CycleIcon, DusterbeenIcon, EditIcon, EmailIcon, GrowIcon, LocationIcon, PhoneIcon, StarIcon, SwitchIcon, SearchIcon, IIcon, AlertIcon, CheckCircleIcon, FileIcon, GRNIcon, TruckIcon, RupeeIcon, DeliveredIcon, ClipBoardIcon, ViewIcon, DoubleCheckIcon, NotesIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Calendar1Icon, ChevronDown, Filter, Clock, User, ShieldCheck, CreditCard, FileText, CheckCircle2, XCircle, Check } from 'lucide-react';
import { toast } from 'sonner';
import { GetCloudStoreDetail, UpdateCloudStoreStatus } from '../../../lib/CS_Api';
import { getApiError } from '../../../lib/error';
import { dummyStores } from '../../../lib/dummyData';
import { useAuth } from '../../../hooks/useAuth';
import { getStoredProductRequests } from '../../Inventerymanger/Products/productRequestsData';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import ImageModal from '../../../components/DeshBoardComponents/common/ImageModal';
import FilterWithDropDown from '../../../components/DeshBoardComponents/common/FilterWithDropDown';
import SettlePayoutModal from './components/SettlePayoutModal';
import GRNDetails from '../GRN/GRNDetails';
import PODetails from '../PurchaseOrders/PODetails';
import StockControl from '../StockControl/StockControl';
import StockLedger from '../StockLedger/StockLedger';
import StockAlerts from '../StockAlerts/StockAlerts';
import PackingStatus from '../PicklistPacking/components.jsx/Status';
import Suppliers from '../Suppliers/Suppliers';

const EyeIcon = (props) => (
    <svg
        width={13}
        height={13}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const DemoPagedTable = ({ data = [], columns, onRowClick, emptyMessage, pageSize = 10, tableId = '' }) => {
    const resolvedTableId = tableId || (() => {
        try {
            const params = new URLSearchParams(window.location.search);
            return params.get('tab') || 'default';
        } catch { return 'default'; }
    })();
    const storageKey = `store_table_page_${resolvedTableId}`;
    const [currentPage, setCurrentPage] = useState(() => {
        try {
            const params = new URLSearchParams(window.location.search);
            const p = parseInt(params.get('page'), 10);
            if (!isNaN(p) && p > 0) return p;
            const saved = sessionStorage.getItem(storageKey);
            if (saved && Number(saved) > 0) return Number(saved);
        } catch {}
        return 1;
    });
    const totalResults = Array.isArray(data) ? data.length : 0;
    const totalPages = Math.max(Math.ceil(totalResults / pageSize), 1);

    // Only adjust page if data has already loaded and page is strictly out of bounds
    useEffect(() => {
        if (Array.isArray(data) && data.length > 0 && totalPages > 0) {
            if (currentPage > totalPages) {
                setCurrentPage(totalPages);
            }
        }
    }, [data, currentPage, totalPages]);

    const handlePageChange = (p) => {
        setCurrentPage(p);
        try {
            sessionStorage.setItem(storageKey, String(p));
            const url = new URL(window.location.href);
            if (p > 1) url.searchParams.set('page', String(p));
            else url.searchParams.delete('page');
            window.history.replaceState(window.history.state, '', url.pathname + url.search);
        } catch {}
    };

    // Keep page in sync with sessionStorage and URL
    useEffect(() => {
        try {
            sessionStorage.setItem(storageKey, String(currentPage));
            const url = new URL(window.location.href);
            if (currentPage > 1) {
                url.searchParams.set('page', String(currentPage));
            } else {
                url.searchParams.delete('page');
            }
            window.history.replaceState(window.history.state, '', url.pathname + url.search);
        } catch {}
    }, [currentPage, storageKey]);

    const startIndex = (currentPage - 1) * pageSize;
    const paginatedData = Array.isArray(data) ? data.slice(startIndex, startIndex + pageSize) : [];

    return (
        <DataTable
            data={paginatedData}
            columns={columns}
            showPagination={true}
            currentPage={currentPage}
            totalPages={totalPages}
            totalResults={totalResults}
            onPageChange={handlePageChange}
            rowsPerPage={pageSize}
            emptyMessage={emptyMessage}
            onRowClick={onRowClick}
        />
    );
};

const tabSlugMap = {
    'details': 'Details',
    'grn': 'GRN',
    'purchase-orders': 'Stock Orders',
    'purchase_orders': 'Stock Orders',
    'po': 'Stock Orders',
    'stock-orders': 'Stock Orders',
    'stock_orders': 'Stock Orders',
    'stock-order': 'Stock Orders',
    'picklist': 'Picklist & Packing Station',
    'picklist-packing-station': 'Picklist & Packing Station',
    'picklist-&-packing-station': 'Picklist & Packing Station',
    'picklist_packing_station': 'Picklist & Packing Station',
    'packing-station': 'Picklist & Packing Station',
    'packing': 'Picklist & Packing Station',
    'delivery-partners': 'Delivery Partners',
    'delivery_partners': 'Delivery Partners',
    'delivery': 'Delivery Partners',
    'inventory': 'Inventory',
    'product-requests': 'Product Requests',
    'product_requests': 'Product Requests',
    'product-request': 'Product Requests',
    'stock-audit': 'Stock Audit',
    'stock_audit': 'Stock Audit',
    'stock-control': 'Stock Audit',
    'stock_control': 'Stock Audit',
    'stock-write-off': 'Stock Audit',
    'cycle-count': 'Stock Audit',
    'stock-ledger': 'Stock Ledger',
    'stock_ledger': 'Stock Ledger',
    'ledger': 'Stock Ledger',
    'stock-alerts': 'Stock Alerts',
    'stock_alerts': 'Stock Alerts',
    'alerts': 'Stock Alerts',
    'customers': 'Customers',
    'customer': 'Customers',
    'members': 'Members',
    'member': 'Members',
    'payout': 'Payout',
    'payouts': 'Payout',
    'revenue': 'Revenue',
    'batch-expiry': 'Batch & Expiry',
    'batch_expiry': 'Batch & Expiry',
    'batch-&-expiry': 'Batch & Expiry',
    'regional-suppliers': 'Regional Suppliers',
    'regional_suppliers': 'Regional Suppliers',
    'regional-supplier': 'Regional Suppliers',
    'regional_supplier': 'Regional Suppliers',
};

const tabToSlugMap = {
    'Details': 'details',
    'GRN': 'grn',
    'Stock Orders': 'stock-orders',
    'Purchase Orders': 'stock-orders',
    'Stock Order': 'stock-orders',
    'Picklist & Packing Station': 'picklist-packing-station',
    'Delivery Partners': 'delivery-partners',
    'Inventory': 'inventory',
    'Product Requests': 'product-requests',
    'Stock Audit': 'stock-audit',
    'Stock Ledger': 'stock-ledger',
    'Stock Alerts': 'stock-alerts',
    'Customers': 'customers',
    'Members': 'members',
    'Payout': 'payout',
    'Revenue': 'revenue',
    'Batch & Expiry': 'batch-expiry',
    'Regional Suppliers': 'regional-suppliers',
};

const resolveStoreTab = (inputTab, isCHAdmin, isSuperAdmin) => {
    if (!inputTab || typeof inputTab !== 'string') return null;
    const key = inputTab.trim().toLowerCase().replace(/[\s_]+/g, '-');
    const matched = tabSlugMap[key] || tabSlugMap[inputTab.trim().toLowerCase()];
    if (!matched) return null;
    
    if (matched === 'Regional Suppliers' && !isSuperAdmin) {
        return 'Details';
    }
    if (matched === 'Product Requests' && isCHAdmin) {
        return 'Details';
    }
    return matched;
};

const StoreDetails = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();
    let storedUserType = '';
    try {
        const u = JSON.parse(localStorage.getItem('user') || '{}');
        storedUserType = u?.user_type || u?.role || '';
    } catch (e) {}
    const rawRole = String(user?.user_type || user?.role || storedUserType || localStorage.getItem('role') || localStorage.getItem('userRole') || '').trim().toUpperCase();
    const isSuperAdmin = ['SA', 'SUPER_ADMIN'].includes(rawRole);
    const normalizedRole = rawRole;
    const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(normalizedRole);
    const isOperationsManager = isCentralHubAdmin;
    const queryParams = new URLSearchParams(location.search || window.location.search);
    const id = location?.state?.store_id || queryParams.get('id') || queryParams.get('store_id') || sessionStorage.getItem('store_details_current_id');
    const [storeData, setStoreData] = useState(null);
    const [showConfirmation, setShowConfirmation] = useState(false)
    const [loading, setLoading] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [selectedTab, setselectedTab] = useState(() => {
        try {
            const params = new URLSearchParams(window.location.search);
            const resolvedFromQuery = resolveStoreTab(params.get('tab'), isCentralHubAdmin, isSuperAdmin);
            if (resolvedFromQuery) return resolvedFromQuery;

            const currentStoreId = location?.state?.store_id || params.get('id') || params.get('store_id') || sessionStorage.getItem('store_details_current_id');
            const sessionTab = (currentStoreId && (sessionStorage.getItem(`store_tab_${currentStoreId}`) || localStorage.getItem(`store_tab_${currentStoreId}`))) || sessionStorage.getItem('store_details_last_tab') || localStorage.getItem('store_details_last_tab');
            const resolvedFromSession = resolveStoreTab(sessionTab, isCentralHubAdmin, isSuperAdmin);
            if (resolvedFromSession) return resolvedFromSession;
        } catch {}

        const stateTab = location?.state?.activeTab || location?.state?.tabOverride || location?.state?.selectedTab;
        const resolvedFromState = resolveStoreTab(stateTab, isCentralHubAdmin, isSuperAdmin);
        if (resolvedFromState) return resolvedFromState;

        return 'Details';
    });
    const [previewImage, setPreviewImage] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(() => {
        try {
            const saved = sessionStorage.getItem('store_modal_product');
            if (saved) return JSON.parse(saved);
        } catch {}
        return null;
    });
    const [selectedCustomer, setSelectedCustomer] = useState(() => {
        try {
            const saved = sessionStorage.getItem('store_modal_customer');
            if (saved) return JSON.parse(saved);
        } catch {}
        return null;
    });
    const [selectedMember, setSelectedMember] = useState(() => {
        try {
            const saved = sessionStorage.getItem('store_modal_member');
            if (saved) return JSON.parse(saved);
        } catch {}
        return null;
    });
    const [selectedPayout, setSelectedPayout] = useState(() => {
        try {
            const saved = sessionStorage.getItem('store_modal_payout');
            if (saved) return JSON.parse(saved);
        } catch {}
        return null;
    });
    const [settlePayout, setSettlePayout] = useState(null);
    const [selectedRevenue, setSelectedRevenue] = useState(() => {
        try {
            const saved = sessionStorage.getItem('store_modal_revenue');
            if (saved) return JSON.parse(saved);
        } catch {}
        return null;
    });
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedSubcategory, setSelectedSubcategory] = useState(null);
    const [selectedBatch, setSelectedBatch] = useState(() => {
        try {
            const saved = sessionStorage.getItem('store_modal_batch');
            if (saved) return JSON.parse(saved);
        } catch {}
        return null;
    });
    const [batchSearchTerm, setBatchSearchTerm] = useState('');
    const [batchStatusFilter, setBatchStatusFilter] = useState(() => {
        try {
            return sessionStorage.getItem('store_batch_status_filter') || 'All Status';
        } catch { return 'All Status'; }
    });
    const [batchCategoryFilter, setBatchCategoryFilter] = useState(() => {
        try {
            return sessionStorage.getItem('store_batch_category_filter') || 'All Categories';
        } catch { return 'All Categories'; }
    });
    const [batchSupplierFilter, setBatchSupplierFilter] = useState('All Suppliers');
    // GRN tab state - view-only, supplier column removed, linked to PO
    const [selectedGRN, setSelectedGRN] = useState(null);
    const [grnSearchTerm, setGrnSearchTerm] = useState('');
    const [grnStatusFilter, setGrnStatusFilter] = useState(() => {
        try {
            return sessionStorage.getItem('store_grn_status_filter') || 'All Status';
        } catch { return 'All Status'; }
    });
    const grnDetailsRef = useRef(null);
    // Purchase Orders tab state - view-only, supplier column removed, no Create PO / Status change for Super Admin
    const [selectedPO, setSelectedPO] = useState(() => {
        try {
            const saved = sessionStorage.getItem('store_modal_po');
            if (saved) return JSON.parse(saved);
        } catch {}
        return null;
    });
    const [poSearchTerm, setPoSearchTerm] = useState('');
    const [poStatusFilter, setPoStatusFilter] = useState(() => {
        try {
            return sessionStorage.getItem('store_po_status_filter') || 'All Status';
        } catch { return 'All Status'; }
    });
    const poDetailsRef = useRef(null);
    // Picklist tab state
    const [selectedPicklist, setSelectedPicklist] = useState(() => {
        try {
            const saved = sessionStorage.getItem('store_modal_picklist');
            if (saved) return JSON.parse(saved);
        } catch {}
        return null;
    });
    const [picklistSearchTerm, setPicklistSearchTerm] = useState('');
    const [picklistStatusFilter, setPicklistStatusFilter] = useState(() => {
        try {
            return sessionStorage.getItem('store_picklist_status_filter') || 'All Status';
        } catch { return 'All Status'; }
    });
    const [picklistSubTab, setPicklistSubTab] = useState(() => {
        try {
            const params = new URLSearchParams(location.search || window.location.search);
            const sub = (params.get('subtab') || '').toLowerCase();
            if (sub === 'packing-station' || sub === 'packing' || sub === 'packingstation') return 'Packing Station';
            if (sub === 'picklists' || sub === 'picklist') return 'Picklists';
            const saved = sessionStorage.getItem('store_picklist_subtab');
            if (saved === 'Packing Station' || saved === 'Picklists') return saved;
        } catch {}
        return 'Picklists';
    });
    const [packingOrders, setPackingOrders] = useState([
        { id: 1, orderId: 'ORD-2024-1241', picklistId: 'PL-2024-008', customerName: 'Karthik Reddy', customerPhone: '+91 98765 43210', items: 4, priority: 'EXPRESS', note: 'Call before delivery', estimatedTime: '10 min' },
        { id: 2, orderId: 'ORD-2024-1242', picklistId: 'PL-2024-009', customerName: 'Priya Sharma', customerPhone: '+91 98765 43211', items: 2, priority: 'HIGH', note: 'Fragile items', estimatedTime: '15 min' },
        { id: 3, orderId: 'ORD-2024-1243', picklistId: 'PL-2024-010', customerName: 'Amit Patel', customerPhone: '+91 98765 43212', items: 6, priority: 'NORMAL', note: null, estimatedTime: '20 min' },
        { id: 4, orderId: 'ORD-2024-1244', picklistId: 'PL-2024-011', customerName: 'Sneha Reddy', customerPhone: '+91 98765 43213', items: 3, priority: 'EXPRESS', note: 'Call before delivery', estimatedTime: '12 min' },
        { id: 5, orderId: 'ORD-2024-1245', picklistId: 'PL-2024-012', customerName: 'Rahul Kumar', customerPhone: '+91 98765 43214', items: 5, priority: 'HIGH', note: 'Contains glass items', estimatedTime: '18 min' }
    ]);
    const [selectedPackingOrder, setSelectedPackingOrder] = useState(() => {
        try {
            const saved = sessionStorage.getItem('store_modal_packing_order');
            if (saved) return JSON.parse(saved);
        } catch {}
        return null;
    });
    const tabContentRef = useRef(null);

    // Product Requests tab state
    const [productRequestsList, setProductRequestsList] = useState(() => getStoredProductRequests());
    const [productRequestsSearchTerm, setProductRequestsSearchTerm] = useState('');
    const [productRequestsStatusFilter, setProductRequestsStatusFilter] = useState('All Status');
    const [productRequestsTypeFilter, setProductRequestsTypeFilter] = useState('All Types');

    // Stock Order tab state
    const [selectedStockOrder, setSelectedStockOrder] = useState(() => {
        try {
            const saved = sessionStorage.getItem('store_modal_stock_order');
            if (saved) return JSON.parse(saved);
        } catch {}
        return null;
    });
    const [stockOrderSearchTerm, setStockOrderSearchTerm] = useState('');
    const [stockOrderStatusFilter, setStockOrderStatusFilter] = useState('All Status');
    const [pickedStockOrderItems, setPickedStockOrderItems] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('central_hub_stock_orders_picked') || '{}');
        } catch {
            return {};
        }
    });

    useEffect(() => {
        setProductRequestsList(getStoredProductRequests());
        const onFocus = () => setProductRequestsList(getStoredProductRequests());
        window.addEventListener('focus', onFocus);
        return () => window.removeEventListener('focus', onFocus);
    }, []);

    console.log("storeData state:", storeData);
    console.log("id:", id);

    const fetchStoreDetails = async () => {
        if (!id) {
            toast.error('Store ID not found');
            return;
        }

        setLoading(true);
        try {
            const response = await GetCloudStoreDetail(id);
            const data = response.data?.data || {};
            setStoreData({
                ...data,
                id: data.cs__id || data.id,
                cs_name: data.cs__cs_name || data.cs_name,
                cs_code: data.cs__cs_code || data.cs_code,
                cs_email: data.cs__cs_email || data.cs_email,
                cs_addr: data.cs__cs_addr || data.cs_addr,
                cs_city: data.cs__cs_city || data.cs_city,
                cs_state: data.cs__cs_state || data.cs_state,
                cs_pin: data.cs__cs_pin || data.cs_pin,
                cs_country: data.cs__cs_country || data.cs_country || 'India',
                cs_radius: data.cs__cs_radius || data.cs_radius,
                cs_is_active: data.cs__is_active ?? data.is_active,
                is_active: data.cs__is_active ?? data.is_active,
                cs_lat: data.cs__cs_lat || data.cs_lat || data.latitude,
                cs_lon: data.cs__cs_lon || data.cs_lon || data.longitude,
                first_name: data.first_name || data.manager_first_name || data.managerFirstName,
                last_name: data.last_name || data.manager_last_name || data.managerLastName,
                mobile: data.mobile || data.phone,
                cs_gst: data.cs_gst || data.cs__cs_gst || data.gstNumber || data.gst_number,
                cs_pan: data.cs_pan || data.cs__cs_pan || data.panNumber || data.pan_number,
                cs_aadhaar: data.cs_aadhaar || data.cs__cs_aadhaar || data.aadhaarNumber || data.aadhaar_number,
                cs_company_reg: data.cs_company_reg || data.cs__cs_company_reg || data.companyRegistrationNumber || data.company_registration_number,
                cs_gst_document: data.cs_gst_document || data.cs__cs_gst_document || data.gst_document,
                cs_pan_document: data.cs_pan_document || data.cs__cs_pan_document || data.pan_document,
                cs_aadhaar_document: data.cs_aadhaar_document || data.cs__cs_aadhaar_document || data.aadhaar_document,
                cs_company_reg_document: data.cs_company_reg_document || data.cs__cs_company_reg_document || data.company_reg_document,
                cs_fssai: data.cs_fssai || data.fssaiNumber || data.fssai_number,
                cs_fssai_expiry: data.cs_fssai_expiry || data.fssaiExpiryDate || data.fssai_expiry,
                cs_fssai_document: data.cs_fssai_document || data.fssai_document,
                cs_trade_license: data.cs_trade_license || data.tradeLicenseNumber || data.trade_license_number,
                cs_trade_license_expiry: data.cs_trade_license_expiry || data.tradeLicenseExpiryDate || data.trade_license_expiry,
                cs_trade_license_document: data.cs_trade_license_document || data.trade_license_document,
                cs_fire_safety: data.cs_fire_safety || data.fireSafetyNumber || data.fire_safety_number,
                cs_fire_safety_expiry: data.cs_fire_safety_expiry || data.fireSafetyExpiryDate || data.fire_safety_expiry,
                cs_fire_safety_document: data.cs_fire_safety_document || data.fire_safety_document,
                cs_pollution_cert: data.cs_pollution_cert || data.pollutionCertificateNumber || data.pollution_certificate_number,
                cs_pollution_cert_expiry: data.cs_pollution_cert_expiry || data.pollutionCertificateExpiryDate || data.pollution_certificate_expiry,
                cs_pollution_cert_document: data.cs_pollution_cert_document || data.pollution_certificate_document,
                ...(() => {
                    const sName = data.cs_name || data.cs__cs_name || '';
                    const cDocs = JSON.parse(localStorage.getItem('store_compliance_docs') || '{}')[sName] || {};
                    return {
                        cs_agreement_number: data.cs_agreement_number || data.agreementNumber || cDocs.agreementNumber || 'AGR-BLR-2026-0042',
                        cs_agreement_expiry: data.cs_agreement_expiry_date || data.cs_agreement_expiry || data.agreementExpiryDate || cDocs.agreementExpiryDate || '2028-12-31',
                    };
                })(),
                cs_agreement_document: data.cs_agreement_document || data.agreement_document,
            });
        } catch (error) {
            console.error('Failed to fetch store details:', error);
            const dummy = dummyStores.find(s => s.cs__id === id || s.id === id || String(s.cs__id) === String(id) || String(s.id) === String(id)) || dummyStores[0];
            const storeName = dummy?.cs_name || dummy?.cs__cs_name || '';
            const cachedDocs = JSON.parse(localStorage.getItem('store_compliance_docs') || '{}')[storeName] || {};
            if (dummy) {
                setStoreData({
                    ...dummy,
                    id: dummy.cs__id || dummy.id,
                    cs_name: dummy.cs__cs_name || dummy.cs_name,
                    cs_code: dummy.cs__cs_code || dummy.cs_code,
                    cs_email: dummy.cs_email || dummy.cs__cs_email,
                    cs_addr: dummy.cs_addr || dummy.cs__cs_addr,
                    cs_city: dummy.cs__cs_city || dummy.cs_city,
                    cs_state: dummy.cs_state || dummy.cs__cs_state,
                    cs_pin: dummy.cs__cs_pin || dummy.cs_pin,
                    cs_country: dummy.cs_country || 'India',
                    cs_radius: dummy.cs_radius || dummy.cs__cs_radius,
                    cs_is_active: dummy.cs__is_active ?? dummy.is_active,
                    is_active: dummy.cs__is_active ?? dummy.is_active,
                    first_name: dummy.first_name,
                    last_name: dummy.last_name,
                    mobile: dummy.mobile,
                    cs_fssai: cachedDocs.fssaiNumber || '11521999000123',
                    cs_fssai_expiry: cachedDocs.fssaiExpiryDate || '2027-06-30',
                    cs_trade_license: cachedDocs.tradeLicenseNumber || 'TL/BLR/2026/9821',
                    cs_trade_license_expiry: cachedDocs.tradeLicenseExpiryDate || '2028-03-31',
                    cs_fire_safety: cachedDocs.fireSafetyNumber || 'FS-NOC-2026-4412',
                    cs_fire_safety_expiry: cachedDocs.fireSafetyExpiryDate || '2026-12-15',
                    cs_pollution_cert: cachedDocs.pollutionCertificateNumber || 'PCB/NOC/2026/1029',
                    cs_pollution_cert_expiry: cachedDocs.pollutionCertificateExpiryDate || '2027-11-20',
                    cs_agreement_number: cachedDocs.agreementNumber || 'AGR-BLR-2026-0042',

                    cs_agreement_expiry: cachedDocs.agreementExpiryDate || '2028-12-31',
                    cs_agreement_document: null,
                });
            } else {
                toast.error(getApiError(error, 'Failed to load store details'));
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStoreDetails();
    }, [id]);

    const isFirstRender = useRef(true);
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        const tableTabs = ['Delivery Partners', 'Inventory', ...(!isCentralHubAdmin ? ['Product Requests'] : []), ...(isCentralHubAdmin ? ['Stock Order'] : []), 'Customers', 'Members', 'Payout', 'Revenue', 'Batch & Expiry', 'GRN', 'Stock Orders', 'Purchase Orders', 'Stock Audit', 'Stock Ledger', 'Stock Alerts', 'Picklist', 'Picklist & Packing Station', ...(isSuperAdmin ? ['Regional Suppliers'] : [])];
        if (tableTabs.includes(selectedTab) && tabContentRef.current) {
            setTimeout(() => {
                tabContentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }, [selectedTab]);

    const handleTabChange = (tabTitle) => {
        setselectedTab(tabTitle);
        try {
            if (id) {
                sessionStorage.setItem(`store_tab_${id}`, tabTitle);
                localStorage.setItem(`store_tab_${id}`, tabTitle);
            }
            sessionStorage.setItem('store_details_last_tab', tabTitle);
            localStorage.setItem('store_details_last_tab', tabTitle);
            const slug = tabToSlugMap[tabTitle] || 'details';
            const url = new URL(window.location.href);
            if (slug !== 'details') {
                url.searchParams.set('tab', slug);
            } else {
                url.searchParams.delete('tab');
            }
            if (id && !url.searchParams.has('id')) {
                url.searchParams.set('id', String(id));
            }
            window.history.replaceState({ ...window.history.state, usr: { ...window.history.state?.usr, activeTab: tabTitle } }, '', url.pathname + url.search);
        } catch {}
    };

    // Keep store id and tab in sync with sessionStorage, localStorage, and URL search params
    useEffect(() => {
        if (!selectedTab) return;
        try {
            if (id) {
                sessionStorage.setItem(`store_tab_${id}`, selectedTab);
                localStorage.setItem(`store_tab_${id}`, selectedTab);
                sessionStorage.setItem('store_details_current_id', String(id));
            }
            sessionStorage.setItem('store_details_last_tab', selectedTab);
            localStorage.setItem('store_details_last_tab', selectedTab);

            const url = new URL(window.location.href);
            const slug = tabToSlugMap[selectedTab] || 'details';
            if (slug !== 'details') {
                url.searchParams.set('tab', slug);
            } else {
                url.searchParams.delete('tab');
            }

            if (id && !url.searchParams.has('id')) {
                url.searchParams.set('id', String(id));
            }

            if (selectedTab === 'Picklist & Packing Station') {
                if (picklistSubTab === 'Packing Station') {
                    url.searchParams.set('subtab', 'packing-station');
                    sessionStorage.setItem('store_picklist_subtab', 'Packing Station');
                } else {
                    url.searchParams.delete('subtab');
                    sessionStorage.setItem('store_picklist_subtab', 'Picklists');
                }
            } else {
                url.searchParams.delete('subtab');
            }

            window.history.replaceState({ ...window.history.state, usr: { ...window.history.state?.usr, activeTab: selectedTab } }, '', url.pathname + url.search);
        } catch (e) {
            console.error('Failed to sync store tab to URL/storage:', e);
        }
    }, [selectedTab, picklistSubTab, id]);

    // Keep modal payloads and filters in sync with sessionStorage so refresh retains the popup / filter
    useEffect(() => {
        try {
            if (selectedBatch) sessionStorage.setItem('store_modal_batch', JSON.stringify(selectedBatch));
            else sessionStorage.removeItem('store_modal_batch');

            if (selectedCustomer) sessionStorage.setItem('store_modal_customer', JSON.stringify(selectedCustomer));
            else sessionStorage.removeItem('store_modal_customer');

            if (selectedMember) sessionStorage.setItem('store_modal_member', JSON.stringify(selectedMember));
            else sessionStorage.removeItem('store_modal_member');

            if (selectedPayout) sessionStorage.setItem('store_modal_payout', JSON.stringify(selectedPayout));
            else sessionStorage.removeItem('store_modal_payout');

            if (selectedRevenue) sessionStorage.setItem('store_modal_revenue', JSON.stringify(selectedRevenue));
            else sessionStorage.removeItem('store_modal_revenue');

            if (selectedProduct) sessionStorage.setItem('store_modal_product', JSON.stringify(selectedProduct));
            else sessionStorage.removeItem('store_modal_product');

            if (selectedPO) sessionStorage.setItem('store_modal_po', JSON.stringify(selectedPO));
            else sessionStorage.removeItem('store_modal_po');

            if (selectedPicklist) sessionStorage.setItem('store_modal_picklist', JSON.stringify(selectedPicklist));
            else sessionStorage.removeItem('store_modal_picklist');

            if (selectedStockOrder) sessionStorage.setItem('store_modal_stock_order', JSON.stringify(selectedStockOrder));
            else sessionStorage.removeItem('store_modal_stock_order');

            if (selectedPackingOrder) sessionStorage.setItem('store_modal_packing_order', JSON.stringify(selectedPackingOrder));
            else sessionStorage.removeItem('store_modal_packing_order');

            sessionStorage.setItem('store_batch_status_filter', batchStatusFilter);
            sessionStorage.setItem('store_batch_category_filter', batchCategoryFilter);
            sessionStorage.setItem('store_grn_status_filter', grnStatusFilter);
            sessionStorage.setItem('store_po_status_filter', poStatusFilter);
            sessionStorage.setItem('store_picklist_status_filter', picklistStatusFilter);

            const url = new URL(window.location.href);
            let activeModalSlug = null;
            if (selectedBatch) activeModalSlug = 'batch';
            else if (selectedCustomer) activeModalSlug = 'customer';
            else if (selectedMember) activeModalSlug = 'member';
            else if (selectedPayout) activeModalSlug = 'payout';
            else if (selectedRevenue) activeModalSlug = 'revenue';
            else if (selectedProduct) activeModalSlug = 'product';
            else if (selectedPO) activeModalSlug = 'po';
            else if (selectedPicklist) activeModalSlug = 'picklist';
            else if (selectedStockOrder) activeModalSlug = 'stock-order';
            else if (selectedPackingOrder) activeModalSlug = 'packing-order';

            if (activeModalSlug) {
                url.searchParams.set('modal', activeModalSlug);
            } else {
                url.searchParams.delete('modal');
            }
            window.history.replaceState(window.history.state, '', url.pathname + url.search);
        } catch {}
    }, [selectedBatch, selectedCustomer, selectedMember, selectedPayout, selectedRevenue, selectedProduct, selectedPO, selectedPicklist, selectedStockOrder, selectedPackingOrder, batchStatusFilter, grnStatusFilter, poStatusFilter, picklistStatusFilter]);

    // Deep-link & external state navigation support
    useEffect(() => {
        const params = new URLSearchParams(window.location.search || location.search);
        const queryTab = params.get('tab');
        const stateTab = location?.state?.activeTab || location?.state?.tabOverride || location?.state?.selectedTab;
        const candidate = queryTab || stateTab;
        if (candidate) {
            const resolved = resolveStoreTab(candidate, isCentralHubAdmin, isSuperAdmin);
            if (resolved && resolved !== selectedTab) {
                setselectedTab(resolved);
            }
        }
    }, [location.search, location.state, isCentralHubAdmin, isSuperAdmin]);

    // When user clicks View Details in GRN/PO tables, scroll to inline detail just below the table (not to page end)
    useEffect(() => {
        if (selectedGRN && selectedTab === 'GRN' && grnDetailsRef.current) {
            setTimeout(() => {
                grnDetailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 120);
        }
    }, [selectedGRN, selectedTab]);

    useEffect(() => {
        if (selectedPO && (selectedTab === 'Stock Orders' || selectedTab === 'Purchase Orders') && poDetailsRef.current) {
            setTimeout(() => {
                poDetailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 120);
        }
    }, [selectedPO, selectedTab]);

    const handleEditClick = () => {
        navigate('/dashboard/store-edit', {
            state: {
                id: id  // Pass the fetched data to edit page
            }
        });
    };

    const handleDelete = () => {
        if (!storeData?.id) {
            toast.error('Store ID not found');
            return;
        }

        setDeleteLoading(true);
        toast.success('Store deleted successfully!');
        setShowConfirmation(false);
        setDeleteLoading(false);
        navigate(-1);
    };

    const handleStatusToggle = async () => {
        if (!storeData?.id) {
            toast.error('Store ID not found');
            return;
        }

        const newStatus = !storeData.cs__is_active;
        setLoading(true);
        try {
            const response = await UpdateCloudStoreStatus(storeData.id, { is_active: newStatus });
            const message = response.data?.message || 'Status Updated Successfully';
            setStoreData(prev => ({
                ...prev,
                cs__is_active: newStatus,
                cs_is_active: newStatus,
                is_active: newStatus,
            }));
            toast.success(message);
        } catch (error) {
            console.error('Failed to update store status:', error);
            toast.error(getApiError(error, 'Failed to update store status'));
        } finally {
            setLoading(false);
        }
    };

    // Status badge color mapping
    const getStatusColor = (isActive) => {
        return isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
    };

    // Format operating hours
    const formatOperatingHours = (timeString) => {
        if (!timeString) return 'Not set';
        return timeString;
    };

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return 'Not set';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Format full address
    const formatAddress = (data) => {
        if (!data) return 'Not set';
        const parts = [];
        if (data.cs_addr) parts.push(data.cs_addr);
        if (data.cs_city) parts.push(data.cs_city);
        if (data.cs_state) parts.push(data.cs_state);
        if (data.cs_pin) parts.push(data.cs_pin);
        return parts.length > 0 ? parts.join(', ') : 'Not set';
    };

    const tabs = isCentralHubAdmin ? [
        { title: 'Details' },
        { title: 'Inventory' },
        { title: 'Stock Orders' }
    ] : [
        { title: 'Details' },
        { title: 'GRN' },
        { title: 'Stock Orders' },
        { title: 'Picklist & Packing Station' },
        { title: 'Delivery Partners' },
        { title: 'Inventory' },
        { title: 'Product Requests' },
        { title: 'Stock Audit' },
        { title: 'Stock Ledger' },
        { title: 'Stock Alerts' },
        { title: 'Customers' },
        { title: 'Members' },
        { title: 'Payout' },
        { title: 'Revenue' },
        { title: 'Batch & Expiry' },
        ...(isSuperAdmin ? [{ title: 'Regional Suppliers' }] : [])
    ];

    const inventoryData = [
        { id: '001', product: 'Fresh Whole Milk 1L', category: 'Dairy', subcategory: 'Milk & Cream', sku: 'MLK-001', stock: 120, price: 65, status: 'In Stock', image: 'https://picsum.photos/seed/milk/80/80' },
        { id: '002', product: 'Organic White Bread', category: 'Bakery', subcategory: 'Breads & Buns', sku: 'BRD-002', stock: 45, price: 40, status: 'In Stock', image: 'https://picsum.photos/seed/bread/80/80' },
        { id: '003', product: 'Basmati Rice 5kg', category: 'Grains', subcategory: 'Rice & Pulses', sku: 'RCE-003', stock: 15, price: 450, status: 'Low Stock', image: 'https://picsum.photos/seed/rice/80/80' },
        { id: '004', product: 'Refined Sunflower Oil 1L', category: 'Oils', subcategory: 'Edible Oils', sku: 'OIL-004', stock: 0, price: 160, status: 'Out of Stock', image: 'https://picsum.photos/seed/oil/80/80' },
        { id: '005', product: 'Dark Roast Coffee 250g', category: 'Beverages', subcategory: 'Tea & Coffee', sku: 'COF-005', stock: 60, price: 320, status: 'In Stock', image: 'https://picsum.photos/seed/coffee/80/80' },
        { id: '006', product: 'Pasta 500g', category: 'Pantry', subcategory: 'Pasta & Noodles', sku: 'PST-006', stock: 90, price: 85, status: 'In Stock', image: 'https://picsum.photos/seed/pasta/80/80' },
        { id: '007', product: 'Cheddar Cheese', category: 'Dairy', subcategory: 'Cheese & Butter', sku: 'CHD-007', stock: 30, price: 210, status: 'In Stock', image: 'https://picsum.photos/seed/cheese/80/80' },
        { id: '008', product: 'Brown Eggs (12)', category: 'Dairy', subcategory: 'Eggs & Poultry', sku: 'EGG-008', stock: 75, price: 120, status: 'In Stock', image: 'https://picsum.photos/seed/eggs/80/80' },
        { id: '009', product: 'Almonds 250g', category: 'Dry Fruits', subcategory: 'Nuts & Seeds', sku: 'ALM-009', stock: 12, price: 310, status: 'Low Stock', image: 'https://picsum.photos/seed/almonds/80/80' },
        { id: '010', product: 'Tomato Ketchup', category: 'Condiments', subcategory: 'Sauces & Spreads', sku: 'TOM-010', stock: 55, price: 95, status: 'In Stock', image: 'https://picsum.photos/seed/ketchup/80/80' },
        { id: '011', product: 'Green Tea 100g', category: 'Beverages', subcategory: 'Tea & Coffee', sku: 'GRN-011', stock: 0, price: 250, status: 'Out of Stock', image: 'https://picsum.photos/seed/tea/80/80' },
        { id: '012', product: 'Instant Noodles Pack', category: 'Snacks', subcategory: 'Packaged Food', sku: 'NDL-012', stock: 140, price: 25, status: 'In Stock', image: 'https://picsum.photos/seed/noodles/80/80' },
    ];

    // Store Inventory Search, Category & Status Filter State - Persisted across refresh
    const [inventorySearchTerm, setInventorySearchTerm] = useState(() => {
        try {
            return sessionStorage.getItem(`store_inv_search_${id}`) || '';
        } catch { return ''; }
    });
    const [inventoryCategoryFilter, setInventoryCategoryFilter] = useState(() => {
        try {
            return sessionStorage.getItem(`store_inv_cat_${id}`) || 'All Categories';
        } catch { return 'All Categories'; }
    });
    const [inventoryStatusFilter, setInventoryStatusFilter] = useState(() => {
        try {
            return sessionStorage.getItem(`store_inv_status_${id}`) || 'All Status';
        } catch { return 'All Status'; }
    });

    useEffect(() => {
        if (!id) return;
        try {
            sessionStorage.setItem(`store_inv_search_${id}`, inventorySearchTerm);
            sessionStorage.setItem(`store_inv_cat_${id}`, inventoryCategoryFilter);
            sessionStorage.setItem(`store_inv_status_${id}`, inventoryStatusFilter);
        } catch {}
    }, [id, inventorySearchTerm, inventoryCategoryFilter, inventoryStatusFilter]);

    // Extract unique categories dynamically from inventory items
    const inventoryCategories = React.useMemo(() => {
        const cats = Array.from(new Set(inventoryData.map(i => i.category).filter(Boolean)));
        return ['All Categories', ...cats];
    }, [inventoryData]);

    // Real-time filtering logic based on Search Term, Category, and Status
    const filteredInventoryData = React.useMemo(() => {
        return inventoryData.filter(item => {
            if (inventorySearchTerm.trim()) {
                const term = inventorySearchTerm.toLowerCase();
                const matchesSearch =
                    item.product?.toLowerCase().includes(term) ||
                    item.category?.toLowerCase().includes(term) ||
                    item.sku?.toLowerCase().includes(term);
                if (!matchesSearch) return false;
            }
            if (inventoryCategoryFilter !== 'All Categories' && item.category !== inventoryCategoryFilter) {
                return false;
            }
            if (inventoryStatusFilter !== 'All Status' && item.status !== inventoryStatusFilter) {
                return false;
            }
            return true;
        });
    }, [inventoryData, inventorySearchTerm, inventoryCategoryFilter, inventoryStatusFilter]);

    // Reset all inventory filters to default
    const clearInventoryFilters = () => {
        setInventorySearchTerm('');
        setInventoryCategoryFilter('All Categories');
        setInventoryStatusFilter('All Status');
    };

    const inventoryColumns = [
        {
            header: 'PRODUCT',
            accessor: 'product',
            minWidth: '180px',
            render: (row) => (
                <div className='flex items-center gap-3 px-2'>
                    <img
                        src={row.image}
                        alt={row.product}
                        className='w-10 h-10 rounded-lg object-cover cursor-zoom-in'
                        onClick={() => setPreviewImage(row.image)}
                    />
                    <span className="font-medium text-dark">{row.product}</span>
                </div>
            )
        },
        { header: 'CATEGORY', accessor: 'category' },
        { header: 'SUBCATEGORY', accessor: 'subcategory', render: (row) => <span className="text-[#7E6F67]">{row.subcategory || '-'}</span> },
        { header: 'SKU', accessor: 'sku' },
        { header: 'STOCK', accessor: 'stock' },
        { header: 'PRICE', accessor: 'price', render: (row) => <span>₹{row.price}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    'In Stock': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Low Stock': 'text-[#D97706] bg-[#FEF3C7]',
                    'Out of Stock': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        }
    ];

    const customersData = [
        // Store 1: Noida Cloud Store
        { id: '101', storeId: 1, name: 'Rahul Sharma', email: 'rahul.sharma@gmail.com', phone: '+91 98765 43210', city: 'Noida', address: 'Flat 402, Sector 62, Noida', orders: 24, totalSpent: 18600, status: 'Active', image: 'https://picsum.photos/seed/rahul/80/80' },
        { id: '102', storeId: 1, name: 'Priya Patel', email: 'priya.patel@gmail.com', phone: '+91 91234 56789', city: 'Noida', address: 'Plot 14, Sector 63, Noida', orders: 18, totalSpent: 12450, status: 'Active', image: 'https://picsum.photos/seed/priya/80/80' },
        { id: '103', storeId: 1, name: 'Amit Verma', email: 'amit.verma@gmail.com', phone: '+91 99887 76655', city: 'Noida', address: 'B-88, Sector 62, Noida', orders: 5, totalSpent: 3200, status: 'Inactive', image: 'https://picsum.photos/seed/amit/80/80' },
        { id: '104', storeId: 1, name: 'Sneha Reddy', email: 'sneha.reddy@gmail.com', phone: '+91 98123 45678', city: 'Noida', address: 'Tower 4, Sector 76, Noida', orders: 31, totalSpent: 27950, status: 'Active', image: 'https://picsum.photos/seed/sneha/80/80' },
        // Store 2: New Cloud Store Name (Pune)
        { id: '105', storeId: 2, name: 'Vikram Singh', email: 'vikram.singh@gmail.com', phone: '+91 97654 32109', city: 'Pune', address: 'FC Road, Shivaji Nagar, Pune', orders: 12, totalSpent: 8700, status: 'Active', image: 'https://picsum.photos/seed/vikram/80/80' },
        { id: '106', storeId: 2, name: 'Neha Kulkarni', email: 'neha.kulkarni@gmail.com', phone: '+91 94321 09876', city: 'Pune', address: 'Kothrud, Pune', orders: 27, totalSpent: 20450, status: 'Active', image: 'https://picsum.photos/seed/neha/80/80' },
        // Store 3: Pune Cloud Store (Viman Nagar)
        { id: '107', storeId: 3, name: 'Kavya Nair', email: 'kavya.nair@gmail.com', phone: '+91 96543 21098', city: 'Pune', address: 'Viman Nagar, Pune', orders: 2, totalSpent: 1150, status: 'Inactive', image: 'https://picsum.photos/seed/kavya/80/80' },
        { id: '108', storeId: 3, name: 'Arjun Das', email: 'arjun.das@gmail.com', phone: '+91 95432 10987', city: 'Pune', address: 'Kalyani Nagar, Pune', orders: 15, totalSpent: 11200, status: 'Active', image: 'https://picsum.photos/seed/arjun/80/80' },
    ];

    // Store Customers Search & Filter State - Persisted across refresh
    const [customerSearchTerm, setCustomerSearchTerm] = useState(() => {
        try {
            return sessionStorage.getItem(`store_cust_search_${id}`) || '';
        } catch { return ''; }
    });
    const [customerStatusFilter, setCustomerStatusFilter] = useState(() => {
        try {
            return sessionStorage.getItem(`store_cust_status_${id}`) || 'All Status';
        } catch { return 'All Status'; }
    });

    useEffect(() => {
        if (!id) return;
        try {
            sessionStorage.setItem(`store_cust_search_${id}`, customerSearchTerm);
            sessionStorage.setItem(`store_cust_status_${id}`, customerStatusFilter);
        } catch {}
    }, [id, customerSearchTerm, customerStatusFilter]);

    // Ensure customer information is strictly specific to the selected store only, without showing customers from other stores
    const filteredCustomersData = React.useMemo(() => {
        const currentStoreId = Number(id || 1);
        return customersData.filter(item => {
            if (item.storeId && item.storeId !== currentStoreId) {
                return false;
            }
            if (customerSearchTerm.trim()) {
                const term = customerSearchTerm.toLowerCase();
                const matchesSearch =
                    item.name?.toLowerCase().includes(term) ||
                    item.email?.toLowerCase().includes(term) ||
                    item.phone?.toLowerCase().includes(term);
                if (!matchesSearch) return false;
            }
            if (customerStatusFilter !== 'All Status' && item.status !== customerStatusFilter) {
                return false;
            }
            return true;
        });
    }, [customersData, id, customerSearchTerm, customerStatusFilter]);

    const clearCustomerFilters = () => {
        setCustomerSearchTerm('');
        setCustomerStatusFilter('All Status');
    };

    const customersColumns = [
        {
            header: 'CUSTOMER',
            accessor: 'name',
            minWidth: '190px',
            render: (row) => (
                <div className='flex items-center gap-3 px-2'>
                    <img
                        src={row.image}
                        alt={row.name}
                        className='w-10 h-10 rounded-full object-cover cursor-zoom-in'
                        onClick={(e) => { e.stopPropagation(); setPreviewImage(row.image); }}
                    />
                    <span className="font-medium text-dark">{row.name}</span>
                </div>
            )
        },
        { header: 'EMAIL', accessor: 'email', render: (row) => <span className="text-[#7E6F67]">{row.email}</span> },
        { header: 'PHONE', accessor: 'phone', render: (row) => <span className="text-[#7E6F67]">{row.phone}</span> },
        { header: 'ORDERS', accessor: 'orders', render: (row) => <span className="font-medium">{row.orders}</span> },
        { header: 'TOTAL SPENT', accessor: 'totalSpent', render: (row) => <span className="font-medium">₹{row.totalSpent.toLocaleString()}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    'Active': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Inactive': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        }
    ];

    const membersData = [
        { id: '201', name: 'Rohan Gupta', role: 'Store Admin', email: 'rohan.gupta@gmail.com', phone: '+91 98980 11223', joined: '12 Jan 2024', status: 'Active', image: 'https://picsum.photos/seed/rohan/80/80' },
        { id: '202', name: 'Meera Iyer', role: 'Assistant Manager', email: 'meera.iyer@gmail.com', phone: '+91 98981 22334', joined: '03 Mar 2024', status: 'Active', image: 'https://picsum.photos/seed/meera/80/80' },
        { id: '203', name: 'Arjun Nanda', role: 'Inventory Staff', email: 'arjun.nanda@gmail.com', phone: '+91 98982 33445', joined: '21 Jun 2024', status: 'Active', image: 'https://picsum.photos/seed/arjun/80/80' },
        { id: '204', name: 'Farah Khan', role: 'Cashier', email: 'farah.khan@gmail.com', phone: '+91 98983 44556', joined: '15 Sep 2024', status: 'Inactive', image: 'https://picsum.photos/seed/farah/80/80' },
        { id: '205', name: 'Karan Malhotra', role: 'Delivery Coordinator', email: 'karan.malhotra@gmail.com', phone: '+91 98984 55667', joined: '02 Nov 2024', status: 'Active', image: 'https://picsum.photos/seed/karan/80/80' },
        { id: '206', name: 'Divya Menon', role: 'Customer Support', email: 'divya.menon@gmail.com', phone: '+91 98985 66778', joined: '18 Feb 2025', status: 'Inactive', image: 'https://picsum.photos/seed/divya/80/80' },
        { id: '207', name: 'Saurabh Tiwari', role: 'Inventory Staff', email: 'saurabh.tiwari@gmail.com', phone: '+91 98986 77889', joined: '05 Apr 2025', status: 'Active', image: 'https://picsum.photos/seed/saurabh/80/80' },
        { id: '208', name: 'Lakshmi Rao', role: 'Cashier', email: 'lakshmi.rao@gmail.com', phone: '+91 98987 88990', joined: '22 Jul 2025', status: 'Active', image: 'https://picsum.photos/seed/lakshmi/80/80' },
        { id: '209', name: 'Imran Shaikh', role: 'Delivery Coordinator', email: 'imran.shaikh@gmail.com', phone: '+91 98988 99011', joined: '14 Oct 2025', status: 'Inactive', image: 'https://picsum.photos/seed/imran/80/80' },
        { id: '210', name: 'Ritika Bansal', role: 'Customer Support', email: 'ritika.bansal@gmail.com', phone: '+91 98989 00122', joined: '09 Dec 2025', status: 'Active', image: 'https://picsum.photos/seed/ritika/80/80' },
        { id: '211', name: 'Nikhil Sharma', role: 'Assistant Manager', email: 'nikhil.sharma@gmail.com', phone: '+91 98990 11233', joined: '02 Feb 2026', status: 'Active', image: 'https://picsum.photos/seed/nikhil/80/80' },
        { id: '212', name: 'Pallavi Deshmukh', role: 'Inventory Staff', email: 'pallavi.deshmukh@gmail.com', phone: '+91 98991 22344', joined: '20 Apr 2026', status: 'Inactive', image: 'https://picsum.photos/seed/pallavi/80/80' },
    ];

    // Store Members Search & Filter State
    const [memberSearchTerm, setMemberSearchTerm] = useState('');
    const [memberStatusFilter, setMemberStatusFilter] = useState('All Status');

    const filteredMembersData = React.useMemo(() => {
        return membersData.filter(item => {
            if (memberSearchTerm.trim()) {
                const term = memberSearchTerm.toLowerCase();
                const matchesSearch =
                    item.name?.toLowerCase().includes(term) ||
                    item.email?.toLowerCase().includes(term) ||
                    item.phone?.toLowerCase().includes(term) ||
                    item.role?.toLowerCase().includes(term);
                if (!matchesSearch) return false;
            }
            if (memberStatusFilter !== 'All Status' && item.status !== memberStatusFilter) {
                return false;
            }
            return true;
        });
    }, [membersData, memberSearchTerm, memberStatusFilter]);

    const clearMemberFilters = () => {
        setMemberSearchTerm('');
        setMemberStatusFilter('All Status');
    };

    const membersColumns = [
        {
            header: 'MEMBER',
            accessor: 'name',
            minWidth: '190px',
            render: (row) => (
                <div className='flex items-center gap-3 px-2'>
                    <img
                        src={row.image}
                        alt={row.name}
                        className='w-10 h-10 rounded-full object-cover cursor-zoom-in'
                        onClick={(e) => { e.stopPropagation(); setPreviewImage(row.image); }}
                    />
                    <span className="font-medium text-dark">{row.name}</span>
                </div>
            )
        },
        { header: 'ROLE', accessor: 'role', minWidth: '150px', render: (row) => <span className="text-[#7E6F67]">{row.role}</span> },
        { header: 'EMAIL', accessor: 'email', minWidth: '220px', render: (row) => <span className="text-[#7E6F67]">{row.email}</span> },
        { header: 'PHONE', accessor: 'phone', minWidth: '150px', render: (row) => <span className="text-[#7E6F67]">{row.phone}</span> },
        { header: 'JOINED', accessor: 'joined', minWidth: '120px' },
        {
            header: 'STATUS',
            accessor: 'status',
            minWidth: '100px',
            render: (row) => {
                const statusColors = {
                    'Active': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Inactive': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        }
    ];

    const [payoutsData, setPayoutsData] = useState([
        { id: 'P-1001', payee: 'Rahul Sharma', date: '02 Sep 2026', amount: 12500, method: 'Bank Transfer', reference: 'BTR-88231', status: 'Completed', image: 'https://picsum.photos/seed/payout1/80/80' },
        { id: 'P-1002', payee: 'Priya Patel', date: '28 Aug 2026', amount: 9800, method: 'UPI', reference: 'UPI-77120', status: 'Completed', image: 'https://picsum.photos/seed/payout2/80/80' },
        { id: 'P-1003', payee: 'Amit Verma', date: '21 Aug 2026', amount: 14500, method: 'Bank Transfer', reference: 'BTR-77011', status: 'Processing', image: 'https://picsum.photos/seed/payout3/80/80' },
        { id: 'P-1004', payee: 'Sneha Reddy', date: '15 Aug 2026', amount: 6200, method: 'UPI', reference: 'UPI-66904', status: 'Completed', image: 'https://picsum.photos/seed/payout4/80/80' },
        { id: 'P-1005', payee: 'Vikram Singh', date: '10 Aug 2026', amount: 18750, method: 'Bank Transfer', reference: 'BTR-55897', status: 'Failed', image: 'https://picsum.photos/seed/payout5/80/80' },
        { id: 'P-1006', payee: 'Kavya Nair', date: '05 Aug 2026', amount: 4200, method: 'UPI', reference: 'UPI-54832', status: 'Completed', image: 'https://picsum.photos/seed/payout6/80/80' },
        { id: 'P-1007', payee: 'Arjun Das', date: '30 Jul 2026', amount: 11300, method: 'Bank Transfer', reference: 'BTR-44770', status: 'Completed', image: 'https://picsum.photos/seed/payout7/80/80' },
        { id: 'P-1008', payee: 'Neha Kulkarni', date: '24 Jul 2026', amount: 7300, method: 'UPI', reference: 'UPI-43661', status: 'Processing', image: 'https://picsum.photos/seed/payout8/80/80' },
        { id: 'P-1009', payee: 'Ravi Teja', date: '18 Jul 2026', amount: 15400, method: 'Bank Transfer', reference: 'BTR-33552', status: 'Completed', image: 'https://picsum.photos/seed/payout9/80/80' },
        { id: 'P-1010', payee: 'Pooja Yadav', date: '12 Jul 2026', amount: 5600, method: 'UPI', reference: 'UPI-32443', status: 'Completed', image: 'https://picsum.photos/seed/payout10/80/80' },
        { id: 'P-1011', payee: 'Manish Joshi', date: '06 Jul 2026', amount: 19800, method: 'Bank Transfer', reference: 'BTR-21334', status: 'Failed', image: 'https://picsum.photos/seed/payout11/80/80' },
        { id: 'P-1012', payee: 'Ananya Bose', date: '30 Jun 2026', amount: 8900, method: 'UPI', reference: 'UPI-10225', status: 'Completed', image: 'https://picsum.photos/seed/payout12/80/80' },
    ]);

    // Date filter for Payout tab
    const [payoutStartDate, setPayoutStartDate] = useState('');
    const [payoutEndDate, setPayoutEndDate] = useState('');
    const parsePayoutDateToISO = (str) => {
        if (!str) return '';
        const [day, monStr, year] = str.split(' ');
        const months = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
        return `${year}-${months[monStr] || '01'}-${String(day).padStart(2, '0')}`;
    };
    const filteredPayoutsData = React.useMemo(() => {
        if (!payoutStartDate && !payoutEndDate) return payoutsData;
        return payoutsData.filter(row => {
            const rowISO = parsePayoutDateToISO(row.date);
            if (payoutStartDate && rowISO < payoutStartDate) return false;
            if (payoutEndDate && rowISO > payoutEndDate) return false;
            return true;
        });
    }, [payoutsData, payoutStartDate, payoutEndDate]);
    const clearPayoutDateFilter = () => { setPayoutStartDate(''); setPayoutEndDate(''); };

    const handleSettleSuccess = (settled) => {
        setPayoutsData((prev) => prev.map((p) => p.id === settled.id ? { ...p, status: 'Completed', method: settled.method, reference: settled.reference } : p));
        setSelectedPayout((prev) => prev && prev.id === settled.id ? { ...prev, status: 'Completed', method: settled.method, reference: settled.reference } : prev);
        setSettlePayout(null);
    };

    const payoutsColumns = [
        { header: 'PAYOUT ID', accessor: 'id', minWidth: '120px', render: (row) => <span className="font-medium text-dark">{row.id}</span> },
        { header: 'PAYEE', accessor: 'payee', minWidth: '160px', render: (row) => <span className="text-[#7E6F67]">{row.payee}</span> },
        { header: 'DATE', accessor: 'date' },
        { header: 'AMOUNT', accessor: 'amount', render: (row) => <span className="font-medium">₹{row.amount.toLocaleString()}</span> },
        { header: 'METHOD', accessor: 'method', render: (row) => <span className="text-[#7E6F67]">{row.method}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    'Completed': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Processing': 'text-[#D97706] bg-[#FEF3C7]',
                    'Failed': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        },
        {
            header: 'ACTION',
            accessor: 'action',
            minWidth: '140px',
            render: (row) => {
                const isSettled = row.status === 'Completed';
                return (
                    <button
                        onClick={(e) => { e.stopPropagation(); if (!isSettled) setSettlePayout(row); }}
                        disabled={isSettled}
                        className={`text-[13px] font-medium px-4 py-1.5 rounded-xl border transition ${isSettled ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' : 'bg-[#00A63E] text-white border-[#00A63E] hover:bg-green-700'}`}
                    >
                        {isSettled ? 'Settled' : 'Settle'}
                    </button>
                );
            }
        }
    ];

    const revenueData = [
        { id: 'R-01', month: 'Aug 2026', orders: 340, gross: 486000, discounts: 21000, net: 465000, image: 'https://picsum.photos/seed/revenue1/80/80' },
        { id: 'R-02', month: 'Jul 2026', orders: 312, gross: 452000, discounts: 18500, net: 433500, image: 'https://picsum.photos/seed/revenue2/80/80' },
        { id: 'R-03', month: 'Jun 2026', orders: 288, gross: 421000, discounts: 14300, net: 406700, image: 'https://picsum.photos/seed/revenue3/80/80' },
        { id: 'R-04', month: 'May 2026', orders: 265, gross: 389000, discounts: 12600, net: 376400, image: 'https://picsum.photos/seed/revenue4/80/80' },
        { id: 'R-05', month: 'Apr 2026', orders: 241, gross: 356000, discounts: 9800, net: 346200, image: 'https://picsum.photos/seed/revenue5/80/80' },
        { id: 'R-06', month: 'Mar 2026', orders: 219, gross: 318000, discounts: 8200, net: 309800, image: 'https://picsum.photos/seed/revenue6/80/80' },
        { id: 'R-07', month: 'Feb 2026', orders: 196, gross: 289500, discounts: 7400, net: 282100, image: 'https://picsum.photos/seed/revenue7/80/80' },
        { id: 'R-08', month: 'Jan 2026', orders: 178, gross: 264000, discounts: 6800, net: 257200, image: 'https://picsum.photos/seed/revenue8/80/80' },
        { id: 'R-09', month: 'Dec 2025', orders: 210, gross: 298000, discounts: 9100, net: 288900, image: 'https://picsum.photos/seed/revenue9/80/80' },
        { id: 'R-10', month: 'Nov 2025', orders: 187, gross: 272000, discounts: 7300, net: 264700, image: 'https://picsum.photos/seed/revenue10/80/80' },
        { id: 'R-11', month: 'Oct 2025', orders: 165, gross: 241500, discounts: 6100, net: 235400, image: 'https://picsum.photos/seed/revenue11/80/80' },
        { id: 'R-12', month: 'Sep 2025', orders: 149, gross: 218000, discounts: 5400, net: 212600, image: 'https://picsum.photos/seed/revenue12/80/80' },
    ];

    const revenueColumns = [
        { header: 'MONTH', accessor: 'month', minWidth: '120px', render: (row) => <span className="font-medium text-dark">{row.month}</span> },
        { header: 'ORDERS', accessor: 'orders' },
        { header: 'GROSS REVENUE', accessor: 'gross', render: (row) => <span>₹{row.gross.toLocaleString()}</span> },
        { header: 'DISCOUNTS', accessor: 'discounts', render: (row) => <span className="text-[#E7000B]">-₹{row.discounts.toLocaleString()}</span> },
        { header: 'NET REVENUE', accessor: 'net', render: (row) => <span className="font-medium text-[#00A63E]">₹{row.net.toLocaleString()}</span> },
    ];

    const categoriesData = [
        { id: 'C-01', name: 'Dairy & Eggs', products: 24, status: 'Active', image: 'https://picsum.photos/seed/dairy/80/80' },
        { id: 'C-02', name: 'Bakery', products: 18, status: 'Active', image: 'https://picsum.photos/seed/bakery/80/80' },
        { id: 'C-03', name: 'Grains & Cereals', products: 32, status: 'Active', image: 'https://picsum.photos/seed/grains/80/80' },
        { id: 'C-04', name: 'Oils & Ghee', products: 15, status: 'Active', image: 'https://picsum.photos/seed/oils/80/80' },
        { id: 'C-05', name: 'Snacks & Beverages', products: 41, status: 'Inactive', image: 'https://picsum.photos/seed/snacks/80/80' },
        { id: 'C-06', name: 'Fruits & Vegetables', products: 52, status: 'Active', image: 'https://picsum.photos/seed/fruits/80/80' },
        { id: 'C-07', name: 'Dry Fruits & Nuts', products: 14, status: 'Active', image: 'https://picsum.photos/seed/dryfruits/80/80' },
        { id: 'C-08', name: 'Beverages', products: 28, status: 'Active', image: 'https://picsum.photos/seed/beverages/80/80' },
        { id: 'C-09', name: 'Personal Care', products: 36, status: 'Active', image: 'https://picsum.photos/seed/care/80/80' },
        { id: 'C-10', name: 'Household Essentials', products: 47, status: 'Inactive', image: 'https://picsum.photos/seed/household/80/80' },
        { id: 'C-11', name: 'Frozen Foods', products: 22, status: 'Active', image: 'https://picsum.photos/seed/frozen/80/80' },
        { id: 'C-12', name: 'Baby Care', products: 19, status: 'Active', image: 'https://picsum.photos/seed/babycare/80/80' },
    ];

    const categoriesColumns = [
        {
            header: 'CATEGORY',
            accessor: 'name',
            minWidth: '200px',
            render: (row) => (
                <div className='flex items-center gap-3 px-2'>
                    <img
                        src={row.image}
                        alt={row.name}
                        className='w-10 h-10 rounded-lg object-cover cursor-zoom-in'
                        onClick={(e) => { e.stopPropagation(); setPreviewImage(row.image); }}
                    />
                    <span className="font-medium text-dark">{row.name}</span>
                </div>
            )
        },
        { header: 'PRODUCTS', accessor: 'products', render: (row) => <span className="font-medium">{row.products}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    'Active': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Inactive': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        }
    ];

    const subcategoriesData = [
        { id: 'SC-01', name: 'Milk', parentCategory: 'Dairy & Eggs', products: 6, status: 'Active', image: 'https://picsum.photos/seed/milk-sub/80/80' },
        { id: 'SC-02', name: 'Cheese', parentCategory: 'Dairy & Eggs', products: 8, status: 'Active', image: 'https://picsum.photos/seed/cheese/80/80' },
        { id: 'SC-03', name: 'Bread', parentCategory: 'Bakery', products: 5, status: 'Active', image: 'https://picsum.photos/seed/bread-sub/80/80' },
        { id: 'SC-04', name: 'Rice', parentCategory: 'Grains & Cereals', products: 10, status: 'Active', image: 'https://picsum.photos/seed/rice-sub/80/80' },
        { id: 'SC-05', name: 'Cooking Oil', parentCategory: 'Oils & Ghee', products: 7, status: 'Inactive', image: 'https://picsum.photos/seed/oil-sub/80/80' },
        { id: 'SC-06', name: 'Chips & Crisps', parentCategory: 'Snacks & Beverages', products: 12, status: 'Active', image: 'https://picsum.photos/seed/chips/80/80' },
        { id: 'SC-07', name: 'Fresh Vegetables', parentCategory: 'Fruits & Vegetables', products: 20, status: 'Active', image: 'https://picsum.photos/seed/veg/80/80' },
        { id: 'SC-08', name: 'Fresh Fruits', parentCategory: 'Fruits & Vegetables', products: 16, status: 'Active', image: 'https://picsum.photos/seed/fruits-sub/80/80' },
        { id: 'SC-09', name: 'Almonds & Cashews', parentCategory: 'Dry Fruits & Nuts', products: 9, status: 'Active', image: 'https://picsum.photos/seed/nuts/80/80' },
        { id: 'SC-10', name: 'Tea & Coffee', parentCategory: 'Beverages', products: 11, status: 'Active', image: 'https://picsum.photos/seed/tea-sub/80/80' },
        { id: 'SC-11', name: 'Shampoo & Soap', parentCategory: 'Personal Care', products: 15, status: 'Inactive', image: 'https://picsum.photos/seed/shampoo/80/80' },
        { id: 'SC-12', name: 'Cleaning Supplies', parentCategory: 'Household Essentials', products: 18, status: 'Active', image: 'https://picsum.photos/seed/cleaning/80/80' },
    ];

    const subcategoriesColumns = [
        {
            header: 'SUBCATEGORY',
            accessor: 'name',
            minWidth: '180px',
            render: (row) => (
                <div className='flex items-center gap-3 px-2'>
                    <img
                        src={row.image}
                        alt={row.name}
                        className='w-10 h-10 rounded-lg object-cover cursor-zoom-in'
                        onClick={(e) => { e.stopPropagation(); setPreviewImage(row.image); }}
                    />
                    <span className="font-medium text-dark">{row.name}</span>
                </div>
            )
        },
        { header: 'PARENT CATEGORY', accessor: 'parentCategory', render: (row) => <span className="text-[#7E6F67]">{row.parentCategory}</span> },
        { header: 'PRODUCTS', accessor: 'products', render: (row) => <span className="font-medium">{row.products}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    'Active': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Inactive': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        }
    ];

    const deliveryPartnersData = [
        { id: 'DP-001', partnerName: 'Faizan Khan', phone: '+91 9876543210', status: 'Active', availability: 'Online', activeOrders: 3, cashInHand: '₹1,250', rating: 4.8, email: 'faizan.k@example.com', vehicle: 'Bike', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
        { id: 'DP-002', partnerName: 'Priya Sharma', phone: '+91 9876543211', status: 'Active', availability: 'Online', activeOrders: 2, cashInHand: '₹850', rating: 4.9, email: 'priya.s@example.com', vehicle: 'Scooty', image: 'https://randomuser.me/api/portraits/women/44.jpg' },
        { id: 'DP-003', partnerName: 'Rajesh Kumar', phone: '+91 9876543212', status: 'Active', availability: 'Offline', activeOrders: 0, cashInHand: '₹0', rating: 4.5, email: 'rajesh.k@example.com', vehicle: 'Bike', image: 'https://randomuser.me/api/portraits/men/45.jpg' },
        { id: 'DP-004', partnerName: 'Sunita Reddy', phone: '+91 9876543213', status: 'Inactive', availability: 'Offline', activeOrders: 0, cashInHand: '₹0', rating: 4.2, email: 'sunita.r@example.com', vehicle: 'Bike', image: 'https://randomuser.me/api/portraits/women/68.jpg' },
        { id: 'DP-005', partnerName: 'Amit Patel', phone: '+91 9876543214', status: 'Active', availability: 'Online', activeOrders: 4, cashInHand: '₹2,100', rating: 4.7, email: 'amit.p@example.com', vehicle: 'Car', image: 'https://randomuser.me/api/portraits/men/22.jpg' },
        { id: 'DP-006', partnerName: 'Meera Nair', phone: '+91 9876543215', status: 'Active', availability: 'Online', activeOrders: 1, cashInHand: '₹430', rating: 4.6, email: 'meera.n@example.com', vehicle: 'Scooty', image: 'https://randomuser.me/api/portraits/women/56.jpg' },
        { id: 'DP-007', partnerName: 'Vikram Singh', phone: '+91 9876543216', status: 'Active', availability: 'Online', activeOrders: 5, cashInHand: '₹3,450', rating: 4.9, email: 'vikram.s@example.com', vehicle: 'Bike', image: 'https://randomuser.me/api/portraits/men/56.jpg' },
        { id: 'DP-008', partnerName: 'Anjali Desai', phone: '+91 9876543217', status: 'Active', availability: 'Offline', activeOrders: 0, cashInHand: '₹980', rating: 4.6, email: 'anjali.d@example.com', vehicle: 'Scooty', image: 'https://randomuser.me/api/portraits/women/33.jpg' },
        { id: 'DP-009', partnerName: 'Karthik Menon', phone: '+91 9876543218', status: 'Inactive', availability: 'Offline', activeOrders: 0, cashInHand: '₹0', rating: 4.1, email: 'karthik.m@example.com', vehicle: 'Bike', image: 'https://randomuser.me/api/portraits/men/75.jpg' },
        { id: 'DP-010', partnerName: 'Deepa Krishnan', phone: '+91 9876543219', status: 'Active', availability: 'Online', activeOrders: 2, cashInHand: '₹760', rating: 4.7, email: 'deepa.k@example.com', vehicle: 'Scooty', image: 'https://randomuser.me/api/portraits/women/90.jpg' },
        { id: 'DP-011', partnerName: 'Rahul Verma', phone: '+91 9876543220', status: 'Active', availability: 'Online', activeOrders: 3, cashInHand: '₹1,670', rating: 4.8, email: 'rahul.v@example.com', vehicle: 'Bike', image: 'https://randomuser.me/api/portraits/men/86.jpg' },
        { id: 'DP-012', partnerName: 'Suresh Yadav', phone: '+91 9876543221', status: 'Suspended', availability: 'Offline', activeOrders: 0, cashInHand: '₹0', rating: 3.9, email: 'suresh.y@example.com', vehicle: 'Bike', image: 'https://randomuser.me/api/portraits/men/75.jpg' },
    ];

    const deliveryPartnersColumns = [
        {
            header: 'PARTNER',
            accessor: 'partnerName',
            minWidth: '170px',
            render: (row) => (
                <div className='flex items-center gap-3 px-2 min-w-0'>
                    <img src={row.image} alt={row.partnerName} className='w-10 h-10 rounded-full object-cover cursor-zoom-in flex-shrink-0' onClick={(e) => { e.stopPropagation(); setPreviewImage(row.image); }} />
                    <div className='flex flex-col min-w-0 overflow-hidden'>
                        <span className="font-medium text-dark text-[13px] truncate block max-w-[110px]">{row.partnerName}</span>
                        <span className="text-[11px] text-[#7E6F67] truncate block max-w-[110px]">{row.email}</span>
                    </div>
                </div>
            )
        },
        { header: 'PHONE', accessor: 'phone', minWidth: '130px', render: (row) => <span className="text-[#7E6F67] text-[13px] whitespace-nowrap">{row.phone}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const map = { 'Active': 'text-[#00A63E] bg-[#E3FFF3]', 'Inactive': 'text-[#6B7280] bg-[#F3F4F6]', 'Suspended': 'text-[#E7000B] bg-[#FEE2E2]' };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${map[row.status] || 'bg-gray-100 text-gray-700'}`}>{row.status}</span>;
            }
        },
        {
            header: 'AVAILABILITY',
            accessor: 'availability',
            render: (row) => (
                <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${row.availability === 'Online' ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                    <span className={`text-[13px] ${row.availability === 'Online' ? 'text-[#00A63E]' : 'text-[#7E6F67]'}`}>{row.availability}</span>
                </div>
            )
        },
        { header: 'ORDERS', accessor: 'activeOrders', render: (row) => <span className="font-medium text-dark">{row.activeOrders}</span> },
        { header: 'CASH IN HAND', accessor: 'cashInHand', render: (row) => <span className="font-medium text-dark">{row.cashInHand}</span> },
        { header: 'VEHICLE', accessor: 'vehicle', render: (row) => <span className="text-xs font-medium px-2 py-1 rounded-lg bg-[#EFF6FF] text-[#1E40AF] border border-[#BFDBFE]">{row.vehicle}</span> },
    ];

    // Store Delivery Partners Search & Filter State - Persisted across refresh
    const [dpSearchTerm, setDpSearchTerm] = useState(() => {
        try {
            return sessionStorage.getItem(`store_dp_search_${id}`) || '';
        } catch { return ''; }
    });
    const [dpStatusFilter, setDpStatusFilter] = useState(() => {
        try {
            return sessionStorage.getItem(`store_dp_status_${id}`) || 'All Status';
        } catch { return 'All Status'; }
    });
    const [dpAvailabilityFilter, setDpAvailabilityFilter] = useState(() => {
        try {
            return sessionStorage.getItem(`store_dp_avail_${id}`) || 'All Availability';
        } catch { return 'All Availability'; }
    });

    useEffect(() => {
        if (!id) return;
        try {
            sessionStorage.setItem(`store_dp_search_${id}`, dpSearchTerm);
            sessionStorage.setItem(`store_dp_status_${id}`, dpStatusFilter);
            sessionStorage.setItem(`store_dp_avail_${id}`, dpAvailabilityFilter);
        } catch {}
    }, [id, dpSearchTerm, dpStatusFilter, dpAvailabilityFilter]);

    const filteredDeliveryPartnersData = React.useMemo(() => {
        return deliveryPartnersData.filter(item => {
            if (dpSearchTerm.trim()) {
                const term = dpSearchTerm.toLowerCase();
                const matchesSearch =
                    item.partnerName?.toLowerCase().includes(term) ||
                    item.email?.toLowerCase().includes(term) ||
                    item.phone?.toLowerCase().includes(term) ||
                    item.id?.toLowerCase().includes(term);
                if (!matchesSearch) return false;
            }
            if (dpStatusFilter !== 'All Status' && item.status.toLowerCase() !== dpStatusFilter.toLowerCase()) {
                return false;
            }
            if (dpAvailabilityFilter !== 'All Availability' && item.availability.toLowerCase() !== dpAvailabilityFilter.toLowerCase()) {
                return false;
            }
            return true;
        });
    }, [deliveryPartnersData, dpSearchTerm, dpStatusFilter, dpAvailabilityFilter]);

    const clearDpFilters = () => {
        setDpSearchTerm('');
        setDpStatusFilter('All Status');
        setDpAvailabilityFilter('All Availability');
    };

    // Batch & Expiry - moved inside StoreDetails
    const calculateDaysToExpiry = (expiryDate) => {
        const today = new Date();
        const expiry = new Date(expiryDate);
        const diffTime = expiry - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };
    const getExpiryStatus = (days) => {
        if (days < 0) return { label: 'Expired', color: 'text-[#B91C1C] bg-[#FEE2E2]', icon: <IIcon width={16} height={16} stroke={'#C10007'} /> };
        if (days === 0) return { label: 'Expires Today', color: 'text-[#B91C1C] bg-[#FEE2E2]', icon: <IIcon width={16} height={16} stroke={'#C10007'} /> };
        if (days <= 3) return { label: 'Critical', color: 'text-[#F97316] bg-[#FFEDD5]', icon: <AlertIcon width={16} height={16} stroke={'#CA3500'} /> };
        if (days <= 7) return { label: 'Warning', color: 'text-[#EAB308] bg-[#FEF9C3]', icon: <AlertIcon width={16} height={16} stroke={'#A65F00'} /> };
        return { label: 'Fresh', color: 'text-[#008236] bg-[#DCFCE7]', icon: <CheckCircleIcon width={16} height={16} stroke={'#008236'} /> };
    };
    const getExpiryDisplay = (days) => {
        if (days < 0) return `Expired ${Math.abs(days)} day${Math.abs(days) !== 1 ? 's' : ''} ago`;
        if (days === 0) return 'Expires today';
        if (days === 1) return '1 day remaining';
        return `${days} days remaining`;
    };
    const mockBatchData = [
        { id: 1, store: 'Mumbai Central Store', product: 'Whole Milk (1L)', sku: 'MILK-2026-0210', category: 'Dairy', batchNumber: 'MILK-2026-0210', quantity: 15, unit: 'units', expiryDate: '2026-03-18', supplier: 'Amul Dairy', supplierLocation: 'Gujarat', manufacturedDate: '2026-02-01', notes: 'Store at 4°C' },
        { id: 2, store: 'Delhi South Store', product: 'White Bread Loaf', sku: 'BREAD-2026-0213', category: 'Bakery', batchNumber: 'BREAD-2026-0213', quantity: 8, unit: 'units', expiryDate: '2026-03-10', supplier: 'Modern Bakery', supplierLocation: 'Mumbai', manufacturedDate: '2026-02-10', notes: 'Ambient storage' },
        { id: 3, store: 'Bangalore East Store', product: 'Fresh Apples', sku: 'APPLE-2026-0201', category: 'Fruits', batchNumber: 'APPLE-2026-0201', quantity: 20, unit: 'kg', expiryDate: '2026-03-08', supplier: 'Kashmir Fruits Ltd', supplierLocation: 'Kashmir', manufacturedDate: '2026-02-01', notes: 'Cold storage required' },
        { id: 4, store: 'Pune City Store', product: 'Organic Tomatoes', sku: 'TOMATO-2026-0214', category: 'Vegetables', batchNumber: 'TOMATO-2026-0214', quantity: 30, unit: 'kg', expiryDate: '2026-02-28', supplier: 'Green Valley Farms', supplierLocation: 'Pune', manufacturedDate: '2026-02-14', notes: 'Farm fresh' },
        { id: 5, store: 'Mumbai Central Store', product: 'Greek Yogurt (500g)', sku: 'YOGURT-2026-0209', category: 'Dairy', batchNumber: 'YOGURT-2026-0209', quantity: 12, unit: 'units', expiryDate: '2026-02-16', supplier: 'Amul Dairy', supplierLocation: 'Gujarat', manufacturedDate: '2026-02-09', notes: 'Refrigerated section' },
        { id: 6, store: 'Bangalore East Store', product: 'Cheddar Cheese', sku: 'CHEESE-2026-0205', category: 'Dairy', batchNumber: 'CHEESE-2026-0205', quantity: 5, unit: 'kg', expiryDate: '2026-02-19', supplier: 'Britannia Foods', supplierLocation: 'Bangalore', manufacturedDate: '2026-02-05', notes: 'Aged cheese' },
        { id: 7, store: 'Chennai North Store', product: 'Ripe Bananas', sku: 'BANANA-2026-0212', category: 'Fruits', batchNumber: 'BANANA-2026-0212', quantity: 18, unit: 'dozen', expiryDate: '2026-02-24', supplier: 'Tropical Imports', supplierLocation: 'Kerala', manufacturedDate: '2026-02-12', notes: 'Ripening chamber' },
        { id: 8, store: 'Delhi South Store', product: 'Basmati Rice (5kg)', sku: 'RICE-2025-1120', category: 'Grains', batchNumber: 'RICE-2025-1120', quantity: 45, unit: 'bags', expiryDate: '2026-11-20', supplier: 'India Gate Foods', supplierLocation: 'Delhi', manufacturedDate: '2025-11-20', notes: 'Long shelf life' },
        { id: 9, store: 'Kolkata West Store', product: 'Chicken Breast', sku: 'CHKN-2026-0210', category: 'Meat', batchNumber: 'CHKN-2026-0210', quantity: 10, unit: 'kg', expiryDate: '2026-02-17', supplier: 'Fresh Poultry', supplierLocation: 'Mumbai', manufacturedDate: '2026-02-10', notes: 'Keep frozen' },
        { id: 10, store: 'Nagpur Central Store', product: 'Orange Juice', sku: 'OJ-2026-0208', category: 'Beverages', batchNumber: 'OJ-2026-0208', quantity: 24, unit: 'units', expiryDate: '2026-02-20', supplier: 'Fresh Press', supplierLocation: 'Nagpur', manufacturedDate: '2026-02-08', notes: 'Shake well' },
    ];
    const batchExpiryData = React.useMemo(() => mockBatchData
        .map(batch => {
            const daysToExpiry = calculateDaysToExpiry(batch.expiryDate);
            const status = getExpiryStatus(daysToExpiry);
            const sku = batch.sku || (batch.product ? 'SKU-' + batch.product.replace(/[^A-Za-z0-9]/g, '').substring(0, 3).toUpperCase() + '-001' : 'SKU-N/A');
            return { ...batch, sku, daysToExpiry, statusLabel: status.label, statusColor: status.color, expiryDisplay: getExpiryDisplay(daysToExpiry) };
        })
        .filter(batch => batch.daysToExpiry <= 7), []);

    const filteredBatchData = React.useMemo(() => {
        return batchExpiryData.filter(item => {
            const matchesSearch = batchSearchTerm === '' ||
                item.product?.toLowerCase().includes(batchSearchTerm.toLowerCase()) ||
                item.sku?.toLowerCase().includes(batchSearchTerm.toLowerCase()) ||
                item.category?.toLowerCase().includes(batchSearchTerm.toLowerCase()) ||
                item.batchNumber?.toLowerCase().includes(batchSearchTerm.toLowerCase()) ||
                item.supplier?.toLowerCase().includes(batchSearchTerm.toLowerCase());
            const matchesStatus = batchStatusFilter === 'All Status' || item.statusLabel === batchStatusFilter;
            const matchesCategory = batchCategoryFilter === 'All Categories' || item.category === batchCategoryFilter;
            const matchesSupplier = batchSupplierFilter === 'All Suppliers' || item.supplier === batchSupplierFilter;
            return matchesSearch && matchesStatus && matchesCategory && matchesSupplier;
        });
    }, [batchExpiryData, batchSearchTerm, batchStatusFilter, batchCategoryFilter, batchSupplierFilter]);

    const uniqueBatchCategories = React.useMemo(() => [
        'All Categories',
        ...new Set(batchExpiryData.map(item => item.category).filter(Boolean))
    ], [batchExpiryData]);

    const uniqueBatchSuppliers = React.useMemo(() => ['All Suppliers', ...new Set(batchExpiryData.map(item => item.supplier))], [batchExpiryData]);
    const batchStatusFilters = ['All Status', 'Expired', 'Critical', 'Warning', 'Expires Today'];
    const batchColumns = [
        {
            id: 'product',
            header: 'PRODUCT',
            accessor: 'product',
            minWidth: '160px',
            render: (row) => (
                <div className="flex flex-col py-1">
                    <span className="font-medium text-dark text-[14px] leading-5">{row.product}</span>
                    <span className="font-normal text-xs text-[#7E6F67] leading-4 mt-0.5">
                        {row.sku || (row.product ? 'SKU-' + row.product.replace(/[^A-Za-z0-9]/g, '').substring(0, 3).toUpperCase() + '-001' : 'SKU-N/A')}
                    </span>
                </div>
            )
        },
        { id: 'batchNumber', header: 'BATCH NUMBER', accessor: 'batchNumber', minWidth: '140px', render: (row) => <span className='text-sm font-medium text-dark'>{row.batchNumber}</span> },
        { id: 'quantity', header: 'QUANTITY', accessor: 'quantity', minWidth: '110px', render: (row) => <span className='text-sm'>{row.quantity} {row.unit}</span> },
        {
            id: 'expiryDate',
            header: 'EXPIRY DATE',
            accessor: 'expiryDate',
            minWidth: '120px',
            render: (row) => {
                const date = new Date(row.expiryDate);
                const formatted = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
                return <span className='text-sm'>{formatted}</span>;
            }
        },
        { id: 'daysToExpiry', header: 'DAYS TO EXPIRY', accessor: 'daysToExpiry', minWidth: '140px', render: (row) => <span className={`text-sm ${row.daysToExpiry < 0 ? 'text-red-600 font-medium' : ''}`}>{row.expiryDisplay}</span> },
        {
            id: 'status',
            header: 'STATUS',
            accessor: 'statusLabel',
            minWidth: '130px',
            render: (row) => {
                const status = getExpiryStatus(row.daysToExpiry);
                if (!status || status.label === 'Fresh') {
                    return null;
                }
                return <span className={`px-2.5 py-1 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 ${status.color}`}>{status.icon}{status.label}</span>;
            }
        },
        { id: 'supplier', header: 'SUPPLIER', accessor: 'supplier', minWidth: '130px', render: (row) => <span className='text-sm'>{row.supplier}</span> },
        {
            id: 'action',
            header: 'ACTION',
            accessor: 'action',
            minWidth: '120px',
            render: (row) => (
                <button className="text-dark border border-gray-200 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-50 hover:border-blue-200 transition-colors cursor-pointer" onClick={(e) => { e.stopPropagation(); setSelectedBatch(row); }}>
                    View Details
                </button>
            )
        }
    ];

    // --- GRN (Store → GRN) : view-only, Supplier column removed, GRN linked to PO, auto-created from PO as Pending ---
    const getGRNStatusColor = (status) => {
        switch ((status || '').toLowerCase()) {
            case 'completed': return 'bg-[#DCFCE7] text-[#008236] border border-[#B9F8CF]';
            case 'pending': return 'bg-[#FEF9C3] text-[#854D0E] border border-[#FDE68A]';
            case 'partial': return 'bg-[#DBEAFE] text-[#1447E6] border border-[#BFDBFE]';
            case 'returned': return 'bg-[#FEE2E2] text-[#C10007] border border-[#FFC9C9]';
            default: return 'bg-gray-100 text-gray-600 border border-gray-200';
        }
    };

    const grnMockData = React.useMemo(() => [
        { id: 1, grnNumber: 'GRN008', poNumber: 'SO-2024-001', date: '12 Feb 2026', items: 8, expectedQty: 190, receivedQty: 187, amount: '₹4,500', status: 'Completed' },
        { id: 2, grnNumber: 'GRN009', poNumber: 'SO-2024-002', date: '11 Feb 2026', items: 5, expectedQty: 100, receivedQty: 0, amount: '₹5,200', status: 'Pending' },
        { id: 3, grnNumber: 'GRN010', poNumber: 'SO-2024-003', date: '10 Feb 2026', items: 12, expectedQty: 200, receivedQty: 98, amount: '₹8,900', status: 'Partial' },
        { id: 4, grnNumber: 'GRN011', poNumber: 'SO-2024-004', date: '09 Feb 2026', items: 10, expectedQty: 180, receivedQty: 175, amount: '₹7,200', status: 'Completed' },
        { id: 5, grnNumber: 'GRN012', poNumber: 'SO-2024-005', date: '08 Feb 2026', items: 6, expectedQty: 120, receivedQty: 0, amount: '₹3,800', status: 'Returned' },
        { id: 6, grnNumber: 'GRN013', poNumber: 'SO-2024-006', date: '07 Feb 2026', items: 15, expectedQty: 250, receivedQty: 0, amount: '₹12,500', status: 'Pending' },
        { id: 7, grnNumber: 'GRN014', poNumber: 'SO-2024-007', date: '06 Feb 2026', items: 8, expectedQty: 80, receivedQty: 72, amount: '₹9,800', status: 'Partial' },
        { id: 8, grnNumber: 'GRN015', poNumber: 'SO-2024-008', date: '05 Feb 2026', items: 7, expectedQty: 150, receivedQty: 150, amount: '₹6,700', status: 'Completed' },
        { id: 9, grnNumber: 'GRN016', poNumber: 'SO-2024-009', date: '04 Feb 2026', items: 20, expectedQty: 300, receivedQty: 0, amount: '₹15,200', status: 'Pending' },
        { id: 10, grnNumber: 'GRN017', poNumber: 'SO-2024-010', date: '03 Feb 2026', items: 9, expectedQty: 180, receivedQty: 165, amount: '₹5,900', status: 'Partial' },
        { id: 11, grnNumber: 'GRN018', poNumber: 'SO-2024-011', date: '02 Feb 2026', items: 11, expectedQty: 140, receivedQty: 140, amount: '₹14,300', status: 'Completed' },
        { id: 12, grnNumber: 'GRN019', poNumber: 'SO-2024-012', date: '01 Feb 2026', items: 16, expectedQty: 220, receivedQty: 0, amount: '₹8,400', status: 'Pending' },
    ], []);

    const grnStatusFilters = ['All Status', 'Pending', 'Partial', 'Completed', 'Returned'];

    const filteredGRNData = React.useMemo(() => {
        return grnMockData.filter(item => {
            const matchesSearch = grnSearchTerm === '' ||
                item.grnNumber.toLowerCase().includes(grnSearchTerm.toLowerCase()) ||
                item.poNumber.toLowerCase().includes(grnSearchTerm.toLowerCase());
            const matchesStatus = grnStatusFilter === 'All Status' || item.status === grnStatusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [grnMockData, grnSearchTerm, grnStatusFilter]);

    const grnColumns = [
        {
            id: 'grnNumber',
            header: 'GRN NUMBER',
            accessor: 'grnNumber',
            minWidth: '150px',
            render: (row) => (
                <div className='flex items-center gap-3 px-2'>
                    <div className='flex items-center w-10 h-10 rounded-lg bg-[#DCFCE7] justify-center flex-shrink-0'>
                        <FileIcon width={18} height={18} stroke={'#00A63E'} />
                    </div>
                    <span className="text-sm font-medium text-[#101828]">{row.grnNumber}</span>
                </div>
            )
        },
        {
            id: 'poNumber',
            header: 'SO NUMBER',
            accessor: 'poNumber',
            minWidth: '130px',
            render: (row) => <span className="text-sm font-medium text-[#155DFC]">{row.poNumber?.replace(/^PO/i, 'SO') || row.poNumber}</span>
        },
        { id: 'date', header: 'DATE', accessor: 'date', minWidth: '110px', render: (row) => <span className="text-sm text-[#434241]">{row.date}</span> },
        { id: 'items', header: 'ITEMS', accessor: 'items', minWidth: '80px', render: (row) => <span className="text-sm text-[#434241]">{row.items}</span> },
        {
            id: 'qty',
            header: 'QTY (EXP/REC)',
            accessor: 'qty',
            minWidth: '120px',
            render: (row) => <span className="text-sm text-[#434241]">{row.expectedQty} / {row.receivedQty}</span>
        },
        { id: 'amount', header: 'AMOUNT', accessor: 'amount', minWidth: '100px', headerClassName: "text-center flex justify-center", cellClassName: "flex justify-center items-center", render: (row) => <span className="text-sm font-medium text-[#101828]">{row.amount}</span> },
        {
            id: 'status',
            header: 'STATUS',
            accessor: 'status',
            minWidth: '110px',
            headerClassName: "text-center flex justify-center",
            cellClassName: "flex justify-center items-center",
            render: (row) => <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block ${getGRNStatusColor(row.status)}`}>{row.status}</span>
        },
        {
            id: 'actions',
            header: 'ACTION',
            accessor: 'actions',
            minWidth: '120px',
            headerClassName: "text-center flex justify-center",
            render: (row) => (
                <div className='flex justify-center items-center h-full'>
                    <button onClick={(e) => {
                        e.stopPropagation();
                        navigate('/dashboard/grn-details', { state: { grnData: row, store_id: id, activeTab: 'GRN', storeName: storeData?.cs_name || 'Store Details' } });
                    }} className="text-dark border border-bordrColor px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors text-sm cursor-pointer">
                        View Details
                    </button>
                </div>
            )
        }
    ];

    // --- Purchase Orders (Store → Purchase Orders) : view-only, Supplier column removed, no Create PO / Status change for Super Admin ---
    const getPOStatusStyle = (status) => {
        switch ((status || '').toLowerCase()) {
            case 'delivered': return 'bg-[#DCFCE7] text-[#008236] border border-[#B9F8CF]';
            case 'shipped': return 'bg-[#F3E8FF] text-[#8200DB] border border-[#E9D5FF]';
            case 'confirmed': return 'bg-[#DBEAFE] text-[#1447E6] border border-[#BFDBFE]';
            case 'pending': return 'bg-[#FEF9C3] text-[#854D0E] border border-[#FDE68A]';
            case 'draft': return 'bg-[#F3F4F6] text-[#374151] border border-gray-200';
            case 'block': return 'bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA]';
            default: return 'bg-gray-100 text-gray-600 border border-gray-200';
        }
    };
    const getPOStatusText = (status) => {
        if (!status) return '-';
        if (status.toLowerCase() === 'in_transit') return 'Shipped';
        return status.charAt(0).toUpperCase() + status.slice(1);
    };
    const formatPODate = (dateString) => {
        const d = new Date(dateString);
        return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    };
    const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(amount);

    const poMockData = React.useMemo(() => [
        { id: 1, poNumber: 'SO-2024-001', items: 'Mixed Vegetables, Fruits, Dairy Products', itemsCount: 4, totalAmount: 17450, status: 'delivered', createdDate: '2024-03-01', expectedDelivery: '2024-03-05', itemsList: [{ name: 'Potatoes', quantity: 50, unit: 'kg', price: 30 }, { name: 'Tomatoes', quantity: 30, unit: 'kg', price: 40 }, { name: 'Onions', quantity: 40, unit: 'kg', price: 35 }, { name: 'Milk', quantity: 20, unit: 'ltr', price: 60 }], supplier: 'Amul Distributors' },
        { id: 2, poNumber: 'SO-2024-002', items: 'Vegetables, Fruits, Herbs', itemsCount: 3, totalAmount: 6440, status: 'shipped', createdDate: '2024-03-02', expectedDelivery: '2024-03-06', itemsList: [{ name: 'Vegetables', quantity: 30, unit: 'kg', price: 40 }, { name: 'Fruits', quantity: 20, unit: 'kg', price: 50 }], supplier: 'Fresh Farms Pvt Ltd' },
        { id: 3, poNumber: 'SO-2024-003', items: 'Snacks, Beverages', itemsCount: 2, totalAmount: 6440, status: 'confirmed', createdDate: '2024-03-03', expectedDelivery: '2024-03-07', itemsList: [{ name: 'Snacks', quantity: 20, unit: 'packet', price: 30 }], supplier: 'FMCG Wholesale' },
        { id: 4, poNumber: 'SO-2024-004', items: 'Detergents, Cleaners', itemsCount: 2, totalAmount: 6440, status: 'pending', createdDate: '2024-03-04', expectedDelivery: '2024-03-08', itemsList: [{ name: 'Detergents', quantity: 10, unit: 'ltr', price: 40 }], supplier: 'CleanHome Supplies' },
        { id: 5, poNumber: 'SO-2024-005', items: 'Yogurt, Cream', itemsCount: 2, totalAmount: 6440, status: 'draft', createdDate: '2024-03-05', expectedDelivery: '2024-03-09', itemsList: [{ name: 'Yogurt', quantity: 20, unit: 'kg', price: 30 }], supplier: 'Amul Distributors' },
        { id: 6, poNumber: 'SO-2024-015', items: 'Fresh Fruits, Vegetables, Herbs', itemsCount: 4, totalAmount: 36700, status: 'delivered', createdDate: '2024-01-08', expectedDelivery: '2024-01-15', itemsList: [{ name: 'Apples', quantity: 150, unit: 'kg', price: 160 }], supplier: 'Fresh Produce Ltd' },
        { id: 7, poNumber: 'SO-2024-014', items: 'Utensils, Cookware, Cutlery', itemsCount: 3, totalAmount: 82750, status: 'pending', createdDate: '2024-01-09', expectedDelivery: '2024-01-16', itemsList: [{ name: 'Cooking Pots', quantity: 30, unit: 'pcs', price: 1200 }], supplier: 'Kitchen Equipment Co' },
        { id: 8, poNumber: 'SO-2024-006', items: 'Ice Cream, Milk', itemsCount: 2, totalAmount: 6440, status: 'pending', createdDate: '2024-03-06', expectedDelivery: '2024-03-10', itemsList: [{ name: 'Ice Cream', quantity: 20, unit: 'ltr', price: 50 }], supplier: 'Amul Distributors' },
        { id: 9, poNumber: 'SO-2024-007', items: 'Cheese, Butter', itemsCount: 2, totalAmount: 6440, status: 'confirmed', createdDate: '2024-03-07', expectedDelivery: '2024-03-11', itemsList: [{ name: 'Cheese', quantity: 20, unit: 'kg', price: 30 }], supplier: 'Amul Distributors' },
        { id: 10, poNumber: 'SO-2024-010', items: 'Milk, Cheese, Butter', itemsCount: 3, totalAmount: 12800, status: 'shipped', createdDate: '2024-03-02', expectedDelivery: '2024-03-06', itemsList: [{ name: 'Milk', quantity: 30, unit: 'ltr', price: 40 }], supplier: 'Amul Distributors' },
        { id: 11, poNumber: 'SO-2024-011', items: 'Snacks, Beverages, Biscuits', itemsCount: 3, totalAmount: 9620, status: 'confirmed', createdDate: '2024-03-03', expectedDelivery: '2024-03-07', itemsList: [{ name: 'Snacks', quantity: 10, unit: 'packet', price: 20 }], supplier: 'FMCG Wholesale' },
        { id: 12, poNumber: 'SO-2024-012', items: 'Detergents', itemsCount: 1, totalAmount: 3250, status: 'pending', createdDate: '2024-03-04', expectedDelivery: '2024-03-08', itemsList: [{ name: 'Detergents', quantity: 5, unit: 'ltr', price: 20 }], supplier: 'CleanHome Supplies' },
    ], []);

    const poStatusFilters = ['All Status', 'pending', 'shipped', 'confirmed', 'delivered', 'draft'];

    const poFilterOptions = React.useMemo(() => [
        { value: 'All Status', label: 'All Status', count: poMockData.length, icon: <FileIcon width={16} height={16} stroke={'#6B7280'} /> },
        { value: 'pending', label: 'Pending', count: poMockData.filter(p => p.status.toLowerCase() === 'pending').length, icon: <Clock width={16} height={16} stroke={'#CA8A04'} /> },
        { value: 'shipped', label: 'Shipped', count: poMockData.filter(p => p.status.toLowerCase() === 'shipped').length, icon: <TruckIcon width={16} height={16} stroke={'#9333EA'} /> },
        { value: 'confirmed', label: 'Confirmed', count: poMockData.filter(p => p.status.toLowerCase() === 'confirmed').length, icon: <CheckCircleIcon width={16} height={16} stroke={'#2563EB'} /> },
        { value: 'delivered', label: 'Delivered', count: poMockData.filter(p => p.status.toLowerCase() === 'delivered').length, icon: <DeliveredIcon width={16} height={16} stroke={'#16A34A'} /> },
        { value: 'draft', label: 'Draft', count: poMockData.filter(p => p.status.toLowerCase() === 'draft').length, icon: <FileIcon width={16} height={16} stroke={'#6B7280'} /> },
    ], [poMockData]);

    const filteredPOData = React.useMemo(() => {
        return poMockData.filter(item => {
            const matchesSearch = poSearchTerm === '' || item.poNumber.toLowerCase().includes(poSearchTerm.toLowerCase());
            const matchesStatus = poStatusFilter === 'All Status' || poStatusFilter === 'all' || item.status.toLowerCase() === poStatusFilter.toLowerCase();
            return matchesSearch && matchesStatus;
        });
    }, [poMockData, poSearchTerm, poStatusFilter]);

    const poColumns = [
        {
            id: 'poNumber',
            header: 'SO NUMBER',
            accessor: 'poNumber',
            minWidth: '160px',
            render: (row) => (
                <div className='flex flex-col ml-2'>
                    <p className='font-medium text-sm text-dark'>{row.poNumber}</p>
                    <p className='text-xs text-[#6A7282]'>ID: {row.id}</p>
                </div>
            )
        },
        {
            id: 'items',
            header: 'ITEMS',
            accessor: 'itemsCount',
            minWidth: '100px',
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className='flex justify-center'>
                    <span className='border border-bordrColor rounded-xl px-3 py-1 text-xs font-medium'>{row.itemsCount} items</span>
                </div>
            )
        },
        {
            id: 'totalAmount',
            header: 'AMOUNT',
            accessor: 'totalAmount',
            minWidth: '120px',
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className='flex justify-center'>
                    <span className='font-medium text-sm'>{formatCurrency(row.totalAmount)}</span>
                </div>
            )
        },
        {
            id: 'createdDate',
            header: 'CREATED',
            accessor: 'createdDate',
            minWidth: '110px',
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className='flex justify-center'><span className='text-sm text-[#7E6F67]'>{formatPODate(row.createdDate)}</span></div>
            )
        },
        {
            id: 'expectedDelivery',
            header: 'EXPECTED',
            accessor: 'expectedDelivery',
            minWidth: '120px',
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className='flex justify-center'><span className='text-sm text-dark'>{formatPODate(row.expectedDelivery)}</span></div>
            )
        },
        {
            id: 'status',
            header: 'STATUS',
            accessor: 'status',
            minWidth: '120px',
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className='flex justify-center'>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPOStatusStyle(row.status)}`}>{getPOStatusText(row.status)}</span>
                </div>
            )
        },
        {
            id: 'action',
            header: 'ACTION',
            accessor: 'action',
            minWidth: '120px',
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className='flex justify-center'>
                    <button onClick={(e) => { e.stopPropagation(); setSelectedPO(row); }} className="text-dark border border-bordrColor px-3 py-1.5 rounded-lg hover:bg-gray-50 text-sm cursor-pointer">View Details</button>
                </div>
            )
        }
    ];

    // --- Picklist (Store → Picklist) : Store Name column omitted ---
    const picklistMockData = React.useMemo(() => [
        {
            id: 1,
            picklist: 'PL-2024-001',
            order: 'ORD-2024-1234',
            customer: { name: 'Rahul Sharma', phone: '+91 98765 43210' },
            items: { picked: 3, total: 3 },
            assignedTo: 'Picker 1',
            priority: 'HIGH',
            status: 'Packing',
            action: 'Pick',
            products: [
                { name: 'Organic Hass Avocado (500g)', sku: 'SKU-AVO-001', qty: '1 Pcs', status: 'Picked' },
                { name: 'Almond Milk Unsweetened (1L)', sku: 'SKU-ALM-102', qty: '1 L', status: 'Picked' },
                { name: 'Greek Yogurt & Dips (250g)', sku: 'SKU-YOG-025', qty: '1 Pack', status: 'Picked' }
            ]
        },
        {
            id: 2,
            picklist: 'PL-2024-002',
            order: 'ORD-2024-1235',
            customer: { name: 'Priya Patel', phone: '+91 98765 43211' },
            items: { picked: 0, total: 2 },
            assignedTo: null,
            priority: 'EXPRESS',
            status: 'Pending',
            action: null,
            products: [
                { name: 'Exotic Cold-Pressed Orange Juice (500ml)', sku: 'SKU-BEV-502', qty: '1 Bottle', status: 'Pending' },
                { name: 'Whole Wheat Bread (400g)', sku: 'SKU-BRD-402', qty: '1 Pack', status: 'Pending' }
            ]
        },
        {
            id: 3,
            picklist: 'PL-2024-003',
            order: 'ORD-2024-1236',
            customer: { name: 'Amit Kumar', phone: '+91 98765 43210' },
            items: { picked: 2, total: 2 },
            assignedTo: 'Picker 2',
            priority: 'NORMAL',
            status: 'Packed',
            action: 'Dispatch',
            products: [
                { name: 'Gluten-Free Oats (1kg)', sku: 'SKU-OAT-301', qty: '1 Pack', status: 'Picked' },
                { name: 'Sparkling Mineral Water (750ml)', sku: 'SKU-WAT-882', qty: '1 Bottle', status: 'Picked' }
            ]
        },
        {
            id: 4,
            picklist: 'PL-2024-004',
            order: 'ORD-2024-1237',
            customer: { name: 'Sneha Reddy', phone: '+91 98765 43212' },
            items: { picked: 1, total: 1 },
            assignedTo: 'Picker 2',
            priority: 'NORMAL',
            status: 'Packing',
            action: 'Pick',
            products: [
                { name: 'Cheddar Cheese Block (200g)', sku: 'SKU-CHS-204', qty: '1 Pack', status: 'Picked' }
            ]
        },
        {
            id: 5,
            picklist: 'PL-2024-005',
            order: 'ORD-2024-1238',
            customer: { name: 'Vikram Singh', phone: '+91 98765 43217' },
            items: { picked: 0, total: 2 },
            assignedTo: null,
            priority: 'EXPRESS',
            status: 'Pending',
            action: null,
            products: [
                { name: 'Fresh Organic Bananas (1 Dozen)', sku: 'SKU-BAN-105', qty: '1 Dozen', status: 'Pending' },
                { name: 'Fresh Farm Eggs (12 Pcs)', sku: 'SKU-EGG-112', qty: '1 Pack', status: 'Pending' }
            ]
        },
        {
            id: 6,
            picklist: 'PL-2024-006',
            order: 'ORD-2024-1239',
            customer: { name: 'Kavya Nair', phone: '+91 98765 43219' },
            items: { picked: 1, total: 1 },
            assignedTo: 'Picker 3',
            priority: 'HIGH',
            status: 'Packed',
            action: 'Dispatch',
            products: [
                { name: 'Basmati Rice Premium (5kg)', sku: 'SKU-RIC-505', qty: '1 Bag', status: 'Picked' }
            ]
        },
        {
            id: 7,
            picklist: 'PL-2024-008',
            order: 'ORD-2024-1240',
            customer: { name: 'Arjun Das', phone: '+91 98765 43215' },
            items: { picked: 3, total: 3 },
            assignedTo: 'Picker 1',
            priority: 'NORMAL',
            status: 'Dispatched',
            action: null,
            products: [
                { name: 'Virgin Coconut Oil (500ml)', sku: 'SKU-OIL-500', qty: '2 Bottles', status: 'Picked' },
                { name: 'Organic Raw Honey (250g)', sku: 'SKU-HNY-250', qty: '1 Jar', status: 'Picked' }
            ]
        }
    ], []);

    const picklistFilterCounts = React.useMemo(() => {
        return {
            all: picklistMockData.length,
            pending: picklistMockData.filter(item => item.status === 'Pending').length,
            packing: picklistMockData.filter(item => item.status === 'Packing').length,
            packed: picklistMockData.filter(item => item.status === 'Packed').length,
            dispatched: picklistMockData.filter(item => item.status === 'Dispatched').length,
            high: picklistMockData.filter(item => item.priority === 'HIGH').length,
            express: picklistMockData.filter(item => item.priority === 'EXPRESS').length,
            normal: picklistMockData.filter(item => item.priority === 'NORMAL').length
        };
    }, [picklistMockData]);

    const picklistFilterOptions = React.useMemo(() => [
        { value: 'all', label: 'All Status', count: picklistFilterCounts.all },
        { value: 'pending', label: 'Pending', count: picklistFilterCounts.pending },
        { value: 'packing', label: 'Packing', count: picklistFilterCounts.packing },
        { value: 'packed', label: 'Packed', count: picklistFilterCounts.packed },
        { value: 'dispatched', label: 'Dispatched', count: picklistFilterCounts.dispatched },
        { value: 'high', label: 'High Priority', count: picklistFilterCounts.high },
        { value: 'express', label: 'Express', count: picklistFilterCounts.express },
        { value: 'normal', label: 'Normal', count: picklistFilterCounts.normal }
    ], [picklistFilterCounts]);

    const filteredPicklistData = React.useMemo(() => {
        return picklistMockData.filter(item => {
            const matchesSearch = picklistSearchTerm === '' ||
                item.picklist.toLowerCase().includes(picklistSearchTerm.toLowerCase()) ||
                item.order.toLowerCase().includes(picklistSearchTerm.toLowerCase()) ||
                item.customer.name.toLowerCase().includes(picklistSearchTerm.toLowerCase()) ||
                item.customer.phone.includes(picklistSearchTerm);

            let matchesFilter = true;
            if (picklistStatusFilter && picklistStatusFilter !== 'all' && picklistStatusFilter !== 'All Status') {
                const val = picklistStatusFilter.toLowerCase();
                switch (val) {
                    case 'pending':
                        matchesFilter = item.status.toLowerCase() === 'pending';
                        break;
                    case 'packing':
                        matchesFilter = item.status.toLowerCase() === 'packing';
                        break;
                    case 'packed':
                        matchesFilter = item.status.toLowerCase() === 'packed';
                        break;
                    case 'dispatched':
                        matchesFilter = item.status.toLowerCase() === 'dispatched';
                        break;
                    case 'high':
                        matchesFilter = item.priority.toLowerCase() === 'high';
                        break;
                    case 'express':
                        matchesFilter = item.priority.toLowerCase() === 'express';
                        break;
                    case 'normal':
                        matchesFilter = item.priority.toLowerCase() === 'normal';
                        break;
                    default:
                        matchesFilter = item.status.toLowerCase() === val;
                }
            }
            return matchesSearch && matchesFilter;
        });
    }, [picklistMockData, picklistSearchTerm, picklistStatusFilter]);

    const picklistColumns = [
        {
            id: 'picklist',
            header: 'PICKLIST',
            accessor: 'picklist',
            minWidth: '180px',
            render: (row) => (
                <div className='flex items-center gap-2.5 px-2'>
                    <div className='w-9 h-9 bg-[#d8e7fb] flex justify-center items-center rounded-xl flex-shrink-0'>
                        <ClipBoardIcon width={18} height={18} />
                    </div>
                    <span className="text-sm font-medium text-dark">{row.picklist}</span>
                </div>
            )
        },
        {
            id: 'order',
            header: 'ORDER',
            accessor: 'order',
            minWidth: '140px',
            render: (row) => (
                <span className="text-sm text-[#4A5565] font-medium">{row.order}</span>
            )
        },
        {
            id: 'customer',
            header: 'CUSTOMER',
            accessor: 'customer',
            minWidth: '180px',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-dark">{row.customer.name}</span>
                    <div className="flex items-center gap-1 text-xs text-[#5F6A7A]">
                        <PhoneIcon width={12} height={12} stroke={'#5F6A7A'} />
                        {row.customer.phone}
                    </div>
                </div>
            )
        },
        {
            id: 'items',
            header: 'ITEMS',
            accessor: 'items',
            minWidth: '110px',
            render: (row) => (
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${row.items.picked === row.items.total ? 'bg-green-100 text-[#00A63E]' : 'bg-amber-100 text-[#F97316]'}`}>
                    {row.items.picked}/{row.items.total} items
                </span>
            )
        },
        {
            id: 'assignedTo',
            header: 'ASSIGNED TO',
            accessor: 'assignedTo',
            minWidth: '130px',
            render: (row) => (
                row.assignedTo ? (
                    <span className="text-sm text-dark font-medium">{row.assignedTo}</span>
                ) : (
                    <span className="text-xs text-gray-400 italic">Unassigned</span>
                )
            )
        },
        {
            id: 'status',
            header: 'STATUS',
            accessor: 'status',
            minWidth: '120px',
            render: (row) => {
                const statusColors = {
                    'Pending': 'text-[#008236] bg-[#F5FCDC]',
                    'Packing': 'text-[#1447E6] bg-[#DBEAFE]',
                    'Packed': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Dispatched': 'text-[#00A63E] bg-[#E3FFF3]'
                };
                return (
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${statusColors[row.status] || 'bg-gray-100 text-gray-700'}`}>
                        {row.status}
                    </span>
                );
            }
        },
        {
            id: 'action',
            header: 'ACTION',
            accessor: 'action',
            minWidth: '130px',
            render: (row) => (
                <div className="flex items-center gap-2 whitespace-nowrap">
                    <button 
                        onClick={(e) => { 
                            e.stopPropagation(); 
                            navigate('/dashboard/picklist-details', {
                                state: {
                                    picklist: {
                                        ...row,
                                        store: storeData?.cs_name || row.store || 'Store',
                                        storeCode: storeData?.cs_code || row.storeCode || '',
                                        storePhone: storeData?.phone || row.storePhone || '',
                                        storeAddress: storeData?.address || row.storeAddress || ''
                                    },
                                    from: location.pathname + location.search
                                }
                            });
                        }} 
                        className="text-xs text-[#00A63E] bg-[#E3FFF3] border border-[#00A63E]/20 flex items-center gap-1.5 font-medium px-2.5 py-1.5 rounded-lg hover:bg-[#00A63E] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        title="View Picklist Details"
                    >
                        <EyeIcon width={13} height={13} />
                        View Details
                    </button>
                </div>
            )
        }
    ];

    const storeProductRequests = React.useMemo(() => {
        if (!storeData) return productRequestsList;
        const storeCode = (storeData.cs_code || storeData.cs__cs_code || '').toLowerCase();
        const storeName = (storeData.cs_name || storeData.cs__cs_name || '').toLowerCase();

        const specific = productRequestsList.filter(r => 
            (r.storeCode && r.storeCode.toLowerCase() === storeCode) ||
            (r.requestedBy && r.requestedBy.toLowerCase() === storeName)
        );
        return specific.length > 0 ? specific : productRequestsList;
    }, [productRequestsList, storeData]);

    const filteredProductRequests = React.useMemo(() => {
        return storeProductRequests.filter(item => {
            if (productRequestsSearchTerm.trim()) {
                const term = productRequestsSearchTerm.toLowerCase();
                const matches =
                    item.id?.toLowerCase().includes(term) ||
                    item.name?.toLowerCase().includes(term) ||
                    item.category?.toLowerCase().includes(term) ||
                    item.subcategory?.toLowerCase().includes(term) ||
                    item.variation?.toLowerCase().includes(term) ||
                    item.unit?.toLowerCase().includes(term) ||
                    item.productTag?.toLowerCase().includes(term) ||
                    item.supplierName?.toLowerCase().includes(term) ||
                    item.requestedBy?.toLowerCase().includes(term);
                if (!matches) return false;
            }
            if (productRequestsStatusFilter !== 'All Status' && item.status !== productRequestsStatusFilter) {
                return false;
            }
            if (productRequestsTypeFilter !== 'All Types' && item.type !== productRequestsTypeFilter) {
                return false;
            }
            return true;
        });
    }, [storeProductRequests, productRequestsSearchTerm, productRequestsStatusFilter, productRequestsTypeFilter]);

    const clearProductRequestsFilters = () => {
        setProductRequestsSearchTerm('');
        setProductRequestsStatusFilter('All Status');
        setProductRequestsTypeFilter('All Types');
    };

    const productRequestsColumns = [
        {
            id: 'id',
            header: 'REQUEST ID',
            accessor: 'id',
            minWidth: '130px',
            render: (row) => (
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate('/dashboard/product-requests-details', {
                            state: { request: row, id: row.id, fallbackPath: '/dashboard/store-details', store_id: id }
                        });
                    }}
                    className="font-inter text-sm font-medium text-dark hover:text-[#008236] hover:underline cursor-pointer text-left"
                    title="View Request Details"
                >
                    {row.id}
                </button>
            )
        },
        {
            id: 'name',
            header: 'PRODUCT / ITEM NAME',
            accessor: 'name',
            minWidth: '220px',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="font-inter font-normal text-sm text-dark">{row.name}</span>
                    <span className="text-xs text-[#7E6F67]">{row.supplierName || 'Supplier Request'}</span>
                </div>
            )
        },
        {
            id: 'type',
            header: 'TYPE',
            accessor: 'type',
            minWidth: '110px',
            render: (row) => (
                <span className="px-2.5 py-1 text-xs font-medium rounded-lg bg-gray-100 text-gray-700">
                    {row.type || 'Product'}
                </span>
            )
        },
        {
            id: 'category',
            header: 'CATEGORY',
            accessor: 'category',
            minWidth: '140px',
            render: (row) => (
                <span className="font-inter text-sm text-[#4A5565]">{row.category}</span>
            )
        },
        {
            id: 'subcategory',
            header: 'SUBCATEGORY',
            accessor: 'subcategory',
            minWidth: '140px',
            render: (row) => (
                <span className="font-inter text-sm text-[#4A5565]">{row.subcategory || '-'}</span>
            )
        },
        {
            id: 'date',
            header: 'DATE',
            accessor: 'date',
            minWidth: '120px',
            render: (row) => (
                <span className="font-inter text-sm text-[#4A5565]">{row.date}</span>
            )
        },
        {
            id: 'suggestedPrice',
            header: 'SUGGESTED PRICE',
            accessor: 'suggestedPrice',
            minWidth: '130px',
            render: (row) => (
                <span className="font-inter text-sm font-medium text-dark">{row.suggestedPrice || '-'}</span>
            )
        },
        {
            id: 'status',
            header: 'STATUS',
            accessor: 'status',
            minWidth: '130px',
            render: (row) => {
                if (row.status === 'APPROVED') {
                    return (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-normal rounded-full bg-[#DCFCE7] text-[#008236]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#008236]" />
                            Approved
                        </span>
                    );
                }
                if (row.status === 'REJECTED') {
                    return (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-normal rounded-full bg-[#FEE2E2] text-[#E7000B]">
                            <XCircle className="w-3.5 h-3.5 text-[#E7000B]" />
                            Rejected
                        </span>
                    );
                }
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-normal rounded-full bg-[#FEF3C7] text-[#D97706]">
                        <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                        Pending
                    </span>
                );
            }
        },
        {
            id: 'actions',
            header: 'ACTIONS',
            minWidth: '90px',
            render: (row) => (
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate('/dashboard/product-requests-details', {
                            state: { request: row, id: row.id, fallbackPath: '/dashboard/store-details', store_id: id }
                        });
                    }}
                    className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer text-gray-600 hover:text-dark flex items-center justify-center"
                    title="View Request Details"
                >
                    <ViewIcon width={20} height={20} />
                </button>
            )
        }
    ];

    // Stock Orders data tailored for current store
    const storeStockOrdersData = React.useMemo(() => {
        const storeCode = storeData?.cs_code || '';
        const storeName = storeData?.cs_name || 'Store';
        let savedOrders = [];
        try {
            const saved = localStorage.getItem('central_hub_store_stock_orders');
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) {
                    savedOrders = parsed.filter(o =>
                        (o.storeCode && o.storeCode === storeCode) ||
                        (o.storeName && o.storeName.toLowerCase().includes(storeName.toLowerCase()))
                    );
                }
            }
        } catch (e) {}

        const sampleOrderItems = [
            { product: 'Fresh Carrots 500g', sku: 'VEG-CAR-001', qty: 2, location: 'A-02-01', status: 'Pending' },
            { product: 'Capsicum (Green)', sku: 'VEG-CAP-001', qty: 1, location: 'A-02-03', status: 'Pending' },
            { product: 'Cucumber 500g', sku: 'VEG-CUC-001', qty: 2, location: 'A-03-01', status: 'Pending' },
            { product: 'Amul Paneer 200g', sku: 'DAI-PNR-001', qty: 2, location: 'C-04-02', status: 'Pending' }
        ];

        const defaultStoreOrders = [
            {
                id: 'REQ-SO-2026-001',
                requestId: 'REQ-SO-2026-001',
                orderId: 'SSO-2026-001',
                storeName: storeName,
                storeCode: storeCode,
                date: '14 Oct 2026',
                itemsCount: 4,
                totalQty: 7,
                status: 'Pending',
                itemsList: sampleOrderItems
            },
            {
                id: 'REQ-SO-2026-002',
                requestId: 'REQ-SO-2026-002',
                orderId: 'SSO-2026-002',
                storeName: storeName,
                storeCode: storeCode,
                date: '12 Oct 2026',
                itemsCount: 4,
                totalQty: 7,
                status: 'Processing',
                itemsList: sampleOrderItems
            },
            {
                id: 'REQ-SO-2026-003',
                requestId: 'REQ-SO-2026-003',
                orderId: 'SSO-2026-003',
                storeName: storeName,
                storeCode: storeCode,
                date: '10 Oct 2026',
                itemsCount: 4,
                totalQty: 7,
                status: 'Ready for Dispatch',
                itemsList: sampleOrderItems
            },
            {
                id: 'REQ-SO-2026-004',
                requestId: 'REQ-SO-2026-004',
                orderId: 'SSO-2026-004',
                storeName: storeName,
                storeCode: storeCode,
                date: '08 Oct 2026',
                itemsCount: 4,
                totalQty: 7,
                status: 'Dispatched',
                itemsList: sampleOrderItems
            },
            {
                id: 'REQ-SO-2026-005',
                requestId: 'REQ-SO-2026-005',
                orderId: 'SSO-2026-005',
                storeName: storeName,
                storeCode: storeCode,
                date: '05 Oct 2026',
                itemsCount: 4,
                totalQty: 7,
                status: 'Delivered',
                itemsList: sampleOrderItems
            }
        ];

        return savedOrders.length > 0 ? savedOrders : defaultStoreOrders;
    }, [storeData]);

    const filteredStockOrders = React.useMemo(() => {
        const term = (stockOrderSearchTerm || '').toLowerCase().trim();
        const status = stockOrderStatusFilter;
        return storeStockOrdersData.filter(item => {
            const matchesSearch = !term ||
                (item.requestId && item.requestId.toLowerCase().includes(term)) ||
                (item.orderId && item.orderId.toLowerCase().includes(term)) ||
                (item.date && item.date.toLowerCase().includes(term)) ||
                (item.itemsList && item.itemsList.some(p => p.product && p.product.toLowerCase().includes(term)));
            const matchesStatus = status === 'All Status' || item.status?.toLowerCase() === status.toLowerCase();
            return matchesSearch && matchesStatus;
        });
    }, [storeStockOrdersData, stockOrderSearchTerm, stockOrderStatusFilter]);

    const stockOrderColumns = [
        {
            id: 'requestId',
            header: 'REQUEST ID',
            accessor: 'requestId',
            minWidth: '150px',
            render: (row) => (
                <span className="font-semibold text-dark text-sm">{row.requestId || row.orderId || row.id}</span>
            )
        },
        {
            id: 'numberOfItems',
            header: 'NUMBER OF ITEMS',
            accessor: 'itemsCount',
            minWidth: '160px',
            render: (row) => (
                <span className="text-sm text-[#434241]">
                    {row.itemsCount || (row.itemsList ? row.itemsList.length : 0)} Items
                </span>
            )
        },
        {
            id: 'status',
            header: 'STATUS',
            accessor: 'status',
            minWidth: '140px',
            render: (row) => {
                const st = (row.status || 'Pending').toLowerCase();
                let colorCls = 'bg-[#FEF3C7] text-[#D97706]';
                if (st === 'processing') colorCls = 'bg-[#DBEAFE] text-[#1447E6]';
                else if (st === 'ready for dispatch' || st === 'ready') colorCls = 'bg-[#F3E8FF] text-[#7E22CE]';
                else if (st === 'dispatched') colorCls = 'bg-[#E0E7FF] text-[#4338CA]';
                else if (st === 'delivered' || st === 'completed' || st === 'approved') colorCls = 'bg-[#DCFCE7] text-[#008236]';
                return (
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold inline-block ${colorCls}`}>
                        {row.status}
                    </span>
                );
            }
        },
        {
            id: 'date',
            header: 'DATE',
            accessor: 'date',
            minWidth: '140px',
            render: (row) => (
                <span className="text-sm text-[#434241]">{row.date || row.orderDate}</span>
            )
        },
        {
            id: 'action',
            header: 'ACTION',
            accessor: 'action',
            headerClassName: 'text-center flex justify-center',
            minWidth: '100px',
            render: (row) => (
                <div className="flex justify-center items-center h-full">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedStockOrder(row);
                        }}
                        className="border border-bordrColor px-3.5 py-1.5 rounded-lg hover:bg-gray-50 transition-colors text-sm text-dark font-medium flex items-center gap-1.5 cursor-pointer shadow-xs"
                        title="View Products Requested"
                    >
                        <EyeIcon />
                        <span>View</span>
                    </button>
                </div>
            )
        }
    ];

    const kpiCards = React.useMemo(() => {
        switch (selectedTab) {
            case 'Details': {
                return [
                    { title: 'Orders Today', value: storeData?.order_count ?? '0', icon: <CubeIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Revenue', value: storeData?.revenue ? `₹${Number(storeData.revenue).toLocaleString()}` : '₹0', icon: <GrowIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Avg Rating', value: storeData?.rating ?? 'n/a', icon: <StarIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Delivery Partners', value: storeData?.delivery_partners ?? deliveryPartnersData.length, icon: <CycleIcon width={16} height={16} stroke={'#7E6F67'} /> },
                ];
            }
            case 'Stock Order': {
                if (!isCentralHubAdmin) return [];
                const total = storeStockOrdersData.length;
                const pending = storeStockOrdersData.filter(o => o.status === 'Pending').length;
                const processing = storeStockOrdersData.filter(o => o.status === 'Processing' || o.status === 'Ready for Dispatch').length;
                const completed = storeStockOrdersData.filter(o => o.status === 'Dispatched' || o.status === 'Delivered').length;
                return [
                    { title: 'Total Stock Orders', value: total, colorClass: 'text-dark', icon: <CubeIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Pending Requests', value: pending, colorClass: 'text-[#D97706]', icon: <ClockIcon width={16} height={16} stroke={'#D97706'} /> },
                    { title: 'In Processing', value: processing, colorClass: 'text-[#155DFC]', icon: <TruckIcon width={16} height={16} stroke={'#155DFC'} /> },
                    { title: 'Dispatched / Delivered', value: completed, colorClass: 'text-[#00A63E]', icon: <CheckCircleIcon width={16} height={16} stroke={'#00A63E'} /> },
                ];
            }
            case 'Picklist':
            case 'Picklist & Packing Station': {
                const total = picklistMockData.length;
                const pending = picklistMockData.filter(p => p.status === 'Pending').length;
                const packing = picklistMockData.filter(p => p.status === 'Packing').length;
                const packed = picklistMockData.filter(p => p.status === 'Packed').length;
                const dispatched = picklistMockData.filter(p => p.status === 'Dispatched').length;
                return [
                    { title: 'Total Picklists', value: total, icon: <ClipBoardIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Pending', value: pending, icon: <ClockIcon width={16} height={16} stroke={'#CA8A04'} /> },
                    { title: 'Packing', value: packing, icon: <CubeIcon width={16} height={16} stroke={'#155DFC'} /> },
                    { title: 'Packed / Dispatched', value: packed + dispatched, icon: <CheckCircleIcon width={16} height={16} stroke={'#008236'} /> },
                ];
            }
            case 'Delivery Partners': {
                const total = deliveryPartnersData.length;
                const active = deliveryPartnersData.filter(p => p.status === 'Active').length;
                const online = deliveryPartnersData.filter(p => p.availability === 'Online').length;
                const avgRating = (deliveryPartnersData.reduce((s, p) => s + p.rating, 0) / total).toFixed(1);
                return [
                    { title: 'Total Partners', value: total, icon: <CustomersIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Active', value: active, icon: <CycleIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Online', value: online, icon: <ClockIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Avg Rating', value: `${avgRating} ★`, icon: <StarIcon width={16} height={16} stroke={'#7E6F67'} /> },
                ];
            }
            case 'Inventory': {
                const total = inventoryData.length;
                const inStock = inventoryData.filter(i => i.status === 'In Stock').length;
                const lowStock = inventoryData.filter(i => i.status === 'Low Stock').length;
                const outStock = inventoryData.filter(i => i.status === 'Out of Stock').length;
                return [
                    { title: 'Total Products', value: total, colorClass: 'text-[#155DFC]', icon: <CubeIcon width={16} height={16} stroke={'#155DFC'} /> },
                    { title: 'In Stock', value: inStock, colorClass: 'text-[#00A63E]', icon: <GrowIcon width={16} height={16} stroke={'#00A63E'} /> },
                    { title: 'Low Stock', value: lowStock, colorClass: 'text-[#D97706]', icon: <ClockIcon width={16} height={16} stroke={'#D97706'} /> },
                    { title: 'Out of Stock', value: outStock, colorClass: 'text-[#E7000B]', icon: <DusterbeenIcon width={16} height={16} fill={'#E7000B'} /> },
                ];
            }
            case 'Customers': {
                const total = customersData.length;
                const active = customersData.filter(c => c.status === 'Active').length;
                const inactive = total - active;
                const totalSpent = customersData.reduce((s, c) => s + c.totalSpent, 0);
                return [
                    { title: 'Total Customers', value: total, icon: <CustomersIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Active', value: active, icon: <GrowIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Inactive', value: inactive, icon: <ClockIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Total Spent', value: `₹${totalSpent.toLocaleString()}`, icon: <GrowIcon width={16} height={16} stroke={'#7E6F67'} /> },
                ];
            }
            case 'Members': {
                const total = membersData.length;
                const active = membersData.filter(m => m.status === 'Active').length;
                const inactive = total - active;
                const managers = membersData.filter(m => m.role.includes('Manager')).length;
                return [
                    { title: 'Total Members', value: total, icon: <CustomersIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Active', value: active, icon: <CycleIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Managers', value: managers, icon: <StarIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Inactive', value: inactive, icon: <ClockIcon width={16} height={16} stroke={'#7E6F67'} /> },
                ];
            }
            case 'Payout': {
                const total = payoutsData.length;
                const completed = payoutsData.filter(p => p.status === 'Completed').length;
                const processing = payoutsData.filter(p => p.status === 'Processing').length;
                const totalAmt = payoutsData.reduce((s, p) => s + p.amount, 0);
                return [
                    { title: 'Total Payouts', value: total, icon: <CubeIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Completed', value: completed, icon: <GrowIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Processing', value: processing, icon: <ClockIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Total Amount', value: `₹${totalAmt.toLocaleString()}`, icon: <GrowIcon width={16} height={16} stroke={'#7E6F67'} /> },
                ];
            }
            case 'Revenue': {
                const totalNet = revenueData.reduce((s, r) => s + r.net, 0);
                const totalOrders = revenueData.reduce((s, r) => s + r.orders, 0);
                const totalGross = revenueData.reduce((s, r) => s + r.gross, 0);
                const totalDiscount = revenueData.reduce((s, r) => s + r.discounts, 0);
                return [
                    { title: 'Net Revenue', value: `₹${totalNet.toLocaleString()}`, icon: <GrowIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Total Orders', value: totalOrders, icon: <CubeIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Gross Revenue', value: `₹${totalGross.toLocaleString()}`, icon: <CustomersIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Discounts', value: `-₹${totalDiscount.toLocaleString()}`, icon: <StarIcon width={16} height={16} stroke={'#7E6F67'} /> },
                ];
            }
            case 'Batch & Expiry': {
                const total = batchExpiryData.length;
                const expired = batchExpiryData.filter(b => b.daysToExpiry < 0).length;
                const critical = batchExpiryData.filter(b => b.daysToExpiry >= 0 && b.daysToExpiry <= 3).length;
                const fresh = batchExpiryData.filter(b => b.daysToExpiry > 7).length;
                return [
                    { title: 'Total Batches', value: total, icon: <CubeIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Expired', value: expired, icon: <IIcon width={16} height={16} stroke={'#C10007'} /> },
                    { title: 'Critical (≤3 days)', value: critical, icon: <AlertIcon width={16} height={16} stroke={'#CA3500'} /> },
                    { title: 'Fresh', value: fresh, icon: <CheckCircleIcon width={16} height={16} stroke={'#008236'} /> },
                ];
            }
            case 'Regional Suppliers': {
                return [];
            }
            case 'GRN': {
                const total = grnMockData.length;
                const pending = grnMockData.filter(g => g.status === 'Pending').length;
                const completed = grnMockData.filter(g => g.status === 'Completed').length;
                const partial = grnMockData.filter(g => g.status === 'Partial').length;
                return [
                    { title: 'Total GRNs', value: total, icon: <FileIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Pending', value: pending, icon: <ClockIcon width={16} height={16} stroke={'#CA8A04'} /> },
                    { title: 'Completed', value: completed, icon: <CheckCircleIcon width={16} height={16} stroke={'#008236'} /> },
                    { title: 'Partial', value: partial, icon: <GRNIcon width={16} height={16} stroke={'#155DFC'} /> },
                ];
            }
            case 'Stock Orders':
            case 'Purchase Orders': {
                const total = poMockData.length;
                const pending = poMockData.filter(p => p.status.toLowerCase() === 'pending').length;
                const shipped = poMockData.filter(p => p.status.toLowerCase() === 'shipped').length;
                const confirmed = poMockData.filter(p => p.status.toLowerCase() === 'confirmed').length;
                const delivered = poMockData.filter(p => p.status.toLowerCase() === 'delivered').length;
                const totalValue = poMockData.reduce((acc, p) => acc + (p.totalAmount || 0), 0);
                return [
                    { title: 'Total Orders', value: total, colorClass: 'text-[#2563EB]', icon: <FileIcon width={18} height={18} stroke={'#2563EB'} /> },
                    { title: 'Pending', value: pending, colorClass: 'text-[#CA8A04]', icon: <ClockIcon width={18} height={18} stroke={'#CA8A04'} /> },
                    { title: 'Shipped', value: shipped, colorClass: 'text-[#9333EA]', icon: <TruckIcon width={18} height={18} stroke={'#9333EA'} /> },
                    { title: 'Confirmed', value: confirmed, colorClass: 'text-[#2563EB]', icon: <CheckCircleIcon width={18} height={18} stroke={'#2563EB'} /> },
                    { title: 'Delivered', value: delivered, colorClass: 'text-[#16A34A]', icon: <DeliveredIcon width={18} height={18} stroke={'#16A34A'} /> },
                    { title: 'Total Value', value: `₹${totalValue.toLocaleString('en-IN')}`, colorClass: 'text-[#B84F0A]', icon: <RupeeIcon width={18} height={18} stroke={'#B84F0A'} /> },
                ];
            }
            case 'Product Requests': {
                const total = storeProductRequests.length;
                const pending = storeProductRequests.filter(p => p.status === 'PENDING').length;
                const approved = storeProductRequests.filter(p => p.status === 'APPROVED').length;
                const rejected = storeProductRequests.filter(p => p.status === 'REJECTED').length;
                return [
                    { title: 'Total Requests', value: total, colorClass: 'text-dark', icon: <CubeIcon width={16} height={16} stroke={'#7E6F67'} /> },
                    { title: 'Pending Approval', value: pending, colorClass: 'text-[#D97706]', icon: <ClockIcon width={16} height={16} stroke={'#D97706'} /> },
                    { title: 'Approved', value: approved, colorClass: 'text-[#00A63E]', icon: <GrowIcon width={16} height={16} stroke={'#00A63E'} /> },
                    { title: 'Rejected', value: rejected, colorClass: 'text-[#E7000B]', icon: <DusterbeenIcon width={16} height={16} fill={'#E7000B'} /> },
                ];
            }
            default:
                return [];
        }
    }, [selectedTab, storeData, payoutsData, inventoryData, customersData, membersData, revenueData, categoriesData, subcategoriesData, deliveryPartnersData, batchExpiryData, grnMockData, poMockData, storeProductRequests, storeStockOrdersData]);

    if (loading) {
        return <Skeleton />;
    }

    return (
        <div className='flex flex-col w-full px-4 py-2 pb-30'>

            {/* Header */}
            <div>
                <div className='inline-flex w-full mb-4 flex-row justify-between items-center h-16'>
                    <div className='flex flex-row justify-center items-center gap-5'>
                        <BackButton fallbackPath="/dashboard/orders" />
                        <div>
                            <div className='flex items-center gap-3'>
                                <Title
                                    title={storeData?.cs_name || 'Store Details'}
                                    des={`${storeData?.cs_code || ''} , ${storeData?.cs_city || ''}`}
                                />
                                <div className={`px-3 py-1 rounded-full mt-2 ${getStatusColor(storeData?.cs_is_active)}`}>
                                    <p className='font-inter font-medium text-[12px]'>
                                        {storeData?.cs_is_active ? 'Active' : 'Inactive'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {!isOperationsManager && (
                        <div className='flex items-center gap-4'>
                            <HeaderButton
                                title={storeData?.cs_is_active ? 'Deactivate' : 'Activate'}
                                onClick={handleStatusToggle}
                                className={'border-2 border-bordrColor rounded-lg bg-white text-dark'}
                                titleClass={'text-dark'}
                                hoverClass={'hover:bg-gray-100'}
                                icon={<SwitchIcon width={20} height={20} stroke={storeData?.cs_is_active ? '#ef4444' : '#16A34A'} />}
                            />
                            <HeaderButton
                                title={'Edit Store'}
                                onClick={handleEditClick}
                                className={'bg-green rounded-lg'}
                                icon={<EditIcon width={20} height={20} fill={'#fff'} />}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Tabs - Full width matching cards below */}
            <div className="w-full bg-[#E1E2E080] p-1 rounded-2xl overflow-x-auto hide-scrollbar">
                <div className={`flex items-center gap-1 ${isCentralHubAdmin ? 'w-full sm:max-w-xl' : 'w-full min-w-[800px] justify-between'}`}>
                    {tabs.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => handleTabChange(item.title)}
                            title={item.title}
                            className={`flex-1 px-4 py-2.5 rounded-xl text-center whitespace-nowrap transition-colors duration-200 text-[13px] cursor-pointer ${selectedTab === item.title ? 'bg-white shadow-sm text-dark font-medium' : 'text-[#7E6F67] hover:text-dark'}`}
                        >
                            {item.title}
                        </button>
                    ))}
                </div>
            </div>

            {/* KPI Cards - Dynamic per tab */}
            {selectedTab !== 'Regional Suppliers' && kpiCards.length > 0 && (
            <div className={`grid grid-cols-2 ${kpiCards.length === 6 ? 'md:grid-cols-3 lg:grid-cols-6' : 'lg:grid-cols-4'} gap-4 mt-4`}>
                {kpiCards.map((item, index) => (
                    <div
                        key={index}
                        className='flex flex-col bg-light w-full border border-bordrColor rounded-xl justify-center items-center px-3 py-3'
                    >
                        <p className={`font-inter font-bold text-xl leading-7 ${item.colorClass || 'text-dark'}`}>
                            {item.value}
                        </p>
                        <div className='flex items-center gap-1.5'>
                            {item.icon}
                            <p className='font-inter font-normal text-[13px] text-[#7E6F67] text-center'>
                                {item.title}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
            )}

            <div ref={tabContentRef}>
            {selectedTab === 'Details' && (
                <div className='flex flex-col gap-4 mt-4'>
                    {/* Store Information & Location Section */}
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
                        {/* Store Information Card */}
                        <div className='bg-light border w-full p-8 py-8 border-bordrColor rounded-2xl flex flex-col justify-between'>
                            <div>
                                <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Store Information</h1>

                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Store Name</h1>
                                <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-1">
                                    {storeData?.cs_name || 'Noida Cloud Store'}
                                </h1>

                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Store Code</h1>
                                <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-1">
                                    {storeData?.cs_code || 'ADN32SQ0X0337'}
                                </h1>

                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Admin Name</h1>
                                <div className='flex gap-2 items-center mt-1'>
                                    <CustomersIcon width={14} height={14} stroke={'#7E6F67'} />
                                    <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5">
                                        {storeData?.first_name && storeData?.last_name
                                            ? `${storeData.first_name} ${storeData.last_name}`
                                            : storeData?.first_name || storeData?.last_name || 'Tom Store Admin'}
                                        <div className={`w-2 h-2 ${storeData?.is_active ? 'bg-green-500' : 'bg-red-500'} rounded-full`}></div>
                                    </h1>
                                </div>

                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Operating Hours</h1>
                                <div className='flex gap-2 items-center mt-1'>
                                    <ClockIcon width={14} height={14} stroke={'#7E6F67'} />
                                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5">
                                        {formatOperatingHours(storeData?.time)}
                                    </h1>
                                </div>

                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Created On</h1>
                                <div className='flex gap-2 items-center mt-1'>
                                    <Calendar1Icon width={14} height={14} stroke={'#7E6F67'} />
                                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5">
                                        {formatDate(storeData?.created_at)}
                                    </h1>
                                </div>
                            </div>
                        </div>

                        {/* Contact & Location Card */}
                        <div className='bg-light border w-full p-8 py-8 border-bordrColor rounded-2xl flex flex-col justify-between'>
                            <div>
                                <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Contact & Location</h1>

                                <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Address</h1>
                                {(() => {
                                    let mapUrl = storeData?.map_link || storeData?.cs_map_link || storeData?.google_map_link || null;
                                    if (!mapUrl) {
                                        try {
                                            const storeMapLinks = JSON.parse(localStorage.getItem('store_map_links') || '{}');
                                            mapUrl = storeMapLinks[storeData?.cs_name] || storeMapLinks[storeData?.cs_code] || storeMapLinks[storeData?.email] || storeMapLinks[storeData?.id] || null;
                                        } catch {}
                                    }
                                    if (!mapUrl) {
                                        const q = [storeData?.cs_name, storeData?.cs_addr, storeData?.cs_city, storeData?.cs_pin].filter(Boolean).join(', ');
                                        mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q || 'India')}`;
                                    } else if (!/^https?:\/\//i.test(mapUrl)) {
                                        mapUrl = 'https://' + mapUrl;
                                    }
                                    return (
                                        <a
                                            href={mapUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className='flex gap-2 items-start mt-1 group cursor-pointer'
                                            title="View in Google Maps"
                                        >
                                            <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-0.5 group-hover:stroke-[#155DFC] transition-colors" />
                                            <h1 className="font-inter font-medium text-[14px] text-dark group-hover:text-[#155DFC] group-hover:underline transition-colors leading-5">
                                                {storeData?.cs_addr ?? '123 Main Road'}
                                            </h1>
                                        </a>
                                    );
                                })()}

                                <div className='grid grid-cols-3 gap-3 mt-4'>
                                    <div>
                                        <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">City</h1>
                                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-1">
                                            {storeData?.cs_city || 'Noida'}
                                        </h1>
                                    </div>
                                    <div>
                                        <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">State</h1>
                                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-1">
                                            {storeData?.cs_state || 'Uttar Pradesh'}
                                        </h1>
                                    </div>
                                    <div>
                                        <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Pincode</h1>
                                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-1">
                                            {storeData?.cs_pin || '411001'}
                                        </h1>
                                    </div>
                                </div>

                                <div className='grid grid-cols-2 gap-3 mt-4'>
                                    <div>
                                        <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Phone</h1>
                                        <div className='flex gap-2 items-center mt-1'>
                                            <PhoneIcon width={14} height={14} stroke={'#7E6F67'} />
                                            <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5">
                                                {storeData?.mobile ? `+91 ${storeData.mobile}` : '+91 9876543216'}
                                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                            </h1>
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Email</h1>
                                        <div className='flex gap-2 items-center mt-1'>
                                            <EmailIcon width={14} height={14} stroke={'#7E6F67'} />
                                            <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5 truncate" title={storeData?.cs_email}>
                                                {storeData?.cs_email || 'cs3@adinsi.com'}
                                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                            </h1>
                                        </div>
                                    </div>
                                </div>

                                <div className='grid grid-cols-3 gap-3 mt-4'>
                                    <div>
                                        <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Delivery Radius</h1>
                                        <div className='flex gap-1.5 items-center mt-1'>
                                            <LocationIcon width={14} height={14} stroke={'#7E6F67'} />
                                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5">
                                                {storeData?.cs_radius ? `${storeData?.cs_radius} km` : '25 km'}
                                            </h1>
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Latitude</h1>
                                        <div className='flex gap-1.5 items-center mt-1'>
                                            <LocationIcon width={14} height={14} stroke={'#7E6F67'} />
                                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 font-mono">
                                                {storeData?.cs_lat || storeData?.latitude || '28.6139'}
                                            </h1>
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Longitude</h1>
                                        <div className='flex gap-1.5 items-center mt-1'>
                                            <LocationIcon width={14} height={14} stroke={'#7E6F67'} />
                                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 font-mono">
                                                {storeData?.cs_lon || storeData?.cs_long || storeData?.longitude || '77.2090'}
                                            </h1>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Business Documents & Compliance Section - Hidden for Central Hub Admin */}
                    {!isCentralHubAdmin && (
                    <div className='bg-light border w-full p-8 py-8 border-bordrColor rounded-2xl mt-2'>
                        <div className='flex items-center justify-between mb-4'>
                            <div className='flex items-center gap-2'>
                                <ShieldCheck className="w-5 h-5 text-green-600" />
                                <h1 className='font-inter font-medium text-[20px] text-dark leading-6'>Business Documents</h1>
                            </div>
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4'>
                            {/* GST Document Card */}
                            <div className='bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between hover:border-green-300 transition-colors shadow-xs'>
                                <div>
                                    <div className='flex items-center justify-between mb-2'>
                                        <span className='text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider'>GST Number</span>
                                    </div>
                                    <p className='font-inter font-medium text-[15px] text-dark tracking-wide mb-3'>
                                        {storeData?.cs_gst || '27ABCDE1234F1Z5'}
                                    </p>
                                </div>
                                <div className='pt-3 border-t border-gray-100 flex items-center justify-between'>
                                    <span className='text-xs text-gray-500 flex items-center gap-1'>
                                        <FileText className="w-3.5 h-3.5 text-gray-400" />
                                        GST Certificate
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (storeData?.cs_gst_document) {
                                                window.open(storeData.cs_gst_document, '_blank');
                                            } else {
                                                toast.info('GST Certificate Document: 27ABCDE1234F1Z5_gst.pdf');
                                            }
                                        }}
                                        className='text-xs font-medium text-green-600 hover:text-green-800 hover:underline cursor-pointer'
                                    >
                                        View File
                                    </button>
                                </div>
                            </div>

                            {/* PAN Document Card */}
                            <div className='bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between hover:border-green-300 transition-colors shadow-xs'>
                                <div>
                                    <div className='flex items-center justify-between mb-2'>
                                        <span className='text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider'>PAN Number</span>
                                    </div>
                                    <p className='font-inter font-medium text-[15px] text-dark tracking-wide mb-3'>
                                        {storeData?.cs_pan || 'ABCDE1234F'}
                                    </p>
                                </div>
                                <div className='pt-3 border-t border-gray-100 flex items-center justify-between'>
                                    <span className='text-xs text-gray-500 flex items-center gap-1'>
                                        <FileText className="w-3.5 h-3.5 text-gray-400" />
                                        PAN Card
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (storeData?.cs_pan_document) {
                                                window.open(storeData.cs_pan_document, '_blank');
                                            } else {
                                                toast.info('PAN Card Document: ABCDE1234F_pan.pdf');
                                            }
                                        }}
                                        className='text-xs font-medium text-green-600 hover:text-green-800 hover:underline cursor-pointer'
                                    >
                                        View File
                                    </button>
                                </div>
                            </div>

                            {/* Aadhaar Document Card */}
                            <div className='bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between hover:border-green-300 transition-colors shadow-xs'>
                                <div>
                                    <div className='flex items-center justify-between mb-2'>
                                        <span className='text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider'>Aadhaar Number</span>
                                    </div>
                                    <p className='font-inter font-medium text-[15px] text-dark tracking-wide mb-3'>
                                        {storeData?.cs_aadhaar ? `XXXX-XXXX-${String(storeData.cs_aadhaar).slice(-4)}` : 'XXXX-XXXX-1012'}
                                    </p>
                                </div>
                                <div className='pt-3 border-t border-gray-100 flex items-center justify-between'>
                                    <span className='text-xs text-gray-500 flex items-center gap-1'>
                                        <FileText className="w-3.5 h-3.5 text-gray-400" />
                                        Aadhaar Card
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (storeData?.cs_aadhaar_document) {
                                                window.open(storeData.cs_aadhaar_document, '_blank');
                                            } else {
                                                toast.info('Aadhaar Card Document: 987654321012_aadhaar.pdf');
                                            }
                                        }}
                                        className='text-xs font-medium text-green-600 hover:text-green-800 hover:underline cursor-pointer'
                                    >
                                        View File
                                    </button>
                                </div>
                            </div>

                            {/* Company Registration Document Card */}
                            <div className='bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between hover:border-green-300 transition-colors shadow-xs'>
                                <div>
                                    <div className='flex items-center justify-between mb-2'>
                                        <span className='text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider'>Company Reg. No.</span>
                                    </div>
                                    <p className='font-inter font-medium text-[15px] text-dark tracking-wide mb-3 truncate' title={storeData?.cs_company_reg || 'U12345MH2020PTC123456'}>
                                        {storeData?.cs_company_reg || 'U12345MH2020PTC123456'}
                                    </p>
                                </div>
                                <div className='pt-3 border-t border-gray-100 flex items-center justify-between'>
                                    <span className='text-xs text-gray-500 flex items-center gap-1 truncate'>
                                        <FileText className="w-3.5 h-3.5 text-gray-400" />
                                        Registration Cert.
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (storeData?.cs_company_reg_document) {
                                                window.open(storeData.cs_company_reg_document, '_blank');
                                            } else {
                                                toast.info('Company Registration Certificate: U12345MH2020PTC123456.pdf');
                                            }
                                        }}
                                        className='text-xs font-medium text-green-600 hover:text-green-800 hover:underline cursor-pointer'
                                    >
                                        View File
                                    </button>
                                </div>
                            </div>

                            {/* FSSAI License Card */}
                            <div className='bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between hover:border-green-300 transition-colors shadow-xs'>
                                <div>
                                    <div className='flex items-center justify-between mb-2'>
                                        <span className='text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider'>
                                            FSSAI License
                                        </span>
                                        {storeData?.cs_fssai_expiry && (
                                            <span className='text-[10px] font-mono text-gray-500'>
                                                Exp: {storeData.cs_fssai_expiry}
                                            </span>
                                        )}
                                    </div>
                                    <p className='font-inter font-medium text-[15px] text-dark tracking-wide mb-1'>
                                        {storeData?.cs_fssai || '11521999000123'}
                                    </p>
                                    <span className='text-[11px] text-gray-500 block mb-3'>
                                        Expiry Date: <strong className='text-gray-800 font-medium'>{storeData?.cs_fssai_expiry || '30 Jun 2027'}</strong>
                                    </span>
                                </div>
                                <div className='pt-3 border-t border-gray-100 flex items-center justify-between'>
                                    <span className='text-xs text-gray-500 flex items-center gap-1'>
                                        <FileText className="w-3.5 h-3.5 text-gray-400" />
                                        FSSAI Certificate
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (storeData?.cs_fssai_document) {
                                                window.open(storeData.cs_fssai_document, '_blank');
                                            } else {
                                                toast.info(`FSSAI License: ${storeData?.cs_fssai || '11521999000123'}.pdf`);
                                            }
                                        }}
                                        className='text-xs font-medium text-green-600 hover:text-green-800 hover:underline cursor-pointer'
                                    >
                                        View File
                                    </button>
                                </div>
                            </div>

                            {/* Trade License Card */}
                            <div className='bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between hover:border-green-300 transition-colors shadow-xs'>
                                <div>
                                    <div className='flex items-center justify-between mb-2'>
                                        <span className='text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider'>
                                            Trade License
                                        </span>
                                        {storeData?.cs_trade_license_expiry && (
                                            <span className='text-[10px] font-mono text-gray-500'>
                                                Exp: {storeData.cs_trade_license_expiry}
                                            </span>
                                        )}
                                    </div>
                                    <p className='font-inter font-medium text-[15px] text-dark tracking-wide mb-1'>
                                        {storeData?.cs_trade_license || 'TL/BLR/2026/9821'}
                                    </p>
                                    <span className='text-[11px] text-gray-500 block mb-3'>
                                        Expiry Date: <strong className='text-gray-800 font-medium'>{storeData?.cs_trade_license_expiry || '31 Mar 2028'}</strong>
                                    </span>
                                </div>
                                <div className='pt-3 border-t border-gray-100 flex items-center justify-between'>
                                    <span className='text-xs text-gray-500 flex items-center gap-1'>
                                        <FileText className="w-3.5 h-3.5 text-gray-400" />
                                        Trade License Cert.
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (storeData?.cs_trade_license_document) {
                                                window.open(storeData.cs_trade_license_document, '_blank');
                                            } else {
                                                toast.info(`Trade License: ${storeData?.cs_trade_license || 'TL/BLR/2026/9821'}.pdf`);
                                            }
                                        }}
                                        className='text-xs font-medium text-green-600 hover:text-green-800 hover:underline cursor-pointer'
                                    >
                                        View File
                                    </button>
                                </div>
                            </div>

                            {/* Fire Safety Card */}
                            <div className='bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between hover:border-green-300 transition-colors shadow-xs'>
                                <div>
                                    <div className='flex items-center justify-between mb-2'>
                                        <span className='text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider'>
                                            Fire Safety
                                        </span>
                                        {storeData?.cs_fire_safety_expiry && (
                                            <span className='text-[10px] font-mono text-gray-500'>
                                                Exp: {storeData.cs_fire_safety_expiry}
                                            </span>
                                        )}
                                    </div>
                                    <p className='font-inter font-medium text-[15px] text-dark tracking-wide mb-1'>
                                        {storeData?.cs_fire_safety || 'FS-NOC-2026-4412'}
                                    </p>
                                    <span className='text-[11px] text-gray-500 block mb-3'>
                                        Expiry Date: <strong className='text-gray-800 font-medium'>{storeData?.cs_fire_safety_expiry || '15 Dec 2026'}</strong>
                                    </span>
                                </div>
                                <div className='pt-3 border-t border-gray-100 flex items-center justify-between'>
                                    <span className='text-xs text-gray-500 flex items-center gap-1'>
                                        <FileText className="w-3.5 h-3.5 text-gray-400" />
                                        Fire NOC Document
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (storeData?.cs_fire_safety_document) {
                                                window.open(storeData.cs_fire_safety_document, '_blank');
                                            } else {
                                                toast.info(`Fire Safety NOC: ${storeData?.cs_fire_safety || 'FS-NOC-2026-4412'}.pdf`);
                                            }
                                        }}
                                        className='text-xs font-medium text-green-600 hover:text-green-800 hover:underline cursor-pointer'
                                    >
                                        View File
                                    </button>
                                </div>
                            </div>

                            {/* Pollution Certificate Card */}
                            <div className='bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between hover:border-green-300 transition-colors shadow-xs'>
                                <div>
                                    <div className='flex items-center justify-between mb-2'>
                                        <span className='text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider'>
                                            Pollution Certificate
                                        </span>
                                        {storeData?.cs_pollution_cert_expiry && (
                                            <span className='text-[10px] font-mono text-gray-500'>
                                                Exp: {storeData.cs_pollution_cert_expiry}
                                            </span>
                                        )}
                                    </div>
                                    <p className='font-inter font-medium text-[15px] text-dark tracking-wide mb-1'>
                                        {storeData?.cs_pollution_cert || 'PCB/NOC/2026/1029'}
                                    </p>
                                    <span className='text-[11px] text-gray-500 block mb-3'>
                                        Expiry Date: <strong className='text-gray-800 font-medium'>{storeData?.cs_pollution_cert_expiry || '20 Nov 2027'}</strong>
                                    </span>
                                </div>
                                <div className='pt-3 border-t border-gray-100 flex items-center justify-between'>
                                    <span className='text-xs text-gray-500 flex items-center gap-1'>
                                        <FileText className="w-3.5 h-3.5 text-gray-400" />
                                        Pollution NOC File
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (storeData?.cs_pollution_cert_document) {
                                                window.open(storeData.cs_pollution_cert_document, '_blank');
                                            } else {
                                                toast.info(`Pollution Certificate: ${storeData?.cs_pollution_cert || 'PCB/NOC/2026/1029'}.pdf`);
                                            }
                                        }}
                                        className='text-xs font-medium text-green-600 hover:text-green-800 hover:underline cursor-pointer'
                                    >
                                        View File
                                    </button>
                                </div>
                            </div>

                            {/* Store Agreement Document Card */}
                            <div className='bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between hover:border-green-300 transition-colors shadow-xs'>
                                <div>
                                    <div className='flex items-center justify-between mb-2'>
                                        <span className='text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider'>
                                            Store Agreement
                                        </span>
                                        {storeData?.cs_agreement_expiry && (
                                            <span className='text-[10px] font-mono text-gray-500'>
                                                Exp: {storeData.cs_agreement_expiry}
                                            </span>
                                        )}
                                    </div>
                                    <p className='font-inter font-medium text-[15px] text-dark tracking-wide mb-1'>
                                        {storeData?.cs_agreement_number || 'AGR-BLR-2026-0042'}
                                    </p>
                                    <span className='text-[11px] text-gray-500 block mb-3'>
                                        Expiry Date: <strong className='text-gray-800 font-medium'>{storeData?.cs_agreement_expiry || '31 Dec 2028'}</strong>
                                    </span>
                                </div>
                                <div className='pt-3 border-t border-gray-100 flex items-center justify-between'>
                                    <span className='text-xs text-gray-500 flex items-center gap-1'>
                                        <FileText className="w-3.5 h-3.5 text-gray-400" />
                                        Agreement Document
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (storeData?.cs_agreement_document) {
                                                window.open(storeData.cs_agreement_document, '_blank');
                                            } else {
                                                toast.info(`Store Agreement Document: ${storeData?.cs_agreement_number || 'AGR-BLR-2026-0042'}_agreement.pdf`);
                                            }
                                        }}
                                        className='text-xs font-medium text-green-600 hover:text-green-800 hover:underline cursor-pointer'
                                    >
                                        View File
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    )}
                </div>
            )}

            {selectedTab === 'Delivery Partners' && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full overflow-hidden">
                        {/* Search & Filter Container Box */}
                        <div className='bg-white border border-gray-200 rounded-xl mb-4 p-3 flex flex-col lg:flex-row items-stretch lg:items-center gap-3'>
                            <div className='flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white'>
                                <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                                <input
                                    type='text'
                                    placeholder='Search by partner name, phone, or email...'
                                    className='w-full outline-none bg-transparent text-sm'
                                    value={dpSearchTerm}
                                    onChange={(e) => setDpSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                <CustomDropdown
                                        value={dpStatusFilter}
                                        onChange={(val) => setDpStatusFilter(val)}
                                        options={['All Status', 'Active', 'Inactive', 'Suspended']}
                                        triggerClassName="text-xs px-3 py-2 pr-8"
                                    />
                                    <CustomDropdown
                                        value={dpAvailabilityFilter}
                                        onChange={(val) => setDpAvailabilityFilter(val)}
                                        options={['All Availability', 'Online', 'Offline']}
                                        triggerClassName="text-xs px-3 py-2 pr-8"
                                    />
                                {(dpSearchTerm || dpStatusFilter !== 'All Status' || dpAvailabilityFilter !== 'All Availability') && (
                                    <button
                                        onClick={clearDpFilters}
                                        className="text-xs font-medium px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 cursor-pointer"
                                    >
                                        Reset
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="w-full overflow-x-auto">
                            <div className="min-w-[760px]">
                                <DemoPagedTable
                                    data={filteredDeliveryPartnersData}
                                    columns={deliveryPartnersColumns}
                                    tableId="delivery-partners"
                                    emptyMessage="No delivery partners found matching filters"
                                    onRowClick={(row) => {
                                        navigate('/dashboard/delivery-partners-details', {
                                            state: {
                                                data: row,
                                                store_id: id,
                                                activeTab: 'Delivery Partners',
                                                storeName: storeData?.cs_name || 'Store Details'
                                            }
                                        });
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {selectedTab === 'Inventory' && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full overflow-hidden">
                        {/* Search & Filter Container Box */}
                        <div className='bg-white border border-gray-200 rounded-xl mb-4 p-3 flex flex-col lg:flex-row items-stretch lg:items-center gap-3'>
                            <div className='flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white'>
                                <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                                <input
                                    type='text'
                                    placeholder='Search by product, category, or SKU...'
                                    className='w-full outline-none bg-transparent text-sm'
                                    value={inventorySearchTerm}
                                    onChange={(e) => setInventorySearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                <CustomDropdown
                                        value={inventoryStatusFilter}
                                        onChange={(val) => setInventoryStatusFilter(val)}
                                        options={['All Status', 'In Stock', 'Low Stock', 'Out of Stock']}
                                        triggerClassName="text-xs px-3 py-2 pr-8"
                                    />
                                    <CustomDropdown
                                        value={inventoryCategoryFilter}
                                        onChange={(val) => setInventoryCategoryFilter(val)}
                                        options={inventoryCategories}
                                        triggerClassName="text-xs px-3 py-2 pr-8"
                                    />
                                {(inventorySearchTerm || inventoryStatusFilter !== 'All Status' || inventoryCategoryFilter !== 'All Categories') && (
                                    <button
                                        onClick={clearInventoryFilters}
                                        className="text-xs font-medium px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 cursor-pointer"
                                    >
                                        Reset
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Inventory Table Container */}
                        <div className="w-full overflow-x-auto">
                            <div className="min-w-[900px]">
                                <DemoPagedTable
                                    data={filteredInventoryData}
                                    columns={inventoryColumns}
                                    tableId="inventory"
                                    emptyMessage="No inventory products found matching filters"
                                    onRowClick={(row) => setSelectedProduct(row)}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {!isCentralHubAdmin && selectedTab === 'Product Requests' && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full overflow-hidden">
                        {/* Search & Filter Container Box */}
                        <div className='bg-white border border-gray-200 rounded-xl mb-4 p-3 flex flex-col lg:flex-row items-stretch lg:items-center gap-3'>
                            <div className='flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white'>
                                <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                                <input
                                    type='text'
                                    placeholder='Search by ID, product, category, or supplier...'
                                    className='w-full outline-none bg-transparent text-sm font-inter text-dark placeholder:text-[#99A1AF]'
                                    value={productRequestsSearchTerm}
                                    onChange={(e) => setProductRequestsSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                <CustomDropdown
                                        value={productRequestsStatusFilter}
                                        onChange={(val) => setProductRequestsStatusFilter(val)}
                                        options={[
                                            { value: 'All Status', label: 'All Status' },
                                            { value: 'PENDING', label: 'Pending' },
                                            { value: 'APPROVED', label: 'Approved' },
                                            { value: 'REJECTED', label: 'Rejected' },
                                        ]}
                                        triggerClassName="text-xs px-3 py-2 pr-8"
                                    />
                                    <CustomDropdown
                                        value={productRequestsTypeFilter}
                                        onChange={(val) => setProductRequestsTypeFilter(val)}
                                        options={['All Types', 'Product', 'Category', 'Subcategory']}
                                        triggerClassName="text-xs px-3 py-2 pr-8"
                                    />
                                {(productRequestsSearchTerm || productRequestsStatusFilter !== 'All Status' || productRequestsTypeFilter !== 'All Types') && (
                                    <button
                                        onClick={clearProductRequestsFilters}
                                        className="text-xs font-medium px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 cursor-pointer font-inter text-dark"
                                    >
                                        Reset
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Product Requests Table Container */}
                        <div className="w-full overflow-x-auto">
                            <div className="min-w-[900px]">
                                <DemoPagedTable
                                    data={filteredProductRequests}
                                    columns={productRequestsColumns}
                                    tableId="product-requests"
                                    emptyMessage="No product requests found for this store"
                                    onRowClick={(row) => {
                                        navigate('/dashboard/product-requests-details', {
                                            state: { request: row, id: row.id, fallbackPath: '/dashboard/store-details', store_id: id }
                                        });
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {isCentralHubAdmin && selectedTab === 'Stock Order' && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full overflow-hidden">
                        {/* Search & Filter Container Box */}
                        <div className='bg-white border border-gray-200 rounded-xl mb-4 p-3 flex flex-col lg:flex-row items-stretch lg:items-center gap-3'>
                            <div className='flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white'>
                                <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                                <input
                                    type='text'
                                    placeholder='Search by Request ID, status, date, or product...'
                                    className='w-full outline-none bg-transparent text-sm font-inter text-dark placeholder:text-[#99A1AF]'
                                    value={stockOrderSearchTerm}
                                    onChange={(e) => setStockOrderSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                <CustomDropdown
                                        value={stockOrderStatusFilter}
                                        onChange={(val) => setStockOrderStatusFilter(val)}
                                        options={['All Status', 'Pending', 'Processing', 'Ready for Dispatch', 'Dispatched', 'Delivered']}
                                        triggerClassName="text-xs px-3 py-2 pr-8"
                                    />
                                {(stockOrderSearchTerm || stockOrderStatusFilter !== 'All Status') && (
                                    <button
                                        onClick={() => {
                                            setStockOrderSearchTerm('');
                                            setStockOrderStatusFilter('All Status');
                                        }}
                                        className="text-xs font-medium px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 cursor-pointer font-inter text-dark"
                                    >
                                        Reset
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Stock Orders Table Container */}
                        <div className="w-full overflow-x-auto">
                            <div className="min-w-[800px]">
                                <DemoPagedTable
                                    data={filteredStockOrders}
                                    columns={stockOrderColumns}
                                    tableId="stock-order"
                                    emptyMessage="No stock order requests found for this store"
                                    onRowClick={(row) => setSelectedStockOrder(row)}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {selectedTab === 'Customers' && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full overflow-hidden">
                        {/* Search & Filter Container Box */}
                        <div className='bg-white border border-gray-200 rounded-xl mb-4 p-3 flex flex-col lg:flex-row items-stretch lg:items-center gap-3'>
                            <div className='flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white'>
                                <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                                <input
                                    type='text'
                                    placeholder='Search by customer name, email, or phone...'
                                    className='w-full outline-none bg-transparent text-sm'
                                    value={customerSearchTerm}
                                    onChange={(e) => setCustomerSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                <CustomDropdown
                                        value={customerStatusFilter}
                                        onChange={(val) => setCustomerStatusFilter(val)}
                                        options={['All Status', 'Active', 'Inactive']}
                                        triggerClassName="text-xs px-3 py-2 pr-8"
                                    />
                                {(customerSearchTerm || customerStatusFilter !== 'All Status') && (
                                    <button
                                        onClick={clearCustomerFilters}
                                        className="text-xs font-medium px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 cursor-pointer"
                                    >
                                        Reset
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Customers Table Container */}
                        <div className="w-full overflow-x-auto">
                            <div className="min-w-[900px]">
                                <DemoPagedTable
                                    data={filteredCustomersData}
                                    columns={customersColumns}
                                    tableId="customers"
                                    emptyMessage="No customers found matching filters"
                                    onRowClick={(row) => setSelectedCustomer(row)}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {selectedTab === 'Members' && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full overflow-hidden">
                        {/* Search & Filter Container Box */}
                        <div className='bg-white border border-gray-200 rounded-xl mb-4 p-3 flex flex-col lg:flex-row items-stretch lg:items-center gap-3'>
                            <div className='flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white'>
                                <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                                <input
                                    type='text'
                                    placeholder='Search by member name, email, phone, or role...'
                                    className='w-full outline-none bg-transparent text-sm'
                                    value={memberSearchTerm}
                                    onChange={(e) => setMemberSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                <CustomDropdown
                                        value={memberStatusFilter}
                                        onChange={(val) => setMemberStatusFilter(val)}
                                        options={['All Status', 'Active', 'Inactive']}
                                        triggerClassName="text-xs px-3 py-2 pr-8"
                                    />
                                {(memberSearchTerm || memberStatusFilter !== 'All Status') && (
                                    <button
                                        onClick={clearMemberFilters}
                                        className="text-xs font-medium px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 cursor-pointer"
                                    >
                                        Reset
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Members Table Container */}
                        <div className="w-full overflow-x-auto">
                            <div className="min-w-[850px]">
                                <DemoPagedTable
                                    data={filteredMembersData}
                                    columns={membersColumns}
                                    tableId="members"
                                    emptyMessage="No members found matching filters"
                                    onRowClick={(row) => setSelectedMember(row)}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {selectedTab === 'Payout' && (
                <div className="mt-4">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4">
                        <div className="flex flex-col md:flex-row md:items-center justify-end gap-3 mb-3">
                            <div className="flex flex-wrap items-center gap-2">
                                <div className="flex items-center gap-1.5">
                                    <span className="text-[11px] font-medium text-[#7E6F67] uppercase tracking-wide">From</span>
                                    <input type="date" value={payoutStartDate} onChange={(e) => setPayoutStartDate(e.target.value)} className="border border-bordrColor rounded-xl px-3 py-1.5 bg-white text-[13px] font-medium text-dark outline-none focus:ring-2 focus:ring-green-500" />
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="text-[11px] font-medium text-[#7E6F67] uppercase tracking-wide">To</span>
                                    <input type="date" value={payoutEndDate} onChange={(e) => setPayoutEndDate(e.target.value)} className="border border-bordrColor rounded-xl px-3 py-1.5 bg-white text-[13px] font-medium text-dark outline-none focus:ring-2 focus:ring-green-500" />
                                </div>
                                {(payoutStartDate || payoutEndDate) && (
                                    <button onClick={clearPayoutDateFilter} className="text-[12px] font-medium px-3 py-1.5 rounded-xl border border-bordrColor bg-white text-dark hover:bg-gray-50 transition">Reset</button>
                                )}
                            </div>
                        </div>
                        <p className="font-inter text-[11px] text-[#7E6F67] mb-3">{filteredPayoutsData.length} of {payoutsData.length} records {payoutStartDate || payoutEndDate ? `• Filtered ${payoutStartDate || '...'} → ${payoutEndDate || '...'}` : '• All dates'} • Click row for details</p>
                        <DemoPagedTable
                            data={filteredPayoutsData}
                            columns={payoutsColumns}
                            tableId="payout"
                            emptyMessage="No payouts found for selected dates"
                            onRowClick={(row) => setSelectedPayout(row)}
                        />
                    </div>
                </div>
            )}

            {selectedTab === 'Revenue' && (
                <div className="mt-4">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4">
                        <DemoPagedTable
                            data={revenueData}
                            columns={revenueColumns}
                            tableId="revenue"
                            emptyMessage="No revenue data found"
                            onRowClick={(row) => setSelectedRevenue(row)}
                        />
                    </div>
                </div>
            )}



            {selectedTab === 'Batch & Expiry' && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full overflow-hidden">
                        <div className='bg-white border border-gray-200 rounded-xl mb-4 p-3 flex flex-col lg:flex-row items-stretch lg:items-center gap-3'>
                            <div className='flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white'>
                                <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                                <input
                                    type='text'
                                    placeholder='Search by product, batch number, or supplier...'
                                    className='w-full outline-none bg-transparent text-sm'
                                    value={batchSearchTerm}
                                    onChange={(e) => setBatchSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2 flex-wrap items-center">
                                <CustomDropdown
                                    value={batchStatusFilter}
                                    onChange={(val) => setBatchStatusFilter(val)}
                                    options={batchStatusFilters}
                                    className="min-w-36"
                                    triggerClassName="!rounded-xl border-gray-200 !px-3 !py-2 text-xs font-medium text-gray-700 bg-white hover:border-gray-300"
                                    menuClassName="w-44 max-h-56 shadow-lg z-50 text-xs"
                                />
                                <CustomDropdown
                                    value={batchCategoryFilter}
                                    onChange={(val) => setBatchCategoryFilter(val)}
                                    options={uniqueBatchCategories}
                                    className="min-w-40"
                                    triggerClassName="!rounded-xl border-gray-200 !px-3 !py-2 text-xs font-medium text-gray-700 bg-white hover:border-gray-300"
                                    menuClassName="w-48 max-h-56 shadow-lg z-50 text-xs"
                                />
                                <CustomDropdown
                                    value={batchSupplierFilter}
                                    onChange={(val) => setBatchSupplierFilter(val)}
                                    options={uniqueBatchSuppliers}
                                    className="min-w-40"
                                    triggerClassName="!rounded-xl border-gray-200 !px-3 !py-2 text-xs font-medium text-gray-700 bg-white hover:border-gray-300"
                                    menuClassName="w-52 max-h-56 shadow-lg z-50 text-xs"
                                />
                                {(batchSearchTerm || batchStatusFilter !== 'All Status' || batchCategoryFilter !== 'All Categories' || batchSupplierFilter !== 'All Suppliers') && (
                                    <button
                                        onClick={() => {
                                            setBatchSearchTerm('');
                                            setBatchStatusFilter('All Status');
                                            setBatchCategoryFilter('All Categories');
                                            setBatchSupplierFilter('All Suppliers');
                                        }}
                                        className="text-xs font-medium px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 cursor-pointer"
                                    >
                                        Reset
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="w-full overflow-x-auto">
                            <div className="min-w-[900px]">
                                <DemoPagedTable
                                    data={filteredBatchData}
                                    columns={batchColumns}
                                    tableId="batch-expiry"
                                    emptyMessage="No batch records found"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {selectedTab === 'GRN' && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full overflow-hidden">
                        <div className='bg-white border border-gray-200 rounded-xl mb-4 p-3 flex flex-col lg:flex-row items-stretch lg:items-center gap-3'>
                            <div className='flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white'>
                                <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                                <input
                                    type='text'
                                    placeholder='Search by GRN or SO number...'
                                    className='w-full outline-none bg-transparent text-sm'
                                    value={grnSearchTerm}
                                    onChange={(e) => setGrnSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                <div className="relative">
                                    <select value={grnStatusFilter} onChange={(e) => setGrnStatusFilter(e.target.value)} className="appearance-none bg-white border border-gray-200 rounded-xl px-3 py-2 pr-8 text-xs font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer">
                                        {grnStatusFilters.map((s, i) => <option key={i} value={s}>{s}</option>)}
                                    </select>
                                    <ChevronDown width={14} height={14} stroke={'#000'} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                </div>
                                {(grnSearchTerm || grnStatusFilter !== 'All Status') && (
                                    <button onClick={() => { setGrnSearchTerm(''); setGrnStatusFilter('All Status'); }} className="text-xs font-medium px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50">Reset</button>
                                )}
                            </div>
                        </div>
                        <div className="w-full overflow-x-auto">
                            <div className="min-w-[900px]">
                                <DemoPagedTable
                                    data={filteredGRNData}
                                    columns={grnColumns}
                                    tableId="grn"
                                    emptyMessage="No GRN records found for this store"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {(selectedTab === 'Stock Orders' || selectedTab === 'Purchase Orders') && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full overflow-hidden">
                        <FilterWithDropDown
                            onSearch={(query) => setPoSearchTerm(query)}
                            onFilterChange={(filter) => setPoStatusFilter(filter.value)}
                            filters={poFilterOptions}
                            searchPlaceholder="Search by Stock Order number..."
                            showSearch={true}
                            showFilterCount={true}
                        />
                        <div className="w-full overflow-x-auto mt-4">
                            <div className="min-w-[900px]">
                                <DemoPagedTable
                                    data={filteredPOData}
                                    columns={poColumns}
                                    tableId="stock-orders"
                                    emptyMessage="No stock orders found for this store"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {(selectedTab === 'Picklist' || selectedTab === 'Picklist & Packing Station') && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full overflow-hidden">
                        {/* Sub-tabs for Picklists / Packing Station */}
                        <div className='inline-flex gap-2 bg-[#E1E2E080] p-1 mb-4 rounded-2xl'>
                            <button
                                onClick={() => setPicklistSubTab('Picklists')}
                                className={`px-4 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer ${picklistSubTab === 'Picklists' ? 'bg-white text-dark shadow-xs' : 'text-[#7E6F67] hover:text-dark'}`}
                            >
                                Picklists
                            </button>
                            <button
                                onClick={() => setPicklistSubTab('Packing Station')}
                                className={`px-4 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${picklistSubTab === 'Packing Station' ? 'bg-white text-dark shadow-xs' : 'text-[#7E6F67] hover:text-dark'}`}
                            >
                                <span>Packing Station</span>
                                {packingOrders.length > 0 && (
                                    <span className="bg-[#00A63E] text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                                        {packingOrders.length}
                                    </span>
                                )}
                            </button>
                        </div>

                        {picklistSubTab === 'Picklists' ? (
                            <>
                                <FilterWithDropDown
                                    onSearch={(query) => setPicklistSearchTerm(query)}
                                    onFilterChange={(filter) => setPicklistStatusFilter(filter.value)}
                                    filters={picklistFilterOptions}
                                    searchPlaceholder="Search by picklist, order, or customer..."
                                    showSearch={true}
                                    showFilterCount={true}
                                    className="mb-4"
                                />

                                <div className="w-full overflow-x-auto">
                                    <div className="min-w-[850px]">
                                        <DemoPagedTable
                                            data={filteredPicklistData}
                                            columns={picklistColumns}
                                            tableId="picklist"
                                            emptyMessage="No picklists found for this store"
                                            onRowClick={(row) => {
                                                navigate('/dashboard/picklist-details', {
                                                    state: {
                                                        picklist: {
                                                            ...row,
                                                            store: storeData?.cs_name || row.store || 'Store',
                                                            storeCode: storeData?.cs_code || row.storeCode || '',
                                                            storePhone: storeData?.phone || row.storePhone || '',
                                                            storeAddress: storeData?.address || row.storeAddress || ''
                                                        },
                                                        from: location.pathname + location.search
                                                    }
                                                });
                                            }}
                                        />
                                    </div>
                                </div>
                            </>
                        ) : selectedPackingOrder ? (
                            <PackingStatus
                                order={selectedPackingOrder}
                                onClick={() => setSelectedPackingOrder(null)}
                                onComplete={() => {
                                    toast.success(`Completed packing order ${selectedPackingOrder.orderId}`);
                                    setPackingOrders(prev => prev.filter(o => o.id !== selectedPackingOrder.id));
                                    setSelectedPackingOrder(null);
                                }}
                            />
                        ) : (
                            /* Packing Station Sub-tab View */
                            <div className='px-1 py-2'>
                                <div className='flex items-center justify-between mb-4'>
                                    <h1 className='font-medium text-sm text-[#64554D]'>
                                        {packingOrders.length} order{packingOrders.length !== 1 ? 's' : ''} waiting to be packed
                                    </h1>
                                    <span className='text-xs text-[#9AA6B5]'>Store Packing Station</span>
                                </div>

                                <div className='flex flex-col gap-3 max-h-[500px] overflow-y-auto hide-scrollbar pr-1'>
                                    {packingOrders.map((order) => (
                                        <div 
                                            key={order.id} 
                                            onClick={() => setSelectedPackingOrder(order)}
                                            className='flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 gap-4 bg-white border border-gray-200 rounded-2xl shadow-xs cursor-pointer hover:border-green-300 transition-all'
                                        >
                                            <div className='flex items-center gap-4 flex-1'>
                                                <div className='w-10 h-10 rounded-full bg-[#E3E6E3] flex justify-center items-center text-[#7E6F67] text-sm font-bold flex-shrink-0'>
                                                    {order.id}
                                                </div>
                                                <div className='flex-1'>
                                                    <div className='flex items-center gap-2.5 flex-wrap'>
                                                        <span className='font-semibold text-base text-dark'>
                                                            {order.orderId}
                                                        </span>
                                                        <span className='text-[#9AA6B5]'>·</span>
                                                        <span className='font-medium text-xs text-[#4A5565]'>
                                                            {order.picklistId}
                                                        </span>
                                                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                                                            order.priority === 'EXPRESS' || order.priority === 'HIGH' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                                                        }`}>
                                                            {order.priority}
                                                        </span>
                                                        {order.estimatedTime && (
                                                            <>
                                                                <span className='text-[#9AA6B5]'>·</span>
                                                                <span className='text-xs text-[#5F6A7A]'>{order.estimatedTime}</span>
                                                            </>
                                                        )}
                                                    </div>
                                                    <div className='flex items-center gap-4 flex-wrap mt-2 text-xs text-[#7E6F67]'>
                                                        <div className='flex items-center gap-1.5'>
                                                            <User className="w-3.5 h-3.5 text-[#7E6F67]" />
                                                            <span>{order.customerName} ({order.customerPhone})</span>
                                                        </div>
                                                        <div className='flex items-center gap-1.5'>
                                                            <CubeIcon width={14} height={14} stroke={'#7E6F67'} />
                                                            <span>{order.items} item{order.items > 1 ? 's' : ''}</span>
                                                        </div>
                                                        {order.note && (
                                                            <div className='flex items-center gap-1 text-amber-700 font-medium'>
                                                                <IIcon width={14} height={14} stroke={'#D97706'} />
                                                                <span>{order.note}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                className='w-full sm:w-auto px-4 py-2 bg-white border-2 border-green-200 hover:border-green-600 hover:bg-green-50 text-green-800 text-xs font-semibold rounded-xl transition-all cursor-pointer'
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedPackingOrder(order);
                                                }}
                                            >
                                                Start Packing
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                {packingOrders.length === 0 && (
                                    <div className='text-center py-10 border-2 border-dashed border-gray-200 rounded-2xl'>
                                        <p className='text-sm text-gray-500 font-medium'>No orders waiting to be packed for this store</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {selectedTab === 'Stock Audit' && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full">
                        <StockControl embedded={true} context="store" />
                    </div>
                </div>
            )}

            {selectedTab === 'Stock Ledger' && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full">
                        <StockLedger embedded={true} />
                    </div>
                </div>
            )}

            {selectedTab === 'Stock Alerts' && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full">
                        <StockAlerts embedded={true} />
                    </div>
                </div>
            )}

            {isSuperAdmin && selectedTab === 'Regional Suppliers' && (
                <div className="mt-4 w-full max-w-full overflow-hidden">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4 w-full max-w-full overflow-hidden">
                        <Suppliers embedded={true} defaultMainTab="regional" hideCentralSuppliers={true} filterSource={storeData?.cs_name} />
                    </div>
                </div>
            )}
            </div>

            {selectedPO && (
                <PODetails
                    isOpen={!!selectedPO}
                    title={isCentralHubAdmin ? "Stock Order Details" : "Purchase Order Details"}
                    embedded={false}
                    poData={selectedPO}
                    isCentralHubAdmin={isCentralHubAdmin}
                    onClose={() => setSelectedPO(null)}
                />
            )}

            {selectedPicklist && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedPicklist(null)}
                    title={'Picklist Details'}
                    size="lg"
                >
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-2xl p-4">
                            <div>
                                <h3 className="font-bold text-lg text-dark">{selectedPicklist.picklist}</h3>
                                <p className="text-xs text-gray-500 mt-0.5">Order: {selectedPicklist.order}</p>
                            </div>
                            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                selectedPicklist.status === 'Packed' || selectedPicklist.status === 'Dispatched' ? 'text-[#00A63E] bg-[#E3FFF3]' :
                                selectedPicklist.status === 'Packing' ? 'text-[#1447E6] bg-[#DBEAFE]' : 'text-[#008236] bg-[#F5FCDC]'
                            }`}>
                                {selectedPicklist.status}
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-xs">
                            <div className="bg-[#F7F7F7] p-3 rounded-xl">
                                <span className="text-gray-500 block">Customer Name</span>
                                <span className="font-medium text-dark text-sm mt-0.5 block">{selectedPicklist.customer?.name || '-'}</span>
                            </div>
                            <div className="bg-[#F7F7F7] p-3 rounded-xl">
                                <span className="text-gray-500 block">Customer Phone</span>
                                <span className="font-medium text-dark text-sm mt-0.5 block">{selectedPicklist.customer?.phone || '-'}</span>
                            </div>
                            <div className="bg-[#F7F7F7] p-3 rounded-xl">
                                <span className="text-gray-500 block">Items Status</span>
                                <span className="font-semibold text-dark text-sm mt-0.5 block">{selectedPicklist.items?.picked ?? 0} / {selectedPicklist.items?.total ?? 0} items picked</span>
                            </div>
                            <div className="bg-[#F7F7F7] p-3 rounded-xl">
                                <span className="text-gray-500 block">Assigned Picker</span>
                                <span className="font-medium text-dark text-sm mt-0.5 block">{selectedPicklist.assignedTo || 'Unassigned'}</span>
                            </div>
                        </div>

                        {/* Picked Products & SKU Details Table */}
                        <div className="mt-1 border-t border-gray-200 pt-3">
                            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
                                Picked Products & SKU Details
                            </h4>
                            <div className="w-full overflow-x-auto rounded-xl border border-gray-200">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead>
                                        <tr className="bg-[#BFE9F6]">
                                            <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-dark uppercase tracking-wider w-14">
                                                #
                                            </th>
                                            <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-dark uppercase tracking-wider min-w-[200px]">
                                                Product Name
                                            </th>
                                            <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-dark uppercase tracking-wider min-w-[140px]">
                                                SKU Number
                                            </th>
                                            <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-dark uppercase tracking-wider min-w-[100px]">
                                                Quantity
                                            </th>
                                            <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-dark uppercase tracking-wider min-w-[110px]">
                                                Status
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-100">
                                        {(selectedPicklist.products || [
                                            { name: 'Organic Hass Avocado (500g)', sku: 'SKU-AVO-001', qty: '1 Pcs', status: 'Picked' },
                                            { name: 'Almond Milk Unsweetened (1L)', sku: 'SKU-ALM-102', qty: '1 L', status: 'Picked' },
                                            { name: 'Greek Yogurt & Dips (250g)', sku: 'SKU-YOG-025', qty: '1 Pack', status: 'Picked' }
                                        ]).map((prod, idx) => {
                                            const isPicked = prod.status === 'Picked';
                                            return (
                                                <tr key={idx} className="hover:bg-gray-50/80 transition-colors">
                                                    <td className="px-4 py-3 whitespace-nowrap">
                                                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                                                            isPicked ? 'bg-green-100 text-[#00A63E]' : 'bg-gray-100 text-gray-600'
                                                        }`}>
                                                            #{idx + 1}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span className="font-semibold text-dark text-sm">
                                                            {prod.name}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 whitespace-nowrap">
                                                        <span className="font-mono text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-md inline-block">
                                                            {prod.sku}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 whitespace-nowrap">
                                                        <span className="text-xs font-medium text-gray-700 bg-white border border-gray-200 px-2.5 py-1 rounded-lg shadow-2xs inline-block">
                                                            {prod.qty}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 whitespace-nowrap">
                                                        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                                                            isPicked ? 'text-[#00A63E] bg-[#E3FFF3]' : 'text-[#D97706] bg-[#FEF3C7]'
                                                        }`}>
                                                            {prod.status || 'Picked'}
                                                        </span>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {selectedProduct && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedProduct(null)}
                    title={'Product Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex items-center justify-center p-6'>
                            <img
                                src={selectedProduct.image}
                                alt={selectedProduct.product}
                                className='w-full max-h-80 object-cover rounded-xl'
                            />
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedProduct.product}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>{selectedProduct.category}</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>SKU</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedProduct.sku}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Stock</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedProduct.stock}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Price</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>₹{selectedProduct.price}</p>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedProduct.status === 'In Stock' ? 'text-[#00A63E] bg-[#E3FFF3]' : selectedProduct.status === 'Low Stock' ? 'text-[#D97706] bg-[#FEF3C7]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                    {selectedProduct.status}
                                </span>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Description</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    Demo description for {selectedProduct.product}.
                                </p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {selectedCustomer && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedCustomer(null)}
                    title={'Customer Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex items-center justify-center p-6'>
                            <img
                                src={selectedCustomer.image}
                                alt={selectedCustomer.name}
                                className='w-40 h-40 object-cover rounded-full'
                            />
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedCustomer.name}</p>
                                <div className='flex items-center gap-2 mt-1'>
                                    <p className='font-inter font-normal text-[13px] text-[#7E6F67]'>{selectedCustomer.city}</p>
                                    <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                                        {storeData?.cs_name || 'Store'}
                                    </span>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[150px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Email</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedCustomer.email}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[150px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Phone</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedCustomer.phone}</p>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Total Orders</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedCustomer.orders}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Total Spent</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>₹{selectedCustomer.totalSpent.toLocaleString()}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                    <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedCustomer.status === 'Active' ? 'text-[#00A63E] bg-[#E3FFF3]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                        {selectedCustomer.status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Customer Since</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    Member since 2024
                                </p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {selectedMember && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedMember(null)}
                    title={'Member Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex items-center justify-center p-6'>
                            <img
                                src={selectedMember.image}
                                alt={selectedMember.name}
                                className='w-40 h-40 object-cover rounded-full'
                            />
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedMember.name}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>{selectedMember.role}</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[150px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Email</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedMember.email}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[150px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Phone</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedMember.phone}</p>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Role</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedMember.role}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Joined</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedMember.joined}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                    <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedMember.status === 'Active' ? 'text-[#00A63E] bg-[#E3FFF3]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                        {selectedMember.status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Permissions</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    Inventory access, Order management, Reporting
                                </p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {selectedPayout && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedPayout(null)}
                    title={'Payout Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex flex-col items-center justify-center p-6 gap-3'>
                            <img
                                src={selectedPayout.image}
                                alt={selectedPayout.id}
                                className='w-24 h-24 object-cover rounded-2xl'
                            />
                            <p className='font-inter font-bold text-[28px] text-dark leading-8'>₹{selectedPayout.amount.toLocaleString()}</p>
                            <p className='font-inter font-normal text-[13px] text-[#7E6F67]'>{selectedPayout.id}</p>
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedPayout.payee}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>Payee</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Date</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedPayout.date}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Method</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedPayout.method}</p>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Reference</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedPayout.reference}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                    <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedPayout.status === 'Completed' ? 'text-[#00A63E] bg-[#E3FFF3]' : selectedPayout.status === 'Processing' ? 'text-[#D97706] bg-[#FEF3C7]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                        {selectedPayout.status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Amount</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    ₹{selectedPayout.amount.toLocaleString()} paid to {selectedPayout.payee} via {selectedPayout.method}.
                                </p>
                            </div>
                            {selectedPayout.status !== 'Completed' && (
                                <button
                                    onClick={() => { setSettlePayout(selectedPayout); setSelectedPayout(null); }}
                                    className="mt-2 px-5 py-2.5 rounded-xl bg-[#00A63E] text-white font-inter font-medium text-[14px] hover:bg-green-700 transition-colors w-fit"
                                >
                                    Settle Payout
                                </button>
                            )}
                        </div>
                    </div>
                </Dialog>
            )}

            {settlePayout && (
                <SettlePayoutModal
                    isOpen={true}
                    payout={settlePayout}
                    onClose={() => setSettlePayout(null)}
                    onSuccess={handleSettleSuccess}
                />
            )}

            {selectedRevenue && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedRevenue(null)}
                    title={'Revenue Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex flex-col items-center justify-center p-6 gap-3'>
                            <img
                                src={selectedRevenue.image}
                                alt={selectedRevenue.month}
                                className='w-24 h-24 object-cover rounded-2xl'
                            />
                            <p className='font-inter font-bold text-[28px] text-dark leading-8'>₹{selectedRevenue.net.toLocaleString()}</p>
                            <p className='font-inter font-normal text-[13px] text-[#7E6F67]'>Net Revenue</p>
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedRevenue.month}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>Monthly Revenue Summary</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Orders</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedRevenue.orders}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Gross Revenue</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>₹{selectedRevenue.gross.toLocaleString()}</p>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Discounts</p>
                                    <p className='font-inter font-medium text-[14px] text-[#E7000B] mt-1'>-₹{selectedRevenue.discounts.toLocaleString()}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Net Revenue</p>
                                    <p className='font-inter font-medium text-[14px] text-[#00A63E] mt-1'>₹{selectedRevenue.net.toLocaleString()}</p>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Average Order Value</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    ₹{(selectedRevenue.net / selectedRevenue.orders).toFixed(0)} per order
                                </p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

{selectedCategory && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedCategory(null)}
                    title={'Category Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex items-center justify-center p-6'>
                            <img
                                src={selectedCategory.image}
                                alt={selectedCategory.name}
                                className='w-48 h-48 object-cover rounded-2xl'
                            />
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedCategory.name}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>Category ID: {selectedCategory.id}</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Products</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedCategory.products}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                    <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedCategory.status === 'Active' ? 'text-[#00A63E] bg-[#E3FFF3]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                        {selectedCategory.status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Description</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    Demo description for {selectedCategory.name} category.
                                </p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {selectedSubcategory && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedSubcategory(null)}
                    title={'Subcategory Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex items-center justify-center p-6'>
                            <img
                                src={selectedSubcategory.image}
                                alt={selectedSubcategory.name}
                                className='w-48 h-48 object-cover rounded-2xl'
                            />
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedSubcategory.name}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>Subcategory ID: {selectedSubcategory.id}</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Parent Category</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedSubcategory.parentCategory}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Products</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedSubcategory.products}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                    <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedSubcategory.status === 'Active' ? 'text-[#00A63E] bg-[#E3FFF3]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                        {selectedSubcategory.status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Description</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    Demo description for {selectedSubcategory.name} subcategory.
                                </p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {/* Inline GRN detail is now shown under the GRN tab via embedded <GRNDetails embedded /> — dialog removed per request to display grn-details page directly under tab */}

            {selectedBatch && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedBatch(null)}
                    title={'Batch Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex flex-col items-center justify-center p-6 gap-3'>
                            <p className='font-inter font-bold text-[22px] text-dark leading-8 text-center'>{selectedBatch.batchNumber}</p>
                            <p className='font-inter font-normal text-[13px] text-[#7E6F67] text-center'>{selectedBatch.product} • {selectedBatch.category}</p>
                            {(() => {
                                const status = getExpiryStatus(selectedBatch.daysToExpiry);
                                if (!status || status.label === 'Fresh') return null;
                                return (
                                    <span className={`px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 ${status.color}`}>
                                        {status.icon}
                                        {status.label}
                                    </span>
                                );
                            })()}
                            <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>{selectedBatch.expiryDisplay}</p>
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[20px] text-dark leading-7'>{selectedBatch.product}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>{selectedBatch.sku || ('SKU-' + selectedBatch.product?.replace(/[^A-Za-z0-9]/g, '').substring(0, 3).toUpperCase() + '-001')} • {selectedBatch.category} • {selectedBatch.supplier}</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Batch Number</p>
                                    <p className='font-inter font-medium text-[13px] text-dark mt-1'>{selectedBatch.batchNumber}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Quantity</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedBatch.quantity} {selectedBatch.unit}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Expiry Date</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{new Date(selectedBatch.expiryDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Supplier</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedBatch.supplier}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Manufactured</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{new Date(selectedBatch.manufacturedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Store</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{storeData?.cs_name || selectedBatch.store}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Returnable</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>
                                        {selectedBatch?.returnable !== undefined 
                                            ? (selectedBatch.returnable ? 'Yes' : (typeof selectedBatch.returnable === 'string' ? selectedBatch.returnable : 'No'))
                                            : (selectedBatch?.isReturnable !== undefined ? (selectedBatch.isReturnable ? 'Yes' : 'No') : 'Yes')}
                                    </p>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Notes</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>{selectedBatch.notes}</p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}



            {/* Stock Order View Details Dialog - Picking Checklist Modal */}
            {isCentralHubAdmin && selectedStockOrder && (() => {
                const orderKey = selectedStockOrder?.requestId || selectedStockOrder?.orderId || selectedStockOrder?.id || 'order-default';
                const currentPicked = pickedStockOrderItems[orderKey] || [];
                const orderItems = (selectedStockOrder?.itemsList && selectedStockOrder.itemsList.length > 0)
                    ? selectedStockOrder.itemsList
                    : [
                        { product: 'Fresh Carrots 500g', sku: 'VEG-CAR-001', qty: 2, location: 'A-02-01', status: 'Pending' },
                        { product: 'Capsicum (Green)', sku: 'VEG-CAP-001', qty: 1, location: 'A-02-03', status: 'Pending' },
                        { product: 'Cucumber 500g', sku: 'VEG-CUC-001', qty: 2, location: 'A-03-01', status: 'Pending' },
                        { product: 'Amul Paneer 200g', sku: 'DAI-PNR-001', qty: 2, location: 'C-04-02', status: 'Pending' }
                    ];

                const allSkus = orderItems.map(i => i.sku);
                const allPicked = allSkus.length > 0 && allSkus.every(sku => currentPicked.includes(sku));

                const handleTogglePick = (sku) => {
                    const isPicked = currentPicked.includes(sku);
                    const updated = isPicked
                        ? currentPicked.filter(s => s !== sku)
                        : [...currentPicked, sku];
                    const newMap = { ...pickedStockOrderItems, [orderKey]: updated };
                    setPickedStockOrderItems(newMap);
                    try {
                        localStorage.setItem('central_hub_stock_orders_picked', JSON.stringify(newMap));
                    } catch {}
                };

                const handleToggleAllPick = () => {
                    const updated = allPicked ? [] : allSkus;
                    const newMap = { ...pickedStockOrderItems, [orderKey]: updated };
                    setPickedStockOrderItems(newMap);
                    try {
                        localStorage.setItem('central_hub_stock_orders_picked', JSON.stringify(newMap));
                    } catch {}
                };

                return (
                    <Dialog
                        isOpen={true}
                        onClose={() => setSelectedStockOrder(null)}
                        title=""
                        size="xl"
                    >
                        <div className="w-full">
                            {/* Modal Header */}
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 -mt-2">
                                <div 
                                    onClick={handleToggleAllPick}
                                    className="flex items-center gap-2.5 cursor-pointer select-none hover:opacity-90"
                                    title="Click to check/uncheck all items"
                                >
                                    <DoubleCheckIcon width={20} height={20} stroke={'#B84F0A'} />
                                    <h2 className="font-inter font-medium text-lg text-dark">Verify All Items</h2>
                                </div>

                                <div className="flex items-center gap-2.5">
                                    <span className="text-xs font-medium text-[#7E6F67]">
                                        Picking Checklist:
                                    </span>
                                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border transition-colors ${
                                        allPicked
                                            ? 'bg-[#DCFCE7] text-[#008236] border-[#BBF7D0]'
                                            : currentPicked.length > 0
                                                ? 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]'
                                                : 'bg-gray-100 text-[#7E6F67] border-gray-200'
                                    }`}>
                                        {currentPicked.length} of {orderItems.length} Picked
                                    </span>
                                </div>
                            </div>

                            {/* Checklist Table */}
                            <div className="w-full overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50">
                                        <tr className="bg-[#F6F5F466] border-t border-b border-bordrColor">
                                            <th className="text-left p-3 text-sm font-medium text-[#7E6F67] w-12">
                                                <button
                                                    type="button"
                                                    onClick={handleToggleAllPick}
                                                    className="cursor-pointer ml-1 text-[#7E6F67] hover:text-dark transition-colors"
                                                    title={allPicked ? "Uncheck All Items" : "Check Off All Items"}
                                                >
                                                    <Check className={`w-5 h-5 ${allPicked ? 'text-[#008236]' : 'text-[#7E6F67]'}`} />
                                                </button>
                                            </th>
                                            <th className="text-left p-3 text-sm font-medium text-[#7E6F67]">Product</th>
                                            <th className="text-left p-3 text-sm font-medium text-[#7E6F67]">SKU</th>
                                            <th className="text-left p-3 text-sm font-medium text-[#7E6F67]">Qty</th>
                                            <th className="text-left p-3 text-sm font-medium text-[#7E6F67]">Location</th>
                                            <th className="text-left p-3 text-sm font-medium text-[#7E6F67]">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orderItems.map((item, index) => {
                                            const isPicked = currentPicked.includes(item.sku);
                                            return (
                                                <tr
                                                    key={item.sku || index}
                                                    onClick={() => handleTogglePick(item.sku)}
                                                    className={`border-b border-bordrColor transition-colors cursor-pointer ${
                                                        isPicked ? 'bg-green-50/40 hover:bg-green-50/60' : 'hover:bg-gray-50/60'
                                                    }`}
                                                    title={isPicked ? 'Item Picked (Click to mark Not Picked)' : 'Click to check off as Picked'}
                                                >
                                                    <td className="p-3" onClick={(e) => e.stopPropagation()}>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleTogglePick(item.sku)}
                                                            className={`w-7 h-7 flex items-center justify-center border-2 rounded-full cursor-pointer transition-colors ${
                                                                isPicked
                                                                    ? 'bg-[#00A63E] border-[#00A63E] text-white'
                                                                    : 'bg-white border-gray-400 text-transparent hover:border-gray-500'
                                                            }`}
                                                            title={isPicked ? 'Mark as Not Picked' : 'Check off as Picked'}
                                                        >
                                                            <Check className={`w-4 h-4 text-white ${isPicked ? 'opacity-100' : 'opacity-0'}`} />
                                                        </button>
                                                    </td>

                                                    <td className="p-3 font-inter font-medium text-sm text-dark">
                                                        <span className={isPicked ? 'text-gray-900 font-semibold' : 'text-dark'}>
                                                            {item.product}
                                                        </span>
                                                    </td>
                                                    <td className="p-3 font-normal font-mono text-sm text-[#7E6F67]">{item.sku}</td>
                                                    <td className="p-3 font-inter font-bold text-xs">
                                                        <div className="border-2 rounded-full flex items-center py-1 justify-center border-bordrColor max-w-[68px]">
                                                            x{item.qty || item.requestedQty || 1}
                                                        </div>
                                                    </td>
                                                    <td className="p-3 font-mono font-bold text-xs">
                                                        <span className="border-2 rounded-full flex items-center justify-center border-bordrColor py-1 px-4 max-w-[125px]">
                                                            {item.location || 'A-02-01'}
                                                        </span>
                                                    </td>
                                                    <td className="p-3" onClick={(e) => e.stopPropagation()}>
                                                        {isPicked ? (
                                                            <span className="text-[#008236] font-inter font-semibold text-xs leading-4 border rounded-full px-2.5 py-1 border-[#BBF7D0] bg-[#DCFCE7] inline-flex items-center gap-1">
                                                                <Check className="w-3 h-3 text-[#008236]" /> Picked
                                                            </span>
                                                        ) : (
                                                            <span className="text-[#D97706] font-inter font-medium text-xs leading-4 border rounded-full px-2.5 py-1 border-[#FDE68A] bg-[#FEF3C7] inline-block">
                                                                Not Picked
                                                            </span>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </Dialog>
                );
            })()}

            {/* Delete Confirmation Dialog */}
            <Dialog
                isOpen={showConfirmation}
                onClose={() => !deleteLoading && setShowConfirmation(false)}
                title={'Delete Store'}
                size="sm"
                footer={
                    <div className='flex items-center gap-4 justify-end'>
                        <HeaderButton
                            title={'Cancel'}
                            onClick={() => setShowConfirmation(false)}
                            className={'bg-gray-200 rounded-lg text-dark'}
                            hoverClass={'hover:bg-gray-300'}
                            disabled={deleteLoading}
                        />
                        <HeaderButton
                            title={deleteLoading ? 'Deleting...' : 'Delete'}
                            onClick={handleDelete}
                            className={'bg-red-600 rounded-lg'}
                            hoverClass={'hover:bg-red-500'}
                            icon={deleteLoading ? null : <DusterbeenIcon width={20} height={20} fill={'#fff'} />}
                            disabled={deleteLoading}
                        />
                    </div>
                }
            >
                <div className="text-center py-4">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                        <DusterbeenIcon width={24} height={24} fill={'#ef4444'} />
                    </div>
                    <h3 className="text-lg font-medium text-dark mb-2">Are you sure?</h3>
                    <p className="text-sm text-[#7E6F67]">
                        Are you sure you want to delete <span className="font-semibold text-dark">{storeData?.cs_name}</span>?
                        This action cannot be undone.
                    </p>
                </div>
            </Dialog>
            {previewImage && (
                <ImageModal
                    images={[previewImage]}
                    currentIndex={0}
                    onClose={() => setPreviewImage(null)}
                    onNext={() => {}}
                    onPrev={() => {}}
                />
            )}
        </div>
    );
}

export default StoreDetails;
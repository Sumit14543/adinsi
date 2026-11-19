import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { LocationIcon, PhoneIcon, EmailIcon, CubeIcon, SwitchIcon, SearchIcon, ClipBoardIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Calendar1Icon, ChevronDown, Clock, Building2, Layers, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { dummyCentralHubs } from '../../../lib/dummyData';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import FilterWithDropDown from '../../../components/DeshBoardComponents/common/FilterWithDropDown';

// Embedded sub-modules for Central Hub
import GRN from '../GRN/GRN';
import StockControl from '../StockControl/StockControl';
import StockLedger from '../StockLedger/StockLedger';
import StockAlerts from '../StockAlerts/StockAlerts';
import InventeryDetails from '../Inventory/InventeryDetails';
import UsersRoles from '../UsersRoles/UsersRoles';
import CHUserManagement from './CHUserManagement';
import PicklistPacking from '../PicklistPacking/PicklistPacking';
import BatchExpiry from '../BatchExpiry/BatchExpiry';
import { useAuth } from '../../../hooks/useAuth';
import Suppliers from '../Suppliers/Suppliers';

const DemoPagedTable = ({ data, columns, onRowClick, emptyMessage, pageSize = 10, tableId = '' }) => {
    const resolvedTableId = tableId || (() => {
        try {
            const params = new URLSearchParams(window.location.search);
            return params.get('tab') || 'default';
        } catch { return 'default'; }
    })();
    const storageKey = `hub_table_page_${resolvedTableId}`;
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
    const totalResults = data.length;
    const totalPages = Math.max(Math.ceil(totalResults / pageSize), 1);

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) setCurrentPage(1);
    }, [currentPage, totalPages]);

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

    const startIndex = (currentPage - 1) * pageSize;
    const paginatedData = data.slice(startIndex, startIndex + pageSize);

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
    'stock-audit': 'Stock Audit',
    'stock_audit': 'Stock Audit',
    'stock-control': 'Stock Audit',
    'stock-ledger': 'Stock Ledger',
    'stock_ledger': 'Stock Ledger',
    'stock-alerts': 'Stock Alerts',
    'stock_alerts': 'Stock Alerts',
    'inventory': 'Inventory',
    'user-management': 'User Management',
    'users-roles': 'User Management',
    'users': 'User Management',
    'picklist': 'Picklist & Packing Station',
    'picklist-packing': 'Picklist & Packing Station',
    'picklist-packing-station': 'Picklist & Packing Station',
    'batch-expiry': 'Batch & Expiry Management',
    'batch_expiry': 'Batch & Expiry Management',
    'regional-suppliers': 'Regional Suppliers',
    'regional_suppliers': 'Regional Suppliers',
    'regional-supplier': 'Regional Suppliers',
    'regional_supplier': 'Regional Suppliers',
};

const tabToSlugMap = {
    'Details': 'details',
    'GRN': 'grn',
    'Stock Audit': 'stock-audit',
    'Stock Ledger': 'stock-ledger',
    'Stock Alerts': 'stock-alerts',
    'Inventory': 'inventory',
    'User Management': 'user-management',
    'Picklist & Packing Station': 'picklist-packing-station',
    'Batch & Expiry Management': 'batch-expiry',
    'Regional Suppliers': 'regional-suppliers',
};

const resolveHubTab = (inputTab, isSuperAdmin) => {
    if (!inputTab || typeof inputTab !== 'string') return null;
    const key = inputTab.trim().toLowerCase().replace(/[\s_]+/g, '-');
    const matched = tabSlugMap[key] || tabSlugMap[inputTab.trim().toLowerCase()];
    if (!matched) return null;
    if (matched === 'Regional Suppliers' && !isSuperAdmin) return 'Details';
    return matched;
};

const CentralHubDetails = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const tabContentRef = useRef(null);
    const { user } = useAuth();
    let storedUserType = '';
    try {
        const u = JSON.parse(localStorage.getItem('user') || '{}');
        storedUserType = u?.user_type || u?.role || '';
    } catch (e) {}
    const rawRole = String(user?.user_type || user?.role || storedUserType || localStorage.getItem('role') || localStorage.getItem('userRole') || '').trim().toUpperCase();
    const isSuperAdmin = ['SA', 'SUPER_ADMIN'].includes(rawRole);

    // Retrieve hub data from state or fallback to default
    const [hubData, setHubData] = useState(() => {
        const fromState = location.state?.hub;
        if (fromState) return fromState;
        try {
            const params = new URLSearchParams(location.search || window.location.search);
            const id = location.state?.hub_id || params.get('id') || params.get('hub_id') || sessionStorage.getItem('central_hub_current_id');
            if (id) {
                const saved = JSON.parse(localStorage.getItem('central_hubs_data') || '[]');
                const list = saved.length > 0 ? saved : dummyCentralHubs;
                const found = list.find(h => h.id === id || String(h.id) === String(id));
                if (found) return found;
            }
        } catch {}
        return dummyCentralHubs[0];
    });

    const [selectedTab, setSelectedTab] = useState(() => {
        try {
            const params = new URLSearchParams(window.location.search);
            const resolvedFromQuery = resolveHubTab(params.get('tab'), isSuperAdmin);
            if (resolvedFromQuery) return resolvedFromQuery;

            const currentHubId = location?.state?.hub_id || location?.state?.hub?.id || params.get('id') || params.get('hub_id') || sessionStorage.getItem('central_hub_current_id');
            const sessionTab = (currentHubId && (sessionStorage.getItem(`central_hub_tab_${currentHubId}`) || localStorage.getItem(`central_hub_tab_${currentHubId}`))) || sessionStorage.getItem('central_hub_last_tab') || localStorage.getItem('central_hub_last_tab');
            const resolvedFromSession = resolveHubTab(sessionTab, isSuperAdmin);
            if (resolvedFromSession) return resolvedFromSession;
        } catch {}

        const stateTab = location.state?.activeTab || location.state?.selectedTab || location.state?.tab;
        const resolvedFromState = resolveHubTab(stateTab, isSuperAdmin);
        if (resolvedFromState) return resolvedFromState;

        return 'Details';
    });

    const handleTabChange = (tabTitle) => {
        setSelectedTab(tabTitle);
        try {
            const currentId = hubData?.id;
            if (currentId) {
                sessionStorage.setItem(`central_hub_tab_${currentId}`, tabTitle);
                localStorage.setItem(`central_hub_tab_${currentId}`, tabTitle);
            }
            sessionStorage.setItem('central_hub_last_tab', tabTitle);
            localStorage.setItem('central_hub_last_tab', tabTitle);
            const slug = tabToSlugMap[tabTitle] || 'details';
            const url = new URL(window.location.href);
            if (slug !== 'details') {
                url.searchParams.set('tab', slug);
            } else {
                url.searchParams.delete('tab');
            }
            if (currentId) {
                url.searchParams.set('id', String(currentId));
            }
            window.history.replaceState({ ...window.history.state, usr: { ...window.history.state?.usr, activeTab: tabTitle } }, '', url.pathname + url.search);
        } catch {}
    };

    // Keep hub id and tab in sync with sessionStorage, localStorage, and URL search params
    useEffect(() => {
        if (!selectedTab) return;
        try {
            const currentId = hubData?.id;
            if (currentId) {
                sessionStorage.setItem(`central_hub_tab_${currentId}`, selectedTab);
                localStorage.setItem(`central_hub_tab_${currentId}`, selectedTab);
                sessionStorage.setItem('central_hub_current_id', String(currentId));
            }
            sessionStorage.setItem('central_hub_last_tab', selectedTab);
            localStorage.setItem('central_hub_last_tab', selectedTab);

            const url = new URL(window.location.href);
            const slug = tabToSlugMap[selectedTab] || 'details';
            if (slug !== 'details') {
                url.searchParams.set('tab', slug);
            } else {
                url.searchParams.delete('tab');
            }
            if (currentId) {
                url.searchParams.set('id', String(currentId));
            }
            window.history.replaceState({ ...window.history.state, usr: { ...window.history.state?.usr, activeTab: selectedTab } }, '', url.pathname + url.search);
        } catch (e) {
            console.error('Failed to sync central hub tab with URL / session:', e);
        }
    }, [selectedTab, hubData]);

    // Central Hub child modules (matching client requirements)
    const tabs = [
        { title: 'Details' },
        { title: 'GRN' },
        { title: 'Stock Audit' },
        { title: 'Stock Ledger' },
        { title: 'Stock Alerts' },
        { title: 'Inventory' },
        { title: 'User Management' },
        { title: 'Picklist & Packing Station' },
        { title: 'Batch & Expiry Management' },
        ...(isSuperAdmin ? [{ title: 'Regional Suppliers' }] : [])
    ];

    const handleStatusToggle = () => {
        const updated = { ...hubData, is_active: !hubData.is_active };
        setHubData(updated);
        try {
            const saved = JSON.parse(localStorage.getItem('central_hubs_data') || '[]');
            const list = saved.length > 0 ? saved : dummyCentralHubs;
            const nextList = list.map(h => h.id === updated.id ? updated : h);
            localStorage.setItem('central_hubs_data', JSON.stringify(nextList));
        } catch {}
        toast.success(`Central Hub status updated to ${updated.is_active ? 'Active' : 'Inactive'}`);
    };

    // Dynamic KPI Cards based on selected tab
    const kpiCards = useMemo(() => {
        switch (selectedTab) {
            case 'GRN':
                return [
                    { title: 'Total GRNs', value: '38', colorClass: 'text-dark' },
                    { title: 'Completed', value: '24', colorClass: 'text-green' },
                    { title: 'Pending Verification', value: '8', colorClass: 'text-amber-600' },
                    { title: 'Discrepancies', value: '6', colorClass: 'text-red-600' },
                ];
            case 'Stock Audit':
                return [
                    { title: 'Total Audits', value: '14', colorClass: 'text-dark' },
                    { title: 'Completed', value: '11', colorClass: 'text-green' },
                    { title: 'In Progress', value: '2', colorClass: 'text-blue-600' },
                    { title: 'Discrepancy Rate', value: '0.4%', colorClass: 'text-amber-600' },
                ];
            case 'Stock Ledger':
                return [
                    { title: 'Total Movements', value: '3,840', colorClass: 'text-dark' },
                    { title: 'Inflow Units', value: '28,450', colorClass: 'text-green' },
                    { title: 'Outflow to Stores', value: '24,190', colorClass: 'text-blue-600' },
                    { title: 'Adjustments', value: '42', colorClass: 'text-amber-600' },
                ];
            case 'Stock Alerts':
                return [
                    { title: 'Active Alerts', value: '12', colorClass: 'text-red-600' },
                    { title: 'Critical Low', value: '4', colorClass: 'text-red-700' },
                    { title: 'Reorder Needed', value: '8', colorClass: 'text-amber-600' },
                    { title: 'Resolved Today', value: '15', colorClass: 'text-green' },
                ];
            case 'Inventory':
                return [
                    { title: 'Total SKUs', value: hubData?.total_skus || '1,420', colorClass: 'text-dark' },
                    { title: 'In Stock', value: '1,280', colorClass: 'text-green' },
                    { title: 'Low Stock', value: '95', colorClass: 'text-amber-600' },
                    { title: 'Out of Stock', value: '45', colorClass: 'text-red-600' },
                ];
            case 'User Management':
                return [
                    { title: 'Total Hub Staff', value: hubData?.active_staff || '24', colorClass: 'text-dark' },
                    { title: 'Hub Managers', value: '2', colorClass: 'text-blue-600' },
                    { title: 'Inventory Executives', value: '14', colorClass: 'text-green' },
                    { title: 'Packers & Dispatchers', value: '8', colorClass: 'text-purple-600' },
                ];
            case 'Picklist & Packing Station':
                return [
                    { title: 'Pending Orders', value: '18', colorClass: 'text-amber-600' },
                    { title: 'In Picking', value: '6', colorClass: 'text-blue-600' },
                    { title: 'In Packing', value: '9', colorClass: 'text-indigo-600' },
                    { title: 'Dispatched Today', value: '84', colorClass: 'text-green' },
                ];
            case 'Batch & Expiry Management':
                return [
                    { title: 'Tracked Batches', value: '312', colorClass: 'text-dark' },
                    { title: 'Expiring < 7 Days', value: '5', colorClass: 'text-red-600' },
                    { title: 'Expiring < 30 Days', value: '18', colorClass: 'text-amber-600' },
                    { title: 'Fresh Batches', value: '289', colorClass: 'text-green' },
                ];
            case 'Regional Suppliers':
                return [];
            default:
                return [
                    { title: 'Hub Capacity', value: hubData?.capacity_sqft || '45,000 sq.ft', colorClass: 'text-dark' },
                    { title: 'Stores Served', value: `${hubData?.total_stores_served || 8} Stores`, colorClass: 'text-blue-600' },
                    { title: 'Total SKUs', value: hubData?.total_skus || '1,420', colorClass: 'text-green' },
                    { title: 'Active Staff', value: `${hubData?.active_staff || 24} Members`, colorClass: 'text-purple-600' },
                ];
        }
    }, [selectedTab, hubData]);

    return (
        <div className="flex flex-col w-full px-4 py-2 pb-30 overflow-y-auto hide-scrollbar bg-gray-50 min-h-screen">
            {/* Header */}
            <div>
                <div className="inline-flex w-full mb-4 flex-row justify-between items-center h-16">
                    <div className="flex flex-row justify-center items-center gap-5">
                        <BackButton fallbackPath="/dashboard/central-hub" />
                        <div>
                            <div className="flex items-center gap-3">
                                <Title
                                    title={hubData?.hub_name || 'Central Hub Details'}
                                    des={`${hubData?.hub_code || ''} , ${hubData?.city || ''}`}
                                />
                                <div className={`px-3 py-1 rounded-full mt-2 ${hubData?.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    <p className="font-inter font-medium text-[12px]">
                                        {hubData?.is_active ? 'Active' : 'Inactive'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <HeaderButton
                            title={hubData?.is_active ? 'Deactivate' : 'Activate'}
                            onClick={handleStatusToggle}
                            className={'border-2 border-bordrColor rounded-lg bg-white text-dark'}
                            titleClass={'text-dark'}
                            hoverClass={'hover:bg-gray-100'}
                            icon={<SwitchIcon width={20} height={20} stroke={hubData?.is_active ? '#ef4444' : '#16A34A'} />}
                        />
                        <HeaderButton
                            title={'Edit Hub'}
                            onClick={() => toast.info('Edit Hub')}
                            className={'bg-green rounded-lg text-white'}
                            hoverClass={'hover:bg-green/90'}
                        />
                    </div>
                </div>
            </div>

            {/* Tabs - Full width matching cards below (exact StoreDetails layout) */}
            <div className="w-full bg-[#E1E2E080] p-1 rounded-2xl overflow-x-auto hide-scrollbar">
                <div className="flex items-center gap-1 w-full min-w-[800px] justify-between">
                    {tabs.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => handleTabChange(item.title)}
                            title={item.title}
                            className={`flex-1 px-4 py-2.5 rounded-xl text-center whitespace-nowrap transition-colors duration-200 text-[13px] cursor-pointer ${
                                selectedTab === item.title ? 'bg-white shadow-sm text-dark font-medium' : 'text-[#7E6F67] hover:text-dark'
                            }`}
                        >
                            {item.title}
                        </button>
                    ))}
                </div>
            </div>

            {/* Dynamic KPI Cards */}
            {selectedTab !== 'Regional Suppliers' && selectedTab !== 'Inventory' && kpiCards.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                {kpiCards.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col bg-white w-full border border-bordrColor rounded-xl justify-center items-center px-3 py-3"
                    >
                        <p className={`font-inter font-bold text-xl leading-7 ${item.colorClass || 'text-dark'}`}>
                            {item.value}
                        </p>
                        <p className="font-inter font-normal text-[13px] text-[#7E6F67] text-center mt-1">
                            {item.title}
                        </p>
                    </div>
                ))}
            </div>
            )}

            {/* Tab Contents */}
            <div ref={tabContentRef} className="mt-4">
                {/* 1. Hub Details Tab */}
                {selectedTab === 'Details' && (
                    <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            {/* Hub Facility Information Card */}
                            <div className="bg-white border w-full p-8 py-8 border-bordrColor rounded-2xl flex flex-col justify-between">
                                <div>
                                    <h1 className="font-inter font-medium text-[20px] text-dark leading-6 mb-4">Central Hub Information</h1>

                                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Hub Name</h1>
                                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-1">
                                        {hubData?.hub_name}
                                    </h1>

                                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Hub Code</h1>
                                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-1">
                                        {hubData?.hub_code}
                                    </h1>

                                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Hub Manager</h1>
                                    <div className="flex gap-2 items-center mt-1">
                                        <Users className="w-4 h-4 text-[#7E6F67]" />
                                        <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5">
                                            {hubData?.manager_name}
                                            <div className={`w-2 h-2 ${hubData?.is_active ? 'bg-green-500' : 'bg-red-500'} rounded-full`} />
                                        </h1>
                                    </div>

                                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Operating Hours</h1>
                                    <div className="flex gap-2 items-center mt-1">
                                        <Clock className="w-4 h-4 text-[#7E6F67]" />
                                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5">
                                            {hubData?.operating_hours}
                                        </h1>
                                    </div>

                                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Facility Capacity</h1>
                                    <div className="flex gap-2 items-center mt-1">
                                        <Building2 className="w-4 h-4 text-[#7E6F67]" />
                                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5">
                                            {hubData?.capacity_sqft}
                                        </h1>
                                    </div>
                                </div>
                            </div>

                            {/* Contact & Location Card */}
                            <div className="bg-white border w-full p-8 py-8 border-bordrColor rounded-2xl flex flex-col justify-between">
                                <div>
                                    <h1 className="font-inter font-medium text-[20px] text-dark leading-6 mb-4">Contact & Location</h1>

                                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Address</h1>
                                    <div className="flex gap-2 items-start mt-1">
                                        <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-0.5" />
                                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5">
                                            {hubData?.address}
                                        </h1>
                                    </div>

                                    <div className="grid grid-cols-3 gap-3 mt-4">
                                        <div>
                                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">City</h1>
                                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-1">
                                                {hubData?.city}
                                            </h1>
                                        </div>
                                        <div>
                                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">State</h1>
                                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-1">
                                                {hubData?.state}
                                            </h1>
                                        </div>
                                        <div>
                                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Pincode</h1>
                                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-1">
                                                {hubData?.pincode}
                                            </h1>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 mt-4">
                                        <div>
                                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Phone</h1>
                                            <div className="flex gap-2 items-center mt-1">
                                                <PhoneIcon width={14} height={14} stroke={'#7E6F67'} />
                                                <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5">
                                                    {hubData?.phone}
                                                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                                                </h1>
                                            </div>
                                        </div>
                                        <div>
                                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Email</h1>
                                            <div className="flex gap-2 items-center mt-1">
                                                <EmailIcon width={14} height={14} stroke={'#7E6F67'} />
                                                <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5 truncate" title={hubData?.email}>
                                                    {hubData?.email}
                                                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                                                </h1>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 mt-4">
                                        <div>
                                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Stores Served</h1>
                                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-1">
                                                {hubData?.total_stores_served} Stores Connected
                                            </h1>
                                        </div>
                                        <div>
                                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Total SKUs in Hub</h1>
                                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-1">
                                                {hubData?.total_skus} Active SKUs
                                            </h1>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Hub Compliance & Registration */}
                        <div className="bg-white border w-full p-8 py-8 border-bordrColor rounded-2xl">
                            <div className="flex items-center gap-2 mb-4">
                                <ShieldCheck className="w-5 h-5 text-green" />
                                <h1 className="font-inter font-medium text-[20px] text-dark leading-6">Hub Compliance & Certification</h1>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="border border-gray-200 rounded-xl p-4">
                                    <p className="text-xs text-gray-500">GST Registration</p>
                                    <p className="text-sm font-medium text-dark mt-1">{hubData?.gst_number || '29AADCB2230M1Z2'}</p>
                                    <span className="inline-block mt-2 text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded-full font-medium">{hubData?.gst_status || 'Verified'}</span>
                                </div>
                                <div className="border border-gray-200 rounded-xl p-4">
                                    <p className="text-xs text-gray-500">FSSAI Central Warehouse License</p>
                                    <p className="text-sm font-medium text-dark mt-1">{hubData?.fssai_license || '10020042001890'}</p>
                                    <span className="inline-block mt-2 text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded-full font-medium">{hubData?.fssai_validity || 'Valid until 2028'}</span>
                                </div>
                                <div className="border border-gray-200 rounded-xl p-4">
                                    <p className="text-xs text-gray-500">Warehouse Safety Audit</p>
                                    <p className="text-sm font-medium text-dark mt-1">{hubData?.safety_audit || 'Grade A+ (ISO 9001:2015)'}</p>
                                    <span className="inline-block mt-2 text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded-full font-medium">{hubData?.audit_status || 'Passed'}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* 2. GRN Tab */}
                {selectedTab === 'GRN' && (
                    <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4">
                        <GRN embedded={true} />
                    </div>
                )}

                {/* 3. Stock Audit Tab */}
                {selectedTab === 'Stock Audit' && (
                    <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4">
                        <StockControl embedded={true} context="hub" />
                    </div>
                )}

                {/* 4. Stock Ledger Tab */}
                {selectedTab === 'Stock Ledger' && (
                    <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4">
                        <StockLedger embedded={true} />
                    </div>
                )}

                {/* 5. Stock Alerts Tab */}
                {selectedTab === 'Stock Alerts' && (
                    <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4">
                        <StockAlerts embedded={true} />
                    </div>
                )}

                {/* 6. Inventory Tab */}
                {selectedTab === 'Inventory' && (
                    <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4">
                        <InventeryDetails embedded={true} context="hub" />
                    </div>
                )}

                {/* 7. User Management Tab */}
                {selectedTab === 'User Management' && (
                    <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4">
                        <CHUserManagement embedded={true} />
                    </div>
                )}

                {/* 8. Picklist & Packing Station Tab */}
                {selectedTab === 'Picklist & Packing Station' && (
                    <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4">
                        <PicklistPacking embedded={true} />
                    </div>
                )}

                {/* 9. Batch & Expiry Management Tab */}
                {selectedTab === 'Batch & Expiry Management' && (
                    <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4">
                        <BatchExpiry embedded={true} />
                    </div>
                )}

                {/* 10. Regional Suppliers Tab (Super Admin Only) */}
                {isSuperAdmin && selectedTab === 'Regional Suppliers' && (
                    <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4">
                        <Suppliers embedded={true} defaultMainTab="regional" hideCentralSuppliers={true} filterSource={hubData?.hub_name} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default CentralHubDetails;

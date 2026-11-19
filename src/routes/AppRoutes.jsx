import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Import only the public pages and layout components (keep these eager as they're small/commonly used)
import Login from '../Pages/Login';
import Contactus from '../components/Contactus';
import Home from '../Pages/Home';
import NotFound from '../Pages/NotFound';
import ResetPassword from '../Pages/ResetPassword';
import ProtectedRoute from '../components/ProtectedRoute';
import GlobalLoadingOverlay from '../components/DeshBoardComponents/common/GlobalLoadingOverlay';

// Lazy load layouts
const StoreAdminLayout = lazy(() => import('../layouts/StoreAdminLayout'));
const SuperAdminLayout = lazy(() => import('../layouts/SuperAdminLayout'));
const ExecutiveLayout = lazy(() => import('../layouts/ExecutiveLayout'));
const InventeryMangerLayout = lazy(() => import('../layouts/InventeryMangerLayout'));

// Lazy load Store Admin pages
const StoreAdminDeshboard = lazy(() => import('../WindowPages/StoreAdmin/StoreAdminDeshboard'));
const Orders = lazy(() => import('../WindowPages/StoreAdmin/orders/Orders'));
const OrderDetails = lazy(() => import('../WindowPages/StoreAdmin/orders/OrderDetails'));
const DeliveryPartners = lazy(() => import('../WindowPages/StoreAdmin/DeliveryPartners/DeliveryPartners'));
const DeliveryPartnerDetails = lazy(() => import('../WindowPages/StoreAdmin/DeliveryPartners/DeliveryPartnerDetails'));
const Pendingapproval = lazy(() => import('../WindowPages/StoreAdmin/DeliveryPartners/Pendingapproval'));
const Customers = lazy(() => import('../WindowPages/StoreAdmin/Customers/Customers'));
const CustomerDetails = lazy(() => import('../WindowPages/StoreAdmin/Customers/CustomerDetails'));
const CustomerEdit = lazy(() => import('../WindowPages/StoreAdmin/Customers/CustomerEdit'));
const Inventery = lazy(() => import('../WindowPages/StoreAdmin/Inventery/Inventery'));
const PurchaseOreders = lazy(() => import('../WindowPages/StoreAdmin/PurchaseOreders/PurchaseOreders'));
const Suppliers = lazy(() => import('../WindowPages/StoreAdmin/Suppliers/Suppliers'));
const SupplierDetails = lazy(() => import('../WindowPages/StoreAdmin/Suppliers/SupplierDetails'));
const Add_Edit = lazy(() => import('../WindowPages/StoreAdmin/Suppliers/Add_Edit'));
const GRN = lazy(() => import('../WindowPages/StoreAdmin/GRN/GRN'));
const GRNDetails = lazy(() => import('../WindowPages/StoreAdmin/GRN/GRNDetails'));
const CreateGRN = lazy(() => import('../WindowPages/StoreAdmin/GRN/CreateGRN'));
const StockWriteOff = lazy(() => import('../WindowPages/StoreAdmin/StockWriteOff/StockWriteOff'));
const WriteOffDetails = lazy(() => import('../WindowPages/StoreAdmin/StockWriteOff/WriteOffDetails'));
const CreateWriteOff = lazy(() => import('../WindowPages/StoreAdmin/StockWriteOff/CreateWriteOff'));
const Picklist = lazy(() => import('../WindowPages/StoreAdmin/Picklist/Picklist'));
const Cycle = lazy(() => import('../WindowPages/StoreAdmin/Cycle/Cycle'));
const CycleCountDetails = lazy(() => import('../WindowPages/StoreAdmin/Cycle/CycleCountDetails'));
const ScheduleCount = lazy(() => import('../WindowPages/StoreAdmin/Cycle/ScheduleCount'));
const StockLedger = lazy(() => import('../WindowPages/StoreAdmin/StockLedger/StockLedger'));
const StockAdjustment = lazy(() => import('../WindowPages/StoreAdmin/StockLedger/StockAdjustment'));
const BatchExiry = lazy(() => import('../WindowPages/StoreAdmin/BatchExiry/BatchExiry'));
const BatchDetails = lazy(() => import('../WindowPages/StoreAdmin/BatchExiry/BatchDetails'));
const AddNewBatch = lazy(() => import('../WindowPages/StoreAdmin/BatchExiry/AddNewBatch'));
const StockAlerts = lazy(() => import('../WindowPages/StoreAdmin/StockAlerts/StockAlerts'));
const UserManagement = lazy(() => import('../WindowPages/StoreAdmin/UserManagement/UserManagement'));
const UserDetails = lazy(() => import('../WindowPages/StoreAdmin/UserManagement/UserDetails'));
const Settings = lazy(() => import('../WindowPages/StoreAdmin/Settings/Settings'));
const Profile = lazy(() => import('../WindowPages/StoreAdmin/Profile/Profile'));

// Lazy load Super Admin pages
const SuperradminDeshBoard = lazy(() => import('../WindowPages/SuperAdmin/SuperradminDeshBoard'));
const Deshboard = lazy(() => import('../WindowPages/SuperAdmin/Dashboard/Deshboard'));
const Store = lazy(() => import('../WindowPages/SuperAdmin/store/Store'));
const AddStore = lazy(() => import('../WindowPages/SuperAdmin/store/AddStore'));
const StoreDetails = lazy(() => import('../WindowPages/SuperAdmin/store/StoreDetails'));
const StoreEdit = lazy(() => import('../WindowPages/SuperAdmin/store/StoreEdit'));
const CentralHub = lazy(() => import('../WindowPages/SuperAdmin/CentralHub/CentralHub'));
const CentralHubDetails = lazy(() => import('../WindowPages/SuperAdmin/CentralHub/CentralHubDetails'));
const AddCentralHub = lazy(() => import('../WindowPages/SuperAdmin/CentralHub/AddCentralHub'));
const SuperAdmin_DeliveryPartners = lazy(() => import('../WindowPages/SuperAdmin/DeliveryPartners/DeliveryPartners'));
const Super_DeliveryPartnerDetails = lazy(() => import('../WindowPages/SuperAdmin/DeliveryPartners/DeliveryPartnerDetails'));
const Super_Pendingapproval = lazy(() => import('../WindowPages/SuperAdmin/DeliveryPartners/Pendingapproval'));
const Super_inventory_Details = lazy(() => import('../WindowPages/SuperAdmin/Inventory/InventeryDetails'));
const Super_Customers = lazy(() => import('../WindowPages/SuperAdmin/Customers/Customers'));
const Super_CustomerDetails = lazy(() => import('../WindowPages/SuperAdmin/Customers/CustomerDetails'));
const Super_CustomerEdit = lazy(() => import('../WindowPages/SuperAdmin/Customers/CustomerEdit'));
const Super_Inventory = lazy(() => import('../WindowPages/SuperAdmin/Inventory/Inventory'));
const Super_PurchaseOrders = lazy(() => import('../WindowPages/SuperAdmin/PurchaseOrders/PurchaseOrders'));
const Super_Purchase_Order_Details = lazy(() => import('../WindowPages/SuperAdmin/PurchaseOrders/PurchaseOrderDetails'));
const Super_Suppliers = lazy(() => import('../WindowPages/SuperAdmin/Suppliers/Suppliers'));
const Super_Suppliers_Details = lazy(() => import('../WindowPages/SuperAdmin/Suppliers/SupplierDetails'));
const Super_Add_Edit = lazy(() => import('../WindowPages/SuperAdmin/Suppliers/Add_Edit'));
const Super_GRN = lazy(() => import('../WindowPages/SuperAdmin/GRN/GRN'));
const Super_GRN_Details = lazy(() => import('../WindowPages/SuperAdmin/GRN/GRNDetails'));
const Super_GRN_Store = lazy(() => import('../WindowPages/SuperAdmin/GRN/GRNStore'));
const Super_Stock_WriteOff = lazy(() => import('../WindowPages/SuperAdmin/StockWrite-Off/StockWriteOff'));
const Super_Stcock_Write_Off_Details = lazy(() => import('../WindowPages/SuperAdmin/StockWrite-Off/WriteOffDetails'));
const Super_Stock_writeOff_Stores = lazy(() => import('../WindowPages/SuperAdmin/StockWrite-Off/StockWriteOffStores'));
const Super_Stock_Control = lazy(() => import('../WindowPages/SuperAdmin/StockControl/StockControl'));
const Super_Picklist_Packing = lazy(() => import('../WindowPages/SuperAdmin/PicklistPacking/PicklistPacking'));
const Super_Picklist_Details = lazy(() => import('../WindowPages/SuperAdmin/PicklistPacking/PicklistDetails'));
const Super_Cycle_Count = lazy(() => import('../WindowPages/SuperAdmin/CycleCount/CycleCount'));
const Super_Cycle_Count_Details = lazy(() => import('../WindowPages/SuperAdmin/CycleCount/CycleCountDetails'));
const Super_Schedule_Count = lazy(() => import('../WindowPages/SuperAdmin/CycleCount/ScheduleCount'));
const Super_Stock_Ledger = lazy(() => import('../WindowPages/SuperAdmin/StockLedger/StockLedger'));
const Super_Batch_Expiry = lazy(() => import('../WindowPages/SuperAdmin/BatchExpiry/BatchExpiry'));
const Super_Batch_Expirt_Details = lazy(() => import('../WindowPages/SuperAdmin/BatchExpiry/BatchDetails'));
const Super_Stock_Alerts = lazy(() => import('../WindowPages/SuperAdmin/StockAlerts/StockAlerts'));
const Super_Analytics = lazy(() => import('../WindowPages/SuperAdmin/Analytics/Analytics'));
const Super_Users_Roles = lazy(() => import('../WindowPages/SuperAdmin/UsersRoles/UsersRoles'));
const CentralHub_UserManagement = lazy(() => import('../WindowPages/SuperAdmin/CentralHub/CHUserManagement'));
const Super_Promotions = lazy(() => import('../WindowPages/SuperAdmin/Promotions/Promotions'));
const Super_PromotionDetails = lazy(() => import('../WindowPages/SuperAdmin/Promotions/PromotionDetails'));
const Super_BundleDetails = lazy(() => import('../WindowPages/SuperAdmin/Promotions/BundleDetails'));
const Super_Wallet_Rules = lazy(() => import('../WindowPages/SuperAdmin/WalletRules/WalletRules'));
const Super_Compliance = lazy(() => import('../WindowPages/SuperAdmin/Compliance/Compliance'));
const Super_Compliance_ViewDetails = lazy(() => import('../WindowPages/SuperAdmin/Compliance/ViewDetails'));
const Super_Compliance_StoreComplianceDetails = lazy(() => import('../WindowPages/SuperAdmin/Compliance/StoreComplianceDetails'));
const Super_DeshBoard = lazy(() => import('../WindowPages/SuperAdmin/Dashboard/Deshboard'));
const Super_Settings = lazy(() => import('../WindowPages/SuperAdmin/Settings/Settings'));
const Super_Profile = lazy(() => import('../WindowPages/SuperAdmin/Profile/Profile'));
const Super_WarehouseMember = lazy(() => import('../WindowPages/SuperAdmin/WarehouseMember/WarehouseMember'));
const Super_AddWarehouseMember = lazy(() => import('../WindowPages/SuperAdmin/WarehouseMember/AddWarehouseMember'));
const Super_WarehouseMemberDetails = lazy(() => import('../WindowPages/SuperAdmin/WarehouseMember/WarehouseMemberDetails'));
const Super_WarehouseMemberEdit = lazy(() => import('../WindowPages/SuperAdmin/WarehouseMember/WarehouseMemberEdit'));
const Super_Subscriptions = lazy(() => import('../WindowPages/SuperAdmin/Subscriptions/Subscriptions'));
const Super_RenewSubscription = lazy(() => import('../WindowPages/SuperAdmin/Subscriptions/RenewSubscription'));
const Super_CreateSubscription = lazy(() => import('../WindowPages/SuperAdmin/Subscriptions/CreateSubscription'));
const Super_Executives = lazy(() => import('../WindowPages/SuperAdmin/Executives/Executives'));
const Super_ExecutiveDetails = lazy(() => import('../WindowPages/SuperAdmin/Executives/ExecutiveDetails'));
const CentralHub_StoreStockOrders = lazy(() => import('../WindowPages/SuperAdmin/Orders/StoreStockOrders'));
const CentralHub_ManualPurchaseOrder = lazy(() => import('../WindowPages/SuperAdmin/PurchaseOrders/ManualPurchaseOrder'));
const LooseProducts = lazy(() => import('../WindowPages/SuperAdmin/LooseProducts/LooseProducts'));

// Lazy load Executive pages
const ExecutiveDeshboard = lazy(() => import('../WindowPages/Executive/ExecutiveDeshboard'));
const Executive_AllOrders = lazy(() => import('../WindowPages/Executive/OrdersTab/AllOrders'));
const Executive_OrderDetails = lazy(() => import('../WindowPages/Executive/OrdersTab/OrderDetails'));
const Executive_CustomerLookup = lazy(() => import('../WindowPages/Executive/CustomerLookup/CustomerLookup'));
const Executive_RegisterNewUser = lazy(() => import('../WindowPages/Executive/RegisterNewUser/RegisterNewUser'));
const Executive_AssignOrder = lazy(() => import('../WindowPages/Executive/AssignOrder/AssignOrder'));
const Executive_OrderSuccess = lazy(() => import('../WindowPages/Executive/AssignOrder/OrderSuccess'));
const Executive_Profile = lazy(() => import('../WindowPages/Executive/Profile/Profile'));

// Lazy load Inventory Manager pages
const InventerymangerDesgboard = lazy(() => import('../WindowPages/Inventerymanger/InventerymangerDesgboard'));
const Inventory_Deshboard = lazy(() => import('../WindowPages/Inventerymanger/DashBaord/DashBoard'));
const Inventory_AddProduct = lazy(() => import('../WindowPages/Inventerymanger/Products/AddProduct'));
const Inventory_AddCategory = lazy(() => import('../WindowPages/Inventerymanger/Categories/AddCategory'));
const Inventory_AddSubcategory = lazy(() => import('../WindowPages/Inventerymanger/Subcategories/AddSubcategory'));
const Inventory_AddVariation = lazy(() => import('../WindowPages/Inventerymanger/Variations/AddVariation'));
const Inventory_AddProductTag = lazy(() => import('../WindowPages/Inventerymanger/ProductTags/AddProductTag'));
const Inventory_AddUnit = lazy(() => import('../WindowPages/Inventerymanger/Units/AddUnit'));
const Inventory_Products = lazy(() => import('../WindowPages/Inventerymanger/Products/Products'));
const Inventory_ProductRequests = lazy(() => import('../WindowPages/Inventerymanger/Products/ProductRequests'));
const Inventory_ProductRequestDetails = lazy(() => import('../WindowPages/Inventerymanger/Products/ProductRequestDetails'));
const Inventory_Categories = lazy(() => import('../WindowPages/Inventerymanger/Categories/Categories'));
const Inventory_Subcategories = lazy(() => import('../WindowPages/Inventerymanger/Subcategories/Subcategories'));
const Inventory_Variations = lazy(() => import('../WindowPages/Inventerymanger/Variations/Variations'));
const Inventory_ProductTags = lazy(() => import('../WindowPages/Inventerymanger/ProductTags/ProductTags'));
const Inventory_Units = lazy(() => import('../WindowPages/Inventerymanger/Units/Units'));
const Inventory_StockAlerts = lazy(() => import('../WindowPages/Inventerymanger/StockAlerts/StockAlerts'));
const Inventory_ViewDetails = lazy(() => import('../WindowPages/Inventerymanger/StockAlerts/ViewDetails'));
const Inventory_Profile = lazy(() => import('../WindowPages/Inventerymanger/Profile/Profile'));
const Inventery_Banner = lazy(() => import('../WindowPages/Inventerymanger/Banner/Banner'));
const Inventery_Add_Banner = lazy(() => import('../WindowPages/Inventerymanger/Banner/AddBanner'));
const Inventery_Edit_Banner = lazy(() => import('../WindowPages/Inventerymanger/Banner/EditBanner'));

// Loading component
const PageLoader = () => (
    <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#3DA459] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="font-inter text-[#3A4757]">Loading page...</p>
        </div>
    </div>
);

// Suspense wrapper component
const SuspenseWrapper = ({ children }) => (
    <Suspense fallback={<PageLoader />}>
        {children}
    </Suspense>
);

const AppRoutes = () => {
    const { user, getUserRole, loading } = useAuth();

    // Show loading state for auth
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-[#3DA459] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="font-inter text-[#3A4757]">Loading...</p>
                </div>
            </div>
        );
    }

    const userRole = user ? getUserRole() : null;

    return (
        <main className="grow">
            <GlobalLoadingOverlay />
            <SuspenseWrapper>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/contact" element={<Contactus />} />

                    {/* Super Admin Routes - also accessible to OPERATIONS_MANAGER, INVENTORY_MANAGER and HUB_INVENTORY_MANAGER */}
                    {(userRole === 'SUPER_ADMIN' || userRole === 'OPERATIONS_MANAGER' || userRole === 'INVENTORY_MANAGER' || userRole === 'HUB_INVENTORY_MANAGER') && (
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <SuperAdminLayout />
                                </ProtectedRoute>
                            }
                        >
                            <Route index element={<Super_DeshBoard />} />
                            <Route path="store" element={<Store />} />
                            <Route path="store-add" element={<AddStore />} />
                            <Route path="store-details" element={<StoreDetails />} />
                            <Route path="store-edit" element={<StoreEdit />} />
                            <Route path="central-hub" element={<CentralHub />} />
                            <Route path="central-hub-add" element={<AddCentralHub />} />
                            <Route path="add-central-hub" element={<AddCentralHub />} />
                            <Route path="central-hub-details" element={<CentralHubDetails />} />
                            <Route path="delivery-partners" element={<SuperAdmin_DeliveryPartners />} />
                            <Route path="delivery-partners-details" element={<Super_DeliveryPartnerDetails />} />
                            <Route path="delivery-panding-approval" element={<Super_Pendingapproval />} />
                            <Route path="customers" element={<Super_Customers />} />
                            <Route path="customers-details" element={<Super_CustomerDetails />} />
                            <Route path="customers-edit" element={<Super_CustomerEdit />} />
                            <Route path="products" element={<Inventory_Products />} />
                            <Route path="raw-material-packing" element={<LooseProducts />} />
                            <Route path="loose-products" element={<LooseProducts />} />
                            <Route path="product-requests" element={<Inventory_ProductRequests />} />
                            <Route path="product-requests-details" element={<Inventory_ProductRequestDetails />} />
                            <Route path="product-request-details" element={<Inventory_ProductRequestDetails />} />
                            <Route path="add-product" element={<Inventory_AddProduct />} />
                            <Route path="categories" element={<Inventory_Categories />} />
                            <Route path="add-category" element={<Inventory_AddCategory />} />
                            <Route path="sub-categories" element={<Inventory_Subcategories />} />
                            <Route path="add-subcategory" element={<Inventory_AddSubcategory />} />
                            <Route path="variations" element={<Inventory_Variations />} />
                            <Route path="add-variation" element={<Inventory_AddVariation />} />
                            <Route path="product-tags" element={<Inventory_ProductTags />} />
                            <Route path="add-product-tag" element={<Inventory_AddProductTag />} />
                            <Route path="units" element={<Inventory_Units />} />
                            <Route path="add-unit" element={<Inventory_AddUnit />} />
                            <Route path="inventory" element={<Super_Inventory />} />
                            <Route path="inventory-details" element={<Super_inventory_Details />} />
                            <Route path="purchase-orders" element={<Super_PurchaseOrders />} />
                            <Route path="stock-orders" element={<Super_PurchaseOrders />} />
                            <Route path="restock-orders" element={<Super_PurchaseOrders />} />
                            <Route path="purchase-order-details" element={<Super_Purchase_Order_Details />} />
                            <Route path="restock-order-details" element={<Super_Purchase_Order_Details />} />
                            <Route path="manual-purchase-order" element={<CentralHub_ManualPurchaseOrder />} />
                            <Route path="suppliers" element={<Super_Suppliers />} />
                            <Route path="suppliers-details" element={<Super_Suppliers_Details />} />
                            <Route path="suppliers-add-edit" element={<Super_Add_Edit />} />
                            {/* GRN moved under Store → GRN (view-only, nested). Routes kept for backwards compat, sidebar no longer shows top-level GRN */}
                            <Route path="grn" element={<Super_GRN />} />
                            <Route path="grn-details" element={<Super_GRN_Details />} />
                            <Route path="grn-store" element={<Super_GRN_Store />} />
                            <Route path="stock-control" element={<Super_Stock_Control />} />
                            <Route path="stock_control" element={<Super_Stock_Control />} />
                            <Route path="stock-audit" element={<Super_Stock_Control />} />
                            <Route path="stock_audit" element={<Super_Stock_Control />} />
                            <Route path="stock-control/schedule" element={<Super_Schedule_Count />} />
                            <Route path="stock-control-schedule" element={<Super_Schedule_Count />} />
                            <Route path="stock-audit/schedule" element={<Super_Schedule_Count />} />
                            <Route path="stock-Write-Off" element={<Super_Stock_Control />} />
                            <Route path="stock-writeoff-details" element={<Super_Stcock_Write_Off_Details />} />
                            <Route path="stock-writeoff-stores" element={<Super_Stock_writeOff_Stores />} />
                            <Route path="picklist-packing" element={<Super_Picklist_Packing />} />
                            <Route path="picklist-details" element={<Super_Picklist_Details />} />
                            <Route path="store-stock-orders" element={<CentralHub_StoreStockOrders />} />
                            <Route path="Cycle-Count" element={<Super_Stock_Control />} />
                            <Route path="cycle-count" element={<Super_Stock_Control />} />
                            <Route path="cycle-count/schedule" element={<Super_Schedule_Count />} />
                            <Route path="cycle-schedule-count" element={<Super_Schedule_Count />} />
                            <Route path="cycle-count-details" element={<Super_Cycle_Count_Details />} />
                            <Route path="cycle-count-detail" element={<Super_Cycle_Count_Details />} />
                            <Route path="stock-audit-details" element={<Super_Cycle_Count_Details />} />
                            <Route path="stock-audit-detail" element={<Super_Cycle_Count_Details />} />
                            <Route path="stock-control-details" element={<Super_Cycle_Count_Details />} />
                            <Route path="stock-control-detail" element={<Super_Cycle_Count_Details />} />
                            <Route path="Stock-Ledger" element={<Super_Stock_Ledger />} />
                            <Route path="Batch-Expiry" element={<Super_Batch_Expiry />} />
                            <Route path="batch-expiry-details" element={<Super_Batch_Expirt_Details />} />
                            <Route path="stock-alerts" element={<Super_Stock_Alerts />} />
                            <Route path="analytics" element={<Super_Analytics />} />
                            <Route path="users-roles" element={<Super_Users_Roles />} />
                            <Route path="user-management" element={<CentralHub_UserManagement />} />
                            <Route path="executives" element={<Super_Executives />} />
                            <Route path="executive-details" element={<Super_ExecutiveDetails />} />
<Route path="warehouse-member" element={<Super_WarehouseMember />} />
<Route path="warehouse-member/add" element={<Super_AddWarehouseMember />} />
<Route path="warehouse-member-details" element={<Super_WarehouseMemberDetails />} />
<Route path="warehouse-member-edit" element={<Super_WarehouseMemberEdit />} />
                            <Route path="subscriptions" element={<Super_Subscriptions />} />
                            <Route path="subscriptions/create" element={<Super_CreateSubscription />} />
                            <Route path="subscriptions/renew" element={<Super_RenewSubscription />} />
                            <Route path="promotions" element={<Super_Promotions />} />
                            <Route path="promotions-details" element={<Super_PromotionDetails />} />
                            <Route path="promotions-bundle-details" element={<Super_BundleDetails />} />
                            <Route path="wallet-rules" element={<Super_Wallet_Rules />} />
                            <Route path="compliance" element={<Super_Compliance />} />
                            <Route path="compliance-store-comliance" element={<Super_Compliance_StoreComplianceDetails />} />
                            <Route path="compliance-view-details" element={<Super_Compliance_ViewDetails />} />
                            <Route path="settings" element={<Super_Settings />} />
                            <Route path="profile" element={<Super_Profile />} />
                        </Route>
                    )}

                    {/* Store Admin Routes */}
                    {userRole === 'STORE_ADMIN' && (
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <StoreAdminLayout />
                                </ProtectedRoute>
                            }
                        >
                            <Route index element={<StoreAdminDeshboard />} />
                            <Route path="orders" element={<Orders />} />
                            <Route path="order-details" element={<OrderDetails />} />
                            <Route path="delivery-partners" element={<DeliveryPartners />} />
                            <Route path="delivery-partners-details" element={<DeliveryPartnerDetails />} />
                            <Route path="delivery-panding-approval" element={<Pendingapproval />} />
                            <Route path="customers-stock" element={<Customers />} />
                            <Route path="customers-details" element={<CustomerDetails />} />
                            <Route path="customers-edit" element={<CustomerEdit />} />
                            <Route path="products" element={<Inventory_Products />} />
                            <Route path="add-product" element={<Inventory_AddProduct />} />
                            <Route path="product-requests" element={<Inventory_ProductRequests />} />
                            <Route path="product-requests-details" element={<Inventory_ProductRequestDetails />} />
                            <Route path="raw-material-packing" element={<LooseProducts />} />
                            <Route path="loose-products" element={<LooseProducts />} />
                            <Route path="inventory" element={<Inventery />} />
                            <Route path="purchase-orders" element={<PurchaseOreders />} />
                            <Route path="stock-orders" element={<PurchaseOreders />} />
                            <Route path="suppliers" element={<Suppliers />} />
                            <Route path="suppliers-details" element={<SupplierDetails />} />
                            <Route path="suppliers-add-edit" element={<Add_Edit />} />
                            <Route path="grn" element={<GRN />} />
                            <Route path="grn-details" element={<GRNDetails />} />
                            <Route path="grn-craete" element={<CreateGRN />} />
                            <Route path="stock-writeoff" element={<StockWriteOff />} />
                            <Route path="stock-writeoff-details" element={<WriteOffDetails />} />
                            <Route path="stock-writeoff-create" element={<CreateWriteOff />} />
                            <Route path="picklist" element={<Picklist />} />
                            <Route path="picklist-details" element={<Super_Picklist_Details />} />
                            <Route path="cycle-count" element={<Cycle />} />
                            <Route path="cycle-count/schedule" element={<ScheduleCount />} />
                            <Route path="cycle-count-details" element={<CycleCountDetails />} />
                            <Route path="cycle-count-detail" element={<CycleCountDetails />} />
                            <Route path="cycle-schedule-count" element={<ScheduleCount />} />
                            <Route path="stock-control/schedule" element={<ScheduleCount />} />
                            <Route path="stock-ledger" element={<StockLedger />} />
                            <Route path="stock-ledger-adjustment" element={<StockAdjustment />} />
                            <Route path="batch-expiry" element={<BatchExiry />} />
                            <Route path="batch-expiry-details" element={<BatchDetails />} />
                            <Route path="batch-expiry/add" element={<AddNewBatch />} />
                            <Route path="stock-alerts" element={<StockAlerts />} />
                            <Route path="user-management" element={<UserManagement />} />
                            <Route path="user-details" element={<UserDetails />} />
                            <Route path="settings" element={<Settings />} />
                            <Route path="profile" element={<Profile />} />
                        </Route>
                    )}

                    {/* Executive Routes */}
                    {userRole === 'EXECUTIVE' && (
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <ExecutiveLayout />
                                </ProtectedRoute>
                            }
                        >
                            <Route index element={<ExecutiveDeshboard />} />
                            <Route path="all-orders" element={<Executive_AllOrders />} />
                            <Route path="order-details" element={<Executive_OrderDetails />} />
                            <Route path="customer-lookup" element={<Executive_CustomerLookup />} />
                            <Route path="register-new-user" element={<Executive_RegisterNewUser />} />
                            <Route path="assign-order" element={<Executive_AssignOrder />} />
                            <Route path="order-success" element={<Executive_OrderSuccess />} />
                            <Route path="profile" element={<Executive_Profile />} />
                        </Route>
                    )}

                    {/* Inventory Manager Routes */}
                    {userRole === 'INVENTORY_MANAGER' && (
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <InventeryMangerLayout />
                                </ProtectedRoute>
                            }
                        >
                            <Route index element={<Inventory_Deshboard />} />
                            <Route path="add-product" element={<Inventory_AddProduct />} />
                            <Route path="add-category" element={<Inventory_AddCategory />} />
                            <Route path="add-banner" element={<Inventery_Add_Banner />} />
                            <Route path="edit-banner" element={<Inventery_Edit_Banner />} />
                            <Route path="banner" element={<Inventery_Banner />} />
                            <Route path="products" element={<Inventory_Products />} />
                            <Route path="raw-material-packing" element={<LooseProducts />} />
                            <Route path="loose-products" element={<LooseProducts />} />
                            <Route path="product-requests" element={<Inventory_ProductRequests />} />
                            <Route path="product-requests-details" element={<Inventory_ProductRequestDetails />} />
                            <Route path="product-request-details" element={<Inventory_ProductRequestDetails />} />
                            <Route path="categories" element={<Inventory_Categories />} />
                            <Route path="sub-categories" element={<Inventory_Subcategories />} />
                            <Route path="add-subcategory" element={<Inventory_AddSubcategory />} />
                            <Route path="variations" element={<Inventory_Variations />} />
                            <Route path="add-variation" element={<Inventory_AddVariation />} />
                            <Route path="brands" element={<Inventory_Variations />} />
                            <Route path="product-tags" element={<Inventory_ProductTags />} />
                            <Route path="add-product-tag" element={<Inventory_AddProductTag />} />
                            <Route path="units" element={<Inventory_Units />} />
                            <Route path="add-unit" element={<Inventory_AddUnit />} />
                            <Route path="stock-alerts" element={<Inventory_StockAlerts />} />
                            <Route path="stock-view-details" element={<Inventory_ViewDetails />} />
                            <Route path="grn" element={<Super_GRN />} />
                            <Route path="grn-details" element={<Super_GRN_Details />} />
                            <Route path="profile" element={<Inventory_Profile />} />
                        </Route>
                    )}

                    {/* Fallback for unauthenticated or unmatched /dashboard paths */}
                    <Route
                        path="/dashboard/*"
                        element={<NotFound />}
                    />
                    <Route
                        path="/dashboard"
                        element={<Navigate to={user ? (userRole === 'STORE_ADMIN' ? "/dashboard/orders" : "/dashboard") : "/login"} replace />}
                    />

                    {/* Catch all route */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </SuspenseWrapper>
        </main>
    );
};

export default AppRoutes;
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Import only the public pages and layout components
import Login from '../Pages/Login';
import Contactus from '../components/Contactus';
import Home from '../Pages/Home';
import NotFound from '../Pages/NotFound';
import ResetPassword from '../Pages/ResetPassword';

// Import role-specific layouts and pages
import ProtectedRoute from '../components/ProtectedRoute';
import StoreAdminLayout from '../layouts/StoreAdminLayout';
import SuperAdminLayout from '../layouts/SuperAdminLayout';
import ExecutiveLayout from '../layouts/ExecutiveLayout';
import InventeryMangerLayout from '../layouts/InventeryMangerLayout';

// Import Store Admin pages
import StoreAdminDeshboard from '../WindowPages/StoreAdmin/StoreAdminDeshboard';
import Orders from '../WindowPages/StoreAdmin/orders/Orders';
import OrderDetails from '../WindowPages/StoreAdmin/orders/OrderDetails';
import DeliveryPartners from '../WindowPages/StoreAdmin/DeliveryPartners/DeliveryPartners';
import DeliveryPartnerDetails from '../WindowPages/StoreAdmin/DeliveryPartners/DeliveryPartnerDetails';
import Pendingapproval from '../WindowPages/StoreAdmin/DeliveryPartners/Pendingapproval';
import Customers from '../WindowPages/StoreAdmin/Customers/Customers';
import CustomerDetails from '../WindowPages/StoreAdmin/Customers/CustomerDetails';
import CustomerEdit from '../WindowPages/StoreAdmin/Customers/CustomerEdit';
import Inventery from '../WindowPages/StoreAdmin/Inventery/Inventery';
import PurchaseOreders from '../WindowPages/StoreAdmin/PurchaseOreders/PurchaseOreders';
import Suppliers from '../WindowPages/StoreAdmin/Suppliers/Suppliers';
import SupplierDetails from '../WindowPages/StoreAdmin/Suppliers/SupplierDetails';
import Add_Edit from '../WindowPages/StoreAdmin/Suppliers/Add_Edit';
import GRN from '../WindowPages/StoreAdmin/GRN/GRN';
import GRNDetails from '../WindowPages/StoreAdmin/GRN/GRNDetails';
import CreateGRN from '../WindowPages/StoreAdmin/GRN/CreateGRN';
import StockWriteOff from '../WindowPages/StoreAdmin/StockWriteOff/StockWriteOff';
import WriteOffDetails from '../WindowPages/StoreAdmin/StockWriteOff/WriteOffDetails';
import CreateWriteOff from '../WindowPages/StoreAdmin/StockWriteOff/CreateWriteOff';
import Picklist from '../WindowPages/StoreAdmin/Picklist/Picklist';
import Cycle from '../WindowPages/StoreAdmin/Cycle/Cycle';
import CycleCountDetails from '../WindowPages/StoreAdmin/Cycle/CycleCountDetails';
import ScheduleCount from '../WindowPages/StoreAdmin/Cycle/ScheduleCount';
import StockLedger from '../WindowPages/StoreAdmin/StockLedger/StockLedger';
import StockAdjustment from '../WindowPages/StoreAdmin/StockLedger/StockAdjustment';
import BatchExiry from '../WindowPages/StoreAdmin/BatchExiry/BatchExiry';
import BatchDetails from '../WindowPages/StoreAdmin/BatchExiry/BatchDetails';
import AddNewBatch from '../WindowPages/StoreAdmin/BatchExiry/AddNewBatch';
import StockAlerts from '../WindowPages/StoreAdmin/StockAlerts/StockAlerts';
import UserManagement from '../WindowPages/StoreAdmin/UserManagement/UserManagement';
import UserDetails from '../WindowPages/StoreAdmin/UserManagement/UserDetails';
import Settings from '../WindowPages/StoreAdmin/Settings/Settings';
import Profile from '../WindowPages/StoreAdmin/Profile/Profile';

// Import Super Admin pages
import SuperradminDeshBoard from '../WindowPages/SuperAdmin/SuperradminDeshBoard';
import Deshboard from '../WindowPages/SuperAdmin/Dashboard/Deshboard';
import Store from '../WindowPages/SuperAdmin/store/Store';
import StoreDetails from '../WindowPages/SuperAdmin/store/StoreDetails';
import StoreEdit from '../WindowPages/SuperAdmin/store/Storeedit';
import SuperAdmin_DeliveryPartners from '../WindowPages/SuperAdmin/DeliveryPartners/DeliveryPartners';
import Super_DeliveryPartnerDetails from '../WindowPages/SuperAdmin/DeliveryPartners/DeliveryPartnerDetails';
import Super_Pendingapproval from '../WindowPages/SuperAdmin/DeliveryPartners/Pendingapproval';
import Super_inventory_Details from '../WindowPages/SuperAdmin/Inventory/InventeryDetails';

import Super_Customers from '../WindowPages/SuperAdmin/Customers/Customers';
import Super_Inventory from '../WindowPages/SuperAdmin/Inventory/Inventory';
import Super_PurchaseOrders from '../WindowPages/SuperAdmin/PurchaseOrders/PurchaseOrders';
import Super_Purchase_Order_Details from '../WindowPages/SuperAdmin/PurchaseOrders/PurchaseOrderDetails';
import Super_Suppliers from '../WindowPages/SuperAdmin/Suppliers/Suppliers';
import Super_Suppliers_Details from '../WindowPages/SuperAdmin/Suppliers/SupplierDetails';
import Super_Add_Edit from '../WindowPages/SuperAdmin/Suppliers/Add_Edit';
import Super_GRN from '../WindowPages/SuperAdmin/GRN/GRN';
import Super_GRN_Details from '../WindowPages/SuperAdmin/GRN/GRNDetails';
import Super_GRN_Store from '../WindowPages/SuperAdmin/GRN/GRNStore';

import Super_Stock_WriteOff from '../WindowPages/SuperAdmin/StockWrite-Off/StockWriteOff';
import Super_Stcock_Write_Off_Details from '../WindowPages/SuperAdmin/StockWrite-Off/WriteOffDetails';
import Super_Stock_writeOff_Stores from '../WindowPages/SuperAdmin/StockWrite-Off/StockWriteOffStores';
import Super_Picklist_Packing from '../WindowPages/SuperAdmin/PicklistPacking/PicklistPacking';
import Super_Cycle_Count from '../WindowPages/SuperAdmin/CycleCount/CycleCount';
import Super_Cycle_Count_Details from '../WindowPages/SuperAdmin/CycleCount/CycleCountDetails';
import Super_Stock_Ledger from '../WindowPages/SuperAdmin/StockLedger/StockLedger';
import Super_Batch_Expiry from '../WindowPages/SuperAdmin/BatchExpiry/BatchExpiry';
import Super_Batch_Expirt_Details from '../WindowPages/SuperAdmin/BatchExpiry/BatchDetails';
import Super_Stock_Alerts from '../WindowPages/SuperAdmin/StockAlerts/StockAlerts';
import Super_Analytics from '../WindowPages/SuperAdmin/Analytics/Analytics';
import Super_Users_Roles from '../WindowPages/SuperAdmin/UsersRoles/UsersRoles';
import Super_Promotions from '../WindowPages/SuperAdmin/Promotions/Promotions';
import Super_PromotionDetails from '../WindowPages/SuperAdmin/Promotions/PromotionDetails';
import Super_BundleDetails from '../WindowPages/SuperAdmin/Promotions/BundleDetails';

import Super_Wallet_Rules from '../WindowPages/SuperAdmin/WalletRules/WalletRules';
import Super_Compliance from '../WindowPages/SuperAdmin/Compliance/Compliance';
import Super_Compliance_ViewDetails from '../WindowPages/SuperAdmin/Compliance/ViewDetails';
import Super_Compliance_StoreComplianceDetails from '../WindowPages/SuperAdmin/Compliance/StoreComplianceDetails';
import Super_DeshBoard from '../WindowPages/SuperAdmin/Dashboard/Deshboard';

import Super_Settings from '../WindowPages/SuperAdmin/Settings/Settings';
import Super_Profile from '../WindowPages/SuperAdmin/Profile/Profile';






// Import Executive pages
import ExecutiveDeshboard from '../WindowPages/Executive/ExecutiveDeshboard';

// Import Inventory Manager pages
import InventerymangerDesgboard from '../WindowPages/Inventerymanger/InventerymangerDesgboard';
import Inventory_Deshboard from '../WindowPages/Inventerymanger/DashBaord/DashBoard';
import Inventory_AddProduct from '../WindowPages/Inventerymanger/DashBaord/AddProduct';
import Inventory_Products from '../WindowPages/Inventerymanger/Products/Products';
import Inventory_Categories from '../WindowPages/Inventerymanger/Categories/Categories';
import Inventory_Subcategories from '../WindowPages/Inventerymanger/Subcategories/Subcategories';
import Inventory_Brands from '../WindowPages/Inventerymanger/Brands/Brands';
import Inventory_Units from '../WindowPages/Inventerymanger/Units/Units';
import Inventory_StockAlerts from '../WindowPages/Inventerymanger/StockAlerts/StockAlerts';
import Inventory_ViewDetails from '../WindowPages/Inventerymanger/StockAlerts/ViewDetails';
import Inventory_Profile from '../WindowPages/Inventerymanger/Profile/Profile';

const AppRoutes = () => {
    const { user, getUserRole, loading } = useAuth();

    // Show loading state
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
    console.log('Current user role:', userRole);

    return (
        <main className="grow">
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/contact" element={<Contactus />} />

                {/* Super Admin Routes */}
                {userRole === 'super-admin' && (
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
                        <Route path="store-details" element={<StoreDetails />} />
                        <Route path="store-edit" element={<StoreEdit />} />
                        <Route path="delivery-partners" element={<SuperAdmin_DeliveryPartners />} />
                        <Route path="delivery-partners-details" element={<Super_DeliveryPartnerDetails />} />
                        <Route path="delivery-panding-approval" element={<Super_Pendingapproval />} />


                        <Route path="customers" element={<Super_Customers />} />

                        {/* invenetory screen  */}
                        <Route path="inventory" element={<Super_Inventory />} />
                        <Route path="inventory-details" element={<Super_inventory_Details />} />

                        {/* purches order screens  */}
                        <Route path="purchase-orders" element={<Super_PurchaseOrders />} />
                        <Route path="purchase-order-details" element={<Super_Purchase_Order_Details />} />

                        {/* Suppliers screen  */}
                        <Route path="suppliers" element={<Super_Suppliers />} />
                        <Route path="suppliers-details" element={<Super_Suppliers_Details />} />
                        <Route path="suppliers-add-edit" element={<Super_Add_Edit />} />


                        {/* GRN screen   */}
                        <Route path="grn" element={<Super_GRN />} />
                        <Route path="grn-details" element={<Super_GRN_Details />} />
                        <Route path="grn-store" element={<Super_GRN_Store />} />


                        <Route path="stock-Write-Off" element={<Super_Stock_WriteOff />} />
                        <Route path="stock-writeoff-details" element={<Super_Stcock_Write_Off_Details />} />
                        <Route path="stock-writeoff-stores" element={<Super_Stock_writeOff_Stores />} />


                        <Route path="picklist-packing" element={<Super_Picklist_Packing />} />
                        <Route path="Cycle-Count" element={<Super_Cycle_Count />} />
                        <Route path="cycle-count-details" element={<Super_Cycle_Count_Details />} />


                        <Route path="Stock-Ledger" element={<Super_Stock_Ledger />} />
                        <Route path="Batch-Expiry" element={<Super_Batch_Expiry />} />
                        <Route path="batch-expiry-details" element={<Super_Batch_Expirt_Details />} />

                        <Route path="stock-alerts" element={<Super_Stock_Alerts />} />
                        <Route path="analytics" element={<Super_Analytics />} />
                        <Route path="users-roles" element={<Super_Users_Roles />} />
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
                {userRole === 'store-admin' && (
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
                        <Route path="inventory" element={<Inventery />} />
                        <Route path="purchase-orders" element={<PurchaseOreders />} />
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
                        <Route path="cycle-count" element={<Cycle />} />
                        <Route path="cycle-count-detail" element={<CycleCountDetails />} />
                        <Route path="cycle-schedule-count" element={<ScheduleCount />} />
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
                {userRole === 'executive' && (
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <ExecutiveLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<ExecutiveDeshboard />} />
                    </Route>
                )}

                {/* Inventory Manager Routes */}
                {userRole === 'inventory-manager' && (
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <InventeryMangerLayout />
                            </ProtectedRoute>
                        }
                    >
                        {/* <Route index element={<InventerymangerDesgboard />} /> */}
                        <Route index element={<Inventory_Deshboard />} />
                        <Route path="add-product" element={<Inventory_AddProduct />} />


                        <Route path="products" element={<Inventory_Products />} />
                        <Route path="categories" element={<Inventory_Categories />} />
                        <Route path="sub-categories" element={<Inventory_Subcategories />} />
                        <Route path="brands" element={<Inventory_Brands />} />
                        <Route path="units" element={<Inventory_Units />} />
                        <Route path="stock-alerts" element={<Inventory_StockAlerts />} />
                        <Route path="stock-view-details" element={<Inventory_ViewDetails />} />
                        <Route path="profile" element={<Inventory_Profile />} />





                    </Route>
                )}

                {/* Catch all route */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </main>
    );
};

export default AppRoutes;
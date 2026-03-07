import React from 'react';
import { Routes, Route } from 'react-router-dom';
import WebPage from '../components/WebPage';
import Login from '../Pages/Login';
import Userlayout from '../layouts/Userlayout';
import Contactus from '../components/Contactus';
import Home from '../Pages/Home';
import AdminLayouts from '../layouts/AdminLayouts';
import ProtectedRoute from '../components/ProtectedRoute';
import Footer from '../components/Footer';
import WebNav from '../components/WebNav';
import NotFound from '../Pages/NotFound';
import DeshboardLayout from '../Pages/DeshboardLayout';
import SuperAdminLayout from '../layouts/SuperAdminLayout';
import StoreAdminLayout from '../layouts/StoreAdminLayout';
import InventeryMangerLayout from '../layouts/InventeryMangerLayout';
import ExecutiveLayout from '../layouts/ExecutiveLayout';
import InventerymangerDesgboard from '../WindowPages/Inventerymanger /InventerymangerDesgboard';
import ExecutiveDeshboard from '../WindowPages/Executive/ExecutiveDeshboard';
import StoreAdminDeshboard from '../WindowPages/StoreAdmin/StoreAdminDeshboard';
import SuperradminDeshBoard from '../WindowPages/SuperAdmin/SuperradminDeshBoard';
import Orders from '../WindowPages/StoreAdmin/orders/Orders';
import DeliveryPartners from '../WindowPages/StoreAdmin/DeliveryPartners/DeliveryPartners';
import Customers from '../WindowPages/StoreAdmin/Customers/Customers';
import Inventery from '../WindowPages/StoreAdmin/Inventery/Inventery';
import PurchaseOreders from '../WindowPages/StoreAdmin/PurchaseOreders/PurchaseOreders';
import Suppliers from '../WindowPages/StoreAdmin/Suppliers/Suppliers';
import GRN from '../WindowPages/StoreAdmin/GRN/GRN';
import StockWriteOff from '../WindowPages/StoreAdmin/StockWriteOff/StockWriteOff';
import Picklist from '../WindowPages/StoreAdmin/Picklist/Picklist';
import Cycle from '../WindowPages/StoreAdmin/Cycle/Cycle';
import StockLedger from '../WindowPages/StoreAdmin/StockLedger/StockLedger';
import BatchExiry from '../WindowPages/StoreAdmin/BatchExiry/BatchExiry';
import StockAlerts from '../WindowPages/StoreAdmin/StockAlerts/StockAlerts';
import UserManagement from '../WindowPages/StoreAdmin/UserManagement/UserManagement'
import Settings from '../WindowPages/StoreAdmin/Settings/Settings'
import OrderDetails from '../WindowPages/StoreAdmin/orders/OrderDetails';
import Store from '../WindowPages/SuperAdmin/store/Store';
import StoreDetails from '../WindowPages/SuperAdmin/store/StoreDetails';
import StoreEdit from '../WindowPages/SuperAdmin/store/Storeedit';
import Pendingapproval from '../WindowPages/StoreAdmin/DeliveryPartners/Pendingapproval';
import DeliveryPartnerDetails from '../WindowPages/StoreAdmin/DeliveryPartners/DeliveryPartnerDetails';
import { useAuth } from '../context/AuthContext';
import UserDetails from '../WindowPages/StoreAdmin/UserManagement/UserDetails';
import CustomerDetails from '../WindowPages/StoreAdmin/Customers/CustomerDetails';
import CustomerEdit from '../WindowPages/StoreAdmin/Customers/CustomerEdit';
import SupplierDetails from '../WindowPages/StoreAdmin/Suppliers/SupplierDetails';
import Add_Edit from '../WindowPages/StoreAdmin/Suppliers/Add_Edit';
import GRNDetails from '../WindowPages/StoreAdmin/GRN/GRNDetails';
import CreateGRN from '../WindowPages/StoreAdmin/GRN/CreateGRN';
import WriteOffDetails from '../WindowPages/StoreAdmin/StockWriteOff/WriteOffDetails';
import CreateWriteOff from '../WindowPages/StoreAdmin/StockWriteOff/CreateWriteOff';
import CycleCountDetails from '../WindowPages/StoreAdmin/Cycle/CycleCountDetails';
import ScheduleCount from '../WindowPages/StoreAdmin/Cycle/ScheduleCount';
import StockAdjustment from '../WindowPages/StoreAdmin/StockLedger/StockAdjustment';
import BatchDetails from '../WindowPages/StoreAdmin/BatchExiry/BatchDetails';
import AddNewBatch from '../WindowPages/StoreAdmin/BatchExiry/AddNewBatch';
import ResetPassword from '../Pages/ResetPassword';

// Get user role from auth context or localStorage
const getUserRole = () => {
    // Replace this with your actual auth logic
    // return localStorage.getItem('userRole') || 'user';

    // return 'super-admin'
    return 'store-admin'
    // return 'inventory-manager'; // Default role
    // return 'executiv'; // Default role

};

function ChooseByRole(role) {
    switch (role) {
        case 'super-admin':
            return (
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <SuperAdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<SuperradminDeshBoard />} />
                    <Route path="store" element={<Store />} />
                    <Route path="store-details" element={<StoreDetails />} />
                    <Route path="store-edit" element={<StoreEdit />} />







                </Route>
            );
        case 'store-admin':
            return (
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <StoreAdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<StoreAdminDeshboard />} />

                    {/* Orser tabs screens  */}
                    <Route path="orders" element={<Orders />} />
                    <Route path="order-details" element={<OrderDetails />} />


                    {/* Delivery tab screens  */}
                    <Route path="delivery-partners" element={<DeliveryPartners />} />
                    <Route path="delivery-partners-details" element={<DeliveryPartnerDetails />} />
                    <Route path="delivery-panding-approval" element={<Pendingapproval />} />



                    {/* Customer screens  */}

                    <Route path="customers-stock" element={<Customers />} />
                    <Route path="customers-details" element={<CustomerDetails />} />
                    <Route path="customers-edit" element={<CustomerEdit />} />




                    <Route path="inventory" element={<Inventery />} />
                    <Route path="purchase-orders" element={<PurchaseOreders />} />

                    {/* Supplier  */}
                    <Route path="suppliers" element={<Suppliers />} />
                    <Route path="suppliers-details" element={<SupplierDetails />} />
                    <Route path="suppliers-add-edit" element={<Add_Edit />} />



                    {/* GRN SCREENS  */}
                    <Route path="grn" element={<GRN />} />
                    <Route path="grn-details" element={<GRNDetails />} />
                    <Route path="grn-craete" element={<CreateGRN />} />

                    {/* stock-writeoff screns  */}
                    <Route path="stock-writeoff" element={<StockWriteOff />} />
                    <Route path="stock-writeoff-details" element={<WriteOffDetails />} />
                    <Route path="stock-writeoff-create" element={<CreateWriteOff />} />

                    <Route path="picklist" element={<Picklist />} />

                    {/* cycle Count  */}
                    <Route path="cycle-count" element={<Cycle />} />
                    <Route path="cycle-count-detail" element={<CycleCountDetails />} />
                    <Route path="cycle-schedule-count" element={<ScheduleCount />} />

                    {/* Stck Leader  */}
                    <Route path="stock-ledger" element={<StockLedger />} />
                    <Route path="stock-ledger-adjustment" element={<StockAdjustment />} />


                    {/* batch expiry screen   */}
                    <Route path="batch-expiry" element={<BatchExiry />} />
                    {/* <Route path="batch-expiry-details" element={<BatchDetails />} /> */}
                    <Route path="batch-expiry-details" element={<BatchDetails />} />
                    <Route path="batch-expiry/add" element={<AddNewBatch />} />

                    <Route path="stock-alerts" element={<StockAlerts />} />

                    {/* User management screens  */}
                    <Route path="user-management" element={<UserManagement />} />
                    <Route path="user-details" element={<UserDetails />} />

                    <Route path="settings" element={<Settings />} />
                </Route>
            );
        case 'inventory-manager':
            return (
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <InventeryMangerLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<InventerymangerDesgboard />} />

                </Route>
            );
        default:
            return (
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
            );
    }
}

const AppRoutes = () => {
    const { user, getUserRole, loading } = useAuth();
    // const userRole = getUserRole();


    // Show loading state
    if (loading) {
        return <div>Loading...</div>;
    }
    // const isSuperAdmin = userRole === 'super-admin';\
    const userRole = user ? getUserRole() : null;
    console.log('Current user role:', userRole); // Should log 'super-admin' for SA

    return (
        <>
            {/* Uncomment if you want navigation on all pages */}
            {/* <WebNav /> */}
            <main className="flex-grow">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/contact" element={<Contactus />} />

                    {/* Super Admin Specific Routes */}
                    {/* {isSuperAdmin && (
                        <Route
                            path="/superadmin"
                            element={
                                <ProtectedRoute>
                                    <SuperAdminLayout />
                                </ProtectedRoute>
                            }
                        >
                            <Route index element={<Deshboard />} />
                            <Route path="users" element={<UserManagement />} />
                            <Route path="settings" element={<Settings />} />
                        </Route>
                    )} */}

                    {/* Role-based Dashboard Routes */}
                    {ChooseByRole(userRole)}

                    {/* Catch all route */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            {/* Uncomment if you want footer on all pages */}
            {/* <Footer /> */}
        </>
    );
};

export default AppRoutes;
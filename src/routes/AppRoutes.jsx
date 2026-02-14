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
import Deshboard from '../WindowPages/Deshboard/Deshboard';
import Orders from '../WindowPages/orders/Orders';
import DeliveryPartners from '../WindowPages/DeliveryPartners/DeliveryPartners';
import Customers from '../WindowPages/Customers/Customers';
import Inventery from '../WindowPages/Inventery/Inventery';
import PurchaseOreders from '../WindowPages/PurchaseOreders/PurchaseOreders';
import Suppliers from '../WindowPages/Suppliers/Suppliers';
import GRN from '../WindowPages/GRN/GRN';
import StockWriteOff from '../WindowPages/StockWriteOff/StockWriteOff';
import Picklist from '../WindowPages/Picklist/Picklist';
import Cycle from '../WindowPages/Cycle/Cycle';
import StockLedger from '../WindowPages/StockLedger/StockLedger';
import StockAlerts from '../WindowPages/StockAlerts/StockAlerts';
import UserManagement from '../WindowPages/UserManagement/UserManagement';
import Settings from '../WindowPages/Settings/Settings';
import BatchExiry from '../WindowPages/BatchExiry/BatchExiry';
import OrderDetails from '../WindowPages/orders/OrderDetails';

const AppRoutes = () => {
    return (
        <>
            {/* <WebNav /> */}
            <main className="flex-grow">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/contact" element={<Contactus />} />

                    {/* Protected Routes */}
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <DeshboardLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Deshboard />} />
                        <Route path="orders" element={<Orders />} />
                        <Route path="order-details" element={<OrderDetails />} />
                        <Route path="delivery-partners" element={<DeliveryPartners />} />
                        <Route path="customers-stock" element={<Customers />} />
                        <Route path="inventory" element={<Inventery />} />
                        <Route path="purchase-orders" element={<PurchaseOreders />} />
                        <Route path="suppliers" element={<Suppliers />} />
                        <Route path="grn" element={<GRN />} />
                        <Route path="stock-writeoff" element={<StockWriteOff />} />
                        <Route path="picklist" element={<Picklist />} />
                        <Route path="cycle-count" element={<Cycle />} />
                        <Route path="stock-ledger" element={<StockLedger />} />
                        <Route path="batch-expiry" element={<BatchExiry />} />
                        <Route path="stock-alerts" element={<StockAlerts />} />
                        <Route path="user-management" element={<UserManagement />} />
                        <Route path="settings" element={<Settings />} />
                    </Route>

                    {/* Catch all route */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
        </>
    );
};

export default AppRoutes;
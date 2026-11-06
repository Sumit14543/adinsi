import React from 'react'
import { Route } from 'react-router-dom'
import ProtectedRoute from '../../components/ProtectedRoute'
import StoreAdminLayout from '../../layouts/StoreAdminLayout'

// Import all Store Admin page components
import StoreAdminDeshboard from '../../WindowPages/StoreAdmin/StoreAdminDeshboard'
import Orders from '../../WindowPages/StoreAdmin/orders/Orders'
import OrderDetails from '../../WindowPages/StoreAdmin/orders/OrderDetails'
import DeliveryPartners from '../../WindowPages/StoreAdmin/DeliveryPartners/DeliveryPartners'
import DeliveryPartnerDetails from '../../WindowPages/StoreAdmin/DeliveryPartners/DeliveryPartnerDetails'
import Pendingapproval from '../../WindowPages/StoreAdmin/DeliveryPartners/Pendingapproval'
import Customers from '../../WindowPages/StoreAdmin/Customers/Customers'
import CustomerDetails from '../../WindowPages/StoreAdmin/Customers/CustomerDetails'
import CustomerEdit from '../../WindowPages/StoreAdmin/Customers/CustomerEdit'
import Inventery from '../../WindowPages/StoreAdmin/Inventery/Inventery'
import PurchaseOreders from '../../WindowPages/StoreAdmin/PurchaseOreders/PurchaseOreders'
import Suppliers from '../../WindowPages/StoreAdmin/Suppliers/Suppliers'
import SupplierDetails from '../../WindowPages/StoreAdmin/Suppliers/SupplierDetails'
import Add_Edit from '../../WindowPages/StoreAdmin/Suppliers/Add_Edit'
import GRN from '../../WindowPages/StoreAdmin/GRN/GRN'
import GRNDetails from '../../WindowPages/StoreAdmin/GRN/GRNDetails'
import CreateGRN from '../../WindowPages/StoreAdmin/GRN/CreateGRN'
import StockWriteOff from '../../WindowPages/StoreAdmin/StockWriteOff/StockWriteOff'
import WriteOffDetails from '../../WindowPages/StoreAdmin/StockWriteOff/WriteOffDetails'
import CreateWriteOff from '../../WindowPages/StoreAdmin/StockWriteOff/CreateWriteOff'
import Picklist from '../../WindowPages/StoreAdmin/Picklist/Picklist'
import Cycle from '../../WindowPages/StoreAdmin/Cycle/Cycle'
import CycleCountDetails from '../../WindowPages/StoreAdmin/Cycle/CycleCountDetails'
import ScheduleCount from '../../WindowPages/StoreAdmin/Cycle/ScheduleCount'
import StockLedger from '../../WindowPages/StoreAdmin/StockLedger/StockLedger'
import StockAdjustment from '../../WindowPages/StoreAdmin/StockLedger/StockAdjustment'
import BatchExiry from '../../WindowPages/StoreAdmin/BatchExiry/BatchExiry'
import BatchDetails from '../../WindowPages/StoreAdmin/BatchExiry/BatchDetails'
import AddNewBatch from '../../WindowPages/StoreAdmin/BatchExiry/AddNewBatch'
import StockAlerts from '../../WindowPages/StoreAdmin/StockAlerts/StockAlerts'
import UserManagement from '../../WindowPages/StoreAdmin/UserManagement/UserManagement'
import UserDetails from '../../WindowPages/StoreAdmin/UserManagement/UserDetails'
import Settings from '../../WindowPages/StoreAdmin/Settings/Settings'

const StoreAdminRoutes = () => {
  return [
    <Route
      key="store-admin-dashboard"
      path="/dashboard"
      element={
        <ProtectedRoute>
          <StoreAdminLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={<StoreAdminDeshboard />} />

      {/* Order tabs screens */}
      <Route path="orders" element={<Orders />} />
      <Route path="order-details" element={<OrderDetails />} />

      {/* Delivery tab screens */}
      <Route path="delivery-partners" element={<DeliveryPartners />} />
      <Route path="delivery-partners-details" element={<DeliveryPartnerDetails />} />
      <Route path="delivery-panding-approval" element={<Pendingapproval />} />

      {/* Customer screens */}
      <Route path="customers-stock" element={<Customers />} />
      <Route path="customers-details" element={<CustomerDetails />} />
      <Route path="customers-edit" element={<CustomerEdit />} />

      <Route path="inventory" element={<Inventery />} />
      <Route path="purchase-orders" element={<PurchaseOreders />} />
      <Route path="stock-orders" element={<PurchaseOreders />} />

      {/* Supplier */}
      <Route path="suppliers" element={<Suppliers />} />
      <Route path="suppliers-details" element={<SupplierDetails />} />
      <Route path="suppliers-add-edit" element={<Add_Edit />} />

      {/* GRN SCREENS */}
      <Route path="grn" element={<GRN />} />
      <Route path="grn-details" element={<GRNDetails />} />
      <Route path="grn-craete" element={<CreateGRN />} />

      {/* stock-writeoff screens */}
      <Route path="stock-writeoff" element={<StockWriteOff />} />
      <Route path="stock-writeoff-details" element={<WriteOffDetails />} />
      <Route path="stock-writeoff-create" element={<CreateWriteOff />} />

      <Route path="picklist" element={<Picklist />} />

      {/* cycle Count / Stock Audit */}
      <Route path="cycle-count" element={<Cycle />} />
      <Route path="stock-control" element={<Cycle />} />
      <Route path="stock_control" element={<Cycle />} />
      <Route path="stock-audit" element={<Cycle />} />
      <Route path="stock_audit" element={<Cycle />} />
      <Route path="cycle-count/schedule" element={<ScheduleCount />} />
      <Route path="stock-control/schedule" element={<ScheduleCount />} />
      <Route path="stock-audit/schedule" element={<ScheduleCount />} />
      <Route path="cycle-schedule-count" element={<ScheduleCount />} />
      <Route path="cycle-count-details" element={<CycleCountDetails />} />
      <Route path="cycle-count-detail" element={<CycleCountDetails />} />
      <Route path="stock-audit-details" element={<CycleCountDetails />} />
      <Route path="stock-audit-detail" element={<CycleCountDetails />} />
      <Route path="stock-control-details" element={<CycleCountDetails />} />
      <Route path="stock-control-detail" element={<CycleCountDetails />} />

      {/* Stock Ledger */}
      <Route path="stock-ledger" element={<StockLedger />} />
      <Route path="stock-ledger-adjustment" element={<StockAdjustment />} />

      {/* batch expiry screen */}
      <Route path="batch-expiry" element={<BatchExiry />} />
      <Route path="batch-expiry-details" element={<BatchDetails />} />
      <Route path="batch-expiry/add" element={<AddNewBatch />} />

      <Route path="stock-alerts" element={<StockAlerts />} />

      {/* User management screens */}
      <Route path="user-management" element={<UserManagement />} />
      <Route path="user-details" element={<UserDetails />} />

      <Route path="settings" element={<Settings />} />
    </Route>
  ]
}

export default StoreAdminRoutes
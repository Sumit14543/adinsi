// SuperAdminRoutes.jsx
import React from 'react'
import { Route } from 'react-router-dom'
import ProtectedRoute from '../../components/ProtectedRoute'
import SuperAdminLayout from '../../layouts/SuperAdminLayout'
import SuperradminDeshBoard from '../../WindowPages/SuperAdmin/SuperradminDeshBoard'
import Store from '../../WindowPages/SuperAdmin/store/Store'
import AddStore from '../../WindowPages/SuperAdmin/store/AddStore'
import StoreDetails from '../../WindowPages/SuperAdmin/store/StoreDetails'
import StoreEdit from '../../WindowPages/SuperAdmin/store/Storeedit'
import WarehouseMemberDetails from '../../WindowPages/SuperAdmin/WarehouseMember/WarehouseMemberDetails'
import WarehouseMemberEdit from '../../WindowPages/SuperAdmin/WarehouseMember/WarehouseMemberEdit'
import Subscriptions from '../../WindowPages/SuperAdmin/Subscriptions/Subscriptions'
import RenewSubscription from '../../WindowPages/SuperAdmin/Subscriptions/RenewSubscription'
import CreateSubscription from '../../WindowPages/SuperAdmin/Subscriptions/CreateSubscription'

const SuperAdminRoutes = () => {
  return [
    <Route
      key="super-admin-dashboard"
      path="/dashboard"
      element={
        <ProtectedRoute>
          <SuperAdminLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={<SuperradminDeshBoard />} />
      <Route path="store" element={<Store />} />
      <Route path="store-add" element={<AddStore />} />
      <Route path="store-details" element={<StoreDetails />} />
      <Route path="store-edit" element={<StoreEdit />} />
      <Route path="warehouse-member-details" element={<WarehouseMemberDetails />} />
      <Route path="warehouse-member-edit" element={<WarehouseMemberEdit />} />
      <Route path="subscriptions" element={<Subscriptions />} />
      <Route path="subscriptions/create" element={<CreateSubscription />} />
      <Route path="subscriptions/renew" element={<RenewSubscription />} />
    </Route>
  ]
}

export default SuperAdminRoutes



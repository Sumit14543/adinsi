import React from 'react'
import { Route } from 'react-router-dom'
import ProtectedRoute from '../../components/ProtectedRoute'
import InventeryMangerLayout from '../../layouts/InventeryMangerLayout'
import InventerymangerDesgboard from '../../WindowPages/Inventerymanger /InventerymangerDesgboard'

const InventoryManagerRoutes = () => {
    return [
        <Route
            key="inventory-manager-dashboard"
            path="/dashboard"
            element={
                <ProtectedRoute>
                    <InventeryMangerLayout />
                </ProtectedRoute>
            }
        >
            <Route index element={<InventerymangerDesgboard />} />
        </Route>
    ]
}

export default InventoryManagerRoutes
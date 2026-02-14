import React from 'react'
import { useDashboard } from '../../context/DeshBoardContext'
import Orders from '../../WindowPages/orders/Orders'
import DeliveryPartners from '../../WindowPages/DeliveryPartners/DeliveryPartners'
import Customers from '../../WindowPages/Customers/Customers'
import Inventery from '../../WindowPages/Inventery/Inventery'
import PurchaseOreders from '../../WindowPages/PurchaseOreders/PurchaseOreders'
import Suppliers from '../../WindowPages/Suppliers/Suppliers'
import GRN from '../../WindowPages/GRN/GRN'
import StockWriteOff from '../../WindowPages/StockWriteOff/StockWriteOff'
import Picklist from '../../WindowPages/Picklist/Picklist'
import Cycle from '../../WindowPages/Cycle/Cycle'
import StockAlerts from '../../WindowPages/StockAlerts/StockAlerts'
import UserManagement from '../../WindowPages/UserManagement/UserManagement'
import Settings from '../../WindowPages/Settings/Settings'
import Deshboard from '../../WindowPages/Deshboard/Deshboard'
import BatchExiry from '../../WindowPages/BatchExiry/BatchExiry'
import OrderDetails from '../../WindowPages/orders/OrderDetails'

const Window = () => {
    const { selectedTab } = useDashboard()

    // Render content based on selected tab
    const renderContent = () => {
        switch (selectedTab) {
            case 'dashboard':
                return <Deshboard />

            case 'orders':
                return <Orders />
            case 'delivery-partners':
                return <DeliveryPartners />
            case 'customers-stock':
                return <Customers />
            case 'inventory':
                return <Inventery />
            case 'purchase-orders':
                return <PurchaseOreders />
            case 'suppliers':
                return <Suppliers />
            case 'grn':
                return <GRN />
            case 'stock-writeoff':
                return <StockWriteOff />
            case 'picklist':
                return <Picklist />
            case 'cycle-count':
                return <Cycle />
            case 'stock-ledger':
                return <StockAlerts />
            case 'batch-expiry':
                return <BatchExiry />
            case 'stock-alerts':
                return <StockAlerts />
            case 'user-management':
                return <UserManagement />
            case 'settings':
                return <Settings />
            case 'orders-details':
                return <OrderDetails />
            default:
                return (
                    <div className="p-6">
                        <h2 className="text-2xl font-bold text-gray-800">Welcome to Dashboard</h2>
                    </div>
                )
        }
    }

    return (
        <div className="h-full flex overflow-auto bg-gray-50">
            {renderContent()}
        </div>  
    )
}

export default Window
import { LogOut } from 'lucide-react'
import React from 'react'
import { useLocation } from 'react-router-dom'
import { useDashboard } from '../../hooks/useDashboard'
import { useAuth } from '../../hooks/useAuth'

const Header = () => {
  const { getCurrentTabData } = useDashboard();
  const { logout, user } = useAuth();
  const location = useLocation();
  const currentTab = getCurrentTabData();

  let storedUserType = '';
  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    storedUserType = u?.user_type || u?.role || '';
  } catch (e) {}

  const rawRole = String(user?.user_type || user?.role || storedUserType || localStorage.getItem('role') || localStorage.getItem('userRole') || '').toUpperCase();
  const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(rawRole) && !rawRole.includes('INVENTORY');

  // On Restock flow, display "Restock" as title
  const isRestockPage = location.pathname.includes('purchase-order-details') || (location.pathname.includes('purchase-orders') && isCentralHubAdmin);
  const isStoreStockOrderPage = location.pathname.includes('store-stock-orders');
  const isProductRequestsPage = location.pathname.includes('product-requests');
  const isOrderDetailsPage = location.pathname.includes('order-details');
  const titleToDisplay = (isRestockPage || (isCentralHubAdmin && currentTab.title === 'Purchase Orders'))
    ? 'Restock Orders'
    : isStoreStockOrderPage
      ? 'Store Stock Order'
      : isProductRequestsPage
        ? 'Product Requests'
        : isOrderDetailsPage
          ? 'Order Details'
          : currentTab.title;

  return (
    <div className='flex w-full justify-between items-center bg-white h-14 px-4 lg:px-6 border-b border-gray-200'>
      <h1
        key={titleToDisplay}
        className='text-lg lg:text-xl font-semibold text-gray-800 truncate'
      >
        {titleToDisplay}
      </h1>
    </div>
  )
}

export default Header
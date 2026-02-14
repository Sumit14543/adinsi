import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BackButton from '../../components/DeshBoardComponents/BackButton';
import Title from '../../components/DeshBoardComponents/Title';
import { InvoiceButton } from '../../components/DeshBoardComponents/InvoiceButton';
import StatusBadge from '../../components/DeshBoardComponents/StatusBadge';
import ItemListBadge from '../../components/DeshBoardComponents/ItemListBadge';
import OrderNotedCard from '../../components/DeshBoardComponents/OrderNotedCard';
import CustomerDetailsCard from '../../components/DeshBoardComponents/CustomerDetailsCard';
import PaymentDetailCard from '../../components/DeshBoardComponents/PaymentDetailCard';
import DeliveryPartnerCard from '../../components/DeshBoardComponents/DeliveryPartnerCard';

const OrderDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Get the order data from location state
    const order = location.state?.orderData || {};
    
    // State for order status (can be updated from parent)
    const [orderStatus, setOrderStatus] = useState(order.status || 'Confirmed');
    
    console.log('Order data received:', order);

    // Format customer data from order object
    const customerData = {
        name: order.customer || 'Ramesh Gowda',
        phone: order.phone || '+91 8088222222',
        address: 'Near Bus Stand, Koppa',
        landmark: 'Behind SBI Bank',
        type: 'Customer'
    };

    // Prepare payment data for PaymentDetailCard
    const paymentData = {
        paymentType: order.paymentType || 'COD',
        payment: order.payment || 'Pending',
        paymentAmount: order.paymentAmount || 0
    };

    const handleInvoiceClick = () => {
        console.log('Navigating to invoice page');
    };

    // Handle status change from StatusBadge component
    const handleStatusChange = (newStatus) => {
        setOrderStatus(newStatus.label);
        console.log('Order status updated to:', newStatus);
        
        // If payment status changes with order status, you can update it here
        if (newStatus.label === 'Delivered') {
            // Optionally update payment status when order is delivered
            // setPaymentData(prev => ({ ...prev, payment: 'Paid' }));
        }
    };

    // Handle cancel order
    const handleCancelOrder = () => {
        setOrderStatus('Cancelled');
        console.log('Order cancelled');
    };

    return (
        <div className='flex flex-col w-full px-4 py-2 pb-30'>
            {/* Header */}
            <div className='inline-flex w-full mb-4 flex-row justify-between items-center h-16'>
                <div className='flex flex-row justify-center items-center gap-3'>
                    <BackButton fallbackPath="/dashboard/orders" />
                    <Title
                        orderId={order.id}
                        date={order.paymentDate}
                        time={order.paymentTime}
                    />
                </div>
                <InvoiceButton onClick={handleInvoiceClick} />
            </div>

            {/* body */}
            <div className='flex flex-row w-full h-full'>
                <div className='flex flex-col gap-4 w-full pr-4'>
                    {/* Pass status and change handler to StatusBadge */}
                    <StatusBadge 
                        initialStatus={orderStatus}
                        onStatusChange={handleStatusChange}
                    />
                    
                    <ItemListBadge />
                    <OrderNotedCard />
                </div>
                
                <div className='flex flex-col w-[45%] gap-4'>
                    {/* Pass customer data to CustomerDetailsCard */}
                    <CustomerDetailsCard customerData={customerData} />
                    
                    {/* Pass payment data to PaymentDetailCard */}
                    <PaymentDetailCard paymentData={paymentData} />
                    
                    <DeliveryPartnerCard />
                </div>
            </div>
        </div>
    );
};

export default OrderDetails;
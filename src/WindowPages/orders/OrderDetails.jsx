import React from 'react';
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
    const order = location.state?.orderData;

    const handleInvoiceClick = () => {
        // navigate('/invoice');
        console.log('Navigating to invoice page');
    };



    return (
        <div className='flex flex-col  w-full  px-4 py-2 pb-30'>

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
            <div className='flex flex-row w-full h-full '>
                <div className='flex flex-col gap-4 w-full pr-4'>
                    <StatusBadge />
                    <ItemListBadge />
                    <OrderNotedCard />

                </div>
                <div className='flex flex-col w-[45%] gap-4'>
                    <CustomerDetailsCard />
                    <PaymentDetailCard />
                    <DeliveryPartnerCard />

                </div>
            </div>

        </div>
    );
};

// Helper functions (you can import these from your constants file)


export default OrderDetails;
// OrderDetails.jsx
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/Title';
import { InvoiceButton } from '../../../components/DeshBoardComponents/InvoiceButton';
import StatusBadge from '../../../components/DeshBoardComponents/StatusBadge';
import ItemListBadge from '../../../components/DeshBoardComponents/ItemListBadge';
import OrderNotedCard from '../../../components/DeshBoardComponents/OrderNotedCard';
import CustomerDetailsCard from '../../../components/DeshBoardComponents/CustomerDetailsCard';
import PaymentDetailCard from '../../../components/DeshBoardComponents/PaymentDetailCard';
import DeliveryPartnerCard from '../../../components/DeshBoardComponents/DeliveryPartnerCard';
import AssignDeliveryModal from '../../../components/DeshBoardComponents/common/AssignDeliveryModal';
import ConfirmationDialog from '../../../components/DeshBoardComponents/common/ConfirmationDialog';

const OrderDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const activeDeliveryPartners = [
        // Online partners
        {
            status: 'online',
            name: 'Faizan Khan',
            numOfOrders: 3,
            partnerImage: 'https://randomuser.me/api/portraits/men/32.jpg',
            phone: '+91 9876543210'
        },
        {
            status: 'online',
            name: 'Rajesh Kumar',
            numOfOrders: 5,
            partnerImage: 'https://randomuser.me/api/portraits/men/45.jpg',
            phone: '+91 9876543211'
        },
        {
            status: 'online',
            name: 'Priya Sharma',
            numOfOrders: 2,
            partnerImage: 'https://randomuser.me/api/portraits/women/68.jpg',
            phone: '+91 9876543212'
        },
        // Offline partners
        {
            status: 'offline',
            name: 'Amit Patel',
            numOfOrders: 0,
            partnerImage: 'https://randomuser.me/api/portraits/men/22.jpg',
            phone: '+91 9876543213'
        },
        {
            status: 'offline',
            name: 'Sunita Reddy',
            numOfOrders: 1,
            partnerImage: 'https://randomuser.me/api/portraits/women/44.jpg',
            phone: '+91 9876543214'
        },
        {
            status: 'offline',
            name: 'Vikram Singh',
            numOfOrders: 4,
            partnerImage: 'https://randomuser.me/api/portraits/men/56.jpg',
            phone: '+91 9876543215'
        }
    ];

    // Get the order data from location state
    const order = location.state?.orderData || {};

    // State for order status
    const [orderStatus, setOrderStatus] = useState(order.status || 'Confirmed');

    // State for assign modal visibility
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);

    // confirmation dialog box state
    const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);

    // Store selected partner info for confirmation dialog
    const [selectedPartner, setSelectedPartner] = useState(null);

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
        paymentAmount: order.paymentAmount || 0,
    };

    // Current assigned partner data
    const currentAssignedPartner = order.assignTo ? {
        partnerName: order.assignTo,
        partnerPhone: order.assignToPhoneNumber || '',
        partnerImage: order.assignToImage || null,
        status: 'online', // or whatever status
        numOfOrders: 3 // example
    } : null;

    const deliveryData = {
        isAssigned: !!order.assignTo,
        partnerName: order.assignTo || '',
        partnerPhone: order.assignToPhoneNumber || '',
        partnerImage: order.assignToImage || null,
        onAssign: () => setIsAssignModalOpen(true),
        onReassign: () => setIsAssignModalOpen(true)
    };

    const handleInvoiceClick = () => {
        console.log('Navigating to invoice page');
    };

    // Handle status change from StatusBadge component
    const handleStatusChange = (newStatus) => {
        setOrderStatus(newStatus.label);
        console.log('Order status updated to:', newStatus);
    };

    // Handle call partner
    const handleCallPartner = () => {
        if (order.assignToPhoneNumber) {
            window.location.href = `tel:${order.assignToPhoneNumber}`;
        }
    };

    // Handle cancel order
    const handleCancelOrder = () => {
        setOrderStatus('Cancelled');
        console.log('Order cancelled');
    };

    // Handle partner assignment
    const handleAssignPartner = (partner) => {
        console.log('Partner assigned:', partner);
        
        // Store selected partner info for confirmation dialog
        setSelectedPartner({
            name: partner.name,
            orderId: order.id || '#ADINSI-002'
        });
        
        // Open confirmation modal
        setIsAssignModalOpen(false)
        setIsConfirmationModalOpen(true);

        // Here you would typically make an API call to assign the partner
        // api.assignDeliveryPartner(order.id, partner.id)
    };

    // Handle confirmation dialog close
    const handleConfirmationClose = () => {
        setIsConfirmationModalOpen(false);
        setSelectedPartner(null);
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

                    <DeliveryPartnerCard deliveryData={deliveryData} />
                </div>
            </div>

            {/* Assign Delivery Modal */}
            <AssignDeliveryModal
                isOpen={isAssignModalOpen}
                onClose={() => setIsAssignModalOpen(false)}
                onAssign={handleAssignPartner}
                activeDeliveryPartners={activeDeliveryPartners}
                orderId={order.id || '#ADINSI-002'}
                initiallyAssignedPartner={currentAssignedPartner}
            />

            {/* Confirmation Dialog */}
            <ConfirmationDialog
                isOpen={isConfirmationModalOpen}
                onClose={handleConfirmationClose}
                orderId={selectedPartner?.orderId || order.id || '#ADINSI-002'}
                partnerName={selectedPartner?.name || 'Rajeev Kumar'}
            />
        </div>
    );
};

export default OrderDetails;
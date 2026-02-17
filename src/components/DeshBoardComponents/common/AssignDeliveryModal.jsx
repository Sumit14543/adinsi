import React, { useState } from 'react';
import Dialog from './Dialog';
import DeliveyBoyCard from './DeliveyBoyCard';
import { CheckCircleIcon2, IIcon, RightErrowIcon } from '../../../assets/SvgIcons/SvgIcons';

const AssignDeliveryModal = ({
    isOpen,
    onClose,
    onAssign,
    currentDeliveryData,
    orderId,
    activeDeliveryPartners = [],
    initiallyAssignedPartner = null
}) => {
    // State for selected partner to view bucket
    const [selectedPartner, setSelectedPartner] = useState(null);
    
    // Search state
    const [searchTerm, setSearchTerm] = useState('');

    // Filter partners based on search term
    const filteredPartners = activeDeliveryPartners.filter(partner =>
        partner.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Separate online and offline partners
    const onlinePartners = filteredPartners.filter(partner => partner.status === 'online');
    const offlinePartners = filteredPartners.filter(partner => partner.status === 'offline');

    // Handle search input change
    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    // Handle partner selection
    const handlePartnerSelect = (partner) => {
        console.log('Selected partner:', partner);
        setSelectedPartner({ ...partner, ViewButton: true });
    };

    // Handle offline partner attempt
    const handleOfflinePartnerAttempt = (partner) => {
        console.log('Attempted to select offline partner:', partner);
        console.log('Offline partners cannot be assigned');
        // You could add a toast notification here
    };

    // Handle cancel assignment
    const handleCancelAssignment = () => {
        console.log('Cancel button clicked - Assignment cancelled');
        console.log('Selected partner was:', selectedPartner);
        setSelectedPartner(null);
        setSearchTerm('');
    };

    // Handle confirm assignment
    const handleConfirmAssignment = () => {
        console.log('Confirm Assign button clicked - Assignment confirmed');
        console.log('Order ID:', orderId);
        console.log('Selected partner details:', {
            name: selectedPartner.name,
            phone: selectedPartner.phone,
            status: selectedPartner.status,
            numOfOrders: selectedPartner.numOfOrders,
            partnerImage: selectedPartner.partnerImage
        });
        
        // Call the onAssign callback with the selected partner
        onAssign(selectedPartner);
        
        // Reset state
        setSelectedPartner(null);
        setSearchTerm('');
    };

    // Handle modal close
    const handleClose = () => {
        console.log('Dialog closed without assignment');
        setSelectedPartner(null);
        setSearchTerm('');
        onClose();
    };

    // Handle back to list (from bucket view)
    const handleBackToList = () => {
        setSelectedPartner(null);
    };

    return (
        <Dialog
            isOpen={isOpen}
            onClose={handleClose}
            title={initiallyAssignedPartner ? "Reassign Delivery Partner" : "Assign Delivery Partner"}
            size="md"
            footer={selectedPartner && (
                <div className='flex flex-row gap-3 w-full'>
                    <button
                        onClick={handleCancelAssignment}
                        className='font-inter font-medium text-dark text-sm leading-5 border border-gray-300 rounded-lg flex justify-center items-center bg-light hover:bg-gray-100 w-full py-3'
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleConfirmAssignment}
                        className='font-inter font-medium text-sm leading-5 rounded-lg flex justify-center items-center bg-primary hover:bg-primary/50 text-white w-full py-3'
                    >
                        Confirm Assign
                    </button>
                </div>
            )}
        >
            <div className='px-2'>
                <h1 className='font-inter font-medium text-lg text-gray-700 leading-6 mb-3'>
                    {orderId || 'Order ID'}
                </h1>
                
                {/* Show currently assigned partner if exists and not in bucket view */}
                {!selectedPartner && initiallyAssignedPartner && (
                    <div className="mb-4">
                        <DeliveyBoyCard deliveryData={initiallyAssignedPartner} />
                    </div>
                )}

                {/* Search input - only show when not in bucket view */}
                {!selectedPartner && (
                    <div className='my-4'>
                        <h1 className='font-inter font-medium text-[16px] text-gray-700 leading-6 mb-2'>
                            Search Partners
                        </h1>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={handleSearchChange}
                            placeholder="Search by name..."
                            className='border rounded-xl placeholder-gray-400 border-gray-300 p-4 w-full focus:outline-none focus:ring-2 focus:ring-blue-500'
                        />
                    </div>
                )}

                {/* Partner Bucket View */}
                {selectedPartner ? (
                    <div>
                      

                        <DeliveyBoyCard deliveryData={selectedPartner} />

                        {/* Alert for high delivery count */}
                        {selectedPartner.numOfOrders >= 4 && (
                            <div className='flex flex-row gap-3 items-center px-4 py-3 bg-[#FEF3C7] rounded-lg border border-[#BEBEBC] mt-4'>
                                <IIcon width={50} height={50} />
                                <p className='font-inter font-medium text-sm text-black/50'>
                                    This delivery partner already has {selectedPartner.numOfOrders} active deliveries.
                                    Assigning more may increase delivery time.
                                </p>
                            </div>
                        )}

                        {/* Active deliveries section */}
                        <div className='flex flex-row justify-between items-center px-6 mt-4 py-4 border border-bordrColor rounded-lg'>
                            <p className='font-inter font-semibold text-sm text-black leading-5'>
                                {selectedPartner.numOfOrders} active deliveries
                            </p>
                            <RightErrowIcon width={20} height={20} className="rotate-90" stroke={'#EEEBE8'} />
                        </div>

                        {/* Sample active deliveries - this would come from actual data */}
                        <div className='p-3 border bg-[#F9F9F9] border-bordrColor rounded-lg mt-4'>
                            {[1, 2, 3, 4].slice(0, selectedPartner.numOfOrders).map((item, index) => (
                                <div key={index} className='flex mb-2 flex-row justify-between bg-[#ECECEC] px-4 py-2 rounded-sm'>
                                    <div>
                                        <h1 className='font-inter font-medium text-[12px] text-black leading-4'>
                                            Order #ADINSI-00{index + 1}
                                        </h1>
                                        <p className='font-inter font-normal text-black/50 text-[9px] leading-4'>
                                            Out for Delivery – {25 - index * 5} mins ago
                                        </p>
                                    </div>
                                    <div className='bg-white p-2 border border-bordrColor rounded-sm items-center justify-center'>
                                        <p className='font-inter font-bold text-[10px] text-black uppercase leading-4'>
                                            {selectedPartner.status === 'online' ? 'Online' : 'Offline'}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div>
                        {/* Online Partners Section */}
                        {onlinePartners.length > 0 && (
                            <div className='mb-4'>
                                <div className='flex flex-row gap-4 items-center mb-3'>
                                    <CheckCircleIcon2 />
                                    <p className='font-inter font-medium text-gray-500 text-[16px] leading-5'>
                                        Online Delivery Partner ({onlinePartners.length})
                                    </p>
                                </div>
                                {onlinePartners.map((partner, index) => (
                                    <DeliveyBoyCard
                                        key={`online-${index}`}
                                        deliveryData={{
                                            partnerName: partner.name,
                                            numOfOrders: partner.numOfOrders,
                                            status: partner.status,
                                            partnerImage: partner.partnerImage,
                                            phone: partner.phone,
                                            onSelect: () => handlePartnerSelect(partner)
                                        }}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Offline Partners Section */}
                        {offlinePartners.length > 0 && (
                            <div className='mb-4'>
                                <div className='flex flex-row gap-4 items-center mb-3'>
                                    <CheckCircleIcon2 stroke={'#FB3939'} fill={'#FB3939'} />
                                    <p className='font-inter font-medium text-gray-500 text-[16px] leading-5'>
                                        Offline Delivery Partner ({offlinePartners.length})
                                    </p>
                                </div>
                                {offlinePartners.map((partner, index) => (
                                    <DeliveyBoyCard
                                        key={`offline-${index}`}
                                        deliveryData={{
                                            partnerName: partner.name,
                                            numOfOrders: partner.numOfOrders,
                                            status: partner.status,
                                            partnerImage: partner.partnerImage,
                                            phone: partner.phone,
                                            onSelect: () => handleOfflinePartnerAttempt(partner)
                                        }}
                                    />
                                ))}
                            </div>
                        )}

                        {/* No results message */}
                        {filteredPartners.length === 0 && (
                            <div className='text-center py-8 text-gray-500'>
                                No delivery partners found matching "{searchTerm}"
                            </div>
                        )}
                    </div>
                )}
            </div>
        </Dialog>
    );
};

export default AssignDeliveryModal;
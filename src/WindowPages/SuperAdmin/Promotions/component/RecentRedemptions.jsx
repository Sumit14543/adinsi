import React from 'react';
import Card from '../../../StoreAdmin/DeliveryPartners/components/Card';
import DataTable from '../../../../components/DeshBoardComponents/DataTable';

const RecentRedemptions = () => {
    // Dummy data matching the reference image
    const data = [
        {
            orderNumber: 'ORD-4521',
            customer: 'Rahul S.',
            store: 'Koramangala',
            orderValue: '₹650',
            discount: '-₹100',
            date: '2024-06-18',
        },
        {
            orderNumber: 'ORD-4498',
            customer: 'Priya M.',
            store: 'Indiranagar',
            orderValue: '₹520',
            discount: '-₹100',
            date: '2024-06-17',
        },
        {
            orderNumber: 'ORD-4467',
            customer: 'Arun K.',
            store: 'HSR Layout',
            orderValue: '₹890',
            discount: '-₹100',
            date: '2024-06-16',
        },
        {
            orderNumber: 'ORD-4445',
            customer: 'Sneha R.',
            store: 'Koramangala',
            orderValue: '₹345',
            discount: '-₹86',
            date: '2024-06-15',
        },
    ];

    // Column definitions with custom alignment and rendering
    const columns = [
        {
            header: 'ORDER #', accessor: 'orderNumber',
            headerClassName: 'text-left pl-5',
            cellClassName: 'text-left pl-5',
            render: (row) => {
                
                return (
                    <span >
                        {row.orderNumber}
                    </span>
                );
            },
        },
        { header: 'CUSTOMER', accessor: 'customer' },
        { header: 'STORE', accessor: 'store' },
        {
            header: 'ORDER VALUE',
            accessor: 'orderValue',
            headerClassName: 'text-left',
            cellClassName: 'text-left',
        },
        {
            header: 'DISCOUNT APPLIED',
            accessor: 'discount',
            headerClassName: 'text-left',
            cellClassName: 'text-left',
            // Custom render to highlight negative discounts in red
            render: (row) => {
                const discount = row.discount;
                const isNegative = discount.startsWith('-');
                return (
                    <span className={isNegative ? 'text-[#16A34A] font-medium' : ''}>
                        {discount}
                    </span>
                );
            },
        },

        {
            header: 'DATE',
            accessor: 'date',
            headerClassName: 'text-left',
            cellClassName: 'text-start text-[#6B7280] txt-sm font-inter',
            // Custom render to highlight negative discounts in red
            render: (row) => {

                return (
                    <span className={''}>
                        {row.date}
                    </span>
                );
            },
        },
    ];

    return (
        <Card title="Recent Redemptions">
            <div className="mt-5">
                <DataTable
                    columns={columns}
                    data={data}
                    showPagination={false}
                    emptyMessage="No recent redemptions found"
                    maxHeight="400px"          // limits table height as in the image
                    hideScrollBar={true}        // hides scrollbar for a cleaner look
                />
            </div>
        </Card>
    );
};

export default RecentRedemptions;
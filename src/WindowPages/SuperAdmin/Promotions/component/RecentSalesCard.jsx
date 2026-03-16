import React from 'react';
import Card from '../../../StoreAdmin/DeliveryPartners/components/Card';
import DataTable from '../../../../components/DeshBoardComponents/DataTable';

const RecentSalesCard = () => {
    // Data matches the image exactly
    const data = [
        {
            orderNumber: 'ORD-4530',
            customer: 'Vikram D.',
            store: 'Koramangala',
            amount: '₹249',
            date: '2024-06-18',
        },
        {
            orderNumber: 'ORD-4512',
            customer: 'Anitha S.',
            store: 'Indiranagar',
            amount: '₹249',
            date: '2024-06-17',
        },
        {
            orderNumber: 'ORD-4490',
            customer: 'Deepak R.',
            store: 'HSR Layout',
            amount: '₹249',
            date: '2024-06-16',
        },
    ];

    // Columns now exactly as shown in the image: ORDER #, CUSTOMER, STORE, AMOUNT, DATE
    const columns = [
        {
            header: 'ORDER #',
            accessor: 'orderNumber',
            headerClassName: 'text-left pl-5',
            cellClassName: 'text-left pl-5',
        },
        {
            header: 'CUSTOMER',
            accessor: 'customer',
        },
        {
            header: 'STORE',
            accessor: 'store',
        },
        {
            header: 'AMOUNT',
            accessor: 'amount',
            headerClassName: 'text-left',
            cellClassName: 'text-left',
        },
        {
            header: 'DATE',
            accessor: 'date',
            headerClassName: 'text-left',
            cellClassName: 'text-start text-[#6B7280] txt-sm font-inter',
        },
    ];

    return (
        <Card title="Recent Sales">
            <div className="mt-5">
                <DataTable
                    columns={columns}
                    data={data}
                    showPagination={false}
                    emptyMessage="No recent redemptions found"
                    maxHeight="400px"
                    hideScrollBar={true}
                />
            </div>
        </Card>
    );
};

export default RecentSalesCard;
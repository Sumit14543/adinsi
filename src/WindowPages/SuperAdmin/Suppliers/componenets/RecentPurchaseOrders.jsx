import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { GrowIcon } from '../../../../assets/SvgIcons/SvgIcons'
import DataTable from '../../../../components/DeshBoardComponents/DataTable'

const RecentPurchaseOrders = () => {
    const purchaseOrders = [];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed':
                return 'bg-green-100 text-green-800';
            case 'Pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'Processing':
                return 'bg-blue-100 text-blue-800';
            case 'Cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const columns = [
        {
            header: 'PO NUMBER',
            accessor: 'poNumber',
            minWidth: '120px',
            headerClassName: "pl-8",
            cellClassName: "pl-8 font-medium"
        },
        {
            header: 'DATE',
            accessor: 'date',
            minWidth: '120px'
        },
        {
            header: 'ITEMS',
            accessor: 'items',
            minWidth: '80px',
            render: (row) => <span>{row.items} items</span>
        },
        {
            header: 'AMOUNT',
            accessor: 'amount',
            minWidth: '100px',
            cellClassName: "font-medium"
        },
        {
            header: 'STATUS',
            accessor: 'status',
            minWidth: '100px',
            render: (row) => (
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(row.status)}`}>
                    {row.status}
                </span>
            )
        },
    ];

    return (
        <Card>
            <div className='flex items-center gap-2 p-4'>
                <GrowIcon width={20} height={20} stroke={'#000'} />
                <h1 className='font-normal text-[16px] text-dark leading-4'>Recent Purchase Orders ({purchaseOrders.length})</h1>
            </div>

            <DataTable
                data={purchaseOrders}
                columns={columns}
                showPagination={false}
                maxHeight="300px"
                hideScrollBar={false}
                emptyMessage="No purchase orders found"
            />
        </Card>
    )
}

export default RecentPurchaseOrders

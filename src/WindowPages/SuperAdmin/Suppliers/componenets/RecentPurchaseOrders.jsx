import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { CubeIcon, GrowIcon } from '../../../../assets/SvgIcons/SvgIcons'
import DataTable from '../../../../components/DeshBoardComponents/DataTable'
import { Eye } from 'lucide-react'

const RecentPurchaseOrders = () => {
    // Purchase Orders data
 const purchaseOrders = [
    // Recent orders (Last 30 days)
    { poNumber: 'PO001', date: '12 Feb 2026', items: 8, amount: '₹4,500', status: 'Completed' },
    { poNumber: 'PO002', date: '10 Feb 2026', items: 12, amount: '₹6,200', status: 'Completed' },
    { poNumber: 'PO003', date: '08 Feb 2026', items: 10, amount: '₹5,800', status: 'Completed' },
    { poNumber: 'PO004', date: '05 Feb 2026', items: 15, amount: '₹8,900', status: 'Completed' },
    { poNumber: 'PO005', date: '03 Feb 2026', items: 9, amount: '₹4,100', status: 'Completed' },
    { poNumber: 'PO006', date: '01 Feb 2026', items: 22, amount: '₹15,750', status: 'Completed' },
    { poNumber: 'PO007', date: '28 Jan 2026', items: 18, amount: '₹12,300', status: 'Completed' },
    { poNumber: 'PO008', date: '25 Jan 2026', items: 14, amount: '₹9,850', status: 'Completed' },
    { poNumber: 'PO009', date: '22 Jan 2026', items: 25, amount: '₹18,200', status: 'Completed' },
    { poNumber: 'PO010', date: '20 Jan 2026', items: 11, amount: '₹7,450', status: 'Completed' },
    
    // Orders in various states
    { poNumber: 'PO011', date: '18 Jan 2026', items: 16, amount: '₹11,600', status: 'Pending' },
    { poNumber: 'PO012', date: '15 Jan 2026', items: 20, amount: '₹14,300', status: 'Processing' },
    { poNumber: 'PO013', date: '12 Jan 2026', items: 13, amount: '₹8,950', status: 'Pending' },
    { poNumber: 'PO014', date: '10 Jan 2026', items: 28, amount: '₹21,400', status: 'Processing' },
    { poNumber: 'PO015', date: '08 Jan 2026', items: 19, amount: '₹13,750', status: 'Shipped' },
    { poNumber: 'PO016', date: '05 Jan 2026', items: 24, amount: '₹17,800', status: 'Shipped' },
    { poNumber: 'PO017', date: '03 Jan 2026', items: 17, amount: '₹12,950', status: 'Delivered' },
    { poNumber: 'PO018', date: '01 Jan 2026', items: 31, amount: '₹24,600', status: 'Delivered' },
    
    // Older orders
    { poNumber: 'PO019', date: '28 Dec 2025', items: 21, amount: '₹16,400', status: 'Delivered' },
    { poNumber: 'PO020', date: '25 Dec 2025', items: 26, amount: '₹19,300', status: 'Cancelled' },
    { poNumber: 'PO021', date: '22 Dec 2025', items: 42, amount: '₹32,500', status: 'Delivered' },
    { poNumber: 'PO022', date: '20 Dec 2025', items: 35, amount: '₹27,800', status: 'Completed' },
    { poNumber: 'PO023', date: '18 Dec 2025', items: 29, amount: '₹22,400', status: 'Shipped' },
    { poNumber: 'PO024', date: '15 Dec 2025', items: 38, amount: '₹29,900', status: 'Processing' },
    { poNumber: 'PO025', date: '12 Dec 2025', items: 33, amount: '₹25,600', status: 'Pending' },
];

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
            />
        </Card>
    )
}

export default RecentPurchaseOrders
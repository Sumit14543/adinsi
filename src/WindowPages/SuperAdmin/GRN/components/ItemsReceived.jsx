import React, { useMemo } from 'react'
import Card from '../../DeliveryPartners/components/Card'
import DataTable from '../../../../components/DeshBoardComponents/DataTable'
import { CubeIcon } from '../../../../assets/SvgIcons/SvgIcons'

const ItemsReceived = ({ items: propItems, grnData }) => {
    // Default items fallback
    const defaultItemsData = [
        {
            id: 1,
            product: "Tomatoes kg",
            ordered: 50,
            received: 48,
            damaged: 2,
            batchNo: "BTH-TOM-001",
            mfgDate: "10 Feb 2026",
            expiryDate: "20 Feb 2026",
            unitPrice: 30,
            total: 1440
        },
        {
            id: 2,
            product: "Onions kg",
            ordered: 30,
            received: 30,
            damaged: 0,
            batchNo: "BTH-ONI-002",
            mfgDate: "09 Feb 2026",
            expiryDate: "25 Feb 2026",
            unitPrice: 35,
            total: 1050
        },
        {
            id: 3,
            product: "Potatoes kg",
            ordered: 45,
            received: 45,
            damaged: 0,
            batchNo: "BTH-POT-003",
            mfgDate: "08 Feb 2026",
            expiryDate: "28 Feb 2026",
            unitPrice: 25,
            total: 1125
        },
        {
            id: 4,
            product: "Cauliflower kg",
            ordered: 15,
            received: 15,
            damaged: 0,
            batchNo: "BTH-CAU-004",
            mfgDate: "11 Feb 2026",
            expiryDate: "18 Feb 2026",
            unitPrice: 40,
            total: 600
        },
        {
            id: 5,
            product: "Cabbage kg",
            ordered: 10,
            received: 10,
            damaged: 0,
            batchNo: "BTH-CAB-005",
            mfgDate: "10 Feb 2026",
            expiryDate: "22 Feb 2026",
            unitPrice: 20,
            total: 200
        },
        {
            id: 6,
            product: "Carrots kg",
            ordered: 20,
            received: 20,
            damaged: 0,
            batchNo: "BTH-CAR-006",
            mfgDate: "12 Feb 2026",
            expiryDate: "24 Feb 2026",
            unitPrice: 28,
            total: 560
        },
        {
            id: 7,
            product: "Capsicum kg",
            ordered: 12,
            received: 11,
            damaged: 1,
            batchNo: "BTH-CAP-007",
            mfgDate: "11 Feb 2026",
            expiryDate: "19 Feb 2026",
            unitPrice: 50,
            total: 550
        },
        {
            id: 8,
            product: "Broccoli kg",
            ordered: 8,
            received: 8,
            damaged: 0,
            batchNo: "BTH-BRO-008",
            mfgDate: "12 Feb 2026",
            expiryDate: "21 Feb 2026",
            unitPrice: 60,
            total: 480
        }
    ];

    const formatDateDisplay = (d, fallback) => {
        if (!d) return fallback;
        if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) {
            const parsed = new Date(d);
            if (!isNaN(parsed.getTime())) {
                return parsed.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
            }
        }
        return d;
    };

    const itemsData = useMemo(() => {
        if (propItems && propItems.length > 0) return propItems;
        if (grnData?.itemsList && grnData.itemsList.length > 0) {
            return grnData.itemsList.map((item, idx) => ({
                id: idx + 1,
                product: item.name || item.product,
                ordered: item.orderedQty ?? item.ordered ?? 0,
                received: item.receivedQty ?? item.received ?? 0,
                damaged: item.damagedQty ?? item.damaged ?? 0,
                batches: item.batches,
                batchNo: item.batchNo || `BTH-2026-${String(idx + 1).padStart(3, '0')}`,
                mfgDate: formatDateDisplay(item.mfgDate, "10 Feb 2026"),
                expiryDate: formatDateDisplay(item.expiryDate, "28 Feb 2026"),
                unitPrice: item.price || item.unitPrice || 40,
                total: ((item.receivedQty ?? item.received ?? item.orderedQty ?? 0)) * (item.price || item.unitPrice || 40)
            }));
        }
        return defaultItemsData;
    }, [propItems, grnData]);

    const summary = useMemo(() => {
        const ordered = itemsData.reduce((s, i) => s + (i.ordered || 0), 0);
        const accepted = itemsData.reduce((s, i) => s + (i.received || 0), 0);
        const damaged = itemsData.reduce((s, i) => s + (i.damaged || 0), 0);
        const total = itemsData.reduce((s, i) => s + (i.total || 0), 0);
        return { ordered, accepted, damaged, total };
    }, [itemsData]);

    // Table columns configuration
    const columns = [
        {
            id: 'product',
            header: 'PRODUCT',
            accessor: 'product',
            minWidth: '100px',
            headerClassName: "text-left pl-4",
            cellClassName: "pl-4 font-medium truncate",
            render: (row) => (
                <span className="text-sm text-[#101828]">{row.product}</span>
            )
        },
        {
            id: 'ordered',
            header: 'ORDERED',
            accessor: 'ordered',
            minWidth: '10px',
            headerClassName: "text-center",
            cellClassName: "text-center",
            render: (row) => (
                <span className="text-sm text-[#434241]">{row.ordered}</span>
            )
        },
        {
            id: 'received',
            header: 'RECEIVED',
            accessor: 'received',
            minWidth: '10px',
            headerClassName: "text-center",
            cellClassName: "text-center",
            render: (row) => (
                <span className="text-sm text-[#434241]">{row.received}</span>
            )
        },
        {
            id: 'damaged',
            header: 'DAMAGED',
            accessor: 'damaged',
            minWidth: '10px',
            headerClassName: "text-center",
            cellClassName: "text-center",
            render: (row) => (
                <span className={`text-sm ${row.damaged > 0 ? 'text-red-600 font-medium' : 'text-[#434241]'}`}>
                    {row.damaged}
                </span>
            )
        },
        {
            id: 'batchNo',
            header: 'BATCH NO.',
            accessor: 'batchNo',
            minWidth: '10px',
            headerClassName: "text-left",
            cellClassName: "text-center",
            render: (row) => {
                if (row.batches && Array.isArray(row.batches) && row.batches.length > 1) {
                    return (
                        <div className="flex flex-col gap-1 items-start text-left">
                            {row.batches.map((b, idx) => (
                                <span key={idx} className="inline-block px-1.5 py-0.5 rounded text-[11px] font-mono bg-gray-100 text-[#434241]">
                                    {b.batchNo} {b.quantity ? `(${b.quantity})` : ''}
                                </span>
                            ))}
                        </div>
                    );
                }
                return (
                    <span className="text-sm text-[#434241]">{row.batchNo}</span>
                );
            }
        },
        {
            id: 'mfgDate',
            header: 'MFG DATE',
            accessor: 'mfgDate',
            minWidth: '10px',
            headerClassName: "text-left",
            cellClassName: "text-center",
            render: (row) => {
                if (row.batches && Array.isArray(row.batches) && row.batches.length > 1) {
                    return (
                        <div className="flex flex-col gap-1 items-start text-left">
                            {row.batches.map((b, idx) => (
                                <span key={idx} className="text-sm text-[#434241] font-medium leading-[26px]">
                                    {formatDateDisplay(b.mfgDate, row.mfgDate)}
                                </span>
                            ))}
                        </div>
                    );
                }
                return (
                    <span className="text-sm text-[#434241] font-medium">{row.mfgDate}</span>
                );
            }
        },
        {
            id: 'expiryDate',
            header: 'EXPIRY DATE',
            accessor: 'expiryDate',
            minWidth: '10px',
            headerClassName: "text-left",
            cellClassName: "text-center",
            render: (row) => {
                if (row.batches && Array.isArray(row.batches) && row.batches.length > 1) {
                    return (
                        <div className="flex flex-col gap-1 items-start text-left">
                            {row.batches.map((b, idx) => (
                                <span key={idx} className="text-sm text-[#434241] font-medium leading-[26px]">
                                    {formatDateDisplay(b.expiryDate, row.expiryDate)}
                                </span>
                            ))}
                        </div>
                    );
                }
                return (
                    <span className="text-sm text-[#434241] font-medium">{row.expiryDate}</span>
                );
            }
        },
        {
            id: 'unitPrice',
            header: 'UNIT PRICE',
            accessor: 'unitPrice',
            minWidth: '10px',
            headerClassName: "text-center",
            cellClassName: "text-center",
            render: (row) => (
                <span className="text-sm text-[#434241]">₹{row.unitPrice}</span>
            )
        },
        {
            id: 'total',
            header: 'TOTAL',
            accessor: 'total',
            minWidth: '10px',
            headerClassName: "text-center pr-4",
            cellClassName: "text-left pr-4 font-medium",
            render: (row) => (
                <span className="text-sm text-[#101828]">₹{row.total.toLocaleString()}</span>
            )
        }
    ]

    return (
        <div className="p-0 bg-white border border-bordrColor rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 flex items-center gap-3">
                <CubeIcon width={20} height={20} stroke={'#000'} />
                <h2 className="text-lg font-semibold text-gray-900">Items Received ({itemsData.length})</h2>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-4 px-6 py-4">
                <div className="bg-[#F9FAFB] border-2 border-[#e1e4eb] rounded-xl p-4">
                    <p className="text-xs leading-4 text-[#4A5565] font-normal mb-3">Ordered Quantity</p>
                    <p className="text-[18px] font-bold text-dark">{summary.ordered} units</p>
                </div>
                <div className="bg-[#F0FDF4] border-2 border-[#B9F8CF] rounded-lg p-4">
                    <p className="text-xs leading-4 text-[#008236] font-normal mb-3">Accepted Quantity</p>
                    <p className="text-[18px] font-bold text-[#008236]">{summary.accepted} units</p>
                </div>
                <div className="bg-[#FEF2F2] border-2 border-[#FFC9C9] rounded-lg p-4">
                    <p className="text-xs leading-4 text-[#C10007] font-normal mb-3">Damaged/Rejected</p>
                    <p className="text-[18px] font-bold text-[#C10007]">{summary.damaged} units</p>
                </div>
            </div>

            {/* Table */}
            <div className="px-6 pb-4">
                <DataTable
                    data={itemsData}
                    columns={columns}
                    showPagination={false}
                    maxHeight="400px"
                    hideScrollBar={false}
                />
            </div>

            {/* Footer Total */}
            <div className="border-t border-gray-200 bg-gray-50 px-6 py-3">
                <div className="flex items-center justify-between gap-8">
                    <div className='flex items-center gap-20'>
                        <div className="flex items-center">
                            <span className="text-sm text-gray-600">Total</span>
                            <span className="font-semibold text-gray-900 ml-2">{summary.ordered}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Accepted:</span>
                            <span className="font-semibold text-green-600">{summary.accepted}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Damaged:</span>
                            <span className="font-semibold text-red-600">{summary.damaged}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Total Value:</span>
                        <span className="font-semibold text-gray-900">₹{summary.total.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ItemsReceived

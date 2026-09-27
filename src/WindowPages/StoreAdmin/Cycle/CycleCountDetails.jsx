import React, { useState, useMemo, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { CheckCircleIcon, AlertIcon, ClockIcon, PlusIcon, CubeIcon, FileIcon } from '../../../assets/SvgIcons/SvgIcons';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { toast } from 'sonner';
import { AlertTriangle, Check, FileText, ArrowRight, DollarSign } from 'lucide-react';

const reasonOptions = [
    'None',
    'Damaged (Handling)',
    'Expired / Spoilage',
    'Leakage / Seal Broken',
    'Packaging Tear',
    'Missing / Shortage'
];

const CycleCountDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const initialCycleCount = useMemo(() => location.state?.cycleCount || {
        countId: 'CC001',
        status: 'In Progress',
        scheduledDate: '12 Feb 2026',
        scheduledBy: 'Admin',
        countedBy: 'Rajesh Kumar'
    }, [location.state?.cycleCount]);

    const [cycleCount, setCycleCount] = useState(initialCycleCount);
    const [isCompleteModalOpen, setIsCompleteModalOpen] = useState(false);
    const [linkedWriteOff, setLinkedWriteOff] = useState(
        initialCycleCount.status === 'Completed' ? { id: 'WO-CC001', status: 'Approved', totalValue: 430 } : null
    );

    const [countItems, setCountItems] = useState([
        {
            id: 1,
            product: 'Tomatoes',
            systemQty: 52,
            actualQty: 50,
            damagedQty: 2,
            damageReason: 'Damaged (Handling)',
            status: 'Counted',
            unit: 'kg',
            unitPrice: 40
        },
        {
            id: 2,
            product: 'Onions',
            systemQty: 42,
            actualQty: 40,
            damagedQty: 1,
            damageReason: 'Expired / Spoilage',
            status: 'Counted',
            unit: 'kg',
            unitPrice: 35
        },
        {
            id: 3,
            product: 'Potatoes',
            systemQty: 90,
            actualQty: 90,
            damagedQty: 0,
            damageReason: 'None',
            status: 'Counted',
            unit: 'kg',
            unitPrice: 30
        },
        {
            id: 4,
            product: 'Milk',
            systemQty: 23,
            actualQty: 21,
            damagedQty: 2,
            damageReason: 'Leakage / Seal Broken',
            status: 'Counted',
            unit: '1l',
            unitPrice: 60
        },
        {
            id: 5,
            product: 'Bananas',
            systemQty: 28,
            actualQty: 28,
            damagedQty: 0,
            damageReason: 'None',
            status: 'Counted',
            unit: 'dozen',
            unitPrice: 50
        },
        {
            id: 6,
            product: 'Apples',
            systemQty: 34,
            actualQty: 34,
            damagedQty: 0,
            damageReason: 'None',
            status: 'Counted',
            unit: 'kg',
            unitPrice: 120
        },
        {
            id: 7,
            product: 'Bread',
            systemQty: 22,
            actualQty: 20,
            damagedQty: 2,
            damageReason: 'Expired / Mold',
            status: 'Counted',
            unit: '1 Pcs',
            unitPrice: 40
        },
        {
            id: 8,
            product: 'Rice',
            systemQty: 5,
            actualQty: 5,
            damagedQty: 0,
            damageReason: 'None',
            status: 'Counted',
            unit: '(5kg) bags',
            unitPrice: 350
        }
    ]);

    const handleActualQtyChange = useCallback((id, newQty) => {
        const val = parseInt(newQty) || 0;
        setCountItems(prev => prev.map(item => item.id === id ? { ...item, actualQty: val, status: 'Counted' } : item));
    }, []);

    const handleDamagedQtyChange = useCallback((id, newQty) => {
        const val = parseInt(newQty) || 0;
        setCountItems(prev => prev.map(item => item.id === id ? { ...item, damagedQty: val } : item));
    }, []);

    const handleReasonChange = useCallback((id, newReason) => {
        setCountItems(prev => prev.map(item => item.id === id ? { ...item, damageReason: newReason } : item));
    }, []);

    // Calculate Summary Statistics using useMemo
    const stats = useMemo(() => {
        const totalItemsCount = countItems.length;
        const countedItemsCount = countItems.filter(i => i.status === 'Counted').length;
        const itemsWithVariance = countItems.filter(i => (i.actualQty - i.systemQty) !== 0 || i.damagedQty > 0);
        
        const netVariance = countItems.reduce((acc, curr) => acc + (curr.actualQty - curr.systemQty), 0);
        const totalDamagedQty = countItems.reduce((acc, curr) => acc + curr.damagedQty, 0);
        const estimatedWriteOffValue = countItems.reduce((acc, curr) => {
            const shortage = Math.max(0, curr.systemQty - curr.actualQty);
            const writeOffQty = Math.max(curr.damagedQty, shortage);
            return acc + (writeOffQty * curr.unitPrice);
        }, 0);

        const itemsForWriteOff = countItems.filter(i => i.damagedQty > 0 || (i.systemQty - i.actualQty) > 0);

        return {
            totalItemsCount,
            countedItemsCount,
            itemsWithVariance,
            netVariance,
            totalDamagedQty,
            estimatedWriteOffValue,
            itemsForWriteOff
        };
    }, [countItems]);

    const handleCompleteAndWriteOff = useCallback(() => {
        setCycleCount(prev => ({ ...prev, status: 'Completed' }));
        const generatedWO = {
            id: `WO-${cycleCount.countId}`,
            date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            status: 'Approved',
            totalValue: stats.estimatedWriteOffValue,
            itemsCount: stats.itemsForWriteOff.length,
            totalQty: stats.itemsForWriteOff.reduce((acc, i) => acc + Math.max(i.damagedQty, Math.max(0, i.systemQty - i.actualQty)), 0)
        };
        setLinkedWriteOff(generatedWO);
        setIsCompleteModalOpen(false);
        toast.success(`Cycle count completed! Stock Write-Off ${generatedWO.id} auto-generated.`);
    }, [cycleCount.countId, stats.estimatedWriteOffValue, stats.itemsForWriteOff]);

    const getStatusColor = useCallback((status) => {
        switch (status?.toLowerCase()) {
            case 'in progress':
                return 'text-[#CA3500] bg-[#FFEDD4]';
            case 'completed':
                return 'text-[#008236] bg-[#DCFCE7]';
            case 'pending':
                return 'text-[#6B21A8] bg-[#F3E8FF]';
            case 'returned':
                return 'text-[#B91C1C] bg-[#FEE2E2]';
            default:
                return 'text-[#364153] bg-[#F3F4F6]';
        }
    }, []);

    const summaryCards = useMemo(() => [
        {
            title: 'Total Items',
            value: stats.totalItemsCount,
            icon: <CheckCircleIcon width={24} height={24} stroke={'#008236'} />,
            color: 'text-[#008236]'
        },
        {
            title: 'Counted Status',
            value: `${stats.countedItemsCount} / ${stats.totalItemsCount}`,
            subValue: `${Math.round((stats.countedItemsCount / stats.totalItemsCount) * 100)}% completed`,
            icon: <CheckCircleIcon width={24} height={24} stroke={'#00A63E'} />,
            color: 'text-[#00A63E]'
        },
        {
            title: 'Variance & Damaged',
            value: `${stats.itemsWithVariance.length} Items`,
            subValue: `Net Var: ${stats.netVariance > 0 ? `+${stats.netVariance}` : stats.netVariance}`,
            icon: <AlertIcon width={24} height={24} stroke={'#F54900'} />,
            color: 'text-[#F54900]'
        },
        {
            title: 'Auto Write-Off Value',
            value: `₹${stats.estimatedWriteOffValue.toLocaleString()}`,
            subValue: `${stats.totalDamagedQty} units damaged/lost`,
            icon: <AlertIcon width={24} height={24} stroke={'#E7000B'} />,
            color: 'text-[#E7000B]'
        }
    ], [stats]);

    const columns = useMemo(() => [
        {
            id: 'product',
            header: 'PRODUCT',
            accessor: 'product',
            headerClassName: 'text-left pl-4',
            cellClassName: 'text-sm font-medium text-gray-900 pl-4',
            minWidth: '180px',
            render: (row) => (
                <div>
                    <span className="font-medium text-gray-900">{row.product}</span>
                    <p className='text-[#6A7282] text-xs font-normal'>Unit: {row.unit} | ₹{row.unitPrice}/unit</p>
                </div>
            )
        },
        {
            id: 'systemQty',
            header: 'SYSTEM QTY',
            accessor: 'systemQty',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-sm text-center font-medium',
            minWidth: '110px',
            render: (row) => (
                <span className="px-2.5 py-1 bg-gray-100 rounded-md text-gray-800">{row.systemQty}</span>
            )
        },
        {
            id: 'actualQty',
            header: 'ACTUAL COUNT',
            accessor: 'actualQty',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-sm text-center',
            minWidth: '120px',
            render: (row) => (
                cycleCount.status === 'Completed' ? (
                    <span className="font-semibold text-gray-900">{row.actualQty}</span>
                ) : (
                    <input
                        type="number"
                        min="0"
                        value={row.actualQty}
                        onChange={(e) => handleActualQtyChange(row.id, e.target.value)}
                        className="w-16 border border-gray-300 rounded-lg px-2 py-1 text-center font-medium text-sm focus:outline-none focus:border-blue-500 bg-white"
                    />
                )
            )
        },
        {
            id: 'variance',
            header: 'VARIANCE',
            accessor: 'variance',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-sm text-center font-medium',
            minWidth: '110px',
            render: (row) => {
                const diff = row.actualQty - row.systemQty;
                if (diff === 0) return <span className="text-green-600 font-medium">0</span>;
                return (
                    <span className={`font-semibold px-2 py-0.5 rounded-full text-xs ${diff > 0 ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'}`}>
                        {diff > 0 ? `+${diff}` : diff}
                    </span>
                );
            }
        },
        {
            id: 'damagedQty',
            header: 'DAMAGED QTY',
            accessor: 'damagedQty',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-sm text-center',
            minWidth: '120px',
            render: (row) => (
                cycleCount.status === 'Completed' ? (
                    <span className={`font-medium ${row.damagedQty > 0 ? 'text-red-600' : 'text-gray-500'}`}>{row.damagedQty}</span>
                ) : (
                    <input
                        type="number"
                        min="0"
                        value={row.damagedQty}
                        onChange={(e) => handleDamagedQtyChange(row.id, e.target.value)}
                        className="w-16 border border-red-200 rounded-lg px-2 py-1 text-center font-medium text-sm focus:outline-none focus:border-red-500 bg-red-50/50"
                    />
                )
            )
        },
        {
            id: 'damageReason',
            header: 'WRITE-OFF REASON',
            accessor: 'damageReason',
            headerClassName: 'text-left pl-2',
            cellClassName: 'text-sm pl-2',
            minWidth: '170px',
            render: (row) => (
                cycleCount.status === 'Completed' ? (
                    <span className="text-xs text-gray-700 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-lg">{row.damageReason}</span>
                ) : (
                    <select
                        value={row.damageReason}
                        onChange={(e) => handleReasonChange(row.id, e.target.value)}
                        className="text-xs border border-gray-300 rounded-lg px-2 py-1 bg-white focus:outline-none focus:border-blue-500 cursor-pointer"
                    >
                        {reasonOptions.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
                    </select>
                )
            )
        },
        {
            id: 'status',
            header: 'STATUS',
            accessor: 'status',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-center',
            minWidth: '100px',
            render: (row) => (
                <span className="px-3 py-1 rounded-full text-xs font-medium text-[#008236] bg-[#DCFCE7]">
                    {row.status}
                </span>
            )
        }
    ], [cycleCount.status, handleActualQtyChange, handleDamagedQtyChange, handleReasonChange]);

    return (
        <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar bg-gray-50'>
            {/* Header with Back Button */}
            <div className='flex items-center justify-between mb-4'>
                <div className='flex items-center gap-4'>
                    <BackButton fallbackPath='/dashboard/cycle-count' />
                    <div>
                        <div className='flex items-center gap-3'>
                            <Title
                                title={`${cycleCount.countId} Details`}
                                titleClassName={'font-bold text-2xl text-dark'}
                            />
                            <span className={`px-4 py-1 rounded-full text-xs font-medium ${getStatusColor(cycleCount.status)}`}>
                                {cycleCount.status}
                            </span>
                        </div>
                        <p className="text-xs font-inter font-normal text-[#7E6F67] mt-1">
                            Scheduled Date: <span className="font-medium text-dark">{cycleCount.scheduledDate || '-'}</span> | Completion Date: <span className="font-medium text-dark">{cycleCount.completedDate || '-'}</span> | Assigned To: <span className="font-medium text-dark">{typeof cycleCount.countedBy === 'object' ? `${cycleCount.countedBy.name} (${cycleCount.countedBy.role})` : (cycleCount.countedBy || cycleCount.scheduledBy)}</span>
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {linkedWriteOff && (
                        <button
                            onClick={() => navigate('/dashboard/stock-writeoff')}
                            className="flex items-center gap-2 bg-purple-50 text-purple-700 border border-purple-200 px-3.5 py-2 rounded-xl text-xs font-medium hover:bg-purple-100 transition-colors cursor-pointer"
                        >
                            <FileIcon width={16} height={16} stroke="#7E22CE" />
                            <span>Linked Write-Off: <strong>{linkedWriteOff.id}</strong> ({linkedWriteOff.status})</span>
                        </button>
                    )}

                    {cycleCount.status !== 'Completed' && (
                        <button
                            onClick={() => setIsCompleteModalOpen(true)}
                            className="flex items-center gap-2 bg-[#00A63E] text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-green-700 transition-colors shadow-sm cursor-pointer"
                        >
                            <Check className="w-4 h-4" />
                            Complete Count & Auto Write-Off
                        </button>
                    )}
                </div>
            </div>

            {/* Summary Cards */}
            <div className='grid grid-cols-4 gap-4 mb-6'>
                {summaryCards.map((card, index) => (
                    <div
                        key={index}
                        className='bg-white border border-gray-200 rounded-xl p-4 flex items-start justify-between shadow-xs'
                    >
                        <div>
                            <p className='text-xs text-gray-500 font-medium mb-1'>{card.title}</p>
                            <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
                            {card.subValue && (
                                <p className='text-xs text-gray-500 mt-1'>{card.subValue}</p>
                            )}
                        </div>
                        <div className='p-2 bg-gray-50 rounded-lg'>
                            {card.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Count Items Section */}
            <div className='bg-white border border-gray-200 rounded-xl p-4 shadow-xs'>
                <div className='flex items-center justify-between mb-4'>
                    <div className='flex items-center gap-3'>
                        <CubeIcon width={20} height={20} stroke={'#000'} />
                        <h2 className='text-base font-inter font-bold text-dark'>Item Variance & Damage Log ({countItems.length})</h2>
                    </div>
                    <span className="text-xs text-gray-500 italic">* Enter actual physical count and damaged quantities. Shortages & damaged items will merge into Stock Write-Off.</span>
                </div>
                <DataTable
                    data={countItems}
                    columns={columns}
                    showPagination={false}
                    isLoading={false}
                    emptyMessage="No items found"
                    maxHeight="450px"
                    hideScrollBar={false}
                />
            </div>

            {/* Complete Count & Write Off Confirmation Modal */}
            {isCompleteModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-gray-100">
                        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-green-50 rounded-xl">
                                    <AlertTriangle className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">Complete Cycle Count</h3>
                                    <p className="text-xs text-gray-500">Cycle Count ID: {cycleCount.countId}</p>
                                </div>
                            </div>
                            <button onClick={() => setIsCompleteModalOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold text-lg">✕</button>
                        </div>

                        <div className="py-4 space-y-4">
                            <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Total Items Audited:</span>
                                    <span className="font-semibold text-gray-900">{totalItemsCount}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Net Variance Quantity:</span>
                                    <span className={`font-semibold ${netVariance < 0 ? 'text-red-600' : 'text-green-600'}`}>
                                        {netVariance > 0 ? `+${netVariance}` : netVariance}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Total Damaged / Shortage Qty:</span>
                                    <span className="font-semibold text-red-600">{totalDamagedQty} units</span>
                                </div>
                                <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                                    <span className="font-semibold text-gray-800">Auto Write-Off Value:</span>
                                    <span className="font-bold text-red-600 text-base">₹{estimatedWriteOffValue.toLocaleString()}</span>
                                </div>
                            </div>

                            {itemsForWriteOff.length > 0 && (
                                <div>
                                    <p className="text-xs font-semibold text-gray-700 mb-2">Items to be Written Off ({itemsForWriteOff.length}):</p>
                                    <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
                                        {itemsForWriteOff.map((item, idx) => (
                                            <div key={idx} className="flex justify-between items-center text-xs bg-red-50/60 border border-red-100 rounded-lg p-2">
                                                <div>
                                                    <p className="font-medium text-gray-900">{item.product}</p>
                                                    <p className="text-[11px] text-gray-500">Reason: {item.damageReason}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-semibold text-red-700">{item.damagedQty || Math.abs(item.actualQty - item.systemQty)} {item.unit}</p>
                                                    <p className="text-[11px] text-gray-500">₹{((item.damagedQty || Math.abs(item.actualQty - item.systemQty)) * item.unitPrice).toLocaleString()}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800">
                                ℹ️ Upon completion, a <strong>Stock Write-Off (WO-{cycleCount.countId})</strong> record will be automatically generated and linked to this audit.
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <button
                                onClick={() => setIsCompleteModalOpen(false)}
                                className="px-4 py-2 text-xs font-medium text-gray-700 border border-gray-300 rounded-xl hover:bg-gray-50 cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleCompleteAndWriteOff}
                                className="px-4 py-2 text-xs font-medium text-white bg-[#00A63E] rounded-xl hover:bg-green-700 cursor-pointer"
                            >
                                Complete Count & Create Write-Off
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CycleCountDetails;
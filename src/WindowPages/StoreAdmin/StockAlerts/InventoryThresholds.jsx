// InventoryThresholds.jsx
import React, { useState, useEffect } from 'react'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { BellIcon2, EditIcon } from '../../../assets/SvgIcons/SvgIcons'
import { Eye, MoreHorizontal } from 'lucide-react'
import { toast } from 'sonner'
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton'
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2'
import Alertseeting from './Alertseeting'

const InventoryThresholds = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [inventoryData, setInventoryData] = useState([]);
    const [isAlertDialogOpen, setIsAlertDialogOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const rowsPerPage = 10;

    // Sample data based on the image
    const initialInventoryData = [
        {
            id: 1,
            product: 'Amul Full Cream Milk',
            sku: 'MILK001',
            stockLevel: 5,
            stockUnit: 'L',
            minStock: 20,
            maxStock: 100,
            minMax: '20 / 100 L',
            reorderQty: '50 L',
            daysOfStock: '0.3 days',
            status: 'Critical',
            alerts: true
        },
        {
            id: 2,
            product: 'Aashirvaad Atta',
            sku: 'ATA001',
            stockLevel: 15,
            stockUnit: 'kg',
            minStock: 25,
            maxStock: 150,
            minMax: '25 / 150 kg',
            reorderQty: '100 kg',
            daysOfStock: '1.9 days',
            status: 'Low Stock',
            alerts: true
        },
        {
            id: 3,
            product: 'Tata Salt',
            sku: 'SLT001',
            stockLevel: 200,
            stockUnit: 'kg',
            minStock: 30,
            maxStock: 150,
            minMax: '30 / 150 kg',
            reorderQty: '80 kg',
            daysOfStock: '40.0 days',
            status: 'Overstock',
            alerts: true
        },
        {
            id: 4,
            product: 'Parle-G Biscuits',
            sku: 'BSC001',
            stockLevel: 80,
            stockUnit: 'pcs',
            minStock: 30,
            maxStock: 200,
            minMax: '30 / 200 pcs',
            reorderQty: '100 pcs',
            daysOfStock: '6.7 days',
            status: 'Optimal',
            alerts: true
        },
        {
            id: 5,
            product: 'Fresh Paneer',
            sku: 'PNR001',
            stockLevel: 0,
            stockUnit: 'kg',
            minStock: 10,
            maxStock: 50,
            minMax: '10 / 50 kg',
            reorderQty: '25 kg',
            daysOfStock: '0.0 days',
            status: 'Critical',
            alerts: true
        },
        {
            id: 6,
            product: 'Maggi Noodles',
            sku: 'NDL001',
            stockLevel: 45,
            stockUnit: 'pcs',
            minStock: 40,
            maxStock: 200,
            minMax: '40 / 200 pcs',
            reorderQty: '100 pcs',
            daysOfStock: '4.5 days',
            status: 'Optimal',
            alerts: true
        },
        {
            id: 7,
            product: 'Fortune Sunflower Oil',
            sku: 'OIL001',
            stockLevel: 120,
            stockUnit: 'L',
            minStock: 30,
            maxStock: 150,
            minMax: '30 / 150 L',
            reorderQty: '60 L',
            daysOfStock: '8.2 days',
            status: 'Optimal',
            alerts: false
        },
        {
            id: 8,
            product: 'Basmati Rice',
            sku: 'RCE001',
            stockLevel: 18,
            stockUnit: 'kg',
            minStock: 25,
            maxStock: 200,
            minMax: '25 / 200 kg',
            reorderQty: '100 kg',
            daysOfStock: '1.2 days',
            status: 'Low Stock',
            alerts: true
        },
        {
            id: 9,
            product: 'Red Label Tea',
            sku: 'TEA001',
            stockLevel: 32,
            stockUnit: 'boxes',
            minStock: 20,
            maxStock: 80,
            minMax: '20 / 80 boxes',
            reorderQty: '40 boxes',
            daysOfStock: '5.3 days',
            status: 'Optimal',
            alerts: false
        },
        {
            id: 10,
            product: 'Nescafe Coffee',
            sku: 'CFE001',
            stockLevel: 8,
            stockUnit: 'jars',
            minStock: 15,
            maxStock: 60,
            minMax: '15 / 60 jars',
            reorderQty: '30 jars',
            daysOfStock: '1.6 days',
            status: 'Low Stock',
            alerts: true
        },
        {
            id: 11,
            product: 'Britannia Cheese',
            sku: 'CHS001',
            stockLevel: 25,
            stockUnit: 'blocks',
            minStock: 15,
            maxStock: 75,
            minMax: '15 / 75 blocks',
            reorderQty: '40 blocks',
            daysOfStock: '4.2 days',
            status: 'Optimal',
            alerts: false
        },
        {
            id: 12,
            product: 'Kissan Ketchup',
            sku: 'KTP001',
            stockLevel: 3,
            stockUnit: 'bottles',
            minStock: 12,
            maxStock: 50,
            minMax: '12 / 50 bottles',
            reorderQty: '25 bottles',
            daysOfStock: '0.5 days',
            status: 'Critical',
            alerts: true
        },
        {
            id: 13,
            product: 'MDH Garam Masala',
            sku: 'SPC001',
            stockLevel: 65,
            stockUnit: 'packets',
            minStock: 20,
            maxStock: 100,
            minMax: '20 / 100 packets',
            reorderQty: '50 packets',
            daysOfStock: '8.1 days',
            status: 'Optimal',
            alerts: false
        },
        {
            id: 14,
            product: 'Patanjali Ghee',
            sku: 'GHE001',
            stockLevel: 42,
            stockUnit: 'jars',
            minStock: 15,
            maxStock: 80,
            minMax: '15 / 80 jars',
            reorderQty: '40 jars',
            daysOfStock: '7.0 days',
            status: 'Optimal',
            alerts: false
        },
        {
            id: 15,
            product: 'Dettol Soap',
            sku: 'SOP001',
            stockLevel: 120,
            stockUnit: 'pcs',
            minStock: 40,
            maxStock: 200,
            minMax: '40 / 200 pcs',
            reorderQty: '100 pcs',
            daysOfStock: '6.0 days',
            status: 'Optimal',
            alerts: false
        },
        {
            id: 16,
            product: 'Colgate Toothpaste',
            sku: 'TTH001',
            stockLevel: 8,
            stockUnit: 'tubes',
            minStock: 25,
            maxStock: 120,
            minMax: '25 / 120 tubes',
            reorderQty: '60 tubes',
            daysOfStock: '0.8 days',
            status: 'Critical',
            alerts: true
        },
        {
            id: 17,
            product: 'Tide Detergent',
            sku: 'DTG001',
            stockLevel: 95,
            stockUnit: 'kg',
            minStock: 30,
            maxStock: 150,
            minMax: '30 / 150 kg',
            reorderQty: '80 kg',
            daysOfStock: '7.9 days',
            status: 'Optimal',
            alerts: false
        },
        {
            id: 18,
            product: 'Oreo Cookies',
            sku: 'COK001',
            stockLevel: 12,
            stockUnit: 'packets',
            minStock: 25,
            maxStock: 120,
            minMax: '25 / 120 packets',
            reorderQty: '60 packets',
            daysOfStock: '1.2 days',
            status: 'Low Stock',
            alerts: true
        },
        {
            id: 19,
            product: 'Lays Chips',
            sku: 'CHP001',
            stockLevel: 55,
            stockUnit: 'packets',
            minStock: 30,
            maxStock: 150,
            minMax: '30 / 150 packets',
            reorderQty: '80 packets',
            daysOfStock: '4.6 days',
            status: 'Optimal',
            alerts: false
        },
        {
            id: 20,
            product: 'Coca Cola',
            sku: 'CLA001',
            stockLevel: 180,
            stockUnit: 'bottles',
            minStock: 40,
            maxStock: 120,
            minMax: '40 / 120 bottles',
            reorderQty: '60 bottles',
            daysOfStock: '15.0 days',
            status: 'Overstock',
            alerts: true
        }
    ];

    // Initialize state with data
    useEffect(() => {
        setInventoryData(initialInventoryData);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    // Function to toggle alert status
    const toggleAlert = (productId) => {
        setInventoryData(prevData =>
            prevData.map(item =>
                item.id === productId
                    ? { ...item, alerts: !item.alerts }
                    : item
            )
        );
    };

    // Function to open alert settings dialog
    const openAlertSettings = (product) => {
        setSelectedProduct(product);
        setIsAlertDialogOpen(true);
    };

    // Function to close alert settings dialog
    const closeAlertSettings = () => {
        setIsAlertDialogOpen(false);
        setSelectedProduct(null);
    };

    // Function to handle saving alert settings
    const handleSaveAlertSettings = (updatedProduct) => {
        setInventoryData(prevData =>
            prevData.map(item =>
                item.id === updatedProduct.id
                    ? { 
                        ...item, 
                        minStock: updatedProduct.minThreshold,
                        maxStock: updatedProduct.maxThreshold,
                        reorderQty: `${updatedProduct.reorderQty} ${updatedProduct.unit}`,
                        minMax: `${updatedProduct.minThreshold} / ${updatedProduct.maxThreshold} ${updatedProduct.unit}`,
                        alerts: updatedProduct.alerts
                      }
                    : item
            )
        );
        toast.success(`Alert settings updated for ${updatedProduct.product}`);
        closeAlertSettings();
    };

    // Get status badge color
    const getStatusBadge = (status) => {
        switch (status) {
            case 'Critical':
                return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#DC28281A] text-[#DC2828] border border-[#DC282833] ">Critical</span>;
            case 'Low Stock':
                return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#FFEDD5] text-[#C2410C] border border-[#FED7AA]">Low Stock</span>;
            case 'Overstock':
                return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#B84F0A1A] text-[#B84F0A] border border-[#B84F0A33]">Overstock</span>;
            case 'Optimal':
                return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#DCFCE7] text-[#15803D] border border-[#DCFCE7]">Optimal</span>;
            default:
                return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">{status}</span>;
        }
    };

    // Get progress bar color based on stock level
    const getProgressColor = (current, min, max, status) => {
        if (status === 'Critical' || current <= 0) return 'bg-red-500';
        if (status === 'Low Stock') return 'bg-yellow-500';
        if (status === 'Overstock') return 'bg-purple-500';
        return 'bg-green-500';
    };

    // Calculate progress percentage
    const calculateProgress = (current, max) => {
        if (current <= 0) return 0;
        if (current >= max) return 100;
        return (current / max) * 100;
    };

    // Define columns based on the reference image
    const columns = [
        {
            header: 'Product',
            accessor: 'product',
            minWidth: '200px',
            headerClassName:"pl-4",
            cellClassName:"pl-4",
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-sm font-inter leading-5 font-medium text-gray-900">{row.product}</span>
                    <span className="text-sm font-inter font-normal  text-[#7E6F67]">{row.sku}</span>
                </div>
            )
        },
        {
            header: 'Stock Level',
            accessor: 'stockLevel',
            minWidth: '150px',
            render: (row) => {
                const progress = calculateProgress(row.stockLevel, row.maxStock);
                const progressColor = getProgressColor(row.stockLevel, row.minStock, row.maxStock, row.status);

                return (
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-inter  font-medium text-gray-900">
                            {row.stockLevel} {row.stockUnit}
                        </span>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className={`${progressColor} h-2 rounded-full transition-all duration-300`}
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                        
                    </div>
                );
            }
        },
        {
            header: 'Min / Max',
            accessor: 'minMax',
            minWidth: '120px',
            headerClassName:"flex justify-center",
            cellClassName: "flex pl-7 items-center",
            render: (row) => (
                <span className="text-sm font-inter font-normal leading-5 text-gray-900">{row.minMax}</span>
            )
        },
        {
            header: 'Reorder Qty',
            accessor: 'reorderQty',
            minWidth: '100px',
            cellClassName: "flex  items-center",
            
            render: (row) => (
                <span className="text-sm font-inter font-normal  text-gray-900">{row.reorderQty}</span>
            )
        },
        {
            header: 'Days of Stock',
            accessor: 'daysOfStock',
            minWidth: '100px',
              headerClassName: 'justify-center flex',
            cellClassName: "flex justify-center items-center",
            render: (row) => (
                <span className="text-sm font-inter font-medium leading-5 text-gray-900">{row.daysOfStock}</span>
            )
        },
        {
            header: 'Status',
            accessor: 'status',
            minWidth: '100px',
            headerClassName: 'justify-center flex',
            cellClassName: "flex justify-center items-center",
            render: (row) => getStatusBadge(row.status)
        },
        {
            header: 'Alerts',
            accessor: 'alerts',
            minWidth: '80px',
            headerClassName: 'justify-center flex',
            cellClassName: "flex justify-center items-center",
            render: (row) => (
                <div className="flex items-center justify-center">
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={row.alerts}
                            onChange={() => {
                                toggleAlert(row.id);
                                toast.info(`${!row.alerts ? 'Enabled' : 'Disabled'} alerts for ${row.product}`, {
                                    duration: 2000,
                                });
                            }}
                        />
                        <div className={`
                            w-11 h-6 rounded-full 
                            peer-checked:after:translate-x-5 
                            after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                            after:bg-white after:border-gray-300 after:border after:rounded-full
                            after:h-5 after:w-5 after:transition-all
                            ${row.alerts
                                ? 'bg-[#00C900] after:translate-x-5'
                                : 'bg-gray-200 after:translate-x-0'
                            }
                        `}></div>
                    </label>
                </div>
            )
        },
        {
            header: 'Actions',
            accessor: 'actions',
            minWidth: '80px',
            headerClassName: 'justify-center flex',
            cellClassName: "flex justify-center items-center",
            render: (row) => (
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => openAlertSettings(row)}
                        className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                        title="Edit Alert Settings"
                    >
                        <EditIcon width={20} height={20} fill={'#000'} />
                    </button>
                </div>
            )
        }
    ];

    // Get current page data
    const getCurrentPageData = () => {
        const startIndex = (currentPage - 1) * rowsPerPage;
        const endIndex = startIndex + rowsPerPage;
        return inventoryData.slice(startIndex, endIndex);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    // Show skeleton loader while loading
    if (isLoading) {
        return <Skeleton2 />;
    }

    return (
        <div className="mt-4 ">
            <DataTable
                data={getCurrentPageData()}
                columns={columns}
                showPagination={true}
                currentPage={currentPage}
                totalPages={Math.ceil(inventoryData.length / rowsPerPage)}
                totalResults={inventoryData.length}
                rowsPerPage={rowsPerPage}
                maxHeight="500px"
                onPageChange={handlePageChange}
            />
            <Alertseeting
                isOpen={isAlertDialogOpen}
                onClose={closeAlertSettings}
                productData={selectedProduct}
                onSave={handleSaveAlertSettings}
            />
        </div>
    );
};

export default InventoryThresholds;
import React, { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { ClockIcon, CubeIcon, CustomersIcon, CycleIcon, DusterbeenIcon, EditIcon, EmailIcon, GrowIcon, LocationIcon, PhoneIcon, StarIcon, SwitchIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Calendar1Icon } from 'lucide-react';
import { toast } from 'sonner';
import { GetCloudStoreDetail, UpdateCloudStoreStatus } from '../../../lib/CS_Api';
import { getApiError } from '../../../lib/error';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import ImageModal from '../../../components/DeshBoardComponents/common/ImageModal';
import RenewSubscriptionModal from './components/RenewSubscriptionModal';
import SettlePayoutModal from './components/SettlePayoutModal';

const DemoPagedTable = ({ data, columns, onRowClick, emptyMessage, pageSize = 10 }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const totalResults = data.length;
    const totalPages = Math.max(Math.ceil(totalResults / pageSize), 1);

    useEffect(() => {
        if (currentPage > totalPages) setCurrentPage(1);
    }, [currentPage, totalPages]);

    const startIndex = (currentPage - 1) * pageSize;
    const paginatedData = data.slice(startIndex, startIndex + pageSize);

    return (
        <DataTable
            data={paginatedData}
            columns={columns}
            showPagination={true}
            currentPage={currentPage}
            totalPages={totalPages}
            totalResults={totalResults}
            onPageChange={setCurrentPage}
            rowsPerPage={pageSize}
            emptyMessage={emptyMessage}
            onRowClick={onRowClick}
        />
    );
};

const StoreDetails = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const id = location?.state?.store_id;
    const [storeData, setStoreData] = useState(null);
    const [showConfirmation, setShowConfirmation] = useState(false)
    const [loading, setLoading] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [selectedTab, setselectedTab] = useState('Details');
    const [previewImage, setPreviewImage] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [selectedMember, setSelectedMember] = useState(null);
    const [selectedPayout, setSelectedPayout] = useState(null);
    const [settlePayout, setSettlePayout] = useState(null);
    const [selectedRevenue, setSelectedRevenue] = useState(null);
    const [selectedSubscription, setSelectedSubscription] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedSubcategory, setSelectedSubcategory] = useState(null);
    const tabContentRef = useRef(null);

    console.log("storeData state:", storeData);
    console.log("id:", id);

    const fetchStoreDetails = async () => {
        if (!id) {
            toast.error('Store ID not found');
            return;
        }

        setLoading(true);
        try {
            const response = await GetCloudStoreDetail(id);
            const data = response.data?.data || {};
            setStoreData({
                ...data,
                id: data.cs__id,
                cs_name: data.cs__cs_name,
                cs_code: data.cs__cs_code,
                cs_email: data.cs__cs_email,
                cs_addr: data.cs__cs_addr,
                cs_city: data.cs__cs_city,
                cs_state: data.cs__cs_state,
                cs_pin: data.cs__cs_pin,
                cs_country: data.cs__cs_country,
                cs_radius: data.cs__cs_radius,
                cs_is_active: data.cs__is_active,
                is_active: data.cs__is_active,
            });
        } catch (error) {
            console.error('Failed to fetch store details:', error);
            toast.error(getApiError(error, 'Failed to load store details'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStoreDetails();
    }, [id]);

    useEffect(() => {
        const tableTabs = ['Inventory', 'Customers', 'Members', 'Payout', 'Revenue', 'Subscription', 'Categories', 'Subcategories'];
        if (tableTabs.includes(selectedTab) && tabContentRef.current) {
            setTimeout(() => {
                tabContentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }, [selectedTab]);

    const handleEditClick = () => {
        navigate('/dashboard/store-edit', {
            state: {
                id: id  // Pass the fetched data to edit page
            }
        });
    };

    const handleDelete = () => {
        if (!storeData?.id) {
            toast.error('Store ID not found');
            return;
        }

        setDeleteLoading(true);
        toast.success('Store deleted successfully!');
        setShowConfirmation(false);
        setDeleteLoading(false);
        navigate(-1);
    };

    const handleStatusToggle = async () => {
        if (!storeData?.id) {
            toast.error('Store ID not found');
            return;
        }

        const newStatus = !storeData.cs__is_active;
        setLoading(true);
        try {
            const response = await UpdateCloudStoreStatus(storeData.id, { is_active: newStatus });
            const message = response.data?.message || 'Status Updated Successfully';
            setStoreData(prev => ({
                ...prev,
                cs__is_active: newStatus,
                cs_is_active: newStatus,
                is_active: newStatus,
            }));
            toast.success(message);
        } catch (error) {
            console.error('Failed to update store status:', error);
            toast.error(getApiError(error, 'Failed to update store status'));
        } finally {
            setLoading(false);
        }
    };

    // Status badge color mapping
    const getStatusColor = (isActive) => {
        return isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
    };

    // Format operating hours
    const formatOperatingHours = (timeString) => {
        if (!timeString) return 'Not set';
        return timeString;
    };

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return 'Not set';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Format full address
    const formatAddress = (data) => {
        if (!data) return 'Not set';
        const parts = [];
        if (data.cs_addr) parts.push(data.cs_addr);
        if (data.cs_city) parts.push(data.cs_city);
        if (data.cs_state) parts.push(data.cs_state);
        if (data.cs_pin) parts.push(data.cs_pin);
        return parts.length > 0 ? parts.join(', ') : 'Not set';
    };

    const badge = [
        {
            title: 'Orders Today',
            value: storeData?.order_count ?? 'n/a',
            icon: <CubeIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Revenue',
            value: storeData?.revenue ?? 'n/a',
            icon: <GrowIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Avg Rating',
            value: storeData?.rating ?? 'n/a',
            icon: <StarIcon width={16} height={16} stroke={'#7E6F67'} />
        },
        {
            title: 'Delivery Partners',
            value: storeData?.delivery_partners ?? 'n/a',
            icon: <CycleIcon width={16} height={16} stroke={'#7E6F67'} />
        }
    ];

    const tabs = [
        { title: 'Details' },
        { title: 'Inventory' },
        { title: 'Customers' },
        { title: 'Members' },
        { title: 'Payout' },
        { title: 'Revenue' },
        { title: 'Subscription' },
        { title: 'Categories' },
        { title: 'Subcategories' }
    ];

    const selectedIndex = Math.max(tabs.findIndex(t => t.title === selectedTab), 0);

    const inventoryData = [
        { id: '001', product: 'Fresh Milk', category: 'Dairy', sku: 'FRM-001', stock: 120, price: 65, status: 'In Stock', image: 'https://picsum.photos/seed/milk/80/80' },
        { id: '002', product: 'Whole Wheat Bread', category: 'Bakery', sku: 'WWB-002', stock: 45, price: 40, status: 'In Stock', image: 'https://picsum.photos/seed/bread/80/80' },
        { id: '003', product: 'Basmati Rice 5kg', category: 'Grains', sku: 'BMR-003', stock: 8, price: 550, status: 'Low Stock', image: 'https://picsum.photos/seed/rice/80/80' },
        { id: '004', product: 'Olive Oil 1L', category: 'Oils', sku: 'OLV-004', stock: 60, price: 320, status: 'In Stock', image: 'https://picsum.photos/seed/oil/80/80' },
        { id: '005', product: 'Greek Yogurt', category: 'Dairy', sku: 'GRY-005', stock: 0, price: 95, status: 'Out of Stock', image: 'https://picsum.photos/seed/yogurt/80/80' },
        { id: '006', product: 'Pasta 500g', category: 'Pantry', sku: 'PST-006', stock: 90, price: 85, status: 'In Stock', image: 'https://picsum.photos/seed/pasta/80/80' },
        { id: '007', product: 'Cheddar Cheese', category: 'Dairy', sku: 'CHD-007', stock: 30, price: 210, status: 'In Stock', image: 'https://picsum.photos/seed/cheese/80/80' },
        { id: '008', product: 'Brown Eggs (12)', category: 'Dairy', sku: 'EGG-008', stock: 75, price: 120, status: 'In Stock', image: 'https://picsum.photos/seed/eggs/80/80' },
        { id: '009', product: 'Almonds 250g', category: 'Dry Fruits', sku: 'ALM-009', stock: 12, price: 310, status: 'Low Stock', image: 'https://picsum.photos/seed/almonds/80/80' },
        { id: '010', product: 'Tomato Ketchup', category: 'Condiments', sku: 'TOM-010', stock: 55, price: 95, status: 'In Stock', image: 'https://picsum.photos/seed/ketchup/80/80' },
        { id: '011', product: 'Green Tea 100g', category: 'Beverages', sku: 'GRN-011', stock: 0, price: 250, status: 'Out of Stock', image: 'https://picsum.photos/seed/tea/80/80' },
        { id: '012', product: 'Instant Noodles Pack', category: 'Snacks', sku: 'NDL-012', stock: 140, price: 25, status: 'In Stock', image: 'https://picsum.photos/seed/noodles/80/80' },
    ];

    const inventoryColumns = [
        {
            header: 'PRODUCT',
            accessor: 'product',
            minWidth: '180px',
            render: (row) => (
                <div className='flex items-center gap-3 px-2'>
                    <img
                        src={row.image}
                        alt={row.product}
                        className='w-10 h-10 rounded-lg object-cover cursor-zoom-in'
                        onClick={() => setPreviewImage(row.image)}
                    />
                    <span className="font-medium text-dark">{row.product}</span>
                </div>
            )
        },
        { header: 'CATEGORY', accessor: 'category' },
        { header: 'SKU', accessor: 'sku' },
        { header: 'STOCK', accessor: 'stock' },
        { header: 'PRICE', accessor: 'price', render: (row) => <span>₹{row.price}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    'In Stock': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Low Stock': 'text-[#D97706] bg-[#FEF3C7]',
                    'Out of Stock': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        }
    ];

    const customersData = [
        { id: '101', name: 'Rahul Sharma', email: 'rahul.sharma@gmail.com', phone: '+91 98765 43210', city: 'Mumbai', orders: 24, totalSpent: 18600, status: 'Active', image: 'https://picsum.photos/seed/rahul/80/80' },
        { id: '102', name: 'Priya Patel', email: 'priya.patel@gmail.com', phone: '+91 91234 56789', city: 'Delhi', orders: 18, totalSpent: 12450, status: 'Active', image: 'https://picsum.photos/seed/priya/80/80' },
        { id: '103', name: 'Amit Verma', email: 'amit.verma@gmail.com', phone: '+91 99887 76655', city: 'Bangalore', orders: 5, totalSpent: 3200, status: 'Inactive', image: 'https://picsum.photos/seed/amit/80/80' },
        { id: '104', name: 'Sneha Reddy', email: 'sneha.reddy@gmail.com', phone: '+91 98123 45678', city: 'Hyderabad', orders: 31, totalSpent: 27950, status: 'Active', image: 'https://picsum.photos/seed/sneha/80/80' },
        { id: '105', name: 'Vikram Singh', email: 'vikram.singh@gmail.com', phone: '+91 97654 32109', city: 'Jaipur', orders: 12, totalSpent: 8700, status: 'Active', image: 'https://picsum.photos/seed/vikram/80/80' },
        { id: '106', name: 'Kavya Nair', email: 'kavya.nair@gmail.com', phone: '+91 96543 21098', city: 'Kochi', orders: 2, totalSpent: 1150, status: 'Inactive', image: 'https://picsum.photos/seed/kavya/80/80' },
        { id: '107', name: 'Arjun Das', email: 'arjun.das@gmail.com', phone: '+91 95432 10987', city: 'Kolkata', orders: 15, totalSpent: 11200, status: 'Active', image: 'https://picsum.photos/seed/arjun/80/80' },
        { id: '108', name: 'Neha Kulkarni', email: 'neha.kulkarni@gmail.com', phone: '+91 94321 09876', city: 'Pune', orders: 27, totalSpent: 20450, status: 'Active', image: 'https://picsum.photos/seed/neha/80/80' },
        { id: '109', name: 'Ravi Teja', email: 'ravi.teja@gmail.com', phone: '+91 93210 98765', city: 'Chennai', orders: 8, totalSpent: 5400, status: 'Inactive', image: 'https://picsum.photos/seed/ravi/80/80' },
        { id: '110', name: 'Pooja Yadav', email: 'pooja.yadav@gmail.com', phone: '+91 92109 87654', city: 'Lucknow', orders: 19, totalSpent: 14300, status: 'Active', image: 'https://picsum.photos/seed/pooja/80/80' },
        { id: '111', name: 'Manish Joshi', email: 'manish.joshi@gmail.com', phone: '+91 91098 76543', city: 'Indore', orders: 3, totalSpent: 2100, status: 'Inactive', image: 'https://picsum.photos/seed/manish/80/80' },
        { id: '112', name: 'Ananya Bose', email: 'ananya.bose@gmail.com', phone: '+91 90987 65432', city: 'Kolkata', orders: 22, totalSpent: 16900, status: 'Active', image: 'https://picsum.photos/seed/ananya/80/80' },
    ];

    const customersColumns = [
        {
            header: 'CUSTOMER',
            accessor: 'name',
            minWidth: '190px',
            render: (row) => (
                <div className='flex items-center gap-3 px-2'>
                    <img
                        src={row.image}
                        alt={row.name}
                        className='w-10 h-10 rounded-full object-cover cursor-zoom-in'
                        onClick={(e) => { e.stopPropagation(); setPreviewImage(row.image); }}
                    />
                    <span className="font-medium text-dark">{row.name}</span>
                </div>
            )
        },
        { header: 'EMAIL', accessor: 'email', render: (row) => <span className="text-[#7E6F67]">{row.email}</span> },
        { header: 'PHONE', accessor: 'phone', render: (row) => <span className="text-[#7E6F67]">{row.phone}</span> },
        { header: 'CITY', accessor: 'city' },
        { header: 'ORDERS', accessor: 'orders', render: (row) => <span className="font-medium">{row.orders}</span> },
        { header: 'TOTAL SPENT', accessor: 'totalSpent', render: (row) => <span className="font-medium">₹{row.totalSpent.toLocaleString()}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    'Active': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Inactive': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        }
    ];

    const membersData = [
        { id: '201', name: 'Rohan Gupta', role: 'Store Manager', email: 'rohan.gupta@gmail.com', phone: '+91 98980 11223', joined: '12 Jan 2024', status: 'Active', image: 'https://picsum.photos/seed/rohan/80/80' },
        { id: '202', name: 'Meera Iyer', role: 'Assistant Manager', email: 'meera.iyer@gmail.com', phone: '+91 98981 22334', joined: '03 Mar 2024', status: 'Active', image: 'https://picsum.photos/seed/meera/80/80' },
        { id: '203', name: 'Arjun Nanda', role: 'Inventory Staff', email: 'arjun.nanda@gmail.com', phone: '+91 98982 33445', joined: '21 Jun 2024', status: 'Active', image: 'https://picsum.photos/seed/arjun/80/80' },
        { id: '204', name: 'Farah Khan', role: 'Cashier', email: 'farah.khan@gmail.com', phone: '+91 98983 44556', joined: '15 Sep 2024', status: 'Inactive', image: 'https://picsum.photos/seed/farah/80/80' },
        { id: '205', name: 'Karan Malhotra', role: 'Delivery Coordinator', email: 'karan.malhotra@gmail.com', phone: '+91 98984 55667', joined: '02 Nov 2024', status: 'Active', image: 'https://picsum.photos/seed/karan/80/80' },
        { id: '206', name: 'Divya Menon', role: 'Customer Support', email: 'divya.menon@gmail.com', phone: '+91 98985 66778', joined: '18 Feb 2025', status: 'Inactive', image: 'https://picsum.photos/seed/divya/80/80' },
        { id: '207', name: 'Saurabh Tiwari', role: 'Inventory Staff', email: 'saurabh.tiwari@gmail.com', phone: '+91 98986 77889', joined: '05 Apr 2025', status: 'Active', image: 'https://picsum.photos/seed/saurabh/80/80' },
        { id: '208', name: 'Lakshmi Rao', role: 'Cashier', email: 'lakshmi.rao@gmail.com', phone: '+91 98987 88990', joined: '22 Jul 2025', status: 'Active', image: 'https://picsum.photos/seed/lakshmi/80/80' },
        { id: '209', name: 'Imran Shaikh', role: 'Delivery Coordinator', email: 'imran.shaikh@gmail.com', phone: '+91 98988 99011', joined: '14 Oct 2025', status: 'Inactive', image: 'https://picsum.photos/seed/imran/80/80' },
        { id: '210', name: 'Ritika Bansal', role: 'Customer Support', email: 'ritika.bansal@gmail.com', phone: '+91 98989 00122', joined: '09 Dec 2025', status: 'Active', image: 'https://picsum.photos/seed/ritika/80/80' },
        { id: '211', name: 'Nikhil Sharma', role: 'Assistant Manager', email: 'nikhil.sharma@gmail.com', phone: '+91 98990 11233', joined: '02 Feb 2026', status: 'Active', image: 'https://picsum.photos/seed/nikhil/80/80' },
        { id: '212', name: 'Pallavi Deshmukh', role: 'Inventory Staff', email: 'pallavi.deshmukh@gmail.com', phone: '+91 98991 22344', joined: '20 Apr 2026', status: 'Inactive', image: 'https://picsum.photos/seed/pallavi/80/80' },
    ];

    const membersColumns = [
        {
            header: 'MEMBER',
            accessor: 'name',
            minWidth: '190px',
            render: (row) => (
                <div className='flex items-center gap-3 px-2'>
                    <img
                        src={row.image}
                        alt={row.name}
                        className='w-10 h-10 rounded-full object-cover cursor-zoom-in'
                        onClick={(e) => { e.stopPropagation(); setPreviewImage(row.image); }}
                    />
                    <span className="font-medium text-dark">{row.name}</span>
                </div>
            )
        },
        { header: 'ROLE', accessor: 'role', render: (row) => <span className="text-[#7E6F67]">{row.role}</span> },
        { header: 'EMAIL', accessor: 'email', render: (row) => <span className="text-[#7E6F67]">{row.email}</span> },
        { header: 'PHONE', accessor: 'phone', render: (row) => <span className="text-[#7E6F67]">{row.phone}</span> },
        { header: 'JOINED', accessor: 'joined' },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    'Active': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Inactive': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        }
    ];

    const [payoutsData, setPayoutsData] = useState([
        { id: 'P-1001', payee: 'Rahul Sharma', date: '02 Sep 2026', amount: 12500, method: 'Bank Transfer', reference: 'BTR-88231', status: 'Completed', image: 'https://picsum.photos/seed/payout1/80/80' },
        { id: 'P-1002', payee: 'Priya Patel', date: '28 Aug 2026', amount: 9800, method: 'UPI', reference: 'UPI-77120', status: 'Completed', image: 'https://picsum.photos/seed/payout2/80/80' },
        { id: 'P-1003', payee: 'Amit Verma', date: '21 Aug 2026', amount: 14500, method: 'Bank Transfer', reference: 'BTR-77011', status: 'Processing', image: 'https://picsum.photos/seed/payout3/80/80' },
        { id: 'P-1004', payee: 'Sneha Reddy', date: '15 Aug 2026', amount: 6200, method: 'UPI', reference: 'UPI-66904', status: 'Completed', image: 'https://picsum.photos/seed/payout4/80/80' },
        { id: 'P-1005', payee: 'Vikram Singh', date: '10 Aug 2026', amount: 18750, method: 'Bank Transfer', reference: 'BTR-55897', status: 'Failed', image: 'https://picsum.photos/seed/payout5/80/80' },
        { id: 'P-1006', payee: 'Kavya Nair', date: '05 Aug 2026', amount: 4200, method: 'UPI', reference: 'UPI-54832', status: 'Completed', image: 'https://picsum.photos/seed/payout6/80/80' },
        { id: 'P-1007', payee: 'Arjun Das', date: '30 Jul 2026', amount: 11300, method: 'Bank Transfer', reference: 'BTR-44770', status: 'Completed', image: 'https://picsum.photos/seed/payout7/80/80' },
        { id: 'P-1008', payee: 'Neha Kulkarni', date: '24 Jul 2026', amount: 7300, method: 'UPI', reference: 'UPI-43661', status: 'Processing', image: 'https://picsum.photos/seed/payout8/80/80' },
        { id: 'P-1009', payee: 'Ravi Teja', date: '18 Jul 2026', amount: 15400, method: 'Bank Transfer', reference: 'BTR-33552', status: 'Completed', image: 'https://picsum.photos/seed/payout9/80/80' },
        { id: 'P-1010', payee: 'Pooja Yadav', date: '12 Jul 2026', amount: 5600, method: 'UPI', reference: 'UPI-32443', status: 'Completed', image: 'https://picsum.photos/seed/payout10/80/80' },
        { id: 'P-1011', payee: 'Manish Joshi', date: '06 Jul 2026', amount: 19800, method: 'Bank Transfer', reference: 'BTR-21334', status: 'Failed', image: 'https://picsum.photos/seed/payout11/80/80' },
        { id: 'P-1012', payee: 'Ananya Bose', date: '30 Jun 2026', amount: 8900, method: 'UPI', reference: 'UPI-10225', status: 'Completed', image: 'https://picsum.photos/seed/payout12/80/80' },
    ]);

    const handleSettleSuccess = (settled) => {
        setPayoutsData((prev) => prev.map((p) => p.id === settled.id ? { ...p, status: 'Completed', method: settled.method, reference: settled.reference } : p));
        setSelectedPayout((prev) => prev && prev.id === settled.id ? { ...prev, status: 'Completed', method: settled.method, reference: settled.reference } : prev);
        setSettlePayout(null);
    };

    const payoutsColumns = [
        { header: 'PAYOUT ID', accessor: 'id', minWidth: '120px', render: (row) => <span className="font-medium text-dark">{row.id}</span> },
        { header: 'PAYEE', accessor: 'payee', minWidth: '160px', render: (row) => <span className="text-[#7E6F67]">{row.payee}</span> },
        { header: 'DATE', accessor: 'date' },
        { header: 'AMOUNT', accessor: 'amount', render: (row) => <span className="font-medium">₹{row.amount.toLocaleString()}</span> },
        { header: 'METHOD', accessor: 'method', render: (row) => <span className="text-[#7E6F67]">{row.method}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    'Completed': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Processing': 'text-[#D97706] bg-[#FEF3C7]',
                    'Failed': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        },
        {
            header: 'ACTION',
            accessor: 'action',
            minWidth: '140px',
            render: (row) => {
                const isSettled = row.status === 'Completed';
                return (
                    <button
                        onClick={(e) => { e.stopPropagation(); if (!isSettled) setSettlePayout(row); }}
                        disabled={isSettled}
                        className={`text-[13px] font-medium px-4 py-1.5 rounded-xl border transition ${isSettled ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' : 'bg-[#00A63E] text-white border-[#00A63E] hover:bg-green-700'}`}
                    >
                        {isSettled ? 'Settled' : 'Settle'}
                    </button>
                );
            }
        }
    ];

    const revenueData = [
        { id: 'R-01', month: 'Aug 2026', orders: 340, gross: 486000, discounts: 21000, net: 465000, image: 'https://picsum.photos/seed/revenue1/80/80' },
        { id: 'R-02', month: 'Jul 2026', orders: 312, gross: 452000, discounts: 18500, net: 433500, image: 'https://picsum.photos/seed/revenue2/80/80' },
        { id: 'R-03', month: 'Jun 2026', orders: 288, gross: 421000, discounts: 14300, net: 406700, image: 'https://picsum.photos/seed/revenue3/80/80' },
        { id: 'R-04', month: 'May 2026', orders: 265, gross: 389000, discounts: 12600, net: 376400, image: 'https://picsum.photos/seed/revenue4/80/80' },
        { id: 'R-05', month: 'Apr 2026', orders: 241, gross: 356000, discounts: 9800, net: 346200, image: 'https://picsum.photos/seed/revenue5/80/80' },
        { id: 'R-06', month: 'Mar 2026', orders: 219, gross: 318000, discounts: 8200, net: 309800, image: 'https://picsum.photos/seed/revenue6/80/80' },
        { id: 'R-07', month: 'Feb 2026', orders: 196, gross: 289500, discounts: 7400, net: 282100, image: 'https://picsum.photos/seed/revenue7/80/80' },
        { id: 'R-08', month: 'Jan 2026', orders: 178, gross: 264000, discounts: 6800, net: 257200, image: 'https://picsum.photos/seed/revenue8/80/80' },
        { id: 'R-09', month: 'Dec 2025', orders: 210, gross: 298000, discounts: 9100, net: 288900, image: 'https://picsum.photos/seed/revenue9/80/80' },
        { id: 'R-10', month: 'Nov 2025', orders: 187, gross: 272000, discounts: 7300, net: 264700, image: 'https://picsum.photos/seed/revenue10/80/80' },
        { id: 'R-11', month: 'Oct 2025', orders: 165, gross: 241500, discounts: 6100, net: 235400, image: 'https://picsum.photos/seed/revenue11/80/80' },
        { id: 'R-12', month: 'Sep 2025', orders: 149, gross: 218000, discounts: 5400, net: 212600, image: 'https://picsum.photos/seed/revenue12/80/80' },
    ];

    const revenueColumns = [
        { header: 'MONTH', accessor: 'month', minWidth: '120px', render: (row) => <span className="font-medium text-dark">{row.month}</span> },
        { header: 'ORDERS', accessor: 'orders' },
        { header: 'GROSS REVENUE', accessor: 'gross', render: (row) => <span>₹{row.gross.toLocaleString()}</span> },
        { header: 'DISCOUNTS', accessor: 'discounts', render: (row) => <span className="text-[#E7000B]">-₹{row.discounts.toLocaleString()}</span> },
        { header: 'NET REVENUE', accessor: 'net', render: (row) => <span className="font-medium text-[#00A63E]">₹{row.net.toLocaleString()}</span> },
    ];

    const PLAN_FEATURES = {
        'Starter Plan': [
            'Up to 500 products',
            '2 staff accounts',
            'Basic sales reports',
            'Email support',
            '1 store location',
        ],
        'Growth Plan': [
            'Up to 5,000 products',
            '10 staff accounts',
            'Advanced analytics & reports',
            'Priority chat + email support',
            'Up to 3 store locations',
            'Offers, coupons & promotions',
        ],
        'Pro Plan': [
            'Unlimited products & orders',
            'Unlimited staff accounts',
            'All analytics + API access',
            '24x7 dedicated support',
            'Multi-store management',
            'Custom integrations & POS',
        ],
    };

    const subscriptionsData = [
        { id: 'S-312', plan: 'Pro Plan', startDate: '08 Sep 2026', validTill: '08 Mar 2027', nextBilling: '08 Mar 2027', amount: 9999, status: 'Active', paymentMethod: 'UPI', txnId: 'UPI-90225', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub12/80/80' },
        { id: 'S-310', plan: 'Pro Plan', startDate: '14 Jun 2026', nextBilling: '14 Dec 2026', validTill: '14 Dec 2026', amount: 9999, status: 'Active', paymentMethod: 'Card', txnId: 'CARD-44102', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub10/80/80' },
        { id: 'S-303', plan: 'Pro Plan', startDate: '20 Jun 2026', nextBilling: '20 Dec 2026', validTill: '20 Dec 2026', amount: 9999, status: 'Active', paymentMethod: 'Net Banking', txnId: 'NB-77811', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub3/80/80' },
        { id: 'S-302', plan: 'Growth Plan', startDate: '15 May 2026', nextBilling: '15 Nov 2026', validTill: '15 Nov 2026', amount: 4999, status: 'Active', paymentMethod: 'UPI', txnId: 'UPI-77120', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub2/80/80' },
        { id: 'S-307', plan: 'Starter Plan', startDate: '05 Mar 2026', nextBilling: '05 Sep 2026', validTill: '05 Sep 2026', amount: 1999, status: 'Active', paymentMethod: 'Wallet', txnId: 'WLT-33018', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub7/80/80' },
        { id: 'S-301', plan: 'Starter Plan', startDate: '01 Apr 2026', nextBilling: '01 Oct 2026', validTill: '01 Oct 2026', amount: 1999, status: 'Active', paymentMethod: 'Card', txnId: 'CARD-11980', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub1/80/80' },
        { id: 'S-304', plan: 'Starter Plan', startDate: '10 Jan 2026', nextBilling: '10 Apr 2026', validTill: '10 Jul 2026', amount: 1999, status: 'Expired', paymentMethod: 'UPI', txnId: 'UPI-55190', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub4/80/80' },
        { id: 'S-305', plan: 'Growth Plan', startDate: '12 Feb 2026', nextBilling: '12 May 2026', validTill: '12 Aug 2026', amount: 4999, status: 'Expired', paymentMethod: 'Card', txnId: 'CARD-66234', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub5/80/80' },
        { id: 'S-306', plan: 'Pro Plan', startDate: '25 Aug 2025', nextBilling: '25 Feb 2026', validTill: '25 Feb 2026', amount: 9999, status: 'Expired', paymentMethod: 'Net Banking', txnId: 'NB-20871', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub6/80/80' },
        { id: 'S-308', plan: 'Growth Plan', startDate: '18 Jul 2025', nextBilling: '18 Jan 2026', validTill: '18 Jan 2026', amount: 4999, status: 'Expired', paymentMethod: 'UPI', txnId: 'UPI-40912', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub8/80/80' },
        { id: 'S-309', plan: 'Starter Plan', startDate: '22 Apr 2025', nextBilling: '22 Oct 2025', validTill: '22 Oct 2025', amount: 1999, status: 'Expired', paymentMethod: 'Wallet', txnId: 'WLT-18765', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub9/80/80' },
        { id: 'S-311', plan: 'Growth Plan', startDate: '30 Nov 2025', nextBilling: '30 May 2026', validTill: '30 May 2026', amount: 4999, status: 'Expired', paymentMethod: 'Card', txnId: 'CARD-77345', billingCycle: 'Half-yearly', image: 'https://picsum.photos/seed/sub11/80/80' },
    ];

    // Current plan = latest Active subscription
    const currentPlan = subscriptionsData.find((s) => s.status === 'Active') || subscriptionsData[0];
    const [showRenewDialog, setShowRenewDialog] = useState(false);

    const getDaysLeft = (validTill) => {
        if (!validTill) return '-';
        const diff = Math.ceil((new Date(validTill) - new Date()) / (1000 * 60 * 60 * 24));
        if (isNaN(diff)) return '-';
        if (diff < 0) return 'Expired';
        return `${diff} days left`;
    };

    const subscriptionsColumns = [
        { header: 'PLAN', accessor: 'plan', minWidth: '160px', render: (row) => <span className="font-medium text-dark">{row.plan}</span> },
        { header: 'PURCHASED ON', accessor: 'startDate', minWidth: '130px', render: (row) => <span className="text-[#7E6F67]">{row.startDate}</span> },
        { header: 'VALID TILL', accessor: 'validTill', minWidth: '130px', render: (row) => <span className="text-[#7E6F67]">{row.validTill || row.nextBilling}</span> },
        { header: 'AMOUNT', accessor: 'amount', render: (row) => <span className="font-medium">₹{row.amount.toLocaleString()}</span> },
        { header: 'PAYMENT METHOD', accessor: 'paymentMethod', minWidth: '140px', render: (row) => <span className="text-xs font-medium px-2 py-1 rounded-lg bg-[#F1F5F9] text-[#334155] border border-[#E2E8F0]">{row.paymentMethod || '-'}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    'Active': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Expired': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        }
    ];

    const categoriesData = [
        { id: 'C-01', name: 'Dairy & Eggs', products: 24, status: 'Active', image: 'https://picsum.photos/seed/dairy/80/80' },
        { id: 'C-02', name: 'Bakery', products: 18, status: 'Active', image: 'https://picsum.photos/seed/bakery/80/80' },
        { id: 'C-03', name: 'Grains & Cereals', products: 32, status: 'Active', image: 'https://picsum.photos/seed/grains/80/80' },
        { id: 'C-04', name: 'Oils & Ghee', products: 15, status: 'Active', image: 'https://picsum.photos/seed/oils/80/80' },
        { id: 'C-05', name: 'Snacks & Beverages', products: 41, status: 'Inactive', image: 'https://picsum.photos/seed/snacks/80/80' },
        { id: 'C-06', name: 'Fruits & Vegetables', products: 52, status: 'Active', image: 'https://picsum.photos/seed/fruits/80/80' },
        { id: 'C-07', name: 'Dry Fruits & Nuts', products: 14, status: 'Active', image: 'https://picsum.photos/seed/dryfruits/80/80' },
        { id: 'C-08', name: 'Beverages', products: 28, status: 'Active', image: 'https://picsum.photos/seed/beverages/80/80' },
        { id: 'C-09', name: 'Personal Care', products: 36, status: 'Active', image: 'https://picsum.photos/seed/care/80/80' },
        { id: 'C-10', name: 'Household Essentials', products: 47, status: 'Inactive', image: 'https://picsum.photos/seed/household/80/80' },
        { id: 'C-11', name: 'Frozen Foods', products: 22, status: 'Active', image: 'https://picsum.photos/seed/frozen/80/80' },
        { id: 'C-12', name: 'Baby Care', products: 19, status: 'Active', image: 'https://picsum.photos/seed/babycare/80/80' },
    ];

    const categoriesColumns = [
        {
            header: 'CATEGORY',
            accessor: 'name',
            minWidth: '200px',
            render: (row) => (
                <div className='flex items-center gap-3 px-2'>
                    <img
                        src={row.image}
                        alt={row.name}
                        className='w-10 h-10 rounded-lg object-cover cursor-zoom-in'
                        onClick={(e) => { e.stopPropagation(); setPreviewImage(row.image); }}
                    />
                    <span className="font-medium text-dark">{row.name}</span>
                </div>
            )
        },
        { header: 'PRODUCTS', accessor: 'products', render: (row) => <span className="font-medium">{row.products}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    'Active': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Inactive': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        }
    ];

    const subcategoriesData = [
        { id: 'SC-01', name: 'Milk', parentCategory: 'Dairy & Eggs', products: 6, status: 'Active', image: 'https://picsum.photos/seed/milk-sub/80/80' },
        { id: 'SC-02', name: 'Cheese', parentCategory: 'Dairy & Eggs', products: 8, status: 'Active', image: 'https://picsum.photos/seed/cheese/80/80' },
        { id: 'SC-03', name: 'Bread', parentCategory: 'Bakery', products: 5, status: 'Active', image: 'https://picsum.photos/seed/bread-sub/80/80' },
        { id: 'SC-04', name: 'Rice', parentCategory: 'Grains & Cereals', products: 10, status: 'Active', image: 'https://picsum.photos/seed/rice-sub/80/80' },
        { id: 'SC-05', name: 'Cooking Oil', parentCategory: 'Oils & Ghee', products: 7, status: 'Inactive', image: 'https://picsum.photos/seed/oil-sub/80/80' },
        { id: 'SC-06', name: 'Chips & Crisps', parentCategory: 'Snacks & Beverages', products: 12, status: 'Active', image: 'https://picsum.photos/seed/chips/80/80' },
        { id: 'SC-07', name: 'Fresh Vegetables', parentCategory: 'Fruits & Vegetables', products: 20, status: 'Active', image: 'https://picsum.photos/seed/veg/80/80' },
        { id: 'SC-08', name: 'Fresh Fruits', parentCategory: 'Fruits & Vegetables', products: 16, status: 'Active', image: 'https://picsum.photos/seed/fruits-sub/80/80' },
        { id: 'SC-09', name: 'Almonds & Cashews', parentCategory: 'Dry Fruits & Nuts', products: 9, status: 'Active', image: 'https://picsum.photos/seed/nuts/80/80' },
        { id: 'SC-10', name: 'Tea & Coffee', parentCategory: 'Beverages', products: 11, status: 'Active', image: 'https://picsum.photos/seed/tea-sub/80/80' },
        { id: 'SC-11', name: 'Shampoo & Soap', parentCategory: 'Personal Care', products: 15, status: 'Inactive', image: 'https://picsum.photos/seed/shampoo/80/80' },
        { id: 'SC-12', name: 'Cleaning Supplies', parentCategory: 'Household Essentials', products: 18, status: 'Active', image: 'https://picsum.photos/seed/cleaning/80/80' },
    ];

    const subcategoriesColumns = [
        {
            header: 'SUBCATEGORY',
            accessor: 'name',
            minWidth: '180px',
            render: (row) => (
                <div className='flex items-center gap-3 px-2'>
                    <img
                        src={row.image}
                        alt={row.name}
                        className='w-10 h-10 rounded-lg object-cover cursor-zoom-in'
                        onClick={(e) => { e.stopPropagation(); setPreviewImage(row.image); }}
                    />
                    <span className="font-medium text-dark">{row.name}</span>
                </div>
            )
        },
        { header: 'PARENT CATEGORY', accessor: 'parentCategory', render: (row) => <span className="text-[#7E6F67]">{row.parentCategory}</span> },
        { header: 'PRODUCTS', accessor: 'products', render: (row) => <span className="font-medium">{row.products}</span> },
        {
            header: 'STATUS',
            accessor: 'status',
            render: (row) => {
                const statusColors = {
                    'Active': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Inactive': 'text-[#E7000B] bg-[#FEE2E2]'
                };
                return <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>{row.status}</span>;
            }
        }
    ];

    if (loading) {
        return <Skeleton />;
    }

    return (
        <div className='flex flex-col w-full px-4 py-2 pb-30'>

            {/* Header */}
            <div>
                <div className='inline-flex w-full mb-4 flex-row justify-between items-center h-16'>
                    <div className='flex flex-row justify-center items-center gap-5'>
                        <BackButton fallbackPath="/dashboard/orders" />
                        <div>
                            <div className='flex items-center gap-3'>
                                <Title
                                    title={storeData?.cs_name || 'Store Details'}
                                    des={`${storeData?.cs_code || ''} , ${storeData?.cs_city || ''}`}
                                />
                                <div className={`px-3 py-1 rounded-full mt-2 ${getStatusColor(storeData?.cs_is_active)}`}>
                                    <p className='font-inter font-medium text-[12px]'>
                                        {storeData?.cs_is_active ? 'Active' : 'Inactive'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='flex items-center gap-4'>
                        <HeaderButton
                            title={storeData?.cs_is_active ? 'Deactivate' : 'Activate'}
                            onClick={handleStatusToggle}
                            className={'border-2 border-bordrColor rounded-lg bg-white text-dark'}
                            titleClass={'text-dark'}
                            hoverClass={'hover:bg-gray-100'}
                            icon={<SwitchIcon width={20} height={20} stroke={storeData?.cs_is_active ? '#ef4444' : '#16A34A'} />}
                        />
                        <HeaderButton
                            title={'Edit Store'}
                            onClick={handleEditClick}
                            className={'bg-green rounded-lg'}
                            icon={<EditIcon width={20} height={20} fill={'#fff'} />}
                        />
                    </div>
                </div>
            </div>

            {/* Cards */}
            <div className='flex gap-4'>
                {badge.map((item, index) => (
                    <div
                        key={index}
                        className='flex flex-col bg-light w-full border border-bordrColor rounded-xl justify-center items-center px-3 py-3'
                    >
                        <p className='font-inter font-bold text-xl text-dark leading-7'>
                            {item.value}
                        </p>
                        <div className='flex items-center gap-1.5'>
                            {item.icon}
                            <p className='font-inter font-normal text-[13px] text-[#7E6F67]'>
                                {item.title}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Tabs */}
            <div>
                <div className='relative grid gap-2 bg-[#E1E2E080] py-1 mt-4 rounded-2xl w-full' style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
                    <div
                        className='absolute top-1 bottom-1 bg-white rounded-xl shadow-sm transition-all duration-300 ease-in-out'
                        style={{
                            left: `calc(${selectedIndex} * ((100% - ${(tabs.length - 1) * 8}px) / ${tabs.length} + 8px))`,
                            width: `calc((100% - ${(tabs.length - 1) * 8}px) / ${tabs.length})`
                        }}
                    />
                    {tabs.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => setselectedTab(item.title)}
                            className={`relative z-10 px-1 py-2 w-full text-center rounded-xl transition-colors duration-300 whitespace-nowrap ${selectedTab === item.title ? 'text-dark font-medium' : 'text-[#7E6F67]'}`}
                        >
                            {item.title}
                        </button>
                    ))}
                </div>
            </div>

            <div ref={tabContentRef}>
            {selectedTab === 'Details' && (
                <div className='flex flex-row gap-4 mt-4'>
                {/* Store Information Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Store Information</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Store Name</h1>
                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                        {storeData?.cs_name || 'Not set'}
                    </h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Store Code</h1>
                    <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                        {storeData?.cs_code || 'Not set'}
                    </h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Manager</h1>
                    <div className='flex gap-2 items-center'>
                        <CustomersIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5 mt-2">
                            {storeData?.first_name && storeData?.last_name
                                ? `${storeData.first_name} ${storeData.last_name}`
                                : storeData?.first_name || storeData?.last_name || 'Not set'}
                            <div className={`w-1.75 h-1.75 ${storeData?.is_active ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>

                        </h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Operating Hours</h1>
                    <div className='flex gap-2 items-center'>
                        <ClockIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                            {formatOperatingHours(storeData?.time)}
                        </h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Created On</h1>
                    <div className='flex gap-2 items-center'>
                        <Calendar1Icon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                            {formatDate(storeData?.created_at)}
                        </h1>
                    </div>
                </div>

                {/* Contact & Location Section */}
                <div className='bg-light border w-full p-8 py-10 border-bordrColor rounded-2xl'>
                    <h1 className='font-inter font-medium text-[20px] text-dark leading-6 mb-4'>Contact & Location</h1>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Address</h1>
                    <div className='flex gap-2 items-start'>
                        <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                            {/* {formatAddress(storeData)} */}
                            {storeData?.cs_addr ?? 'Not Set'}
                        </h1>
                    </div>

                    <div className='flex gap-4 mt-4'>
                        <div className='w-full'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">City</h1>
                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                                {storeData?.cs_city || 'Not set'}
                            </h1>
                        </div>
                        <div className='w-full'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">State</h1>
                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                                {storeData?.cs_state || 'Not set'}
                            </h1>
                        </div>
                        <div className='w-full'>
                            <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4">Pincode</h1>
                            <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                                {storeData?.cs_pin || 'Not set'}
                            </h1>
                        </div>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Phone</h1>
                    <div className='flex gap-2 items-center'>
                        <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5 mt-2">
                            {storeData?.mobile ? `+91 ${storeData.mobile}` : 'Not set'}
                            <div className={`w-1.75 h-1.75 ${storeData?.is_mobile_verified ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>

                        </h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Email</h1>
                    <div className='flex gap-2 items-center'>
                        <EmailIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter flex items-center gap-2 font-medium text-[14px] text-dark leading-5 mt-2">
                            {storeData?.cs_email || 'Not set'}
                            <div className={`w-1.75 h-1.75 ${storeData?.is_email_verified ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>

                        </h1>
                    </div>

                    <h1 className="font-inter font-medium text-[12px] text-[#7E6F67] leading-4 mt-4">Delivery Radius</h1>
                    <div className='flex gap-2 items-center'>
                        <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1" />
                        <h1 className="font-inter font-medium text-[14px] text-dark leading-5 mt-2">
                            {storeData?.cs_radius ? `${storeData?.cs_radius} km` : 'Not set'}
                        </h1>
                    </div>
                </div>
            </div>
            )}

            {selectedTab === 'Inventory' && (
                <div className="mt-4">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4">
                        <h1 className="font-inter font-medium text-[18px] text-dark leading-6 mb-4">Store Inventory</h1>
                        <DemoPagedTable
                            data={inventoryData}
                            columns={inventoryColumns}
                            emptyMessage="No inventory found"
                            onRowClick={(row) => setSelectedProduct(row)}
                        />
                    </div>
                </div>
            )}

            {selectedTab === 'Customers' && (
                <div className="mt-4">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4">
                        <h1 className="font-inter font-medium text-[18px] text-dark leading-6 mb-4">Store Customers</h1>
                        <DemoPagedTable
                            data={customersData}
                            columns={customersColumns}
                            emptyMessage="No customers found"
                            onRowClick={(row) => setSelectedCustomer(row)}
                        />
                    </div>
                </div>
            )}

            {selectedTab === 'Members' && (
                <div className="mt-4">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4">
                        <h1 className="font-inter font-medium text-[18px] text-dark leading-6 mb-4">Store Members</h1>
                        <DemoPagedTable
                            data={membersData}
                            columns={membersColumns}
                            emptyMessage="No members found"
                            onRowClick={(row) => setSelectedMember(row)}
                        />
                    </div>
                </div>
            )}

            {selectedTab === 'Payout' && (
                <div className="mt-4">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4">
                        <h1 className="font-inter font-medium text-[18px] text-dark leading-6 mb-4">Store Payouts</h1>
                        <DemoPagedTable
                            data={payoutsData}
                            columns={payoutsColumns}
                            emptyMessage="No payouts found"
                            onRowClick={(row) => setSelectedPayout(row)}
                        />
                    </div>
                </div>
            )}

            {selectedTab === 'Revenue' && (
                <div className="mt-4">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4">
                        <h1 className="font-inter font-medium text-[18px] text-dark leading-6 mb-4">Store Revenue</h1>
                        <DemoPagedTable
                            data={revenueData}
                            columns={revenueColumns}
                            emptyMessage="No revenue data found"
                            onRowClick={(row) => setSelectedRevenue(row)}
                        />
                    </div>
                </div>
            )}

            {selectedTab === 'Subscription' && (
                <div className="mt-4 flex flex-col gap-4">
                    {/* Current Plan Card */}
                    {currentPlan && (
                        <div className="bg-white rounded-2xl border border-[#E9E9E9] p-5 md:p-6">
                            <div className="flex flex-col md:flex-row gap-5">
                                {/* Left: Plan highlight */}
                                <div className="md:w-[320px] shrink-0 rounded-2xl p-5 text-white bg-gradient-to-br from-[#0F766E] via-[#15803D] to-[#65A30D] flex flex-col justify-between min-h-[240px]">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${currentPlan.status === 'Active' ? 'bg-white/20 text-white border border-white/30' : 'bg-red-500/90 text-white'}`}>
                                                {currentPlan.status === 'Active' ? '● Current Plan' : currentPlan.status}
                                            </span>
                                            <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/20 border border-white/20">
                                                {currentPlan.billingCycle || 'Half-yearly'}
                                            </span>
                                        </div>
                                        <h2 className="font-inter font-bold text-[26px] leading-8 mt-3">{currentPlan.plan}</h2>
                                        <p className="font-inter text-[13px] text-white/80 mt-1">{currentPlan.id} • {storeData?.cs_name || 'Store'}</p>
                                    </div>
                                    <div className="mt-4">
                                        <p className="font-inter font-bold text-[30px] leading-8">₹{currentPlan.amount.toLocaleString()}<span className="text-[13px] font-normal text-white/80"> /6 months</span></p>
                                        <p className="text-[12px] text-white/80 mt-1">{getDaysLeft(currentPlan.validTill || currentPlan.nextBilling)}</p>
                                    </div>
                                </div>

                                {/* Middle: validity info */}
                                <div className="flex-1 grid grid-cols-2 gap-3 content-start">
                                    <div className="bg-[#F8FAF8] rounded-xl px-4 py-3 border border-[#EEF2EE]">
                                        <p className="font-inter text-[11px] text-[#7E6F67] uppercase tracking-wide">Start Date</p>
                                        <p className="font-inter font-semibold text-[14px] text-dark mt-1">{currentPlan.startDate}</p>
                                    </div>
                                    <div className="bg-[#F8FAF8] rounded-xl px-4 py-3 border border-[#EEF2EE]">
                                        <p className="font-inter text-[11px] text-[#7E6F67] uppercase tracking-wide">Valid Till</p>
                                        <p className="font-inter font-semibold text-[14px] text-dark mt-1">{currentPlan.validTill || currentPlan.nextBilling}</p>
                                    </div>
                                    <div className="bg-[#F8FAF8] rounded-xl px-4 py-3 border border-[#EEF2EE]">
                                        <p className="font-inter text-[11px] text-[#7E6F67] uppercase tracking-wide">Payment Method</p>
                                        <p className="font-inter font-semibold text-[14px] text-dark mt-1">{currentPlan.paymentMethod || '-'}</p>
                                    </div>
                                    <div className="bg-[#F8FAF8] rounded-xl px-4 py-3 border border-[#EEF2EE]">
                                        <p className="font-inter text-[11px] text-[#7E6F67] uppercase tracking-wide">Transaction ID</p>
                                        <p className="font-inter font-semibold text-[14px] text-dark mt-1">{currentPlan.txnId || '-'}</p>
                                    </div>
                                    <div className="col-span-2 flex flex-wrap gap-3 mt-1">
                                        <button
                                            onClick={() => setShowRenewDialog(true)}
                                            className="px-5 py-2.5 rounded-xl bg-green text-white font-inter font-medium text-[14px] hover:bg-green-600 transition-colors"
                                        >
                                            Renew Plan
                                        </button>
                                        <button
                                            onClick={() => toast.success('Invoice downloading...')}
                                            className="px-5 py-2.5 rounded-xl bg-white border-2 border-bordrColor text-dark font-inter font-medium text-[14px] hover:bg-gray-50 transition-colors"
                                        >
                                            Download Invoice
                                        </button>
                                    </div>
                                </div>

                                {/* Right: features */}
                                <div className="md:w-[280px] shrink-0 bg-[#F8FAF8] rounded-2xl p-5 border border-[#EEF2EE]">
                                    <h3 className="font-inter font-semibold text-[14px] text-dark">What's included</h3>
                                    <ul className="mt-3 flex flex-col gap-2.5">
                                        {(PLAN_FEATURES[currentPlan.plan] || []).map((f, i) => (
                                            <li key={i} className="flex items-start gap-2 text-[13px] text-dark">
                                                <span className="mt-0.5 w-5 h-5 rounded-full bg-[#E3FFF3] text-[#00A63E] flex items-center justify-center text-[12px] font-bold shrink-0">✓</span>
                                                <span className="font-inter">{f}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* History Table */}
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4">
                        <div className="flex items-center justify-between mb-4">
                            <h1 className="font-inter font-medium text-[18px] text-dark leading-6">Subscription History</h1>
                            <p className="font-inter text-[12px] text-[#7E6F67]">{subscriptionsData.length} records • Plan details, validity, and payment method</p>
                        </div>
                        <DemoPagedTable
                            data={subscriptionsData}
                            columns={subscriptionsColumns}
                            emptyMessage="No subscriptions found"
                            onRowClick={(row) => setSelectedSubscription(row)}
                        />
                    </div>
                </div>
            )}

            {selectedTab === 'Categories' && (
                <div className="mt-4">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4">
                        <h1 className="font-inter font-medium text-[18px] text-dark leading-6 mb-4">Store Categories</h1>
                        <DemoPagedTable
                            data={categoriesData}
                            columns={categoriesColumns}
                            emptyMessage="No categories found"
                            onRowClick={(row) => setSelectedCategory(row)}
                        />
                    </div>
                </div>
            )}

            {selectedTab === 'Subcategories' && (
                <div className="mt-4">
                    <div className="bg-white rounded-lg border border-[#E9E9E9] p-4">
                        <h1 className="font-inter font-medium text-[18px] text-dark leading-6 mb-4">Store Subcategories</h1>
                        <DemoPagedTable
                            data={subcategoriesData}
                            columns={subcategoriesColumns}
                            emptyMessage="No subcategories found"
                            onRowClick={(row) => setSelectedSubcategory(row)}
                        />
                    </div>
                </div>
            )}
            </div>

            {selectedProduct && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedProduct(null)}
                    title={'Product Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex items-center justify-center p-6'>
                            <img
                                src={selectedProduct.image}
                                alt={selectedProduct.product}
                                className='w-full max-h-80 object-cover rounded-xl'
                            />
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedProduct.product}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>{selectedProduct.category}</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>SKU</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedProduct.sku}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Stock</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedProduct.stock}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Price</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>₹{selectedProduct.price}</p>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedProduct.status === 'In Stock' ? 'text-[#00A63E] bg-[#E3FFF3]' : selectedProduct.status === 'Low Stock' ? 'text-[#D97706] bg-[#FEF3C7]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                    {selectedProduct.status}
                                </span>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Description</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    Demo description for {selectedProduct.product}.
                                </p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {selectedCustomer && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedCustomer(null)}
                    title={'Customer Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex items-center justify-center p-6'>
                            <img
                                src={selectedCustomer.image}
                                alt={selectedCustomer.name}
                                className='w-40 h-40 object-cover rounded-full'
                            />
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedCustomer.name}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>{selectedCustomer.city}</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[150px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Email</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedCustomer.email}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[150px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Phone</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedCustomer.phone}</p>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Total Orders</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedCustomer.orders}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Total Spent</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>₹{selectedCustomer.totalSpent.toLocaleString()}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                    <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedCustomer.status === 'Active' ? 'text-[#00A63E] bg-[#E3FFF3]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                        {selectedCustomer.status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Customer Since</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    Member since 2024
                                </p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {selectedMember && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedMember(null)}
                    title={'Member Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex items-center justify-center p-6'>
                            <img
                                src={selectedMember.image}
                                alt={selectedMember.name}
                                className='w-40 h-40 object-cover rounded-full'
                            />
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedMember.name}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>{selectedMember.role}</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[150px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Email</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedMember.email}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[150px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Phone</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedMember.phone}</p>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Role</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedMember.role}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Joined</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedMember.joined}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[120px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                    <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedMember.status === 'Active' ? 'text-[#00A63E] bg-[#E3FFF3]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                        {selectedMember.status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Permissions</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    Inventory access, Order management, Reporting
                                </p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {selectedPayout && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedPayout(null)}
                    title={'Payout Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex flex-col items-center justify-center p-6 gap-3'>
                            <img
                                src={selectedPayout.image}
                                alt={selectedPayout.id}
                                className='w-24 h-24 object-cover rounded-2xl'
                            />
                            <p className='font-inter font-bold text-[28px] text-dark leading-8'>₹{selectedPayout.amount.toLocaleString()}</p>
                            <p className='font-inter font-normal text-[13px] text-[#7E6F67]'>{selectedPayout.id}</p>
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedPayout.payee}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>Payee</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Date</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedPayout.date}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Method</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedPayout.method}</p>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Reference</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedPayout.reference}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                    <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedPayout.status === 'Completed' ? 'text-[#00A63E] bg-[#E3FFF3]' : selectedPayout.status === 'Processing' ? 'text-[#D97706] bg-[#FEF3C7]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                        {selectedPayout.status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Amount</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    ₹{selectedPayout.amount.toLocaleString()} paid to {selectedPayout.payee} via {selectedPayout.method}.
                                </p>
                            </div>
                            {selectedPayout.status !== 'Completed' && (
                                <button
                                    onClick={() => { setSettlePayout(selectedPayout); setSelectedPayout(null); }}
                                    className="mt-2 px-5 py-2.5 rounded-xl bg-[#00A63E] text-white font-inter font-medium text-[14px] hover:bg-green-700 transition-colors w-fit"
                                >
                                    Settle Payout
                                </button>
                            )}
                        </div>
                    </div>
                </Dialog>
            )}

            {settlePayout && (
                <SettlePayoutModal
                    isOpen={true}
                    payout={settlePayout}
                    onClose={() => setSettlePayout(null)}
                    onSuccess={handleSettleSuccess}
                />
            )}

            {selectedRevenue && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedRevenue(null)}
                    title={'Revenue Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex flex-col items-center justify-center p-6 gap-3'>
                            <img
                                src={selectedRevenue.image}
                                alt={selectedRevenue.month}
                                className='w-24 h-24 object-cover rounded-2xl'
                            />
                            <p className='font-inter font-bold text-[28px] text-dark leading-8'>₹{selectedRevenue.net.toLocaleString()}</p>
                            <p className='font-inter font-normal text-[13px] text-[#7E6F67]'>Net Revenue</p>
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedRevenue.month}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>Monthly Revenue Summary</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Orders</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedRevenue.orders}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Gross Revenue</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>₹{selectedRevenue.gross.toLocaleString()}</p>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Discounts</p>
                                    <p className='font-inter font-medium text-[14px] text-[#E7000B] mt-1'>-₹{selectedRevenue.discounts.toLocaleString()}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Net Revenue</p>
                                    <p className='font-inter font-medium text-[14px] text-[#00A63E] mt-1'>₹{selectedRevenue.net.toLocaleString()}</p>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Average Order Value</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    ₹{(selectedRevenue.net / selectedRevenue.orders).toFixed(0)} per order
                                </p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {selectedSubscription && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedSubscription(null)}
                    title={'Subscription Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex flex-col items-center justify-center p-6 gap-3'>
                            <img
                                src={selectedSubscription.image}
                                alt={selectedSubscription.plan}
                                className='w-24 h-24 object-cover rounded-2xl'
                            />
                            <p className='font-inter font-bold text-[24px] text-dark leading-8'>{selectedSubscription.plan}</p>
                            <p className='font-inter font-normal text-[13px] text-[#7E6F67]'>₹{selectedSubscription.amount.toLocaleString()}/half-year</p>
                            <div className="w-full bg-white rounded-xl p-3 border border-[#E9E9E9] mt-2">
                                <p className="font-inter font-medium text-[12px] text-dark mb-2">Features included</p>
                                <ul className="flex flex-col gap-1.5">
                                    {(PLAN_FEATURES[selectedSubscription.plan] || []).map((f, i) => (
                                        <li key={i} className="flex items-start gap-2 text-[12px] text-[#7E6F67]">
                                            <span className="w-4 h-4 rounded-full bg-[#E3FFF3] text-[#00A63E] flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedSubscription.plan}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>{selectedSubscription.id} • {selectedSubscription.billingCycle || 'Half-yearly'}</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Purchased On</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedSubscription.startDate}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Valid Till</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedSubscription.validTill || selectedSubscription.nextBilling}</p>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Amount</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>₹{selectedSubscription.amount.toLocaleString()}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                    <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedSubscription.status === 'Active' ? 'text-[#00A63E] bg-[#E3FFF3]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                        {selectedSubscription.status}
                                    </span>
                                </div>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Payment Method</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedSubscription.paymentMethod || '-'}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Transaction ID</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedSubscription.txnId || '-'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {/* Renew Plan Window - plan + payment + dates */}
            <RenewSubscriptionModal
                isOpen={showRenewDialog}
                onClose={() => setShowRenewDialog(false)}
                currentPlan={currentPlan}
                onSuccess={() => setShowRenewDialog(false)}
            />

            {selectedCategory && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedCategory(null)}
                    title={'Category Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex items-center justify-center p-6'>
                            <img
                                src={selectedCategory.image}
                                alt={selectedCategory.name}
                                className='w-48 h-48 object-cover rounded-2xl'
                            />
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedCategory.name}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>Category ID: {selectedCategory.id}</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Products</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedCategory.products}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                    <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedCategory.status === 'Active' ? 'text-[#00A63E] bg-[#E3FFF3]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                        {selectedCategory.status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Description</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    Demo description for {selectedCategory.name} category.
                                </p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {selectedSubcategory && (
                <Dialog
                    isOpen={true}
                    onClose={() => setSelectedSubcategory(null)}
                    title={'Subcategory Details'}
                    size="xl"
                >
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='md:w-1/2 bg-[#F7F7F7] rounded-2xl flex items-center justify-center p-6'>
                            <img
                                src={selectedSubcategory.image}
                                alt={selectedSubcategory.name}
                                className='w-48 h-48 object-cover rounded-2xl'
                            />
                        </div>
                        <div className='md:w-1/2 flex flex-col gap-4'>
                            <div>
                                <p className='font-inter font-medium text-[24px] text-dark leading-7'>{selectedSubcategory.name}</p>
                                <p className='font-inter font-normal text-[13px] text-[#7E6F67] mt-1'>Subcategory ID: {selectedSubcategory.id}</p>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Parent Category</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedSubcategory.parentCategory}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Products</p>
                                    <p className='font-inter font-medium text-[14px] text-dark mt-1'>{selectedSubcategory.products}</p>
                                </div>
                                <div className='flex flex-col bg-[#F7F7F7] rounded-xl px-4 py-3 min-w-[130px]'>
                                    <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Status</p>
                                    <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-lg ${selectedSubcategory.status === 'Active' ? 'text-[#00A63E] bg-[#E3FFF3]' : 'text-[#E7000B] bg-[#FEE2E2]'}`}>
                                        {selectedSubcategory.status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <p className='font-inter font-normal text-[12px] text-[#7E6F67]'>Description</p>
                                <p className='font-inter font-normal text-[14px] text-dark leading-5 mt-1'>
                                    Demo description for {selectedSubcategory.name} subcategory.
                                </p>
                            </div>
                        </div>
                    </div>
                </Dialog>
            )}

            {/* Delete Confirmation Dialog */}
            <Dialog
                isOpen={showConfirmation}
                onClose={() => !deleteLoading && setShowConfirmation(false)}
                title={'Delete Store'}
                size="sm"
                footer={
                    <div className='flex items-center gap-4 justify-end'>
                        <HeaderButton
                            title={'Cancel'}
                            onClick={() => setShowConfirmation(false)}
                            className={'bg-gray-200 rounded-lg text-dark'}
                            hoverClass={'hover:bg-gray-300'}
                            disabled={deleteLoading}
                        />
                        <HeaderButton
                            title={deleteLoading ? 'Deleting...' : 'Delete'}
                            onClick={handleDelete}
                            className={'bg-red-600 rounded-lg'}
                            hoverClass={'hover:bg-red-500'}
                            icon={deleteLoading ? null : <DusterbeenIcon width={20} height={20} fill={'#fff'} />}
                            disabled={deleteLoading}
                        />
                    </div>
                }
            >
                <div className="text-center py-4">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                        <DusterbeenIcon width={24} height={24} fill={'#ef4444'} />
                    </div>
                    <h3 className="text-lg font-medium text-dark mb-2">Are you sure?</h3>
                    <p className="text-sm text-[#7E6F67]">
                        Are you sure you want to delete <span className="font-semibold text-dark">{storeData?.cs_name}</span>?
                        This action cannot be undone.
                    </p>
                </div>
            </Dialog>
            {previewImage && (
                <ImageModal
                    images={[previewImage]}
                    currentIndex={0}
                    onClose={() => setPreviewImage(null)}
                    onNext={() => {}}
                    onPrev={() => {}}
                />
            )}
        </div>
    );
}

export default StoreDetails;
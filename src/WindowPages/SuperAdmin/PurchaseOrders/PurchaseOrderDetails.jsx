import React, { useState, useEffect, useMemo } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import { BackArrowIcon, CheckCircleIcon, DeliveredIcon, FileIcon, HorizontalMoreIcon, PlusIcon, PrinterIcon, RupeeIcon, SuppliersIcon, TruckIcon } from '../../../assets/SvgIcons/SvgIcons'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { toast } from 'sonner'
import Card from '../DeliveryPartners/components/Card'
import { Clock, Eye, Printer, ChevronDown } from 'lucide-react'
import FilterWithDropDown from '../../../components/DeshBoardComponents/common/FilterWithDropDown'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { useNavigate, useLocation } from 'react-router-dom'
import PODetails from './PODetails'
import CreatePOModal from './CreatePO'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import { useAuth } from '../../../hooks/useAuth'

const dummyPOData = [
  {
    id: 1,
    poNumber: 'PO-2024-001',
    supplier: 'Fresh Foods Supply Co.',
    supplierDetails: {
      name: 'Fresh Foods Supply Co.',
      contact: 'Ramesh Kumar',
      email: 'ramesh@freshfoods.com',
      phone: '+91 98765 43210'
    },
    items: 'Mixed Vegetables, Fruits, Dairy Products',
    itemsList: [
      { name: 'Potatoes', quantity: 50, unit: 'kg', price: 30 },
      { name: 'Tomatoes', quantity: 30, unit: 'kg', price: 40 },
      { name: 'Onions', quantity: 40, unit: 'kg', price: 35 },
      { name: 'Milk', quantity: 20, unit: 'ltr', price: 60 }
    ],
    totalAmount: 45000,
    createdDate: '2024-01-15',
    expectedDelivery: '2024-01-20',
    status: 'delivered',
    createdBy: 'Rajesh Kumar',
    department: 'Procurement',
    paymentTerms: 'Net 30',
    priority: 'High'
  },
  {
    id: 2,
    poNumber: 'PO-2024-002',
    supplier: 'Dairy Fresh Farms',
    supplierDetails: {
      name: 'Dairy Fresh Farms',
      contact: 'Priya Singh',
      email: 'priya@dairyfresh.com',
      phone: '+91 87654 32109'
    },
    items: 'Milk, Cheese, Yogurt, Paneer',
    itemsList: [
      { name: 'Milk', quantity: 100, unit: 'ltr', price: 55 },
      { name: 'Cheese', quantity: 25, unit: 'kg', price: 380 },
      { name: 'Yogurt', quantity: 50, unit: 'kg', price: 80 },
      { name: 'Paneer', quantity: 30, unit: 'kg', price: 320 }
    ],
    totalAmount: 38500,
    createdDate: '2024-01-18',
    expectedDelivery: '2024-01-25',
    status: 'in_transit',
    createdBy: 'Priya Singh',
    department: 'Procurement',
    paymentTerms: 'Net 15',
    priority: 'Medium'
  },
  {
    id: 3,
    poNumber: 'PO-2024-003',
    supplier: 'Bakery Express',
    supplierDetails: {
      name: 'Bakery Express',
      contact: 'Amit Sharma',
      email: 'amit@bakeryexpress.com',
      phone: '+91 76543 21098'
    },
    items: 'Bread, Pastries, Cakes, Cookies',
    itemsList: [
      { name: 'Bread', quantity: 100, unit: 'loaf', price: 40 },
      { name: 'Pastries', quantity: 60, unit: 'piece', price: 60 },
      { name: 'Cakes', quantity: 20, unit: 'piece', price: 450 },
      { name: 'Cookies', quantity: 80, unit: 'packet', price: 120 }
    ],
    totalAmount: 22400,
    createdDate: '2024-01-20',
    expectedDelivery: '2024-01-27',
    status: 'pending',
    createdBy: 'Amit Sharma',
    department: 'Procurement',
    paymentTerms: 'Net 30',
    priority: 'High'
  },
  {
    id: 4,
    poNumber: 'PO-2024-004',
    supplier: 'Beverage World',
    supplierDetails: {
      name: 'Beverage World',
      contact: 'Neha Gupta',
      email: 'neha@beverageworld.com',
      phone: '+91 65432 10987'
    },
    items: 'Soft Drinks, Juices, Water, Energy Drinks',
    itemsList: [
      { name: 'Soft Drinks', quantity: 200, unit: 'bottle', price: 45 },
      { name: 'Juices', quantity: 150, unit: 'packet', price: 85 },
      { name: 'Water', quantity: 300, unit: 'bottle', price: 20 },
      { name: 'Energy Drinks', quantity: 100, unit: 'can', price: 110 }
    ],
    totalAmount: 52000,
    createdDate: '2024-01-10',
    expectedDelivery: '2024-01-15',
    status: 'delivered',
    createdBy: 'Neha Gupta',
    department: 'Procurement',
    paymentTerms: 'Net 30',
    priority: 'Low'
  },
  {
    id: 5,
    poNumber: 'PO-2024-005',
    supplier: 'Spice Hub',
    supplierDetails: {
      name: 'Spice Hub',
      contact: 'Vikram Patel',
      email: 'vikram@spicehub.com',
      phone: '+91 54321 09876'
    },
    items: 'Spices, Condiments, Masalas',
    itemsList: [
      { name: 'Turmeric Powder', quantity: 25, unit: 'kg', price: 180 },
      { name: 'Red Chilli Powder', quantity: 30, unit: 'kg', price: 220 },
      { name: 'Cumin Seeds', quantity: 20, unit: 'kg', price: 280 },
      { name: 'Garam Masala', quantity: 15, unit: 'kg', price: 350 }
    ],
    totalAmount: 18750,
    createdDate: '2024-01-19',
    expectedDelivery: '2024-01-26',
    status: 'block',
    createdBy: 'Vikram Patel',
    department: 'Procurement',
    paymentTerms: 'Net 15',
    priority: 'Medium'
  },
  {
    id: 6,
    poNumber: 'PO-2024-006',
    supplier: 'Meat & More',
    supplierDetails: {
      name: 'Meat & More',
      contact: 'Suresh Reddy',
      email: 'suresh@meatandmore.com',
      phone: '+91 43210 98765'
    },
    items: 'Chicken, Mutton, Fish, Eggs',
    itemsList: [
      { name: 'Chicken', quantity: 80, unit: 'kg', price: 220 },
      { name: 'Mutton', quantity: 40, unit: 'kg', price: 650 },
      { name: 'Fish', quantity: 50, unit: 'kg', price: 380 },
      { name: 'Eggs', quantity: 200, unit: 'dozen', price: 75 }
    ],
    totalAmount: 62800,
    createdDate: '2024-01-22',
    expectedDelivery: '2024-01-29',
    status: 'pending',
    createdBy: 'Suresh Reddy',
    department: 'Procurement',
    paymentTerms: 'Net 30',
    priority: 'High'
  },
  {
    id: 7,
    poNumber: 'PO-2024-007',
    supplier: 'Organic Harvest',
    supplierDetails: {
      name: 'Organic Harvest',
      contact: 'Anita Desai',
      email: 'anita@organicharvest.com',
      phone: '+91 32109 87654'
    },
    items: 'Organic Vegetables, Fruits, Grains',
    itemsList: [
      { name: 'Organic Carrots', quantity: 40, unit: 'kg', price: 80 },
      { name: 'Organic Apples', quantity: 60, unit: 'kg', price: 180 },
      { name: 'Organic Rice', quantity: 100, unit: 'kg', price: 120 },
      { name: 'Organic Wheat', quantity: 150, unit: 'kg', price: 55 }
    ],
    totalAmount: 35900,
    createdDate: '2024-01-21',
    expectedDelivery: '2024-01-28',
    status: 'in_transit',
    createdBy: 'Anita Desai',
    department: 'Procurement',
    paymentTerms: 'Net 30',
    priority: 'Medium'
  },
  {
    id: 8,
    poNumber: 'PO-2024-008',
    supplier: 'Seafood Specialists',
    supplierDetails: {
      name: 'Seafood Specialists',
      contact: 'Michael Dsouza',
      email: 'michael@seafoodspec.com',
      phone: '+91 99887 66554'
    },
    items: 'Fresh Fish, Prawns, Crabs, Squid',
    itemsList: [
      { name: 'Fresh Fish', quantity: 120, unit: 'kg', price: 280 },
      { name: 'Prawns', quantity: 60, unit: 'kg', price: 550 },
      { name: 'Crabs', quantity: 40, unit: 'kg', price: 420 },
      { name: 'Squid', quantity: 30, unit: 'kg', price: 380 }
    ],
    totalAmount: 78500,
    createdDate: '2024-01-23',
    expectedDelivery: '2024-01-30',
    status: 'pending',
    createdBy: 'Michael Dsouza',
    department: 'Procurement',
    paymentTerms: 'Net 30',
    priority: 'High'
  },
  {
    id: 9,
    poNumber: 'PO-2024-009',
    supplier: 'Frozen Foods Ltd',
    supplierDetails: {
      name: 'Frozen Foods Ltd',
      contact: 'Rajiv Mehta',
      email: 'rajiv@frozenfoods.com',
      phone: '+91 88776 55443'
    },
    items: 'Frozen Vegetables, Ice Cream, Frozen Snacks',
    itemsList: [
      { name: 'Frozen Peas', quantity: 80, unit: 'kg', price: 95 },
      { name: 'Ice Cream', quantity: 150, unit: 'ltr', price: 220 },
      { name: 'Frozen Nuggets', quantity: 60, unit: 'kg', price: 320 },
      { name: 'Frozen French Fries', quantity: 100, unit: 'kg', price: 140 }
    ],
    totalAmount: 68900,
    createdDate: '2024-01-17',
    expectedDelivery: '2024-01-24',
    status: 'delivered',
    createdBy: 'Rajiv Mehta',
    department: 'Procurement',
    paymentTerms: 'Net 30',
    priority: 'Medium'
  },
  {
    id: 10,
    poNumber: 'PO-2024-010',
    supplier: 'Grains & Pulses Co',
    supplierDetails: {
      name: 'Grains & Pulses Co',
      contact: 'Sunita Reddy',
      email: 'sunita@grainsco.com',
      phone: '+91 77665 44332'
    },
    items: 'Rice, Wheat, Lentils, Pulses',
    itemsList: [
      { name: 'Basmati Rice', quantity: 200, unit: 'kg', price: 120 },
      { name: 'Wheat', quantity: 300, unit: 'kg', price: 45 },
      { name: 'Toor Dal', quantity: 100, unit: 'kg', price: 130 },
      { name: 'Moong Dal', quantity: 80, unit: 'kg', price: 115 }
    ],
    totalAmount: 72400,
    createdDate: '2024-01-16',
    expectedDelivery: '2024-01-23',
    status: 'in_transit',
    createdBy: 'Sunita Reddy',
    department: 'Procurement',
    paymentTerms: 'Net 30',
    priority: 'High'
  },
  {
    id: 11,
    poNumber: 'PO-2024-011',
    supplier: 'Paper Products Inc',
    supplierDetails: {
      name: 'Paper Products Inc',
      contact: 'Arjun Nair',
      email: 'arjun@paperproducts.com',
      phone: '+91 66554 33221'
    },
    items: 'Tissue Papers, Napkins, Paper Towels',
    itemsList: [
      { name: 'Tissue Paper', quantity: 500, unit: 'pack', price: 45 },
      { name: 'Paper Napkins', quantity: 300, unit: 'pack', price: 60 },
      { name: 'Paper Towels', quantity: 200, unit: 'roll', price: 85 }
    ],
    totalAmount: 52500,
    createdDate: '2024-01-14',
    expectedDelivery: '2024-01-21',
    status: 'block',
    createdBy: 'Arjun Nair',
    department: 'Store',
    paymentTerms: 'Net 15',
    priority: 'Low'
  },
  {
    id: 12,
    poNumber: 'PO-2024-012',
    supplier: 'Cleaning Solutions',
    supplierDetails: {
      name: 'Cleaning Solutions',
      contact: 'Lakshmi Iyer',
      email: 'lakshmi@cleaningsol.com',
      phone: '+91 55443 32211'
    },
    items: 'Detergents, Floor Cleaners, Disinfectants',
    itemsList: [
      { name: 'Liquid Detergent', quantity: 100, unit: 'ltr', price: 180 },
      { name: 'Floor Cleaner', quantity: 150, unit: 'ltr', price: 120 },
      { name: 'Disinfectant', quantity: 80, unit: 'ltr', price: 220 },
      { name: 'Glass Cleaner', quantity: 60, unit: 'ltr', price: 140 }
    ],
    totalAmount: 58600,
    createdDate: '2024-01-12',
    expectedDelivery: '2024-01-19',
    status: 'delivered',
    createdBy: 'Lakshmi Iyer',
    department: 'Housekeeping',
    paymentTerms: 'Net 30',
    priority: 'Medium'
  },
  {
    id: 13,
    poNumber: 'PO-2024-013',
    supplier: 'Packaging World',
    supplierDetails: {
      name: 'Packaging World',
      contact: 'Karthik Raja',
      email: 'karthik@packagingworld.com',
      phone: '+91 44332 21100'
    },
    items: 'Boxes, Bags, Food Containers',
    itemsList: [
      { name: 'Pizza Boxes', quantity: 1000, unit: 'pcs', price: 25 },
      { name: 'Food Containers', quantity: 800, unit: 'pcs', price: 35 },
      { name: 'Paper Bags', quantity: 1500, unit: 'pcs', price: 8 },
      { name: 'Plastic Bags', quantity: 2000, unit: 'pcs', price: 3 }
    ],
    totalAmount: 68900,
    createdDate: '2024-01-11',
    expectedDelivery: '2024-01-18',
    status: 'in_transit',
    createdBy: 'Karthik Raja',
    department: 'Store',
    paymentTerms: 'Net 30',
    priority: 'High'
  },
  {
    id: 14,
    poNumber: 'PO-2024-014',
    supplier: 'Kitchen Equipment Co',
    supplierDetails: {
      name: 'Kitchen Equipment Co',
      contact: 'Venkat Raman',
      email: 'venkat@kitcheneq.com',
      phone: '+91 33221 10998'
    },
    items: 'Utensils, Cookware, Cutlery',
    itemsList: [
      { name: 'Cooking Pots', quantity: 30, unit: 'pcs', price: 1200 },
      { name: 'Frying Pans', quantity: 25, unit: 'pcs', price: 850 },
      { name: 'Knives Set', quantity: 20, unit: 'set', price: 1500 },
      { name: 'Spatulas', quantity: 50, unit: 'pcs', price: 120 }
    ],
    totalAmount: 82750,
    createdDate: '2024-01-09',
    expectedDelivery: '2024-01-16',
    status: 'pending',
    createdBy: 'Venkat Raman',
    department: 'Kitchen',
    paymentTerms: 'Net 30',
    priority: 'Medium'
  },
  {
    id: 15,
    poNumber: 'PO-2024-015',
    supplier: 'Fresh Produce Ltd',
    supplierDetails: {
      name: 'Fresh Produce Ltd',
      contact: 'Deepa Nair',
      email: 'deepa@freshproduce.com',
      phone: '+91 22110 99887'
    },
    items: 'Fresh Fruits, Vegetables, Herbs',
    itemsList: [
      { name: 'Apples', quantity: 150, unit: 'kg', price: 160 },
      { name: 'Bananas', quantity: 200, unit: 'kg', price: 50 },
      { name: 'Coriander', quantity: 30, unit: 'bunch', price: 20 },
      { name: 'Mint', quantity: 20, unit: 'bunch', price: 15 }
    ],
    totalAmount: 36700,
    createdDate: '2024-01-08',
    expectedDelivery: '2024-01-15',
    status: 'delivered',
    createdBy: 'Deepa Nair',
    department: 'Procurement',
    paymentTerms: 'Net 15',
    priority: 'High'
  },
  {
    id: 16,
    poNumber: 'PO-2024-016',
    supplier: 'Beverage Distributors',
    supplierDetails: {
      name: 'Beverage Distributors',
      contact: 'Rahul Sharma',
      email: 'rahul@beveragedist.com',
      phone: '+91 11099 88776'
    },
    items: 'Soft Drinks, Juices, Mineral Water',
    itemsList: [
      { name: 'Cola', quantity: 300, unit: 'bottle', price: 45 },
      { name: 'Orange Juice', quantity: 200, unit: 'packet', price: 75 },
      { name: 'Mineral Water', quantity: 500, unit: 'bottle', price: 20 },
      { name: 'Lemonade', quantity: 150, unit: 'bottle', price: 55 }
    ],
    totalAmount: 47250,
    createdDate: '2024-01-07',
    expectedDelivery: '2024-01-14',
    status: 'in_transit',
    createdBy: 'Rahul Sharma',
    department: 'Procurement',
    paymentTerms: 'Net 30',
    priority: 'Medium'
  },
  {
    id: 17,
    poNumber: 'PO-2024-017',
    supplier: 'Snacks & More',
    supplierDetails: {
      name: 'Snacks & More',
      contact: 'Pooja Desai',
      email: 'pooja@snacksmore.com',
      phone: '+91 99887 76655'
    },
    items: 'Chips, Cookies, Namkeen',
    itemsList: [
      { name: 'Potato Chips', quantity: 400, unit: 'packet', price: 30 },
      { name: 'Cookies', quantity: 300, unit: 'packet', price: 45 },
      { name: 'Namkeen Mix', quantity: 250, unit: 'packet', price: 55 },
      { name: 'Biscuits', quantity: 500, unit: 'packet', price: 25 }
    ],
    totalAmount: 52750,
    createdDate: '2024-01-06',
    expectedDelivery: '2024-01-13',
    status: 'pending',
    createdBy: 'Pooja Desai',
    department: 'Store',
    paymentTerms: 'Net 30',
    priority: 'Low'
  },
  {
    id: 18,
    poNumber: 'PO-2024-018',
    supplier: 'Dairy Delight',
    supplierDetails: {
      name: 'Dairy Delight',
      contact: 'Sanjay Kumar',
      email: 'sanjay@dairydelight.com',
      phone: '+91 88776 65544'
    },
    items: 'Butter, Cream, Cheese, Yogurt',
    itemsList: [
      { name: 'Butter', quantity: 80, unit: 'kg', price: 420 },
      { name: 'Fresh Cream', quantity: 100, unit: 'ltr', price: 280 },
      { name: 'Cheese Slices', quantity: 150, unit: 'packet', price: 180 },
      { name: 'Greek Yogurt', quantity: 70, unit: 'kg', price: 220 }
    ],
    totalAmount: 89400,
    createdDate: '2024-01-05',
    expectedDelivery: '2024-01-12',
    status: 'block',
    createdBy: 'Sanjay Kumar',
    department: 'Procurement',
    paymentTerms: 'Net 30',
    priority: 'High'
  },
  {
    id: 19,
    poNumber: 'PO-2024-019',
    supplier: 'Organic Farms',
    supplierDetails: {
      name: 'Organic Farms',
      contact: 'Kavita Singh',
      email: 'kavita@organicfarms.com',
      phone: '+91 77665 54433'
    },
    items: 'Organic Vegetables, Organic Fruits',
    itemsList: [
      { name: 'Organic Spinach', quantity: 60, unit: 'kg', price: 70 },
      { name: 'Organic Tomatoes', quantity: 80, unit: 'kg', price: 65 },
      { name: 'Organic Bell Peppers', quantity: 50, unit: 'kg', price: 120 },
      { name: 'Organic Strawberries', quantity: 40, unit: 'kg', price: 280 }
    ],
    totalAmount: 34500,
    createdDate: '2024-01-04',
    expectedDelivery: '2024-01-11',
    status: 'delivered',
    createdBy: 'Kavita Singh',
    department: 'Procurement',
    paymentTerms: 'Net 15',
    priority: 'Medium'
  },
  {
    id: 20,
    poNumber: 'PO-2024-020',
    supplier: 'Bakery Fresh',
    supplierDetails: {
      name: 'Bakery Fresh',
      contact: 'Mohammed Ali',
      email: 'ali@bakeryfresh.com',
      phone: '+91 66554 43322'
    },
    items: 'Fresh Bread, Pastries, Cakes',
    itemsList: [
      { name: 'Sandwich Bread', quantity: 200, unit: 'loaf', price: 45 },
      { name: 'Croissants', quantity: 150, unit: 'pcs', price: 60 },
      { name: 'Birthday Cakes', quantity: 30, unit: 'pcs', price: 550 },
      { name: 'Muffins', quantity: 200, unit: 'pcs', price: 40 }
    ],
    totalAmount: 39500,
    createdDate: '2024-01-03',
    expectedDelivery: '2024-01-10',
    status: 'pending',
    createdBy: 'Mohammed Ali',
    department: 'Bakery',
    paymentTerms: 'Net 30',
    priority: 'High'
  }
];

const initialRequestsData = [
  {
    id: 1,
    requestId: 'REQ-2024-001',
    poNumber: 'REQ-2024-001',
    createdDate: '2024-01-15',
    itemsCount: 40,
    items: ['Mixed Vegetables', 'Fruits', 'Dairy Products'],
    totalAmount: 45000,
    status: 'delivered'
  },
  {
    id: 2,
    requestId: 'REQ-2024-002',
    poNumber: 'REQ-2024-002',
    createdDate: '2024-01-18',
    itemsCount: 28,
    items: ['Milk', 'Cheese', 'Yogurt', 'Paneer'],
    totalAmount: 38500,
    status: 'shipped'
  },
  {
    id: 3,
    requestId: 'REQ-2024-003',
    poNumber: 'REQ-2024-003',
    createdDate: '2024-01-20',
    itemsCount: 31,
    items: ['Bakery Flour', 'Sugar', 'Baking Powder'],
    totalAmount: 22400,
    status: 'pending'
  },
  {
    id: 4,
    requestId: 'REQ-2024-004',
    poNumber: 'REQ-2024-004',
    createdDate: '2024-01-10',
    itemsCount: 41,
    items: ['Beverages', 'Juices', 'Soda'],
    totalAmount: 52000,
    status: 'delivered'
  },
  {
    id: 5,
    requestId: 'REQ-2024-005',
    poNumber: 'REQ-2024-005',
    createdDate: '2024-01-22',
    itemsCount: 35,
    items: ['Meat', 'Poultry', 'Eggs'],
    totalAmount: 67800,
    status: 'pending'
  },
  {
    id: 6,
    requestId: 'REQ-2024-006',
    poNumber: 'REQ-2024-006',
    createdDate: '2024-01-25',
    itemsCount: 50,
    items: ['Rice', 'Wheat Atta', 'Pulses'],
    totalAmount: 89000,
    status: 'confirmed'
  }
];

const PurchaseOrderDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const rawRole = String(user?.user_type || user?.role || '').toUpperCase();
  const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(rawRole) && !rawRole.includes('INVENTORY');
  const poFromState = location.state?.poData || location.state?.store;

  const [selectedRequest, setSelectedRequest] = useState(null);
  const [requestsSearch, setRequestsSearch] = useState('');
  const [requestsFilter, setRequestsFilter] = useState({ value: 'all', label: 'All Status' });
  const [requestsPage, setRequestsPage] = useState(1);

  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [ordersData, setOrdersData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState({ value: 'all', label: 'All Status' });
  const [activeActionDropdown, setActiveActionDropdown] = useState(null);
  const [activeStatusDropdown, setActiveStatusDropdown] = useState(null);
  const [isPODetailsOpen, setIsPODetailsOpen] = useState(false);
  const [selectedPOData, setSelectedPOData] = useState(null);
  const [isCreatePOModalOpen, setIsCreatePOModalOpen] = useState(false);

  const handleCreatePO = () => {
    setIsCreatePOModalOpen(true);
    toast.info("Create PO Clicked");

  };

  // Add this function to handle new PO creation
  const handleCreatePOModal = (newPO) => {
    // Here you can add the new PO to your data
    console.log('New PO created:', newPO);
    // You can update your dummyPOData or make an API call
    toast.success('Purchase Order created successfully');
  };

  // Status options for dropdown
  // Status options for dropdown
  const statusOptions = [
    {
      value: 'pending',
      label: 'Pending',
      icon: <Clock size={16} stroke={'#CA8A04'} />,
      bgColor: 'bg-[#FEF9C3]',
      textColor: 'text-[#854D0E]',
      color: 'bg-[#FEF9C3] text-[#854D0E]'
    },
    {
      value: 'shipped',
      label: 'Shipped',
      icon: <TruckIcon width={16} height={16} stroke={'#9333EA'} />,
      bgColor: 'bg-[#F3E8FF]',
      textColor: 'text-[#8200DB]',
      color: 'bg-[#F3E8FF] text-[#8200DB]'
    },
    {
      value: 'confirmed',
      label: 'Confirmed',
      icon: <CheckCircleIcon width={16} height={16} stroke={'#2563EB'} />,
      bgColor: 'bg-[#DBEAFE]',
      textColor: 'text-[#1447E6]',
      color: 'bg-[#DBEAFE] text-[#1447E6]'
    },
    {
      value: 'delivered',
      label: 'Delivered',
      icon: <DeliveredIcon width={16} height={16} stroke={'#16A34A'} />,
      bgColor: 'bg-[#DCFCE7]',
      textColor: 'text-[#008236]',
      color: 'bg-[#DCFCE7] text-[#008236]'
    }
  ];

  // Fetch orders data
  useEffect(() => {
    fetchOrders();
  }, [currentPage, searchQuery, activeFilter]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      setTimeout(() => {
        let filteredData = [...dummyPOData];

        if (activeFilter.value !== 'all') {
          filteredData = filteredData.filter(po => po.status === activeFilter.value);
        }

        if (searchQuery) {
          filteredData = filteredData.filter(po => {
            const roId = po.poNumber?.replace(/^PO-/, 'RO-') || '';
            return po.poNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
              roId.toLowerCase().includes(searchQuery.toLowerCase()) ||
              po.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
              po.items.toLowerCase().includes(searchQuery.toLowerCase())
          });
        }

        setOrdersData(filteredData);
        setTotalResults(filteredData.length);
        setTotalPages(Math.ceil(filteredData.length / 10));
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrdersData(dummyPOData);
      setTotalResults(dummyPOData.length);
      setLoading(false);
    }
  };



  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  const handleViewDetails = (row) => {
    const displayNum = isCentralHubAdmin ? (row.poNumber?.replace(/^PO-/, 'RO-') || row.poNumber) : row.poNumber;
    toast.info(`Viewing ${isCentralHubAdmin ? 'Restock Order' : 'PO'}: ${displayNum}`);
    console.log('View details:', row);
    setSelectedPOData(row);
    setIsPODetailsOpen(true);
    setActiveActionDropdown(null);
  };


  const handlePrintPO = (row) => {
    const displayNum = isCentralHubAdmin ? (row.poNumber?.replace(/^PO-/, 'RO-') || row.poNumber) : row.poNumber;
    console.log('Print:', row);
    toast.info(`Printing ${isCentralHubAdmin ? 'Restock Order' : 'PO'}: ${displayNum}`);
    setActiveActionDropdown(null);
  };

  const handleStatusChange = (row, newStatus) => {
    // Update status in local state
    const updatedData = ordersData.map(item =>
      item.id === row.id ? { ...item, status: newStatus } : item
    );
    setOrdersData(updatedData);

    // Show success message
    const statusLabel = statusOptions.find(opt => opt.value === newStatus)?.label;
    const displayNum = isCentralHubAdmin ? (row.poNumber?.replace(/^PO-/, 'RO-') || row.poNumber) : row.poNumber;
    toast.success(`${isCentralHubAdmin ? 'Restock Order' : 'PO'} ${displayNum} status updated to ${statusLabel}`);

    // Close dropdown
    setActiveStatusDropdown(null);
  };

  // Calculate counts for each status
  const getStatusCount = (status) => {
    switch (status) {
      case 'all': return dummyPOData.length;
      case 'pending': return dummyPOData.filter(o => o.status === 'pending').length;
      case 'shipped': return dummyPOData.filter(o => o.status === 'shipped').length;
      case 'confirmed': return dummyPOData.filter(o => o.status === 'confirmed').length;
      case 'delivered': return dummyPOData.filter(o => o.status === 'delivered').length;
      default: return 0;
    }
  };

  // Filter options with counts
  const filterOptions = [
    {
      value: 'all',
      label: 'All Status',
      count: getStatusCount('all'),
      icon: <FileIcon width={16} height={16} stroke={'#6B7280'} />
    },
    {
      value: 'pending',
      label: 'Pending',
      count: getStatusCount('pending'),
      icon: <Clock width={16} height={16} stroke={'#CA8A04'} />
    },
    {
      value: 'shipped',
      label: 'Shipped',
      count: getStatusCount('shipped'),
      icon: <TruckIcon width={16} height={16} stroke={'#9333EA'} />
    },
    {
      value: 'confirmed',
      label: 'Confirmed',
      count: getStatusCount('confirmed'),
      icon: <CheckCircleIcon width={16} height={16} stroke={'#2563EB'} />
    },
    {
      value: 'delivered',
      label: 'Delivered',
      count: getStatusCount('delivered'),
      icon: <DeliveredIcon width={16} height={16} stroke={'#16A34A'} />
    }
  ];

  const badge = [
    {
      title: 'Total Orders',
      value: dummyPOData.length,
      icon: <FileIcon width={24} height={24} stroke={'#2563EB'} />
    },
    {
      title: 'Pending',
      value: getStatusCount('pending'),
      icon: <Clock width={24} height={24} stroke={'#CA8A04'} />
    },
    {
      title: 'Shipped',
      value: getStatusCount('shipped'),
      icon: <TruckIcon width={24} height={24} stroke={'#9333EA'} />
    },
    {
      title: 'Confirmed',
      value: getStatusCount('confirmed'),
      icon: <CheckCircleIcon width={24} height={24} stroke={'#2563EB'} />
    },
    {
      title: 'Delivered',
      value: getStatusCount('delivered'),
      icon: <DeliveredIcon width={24} height={24} stroke={'#16A34A'} />
    },
    {
      title: 'Total Value',
      value: dummyPOData.reduce((sum, po) => sum + po.totalAmount, 0),
      icon: <RupeeIcon width={24} height={24} stroke={'#B84F0A'} />
    },
  ];

  const getValueColor = (title) => {
    switch (title) {
      case 'Total Orders':
      case 'Total Requests':
        return 'text-[#2563EB]';
      case 'Pending':
        return 'text-[#CA8A04]';
      case 'Shipped':
        return 'text-[#9333EA]';
      case 'Confirmed':
        return 'text-[#2563EB]';
      case 'Delivered':
        return 'text-[#16A34A]';
      case 'Total Value':
        return 'text-[#B84F0A]';
      default:
        return 'text-dark';
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-[#DCFCE7] text-[#008236]';
      case 'shipped':
        return 'bg-[#F3E8FF] text-[#8200DB]';
      case 'confirmed':
        return 'bg-[#DBEAFE] text-[#1447E6]';
      case 'pending':
        return 'bg-[#FEF9C3] text-[#854D0E]';
      default:
        return 'bg-[#F3F4F6] text-[#364153]';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'delivered':
        return 'Delivered';
      case 'shipped':
        return 'Shipped';
      case 'confirmed':
        return 'Confirmed';
      case 'pending':
        return 'Pending';
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  // Define standard columns for Super Admin & other roles
  const standardColumns = [
    {
      id: 'poNumber',
      header: 'PO Number',
      accessor: 'poNumber',
      headerClassName: "flex justify-center",
      cellClassName: 'text-sm font-medium text-gray-900',
      minWidth: '180px',
      render: (row) => (
        <div className='flex flex-col ml-3 h-full'>
          <p className='font-normal text-[16px] text-dark leading-6'>{row.poNumber}</p>
          <p className='font-normal text-[12px] text-[#6A7282] leading-4'>ID: {row.id}</p>
        </div>
      )
    },
    {
      id: 'supplier',
      header: 'Supplier',
      headerClassName: "flex justify-center",
      accessor: 'supplier',
      minWidth: '250px',
      render: (row) => (
        <div className='flex flex-row gap-2 items-center justify-start h-full '>
          <SuppliersIcon width={16} height={16} stroke={'#7E6F67'} />
          <p className='font-normal text-[16px] text-dark leading-6'>{row.supplier}</p>
        </div>
      )
    },
    {
      id: 'items',
      header: 'Items',
      accessor: 'items',
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex  justify-center h-full  items-center '>
          <div className='border-bordrColor rounded-2xl border-2 px-3 py-1 flex justify-center items-center'>
            <p className='font-inter font-medium text-xs text-dark leading-4 '>{row.items.length} items</p>
          </div>
        </div>
      )
    },
    {
      id: 'totalAmount',
      header: 'Total Amount',
      accessor: 'totalAmount',
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-normal text-[14px] text-dark leading-5'>{formatCurrency(row.totalAmount)}</p>
        </div>
      )
    },
    {
      id: 'createdDate',
      header: 'Created',
      accessor: 'createdDate',
      headerClassName: "flex justify-center",
      minWidth: '100px',
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-normal text-sm text-[#7E6F67] leading-5'>{formatDate(row.createdDate)}</p>
        </div>
      )
    },
    {
      id: 'expectedDelivery',
      header: 'Expected Delivery',
      accessor: 'expectedDelivery',
      headerClassName: "flex justify-center",
      minWidth: '120px',
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-normal text-sm text-dark leading-5'>{formatDate(row.expectedDelivery)}</p>
        </div>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      headerClassName: "flex justify-center",
      minWidth: '140px',
      render: (row) => (
        <div className='flex justify-center items-center h-full relative'>
          <span className={`px-3 py-1.5 rounded-full text-xs font-medium inline-block ${getStatusStyle(row.status)}`}>
            {getStatusText(row.status)}
          </span>
        </div>
      )
    },
    {
      id: 'action',
      header: 'Action',
      headerClassName: "flex justify-center",
      accessor: 'action',
      render: (row) => {
        return (
          <div className='flex justify-center items-center h-full relative'>
            <button
              onClick={() => setActiveActionDropdown(activeActionDropdown === row.id ? null : row.id)}
              className="text-dark border border-bordrColor p-2 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <HorizontalMoreIcon className="text-gray-500" />
            </button>

            {/* Action Dropdown */}
            {activeActionDropdown === row.id && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setActiveActionDropdown(null)}
                />
                <div className="absolute left-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 z-20 -translate-x-3/4">
                  <button
                    onClick={() => handleViewDetails(row)}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2 first:rounded-t-lg"
                  >
                    <Eye size={16} className="text-gray-500" />
                    View Details
                  </button>
                  <button
                    onClick={() => handlePrintPO(row)}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2 last:rounded-b-lg"
                  >
                    <PrinterIcon width={16} size={16} className="text-gray-500" />
                    Print
                  </button>
                </div>
              </>
            )}
          </div>
        );
      }
    }
  ];

  // Specific columns strictly for Central Hub Admin Initial Request Table (Step 1)
  const requestColumns = [
    {
      id: 'requestId',
      header: 'Request ID',
      accessor: 'requestId',
      headerClassName: 'justify-center text-center',
      cellClassName: 'justify-center text-center',
      minWidth: '160px',
      render: (row) => (
        <div className='flex flex-col items-center justify-center text-center'>
          <p className='font-normal text-[16px] text-dark leading-6'>{row.requestId || row.poNumber}</p>
          {row.id && <p className='font-normal text-[12px] text-[#6A7282] leading-4'>ID: {row.id}</p>}
        </div>
      )
    },
    {
      id: 'date',
      header: 'Date',
      accessor: 'createdDate',
      headerClassName: 'justify-center text-center',
      cellClassName: 'justify-center text-center',
      minWidth: '130px',
      render: (row) => (
        <div className='flex justify-center items-center'>
          <p className='font-normal text-sm text-[#7E6F67] leading-5'>{formatDate(row.createdDate)}</p>
        </div>
      )
    },
    {
      id: 'items',
      header: 'Items',
      accessor: 'items',
      headerClassName: 'justify-center text-center',
      cellClassName: 'justify-center text-center',
      minWidth: '120px',
      render: (row) => {
        const count = row.itemsCount || (Array.isArray(row.items) ? row.items.length : 1);
        return (
          <div className='flex justify-center items-center'>
            <div className='border-bordrColor rounded-2xl border-2 px-3 py-1 flex justify-center items-center'>
              <p className='font-inter font-medium text-xs text-dark leading-4'>{count} items</p>
            </div>
          </div>
        );
      }
    },
    {
      id: 'amount',
      header: 'Amount',
      accessor: 'totalAmount',
      headerClassName: 'justify-center text-center',
      cellClassName: 'justify-center text-center',
      minWidth: '130px',
      render: (row) => (
        <div className='flex justify-center items-center'>
          <p className='font-normal text-[14px] text-dark leading-5'>{formatCurrency(row.totalAmount)}</p>
        </div>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      headerClassName: 'justify-center text-center',
      cellClassName: 'justify-center text-center',
      minWidth: '130px',
      render: (row) => (
        <div className='flex justify-center items-center'>
          <span className={`px-3 py-1.5 rounded-full text-xs font-medium inline-block ${getStatusStyle(row.status)}`}>
            {getStatusText(row.status)}
          </span>
        </div>
      )
    },
    {
      id: 'view',
      header: 'View',
      accessor: 'action',
      headerClassName: 'justify-center text-center',
      cellClassName: 'justify-center text-center',
      minWidth: '110px',
      render: (row) => (
        <div className='flex justify-center items-center'>
          <button
            type="button"
            onClick={() => setSelectedRequest(row)}
            className="px-3.5 py-1.5 border border-bordrColor rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-1.5 cursor-pointer text-gray-700 shadow-2xs hover:text-gray-900 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-gray-500" />
            <span>View</span>
          </button>
        </div>
      )
    }
  ];

  // Specific columns strictly for Central Hub Admin Restock Orders Table (Step 2 - Image 2)
  const restockOrderDetailsColumns = [
    {
      id: 'poNumber',
      header: 'RESTOCK ID',
      accessor: 'poNumber',
      headerClassName: "flex justify-center",
      cellClassName: 'text-sm font-medium text-gray-900',
      minWidth: '180px',
      render: (row) => {
        const displayId = row.poNumber?.startsWith('PO-')
          ? row.poNumber.replace(/^PO-/, 'RO-')
          : (row.poNumber || `RO-2024-${String(row.id).padStart(3, '0')}`);
        return (
          <div className='flex flex-col ml-3 h-full'>
            <p className='font-normal text-[16px] text-dark leading-6'>{displayId}</p>
            <p className='font-normal text-[12px] text-[#6A7282] leading-4'>ID: {row.id}</p>
          </div>
        );
      }
    },
    {
      id: 'supplier',
      header: 'SUPPLIER',
      headerClassName: "flex justify-center",
      accessor: 'supplier',
      minWidth: '250px',
      render: (row) => (
        <div className='flex flex-row gap-2 items-center justify-start h-full '>
          <SuppliersIcon width={16} height={16} stroke={'#7E6F67'} />
          <p className='font-normal text-[16px] text-dark leading-6'>{row.supplier}</p>
        </div>
      )
    },
    {
      id: 'items',
      header: 'ITEMS',
      accessor: 'items',
      headerClassName: "flex justify-center",
      render: (row) => {
        const count = Array.isArray(row.items) ? row.items.length : (row.itemsList ? row.itemsList.length : 4);
        return (
          <div className='flex justify-center h-full items-center '>
            <div className='border-bordrColor rounded-2xl border-2 px-3 py-1 flex justify-center items-center'>
              <p className='font-inter font-medium text-xs text-dark leading-4 '>{count} items</p>
            </div>
          </div>
        );
      }
    },
    {
      id: 'totalAmount',
      header: 'TOTAL AMOUNT',
      accessor: 'totalAmount',
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-normal text-[14px] text-dark leading-5'>{formatCurrency(row.totalAmount)}</p>
        </div>
      )
    },
    {
      id: 'createdDate',
      header: 'CREATED',
      accessor: 'createdDate',
      headerClassName: "flex justify-center",
      minWidth: '120px',
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-normal text-sm text-[#7E6F67] leading-5'>{formatDate(row.createdDate)}</p>
        </div>
      )
    },
    {
      id: 'expectedDelivery',
      header: 'EXPECTED DELIVERY',
      accessor: 'expectedDelivery',
      headerClassName: "flex justify-center",
      minWidth: '150px',
      render: (row) => (
        <div className='flex justify-center items-center h-full'>
          <p className='font-normal text-sm text-dark leading-5'>{formatDate(row.expectedDelivery)}</p>
        </div>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      headerClassName: "flex justify-center",
      minWidth: '140px',
      render: (row) => (
        <div className='flex justify-center items-center h-full relative'>
          <span className={`px-3 py-1.5 rounded-full text-xs font-medium inline-block ${getStatusStyle(row.status)}`}>
            {getStatusText(row.status)}
          </span>
        </div>
      )
    },
    {
      id: 'action',
      header: 'ACTION',
      headerClassName: "flex justify-center",
      accessor: 'action',
      render: (row) => {
        return (
          <div className='flex justify-center items-center h-full relative'>
            <button
              onClick={() => setActiveActionDropdown(activeActionDropdown === row.id ? null : row.id)}
              className="text-dark border border-bordrColor p-2 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <HorizontalMoreIcon className="text-gray-500" />
            </button>

            {activeActionDropdown === row.id && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setActiveActionDropdown(null)}
                />
                <div className="absolute left-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 z-20 -translate-x-3/4">
                  <button
                    onClick={() => handleViewDetails(row)}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2 first:rounded-t-lg"
                  >
                    <Eye size={16} className="text-gray-500" />
                    View Details
                  </button>
                  <button
                    onClick={() => handlePrintPO(row)}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2 last:rounded-b-lg"
                  >
                    <PrinterIcon width={16} size={16} className="text-gray-500" />
                    Print
                  </button>
                </div>
              </>
            )}
          </div>
        );
      }
    }
  ];

  // Requests filtering and pagination logic for Step 1
  const filteredRequests = useMemo(() => {
    let list = [...initialRequestsData];
    try {
      const stored = JSON.parse(localStorage.getItem('restocking_requests') || '[]');
      if (Array.isArray(stored) && stored.length > 0) {
        const formatted = stored.map((r, i) => ({
          id: `REQ-LOCAL-${i}`,
          requestId: r.requestId || r.id || `REQ-00${i + 7}`,
          poNumber: r.requestId || r.id || `REQ-00${i + 7}`,
          createdDate: r.createdAt ? new Date(r.createdAt).toISOString().split('T')[0] : '2026-10-14',
          itemsCount: r.totalItems || (r.items ? r.items.length : 1),
          items: r.items ? r.items.map(it => it.product || it.name || 'Item') : ['Item'],
          totalAmount: r.totalAmount || (r.items ? r.items.reduce((s, it) => s + (it.price || 100) * (it.quantity || 1), 0) : 15000),
          status: String(r.status || 'Pending').toLowerCase()
        }));
        list = [...formatted, ...list];
      }
    } catch (e) {
      console.error(e);
    }

    if (requestsFilter.value !== 'all') {
      list = list.filter(r => r.status === requestsFilter.value);
    }
    if (requestsSearch) {
      const q = requestsSearch.toLowerCase();
      list = list.filter(r =>
        (r.requestId && r.requestId.toLowerCase().includes(q)) ||
        (Array.isArray(r.items) && r.items.some(it => it.toLowerCase().includes(q))) ||
        (r.status && r.status.toLowerCase().includes(q))
      );
    }
    return list;
  }, [requestsFilter, requestsSearch]);

  const paginatedRequests = useMemo(() => {
    return filteredRequests.slice((requestsPage - 1) * 10, requestsPage * 10);
  }, [filteredRequests, requestsPage]);

  const requestBadges = useMemo(() => [
    {
      title: 'Total Requests',
      value: filteredRequests.length,
      icon: <FileIcon width={24} height={24} stroke={'#2563EB'} />
    },
    {
      title: 'Pending',
      value: filteredRequests.filter(r => r.status === 'pending').length,
      icon: <Clock width={24} height={24} stroke={'#CA8A04'} />
    },
    {
      title: 'Shipped',
      value: filteredRequests.filter(r => r.status === 'shipped').length,
      icon: <TruckIcon width={24} height={24} stroke={'#9333EA'} />
    },
    {
      title: 'Confirmed',
      value: filteredRequests.filter(r => r.status === 'confirmed').length,
      icon: <CheckCircleIcon width={24} height={24} stroke={'#2563EB'} />
    },
    {
      title: 'Delivered',
      value: filteredRequests.filter(r => r.status === 'delivered').length,
      icon: <DeliveredIcon width={24} height={24} stroke={'#16A34A'} />
    },
    {
      title: 'Total Value',
      value: filteredRequests.reduce((sum, r) => sum + (r.totalAmount || 0), 0),
      icon: <RupeeIcon width={24} height={24} stroke={'#B84F0A'} />
    }
  ], [filteredRequests]);

  const requestFilterOptions = useMemo(() => [
    { value: 'all', label: 'All Status', count: filteredRequests.length, icon: <FileIcon width={16} height={16} stroke={'#6B7280'} /> },
    { value: 'pending', label: 'Pending', count: filteredRequests.filter(r => r.status === 'pending').length, icon: <Clock width={16} height={16} stroke={'#CA8A04'} /> },
    { value: 'shipped', label: 'Shipped', count: filteredRequests.filter(r => r.status === 'shipped').length, icon: <TruckIcon width={16} height={16} stroke={'#9333EA'} /> },
    { value: 'confirmed', label: 'Confirmed', count: filteredRequests.filter(r => r.status === 'confirmed').length, icon: <CheckCircleIcon width={16} height={16} stroke={'#2563EB'} /> },
    { value: 'delivered', label: 'Delivered', count: filteredRequests.filter(r => r.status === 'delivered').length, icon: <DeliveredIcon width={16} height={16} stroke={'#16A34A'} /> }
  ], [filteredRequests]);

  const paginatedData = ordersData.slice(
    (currentPage - 1) * 10,
    currentPage * 10
  );

  // =========================================================================
  // CENTRAL HUB ADMIN TWO-STEP VIEW
  // =========================================================================
  if (isCentralHubAdmin) {
    // STEP 1: INITIAL REQUEST TABLE (when no request is selected for viewing)
    if (!selectedRequest) {
      return (
        <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
          {/* Header */}
          <div className='flex justify-between items-center'>
            <div className='flex items-center gap-3'>
              <BackButton />
              <Title
                title={'Restock Orders'}
                des={'Create and track supplier orders for restocking'}
              />
            </div>
            <HeaderButton
              onClick={handleCreatePO}
              icon={<PlusIcon width={20} height={20} />}
              title={'Request Restock'}
              titleClass={'text-white'}
              hoverClass={'hover:bg-green-600'}
              className={'bg-[#00C900] rounded-xl'}
            />
          </div>

          {/* Status Cards */}
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3'>
            {requestBadges.map((item, index) => (
              <Card key={index} className='w-30 flex gap-3 flex-col p-4'>
                <div className='flex items-center justify-between'>
                  <span className='font-inter text-sm text-[#7E6F67] leading-5'>{item.title}</span>
                  {item.icon}
                </div>
                <span className={`font-inter font-bold text-2xl leading-8 ${getValueColor(item.title)}`}>
                  {item.title === "Total Value" ? formatCurrency(item.value) : item.value}
                </span>
              </Card>
            ))}
          </div>

          {/* Filter */}
          <FilterWithDropDown
            onSearch={(query) => {
              setRequestsSearch(query);
              setRequestsPage(1);
            }}
            onFilterChange={(filter) => {
              setRequestsFilter(filter);
              setRequestsPage(1);
            }}
            filters={requestFilterOptions}
            searchPlaceholder="Search by Request ID, items, or status..."
            showSearch={true}
            showFilterCount={true}
          />

          {/* Data Table */}
          <div className='mt-2'>
            <DataTable
              title="Restock Orders List"
              data={paginatedRequests}
              columns={requestColumns}
              showPagination={true}
              currentPage={requestsPage}
              totalPages={Math.ceil(filteredRequests.length / 10) || 1}
              totalResults={filteredRequests.length}
              onPageChange={(page) => setRequestsPage(page)}
              isLoading={loading}
              emptyMessage="No restock requests found"
              rowsPerPage={10}
            />
          </div>

          <CreatePOModal
            isOpen={isCreatePOModalOpen}
            onClose={() => setIsCreatePOModalOpen(false)}
            onCreatePO={handleCreatePOModal}
            isCentralHubAdmin={isCentralHubAdmin}
          />
        </div>
      );
    }

    // STEP 2: RESTOCK ORDERS TABLE (Displayed when clicking View on a request - EXACT Image 2!)
    return (
      <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
        {/* Header */}
        <div className='flex justify-between items-center'>
          <div className='flex items-center gap-3'>
            <div
              onClick={() => setSelectedRequest(null)}
              className="bg-white flex border w-10 h-10 justify-center items-center border-bordrColor rounded-[10px] cursor-pointer hover:bg-gray-50 transition-colors duration-200"
              role="button"
              tabIndex={0}
              aria-label="Go back to Restock Orders"
              title="Back to Restock Orders"
            >
              <BackArrowIcon width={20} height={20} />
            </div>
            <Title
              title={'Restock Orders'}
              des={'Create and track supplier orders for restocking'}
            />
          </div>
          <HeaderButton
            onClick={handleCreatePO}
            icon={<PlusIcon width={20} height={20} />}
            title={'Request Restock'}
            titleClass={'text-white'}
            hoverClass={'hover:bg-green-600'}
            className={'bg-[#00C900] rounded-xl'}
          />
        </div>

        {/* Status Cards (Exact Image 2 cards) */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3'>
          {badge.map((item, index) => (
            <Card key={index} className='w-30 flex gap-3 flex-col p-4'>
              <div className='flex items-center justify-between'>
                <span className='font-inter text-sm text-[#7E6F67] leading-5'>{item.title}</span>
                {item.icon}
              </div>
              <span className={`font-inter font-bold text-2xl leading-8 ${getValueColor(item.title)}`}>
                {item.title === "Total Value" ? formatCurrency(item.value) : item.value}
              </span>
            </Card>
          ))}
        </div>

        {/* Filter */}
        <FilterWithDropDown
          onSearch={handleSearch}
          onFilterChange={handleFilterChange}
          filters={filterOptions}
          searchPlaceholder="Search by Restock ID, supplier, or items..."
          showSearch={true}
          showFilterCount={true}
        />

        {/* Data Table */}
        <div className='mt-2'>
          <DataTable
            title="Restock Orders List"
            data={paginatedData}
            columns={restockOrderDetailsColumns}
            showPagination={true}
            currentPage={currentPage}
            totalPages={totalPages}
            totalResults={totalResults}
            onPageChange={(page) => setCurrentPage(page)}
            isLoading={loading}
            emptyMessage="No restock orders found"
            rowsPerPage={10}
          />
        </div>

        {/* Individual PO Details Modal on View Details */}
        <PODetails
          isOpen={isPODetailsOpen}
          onClose={() => {
            setIsPODetailsOpen(false);
            setSelectedPOData(null);
          }}
          poData={selectedPOData}
          isCentralHubAdmin={isCentralHubAdmin}
        />

        <CreatePOModal
          isOpen={isCreatePOModalOpen}
          onClose={() => setIsCreatePOModalOpen(false)}
          onCreatePO={handleCreatePOModal}
          isCentralHubAdmin={isCentralHubAdmin}
        />
      </div>
    );
  }

  // =========================================================================
  // SUPER ADMIN & OTHER ROLES VIEW (UNCHANGED)
  // =========================================================================
  const activePO = poFromState || selectedPOData;

  if (activePO) {
    return (
      <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
        <div className='flex items-center gap-3'>
          <BackButton />
          <Title
            title={`Purchase Order Details - ${activePO.poNumber || ''}`}
            des={'View purchase order details'}
          />
        </div>
        <PODetails embedded={true} poData={activePO} />
      </div>
    );
  }

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      {/* Header  */}
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-3'>
          <BackButton />
          <Title
            title={'Purchase Orders'}
            des={'Create and track supplier orders for restocking'}
          />
        </div>
        <HeaderButton
          onClick={handleCreatePO}
          icon={<PlusIcon width={20} height={20} />}
          title={'Create PO'}
          titleClass={'text-white'}
          hoverClass={'hover:bg-green-600'}
          className={'bg-[#00C900] rounded-xl'}
        />
      </div>

      {/* Status Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3'>
        {badge.map((item, index) => (
          <Card key={index} className='w-30 flex gap-3 flex-col p-4'>
            <div className='flex items-center justify-between'>
              <span className='font-inter text-sm text-[#7E6F67] leading-5'>{item.title}</span>
              {item.icon}
            </div>
            <span className={`font-inter font-bold text-2xl leading-8 ${getValueColor(item.title)}`}>
              {item.title === "Total Value" ? formatCurrency(item.value) : item.value}
            </span>
          </Card>
        ))}
      </div>

      {/* Filter */}
      <FilterWithDropDown
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        filters={filterOptions}
        searchPlaceholder="Search by PO number, supplier, or items..."
        showSearch={true}
        showFilterCount={true}
      />

      {/* Data Table */}
      <div className='mt-2'>
        <DataTable
          title="Purchase Orders List"
          data={paginatedData}
          columns={standardColumns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No purchase orders found"
          rowsPerPage={10}
        />
      </div>
      <PODetails
        isOpen={isPODetailsOpen}
        onClose={() => {
          setIsPODetailsOpen(false);
          setSelectedPOData(null);
        }}
        poData={selectedPOData}
      />
      <CreatePOModal
        isOpen={isCreatePOModalOpen}
        onClose={() => setIsCreatePOModalOpen(false)}
        onCreatePO={handleCreatePOModal}
      />
    </div>
  );
};

export default PurchaseOrderDetails;
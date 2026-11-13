import React, { useState, useEffect, useMemo } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import {
  SearchIcon,
  LocationIcon,
  PhoneIcon,
  BackArrowIcon,
  CheckCircleIcon,
  DeliveredIcon,
  FileIcon,
  RupeeIcon,
  TruckIcon,
  PlusIcon
} from '../../../assets/SvgIcons/SvgIcons';
import {
  Building2,
  Eye,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Check,
  Clock,
  ChevronRight,
  Package,
  Store
} from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import FilterWithDropDown from '../../../components/DeshBoardComponents/common/FilterWithDropDown';
import Card from '../DeliveryPartners/components/Card';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../../../hooks/useAuth';
import PODetails from './PODetails';
import CreatePOModal from './CreatePO';
import ManualPOModal from './ManualPOModal';
import CentralHubRestockRequests from './CentralHubRestockRequests';

// =========================================================================================================
// 1. DATASETS FOR SUPER ADMIN CENTRAL HUB-WISE PURCHASE ORDERS
// =========================================================================================================
const initialHubPurchaseData = [
  {
    id: 1,
    hub_id: 1,
    hub_name: 'Bengaluru Central Hub',
    hub_code: 'CH-BLR-01',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560100',
    address: 'Plot 42, Electronic City Phase 1, Bengaluru',
    manager_name: 'Rohit Sharma',
    phone: '+91 98765 41001',
    email: 'ch.bengaluru@adinsi.com',
    status: 'Not Ordered', // 'Stock Ordered' or 'Not Ordered'
    products: [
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
        status: 'Critical'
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
        status: 'Low Stock'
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
        status: 'Overstock'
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
        status: 'Optimal'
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
        status: 'Critical'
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
        status: 'Optimal'
      },
      {
        id: 7,
        product: 'Fortune Sunflower Oil',
        sku: 'OIL001',
        stockLevel: 12,
        stockUnit: 'L',
        minStock: 30,
        maxStock: 120,
        minMax: '30 / 120 L',
        reorderQty: '60 L',
        daysOfStock: '1.4 days',
        status: 'Low Stock'
      },
      {
        id: 8,
        product: 'Organic Tomatoes',
        sku: 'VEG001',
        stockLevel: 8,
        stockUnit: 'kg',
        minStock: 40,
        maxStock: 120,
        minMax: '40 / 120 kg',
        reorderQty: '60 kg',
        daysOfStock: '0.8 days',
        status: 'Critical'
      },
      {
        id: 9,
        product: 'Fresh Potatoes',
        sku: 'VEG002',
        stockLevel: 18,
        stockUnit: 'kg',
        minStock: 50,
        maxStock: 150,
        minMax: '50 / 150 kg',
        reorderQty: '80 kg',
        daysOfStock: '1.6 days',
        status: 'Low Stock'
      },
      {
        id: 10,
        product: 'Britannia Good Day',
        sku: 'BSK001',
        stockLevel: 22,
        stockUnit: 'pkts',
        minStock: 60,
        maxStock: 160,
        minMax: '60 / 160 pkts',
        reorderQty: '80 pkts',
        daysOfStock: '1.8 days',
        status: 'Low Stock'
      },
      {
        id: 11,
        product: 'Dettol Handwash 200ml',
        sku: 'PRC001',
        stockLevel: 0,
        stockUnit: 'pcs',
        minStock: 25,
        maxStock: 80,
        minMax: '25 / 80 pcs',
        reorderQty: '40 pcs',
        daysOfStock: '0.0 days',
        status: 'Critical'
      },
      {
        id: 12,
        product: 'Surf Excel Liquid 1L',
        sku: 'CLH001',
        stockLevel: 6,
        stockUnit: 'L',
        minStock: 35,
        maxStock: 90,
        minMax: '35 / 90 L',
        reorderQty: '50 L',
        daysOfStock: '1.1 days',
        status: 'Low Stock'
      }
    ]
  },
  {
    id: 2,
    hub_id: 2,
    hub_name: 'Mumbai Metro Central Hub',
    hub_code: 'CH-BOM-02',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400072',
    address: 'Bldg 7, Logistics Park, Andheri East, Mumbai',
    manager_name: 'Aditya Kulkarni',
    phone: '+91 98765 41002',
    email: 'ch.mumbai@adinsi.com',
    status: 'Stock Ordered',
    products: [
      {
        id: 1,
        product: 'Amul Pure Cow Ghee',
        sku: 'GHE001',
        stockLevel: 2,
        stockUnit: 'L',
        minStock: 25,
        maxStock: 80,
        minMax: '25 / 80 L',
        reorderQty: '40 L',
        daysOfStock: '0.4 days',
        status: 'Critical'
      },
      {
        id: 2,
        product: 'Daawat Rozana Basmati',
        sku: 'RIC002',
        stockLevel: 14,
        stockUnit: 'bags',
        minStock: 60,
        maxStock: 150,
        minMax: '60 / 150 bags',
        reorderQty: '80 bags',
        daysOfStock: '1.5 days',
        status: 'Low Stock'
      },
      {
        id: 3,
        product: 'Kissan Mixed Fruit Jam',
        sku: 'CND001',
        stockLevel: 8,
        stockUnit: 'jars',
        minStock: 35,
        maxStock: 80,
        minMax: '35 / 80 jars',
        reorderQty: '40 jars',
        daysOfStock: '1.2 days',
        status: 'Low Stock'
      },
      {
        id: 4,
        product: 'Parle-G Gold Biscuits',
        sku: 'BSK002',
        stockLevel: 0,
        stockUnit: 'pkts',
        minStock: 70,
        maxStock: 180,
        minMax: '70 / 180 pkts',
        reorderQty: '100 pkts',
        daysOfStock: '0.0 days',
        status: 'Critical'
      },
      {
        id: 5,
        product: 'Fresh Green Capsicum',
        sku: 'VEG003',
        stockLevel: 10,
        stockUnit: 'kg',
        minStock: 45,
        maxStock: 100,
        minMax: '45 / 100 kg',
        reorderQty: '50 kg',
        daysOfStock: '1.3 days',
        status: 'Low Stock'
      },
      {
        id: 6,
        product: 'Cadbury Dairy Milk Silk',
        sku: 'CNF001',
        stockLevel: 18,
        stockUnit: 'pcs',
        minStock: 60,
        maxStock: 140,
        minMax: '60 / 140 pcs',
        reorderQty: '70 pcs',
        daysOfStock: '1.7 days',
        status: 'Low Stock'
      },
      {
        id: 7,
        product: 'Colgate Total Paste',
        sku: 'PRC002',
        stockLevel: 14,
        stockUnit: 'pcs',
        minStock: 50,
        maxStock: 120,
        minMax: '50 / 120 pcs',
        reorderQty: '60 pcs',
        daysOfStock: '1.5 days',
        status: 'Low Stock'
      },
      {
        id: 8,
        product: 'Vim Lemon Dishwash Gel',
        sku: 'CLH002',
        stockLevel: 12,
        stockUnit: 'bottles',
        minStock: 40,
        maxStock: 100,
        minMax: '40 / 100 bottles',
        reorderQty: '50 bottles',
        daysOfStock: '1.4 days',
        status: 'Low Stock'
      }
    ]
  },
  {
    id: 3,
    hub_id: 3,
    hub_name: 'Delhi NCR Central Hub',
    hub_code: 'CH-DEL-03',
    city: 'Noida',
    state: 'Uttar Pradesh',
    pincode: '201301',
    address: 'Sector 63, Industrial Area, Noida, NCR',
    manager_name: 'Vikram Singh',
    phone: '+91 98765 41003',
    email: 'ch.delhi@adinsi.com',
    status: 'Not Ordered',
    products: [
      {
        id: 1,
        product: 'Amul Salted Butter 500g',
        sku: 'BUT001',
        stockLevel: 0,
        stockUnit: 'pcs',
        minStock: 35,
        maxStock: 90,
        minMax: '35 / 90 pcs',
        reorderQty: '50 pcs',
        daysOfStock: '0.0 days',
        status: 'Critical'
      },
      {
        id: 2,
        product: 'Mother Dairy Toned Milk',
        sku: 'MLK002',
        stockLevel: 0,
        stockUnit: 'L',
        minStock: 50,
        maxStock: 130,
        minMax: '50 / 130 L',
        reorderQty: '80 L',
        daysOfStock: '0.0 days',
        status: 'Critical'
      },
      {
        id: 3,
        product: 'Tata Sampann Toor Dal',
        sku: 'PUL001',
        stockLevel: 10,
        stockUnit: 'kg',
        minStock: 65,
        maxStock: 150,
        minMax: '65 / 150 kg',
        reorderQty: '80 kg',
        daysOfStock: '1.2 days',
        status: 'Low Stock'
      },
      {
        id: 4,
        product: 'Haldiram Aloo Bhujia',
        sku: 'SNK001',
        stockLevel: 0,
        stockUnit: 'pkts',
        minStock: 45,
        maxStock: 110,
        minMax: '45 / 110 pkts',
        reorderQty: '60 pkts',
        daysOfStock: '0.0 days',
        status: 'Critical'
      },
      {
        id: 5,
        product: "Lay's Classic Salted",
        sku: 'SNK002',
        stockLevel: 18,
        stockUnit: 'pkts',
        minStock: 80,
        maxStock: 180,
        minMax: '80 / 180 pkts',
        reorderQty: '100 pkts',
        daysOfStock: '1.6 days',
        status: 'Low Stock'
      },
      {
        id: 6,
        product: 'Fresh Red Onions Nasik',
        sku: 'VEG004',
        stockLevel: 0,
        stockUnit: 'kg',
        minStock: 80,
        maxStock: 200,
        minMax: '80 / 200 kg',
        reorderQty: '120 kg',
        daysOfStock: '0.0 days',
        status: 'Critical'
      },
      {
        id: 7,
        product: 'Delicious Shimla Apples',
        sku: 'FRT001',
        stockLevel: 12,
        stockUnit: 'kg',
        minStock: 50,
        maxStock: 110,
        minMax: '50 / 110 kg',
        reorderQty: '60 kg',
        daysOfStock: '1.3 days',
        status: 'Low Stock'
      },
      {
        id: 8,
        product: 'Tropicana Fruit Juice',
        sku: 'BEV003',
        stockLevel: 0,
        stockUnit: 'pcs',
        minStock: 35,
        maxStock: 85,
        minMax: '35 / 85 pcs',
        reorderQty: '50 pcs',
        daysOfStock: '0.0 days',
        status: 'Critical'
      },
      {
        id: 9,
        product: 'Saffola Gold Oil 1L',
        sku: 'OIL002',
        stockLevel: 14,
        stockUnit: 'L',
        minStock: 60,
        maxStock: 130,
        minMax: '60 / 130 L',
        reorderQty: '70 L',
        daysOfStock: '1.4 days',
        status: 'Low Stock'
      },
      {
        id: 10,
        product: 'Ariel Matic Detergent 2kg',
        sku: 'CLH003',
        stockLevel: 0,
        stockUnit: 'bags',
        minStock: 30,
        maxStock: 70,
        minMax: '30 / 70 bags',
        reorderQty: '40 bags',
        daysOfStock: '0.0 days',
        status: 'Critical'
      },
      {
        id: 11,
        product: 'Lizol Floor Cleaner 1L',
        sku: 'CLH004',
        stockLevel: 12,
        stockUnit: 'bottles',
        minStock: 45,
        maxStock: 100,
        minMax: '45 / 100 bottles',
        reorderQty: '50 bottles',
        daysOfStock: '1.5 days',
        status: 'Low Stock'
      },
      {
        id: 12,
        product: 'Nescafe Classic 100g',
        sku: 'BEV004',
        stockLevel: 8,
        stockUnit: 'jars',
        minStock: 35,
        maxStock: 80,
        minMax: '35 / 80 jars',
        reorderQty: '40 jars',
        daysOfStock: '1.3 days',
        status: 'Low Stock'
      },
      {
        id: 13,
        product: 'Cadbury Bournvita 1kg',
        sku: 'BEV005',
        stockLevel: 10,
        stockUnit: 'jars',
        minStock: 40,
        maxStock: 90,
        minMax: '40 / 90 jars',
        reorderQty: '45 jars',
        daysOfStock: '1.4 days',
        status: 'Low Stock'
      },
      {
        id: 14,
        product: 'Catch Dhaniya Powder 500g',
        sku: 'SPC002',
        stockLevel: 16,
        stockUnit: 'pkts',
        minStock: 55,
        maxStock: 120,
        minMax: '55 / 120 pkts',
        reorderQty: '60 pkts',
        daysOfStock: '1.7 days',
        status: 'Low Stock'
      },
      {
        id: 15,
        product: 'Kissan Ketchup 950g',
        sku: 'CND003',
        stockLevel: 12,
        stockUnit: 'bottles',
        minStock: 40,
        maxStock: 90,
        minMax: '40 / 90 bottles',
        reorderQty: '50 bottles',
        daysOfStock: '1.5 days',
        status: 'Low Stock'
      }
    ]
  }
];

// =========================================================================================================
// 2. DATASETS FOR OTHER ROLES (STANDARD PURCHASE ORDERS VIEW)
// =========================================================================================================
const standardDummyPOData = [
  {
    id: 1,
    store: 'Koramangala Store',
    poNumber: 'PO001',
    grnNumber: 'GRN008',
    supplier: 'Fresh Farms Pvt Ltd',
    items: ['Organic Tomatoes', 'Fresh Potatoes', 'Green Lettuce', 'Carrots'],
    itemsCount: 4,
    totalAmount: 4500,
    status: 'delivered',
    createdDate: '2026-02-08',
    expectedDelivery: '2026-02-12',
    itemsList: [
      { name: 'Organic Tomatoes', sku: 'TOM01', orderedQty: 50, receivedQty: 48, unit: 'kg', price: 30 },
      { name: 'Fresh Potatoes', sku: 'POT02', orderedQty: 45, receivedQty: 45, unit: 'kg', price: 25 },
      { name: 'Green Lettuce', sku: 'LET03', orderedQty: 20, receivedQty: 20, unit: 'kg', price: 40 },
      { name: 'Carrots', sku: 'CAR04', orderedQty: 75, receivedQty: 74, unit: 'kg', price: 35 }
    ]
  },
  {
    id: 2,
    store: 'Indiranagar Store',
    poNumber: 'PO002',
    grnNumber: 'GRN008',
    supplier: 'Dairy Valley Suppliers',
    items: ['Pure Milk 1L', 'Salted Butter 500g', 'Cheddar Cheese'],
    itemsCount: 3,
    totalAmount: 5200,
    status: 'shipped',
    createdDate: '2026-02-07',
    expectedDelivery: '2026-02-11',
    itemsList: [
      { name: 'Pure Milk 1L', sku: 'MLK01', orderedQty: 40, receivedQty: 38, unit: 'L', price: 60 },
      { name: 'Salted Butter 500g', sku: 'BUT02', orderedQty: 30, receivedQty: 30, unit: 'pcs', price: 260 },
      { name: 'Cheddar Cheese', sku: 'CHS03', orderedQty: 30, receivedQty: 30, unit: 'pcs', price: 200 }
    ]
  },
  {
    id: 3,
    store: 'Whitefield Store',
    poNumber: 'PO003',
    grnNumber: 'GRN008',
    supplier: 'Golden Grains Co',
    items: ['Sharbati Atta 5kg', 'Basmati Rice 10kg'],
    itemsCount: 2,
    totalAmount: 8900,
    status: 'confirmed',
    createdDate: '2026-02-06',
    expectedDelivery: '2026-02-10',
    itemsList: [
      { name: 'Sharbati Atta 5kg', sku: 'ATT01', orderedQty: 100, receivedQty: 100, unit: 'bags', price: 265 },
      { name: 'Basmati Rice 10kg', sku: 'RIC02', orderedQty: 100, receivedQty: 100, unit: 'bags', price: 625 }
    ]
  },
  {
    id: 4,
    store: 'JP Nagar Store',
    poNumber: 'PO004',
    grnNumber: 'GRN008',
    supplier: 'Fruit Paradise',
    items: ['Shimla Apples', 'Nagpur Oranges'],
    itemsCount: 2,
    totalAmount: 7200,
    status: 'delivered',
    createdDate: '2026-02-05',
    expectedDelivery: '2026-02-09',
    itemsList: [
      { name: 'Shimla Apples', sku: 'APP01', orderedQty: 90, receivedQty: 88, unit: 'kg', price: 120 },
      { name: 'Nagpur Oranges', sku: 'ORG02', orderedQty: 90, receivedQty: 87, unit: 'kg', price: 60 }
    ]
  },
  {
    id: 5,
    store: 'HSR Layout Store',
    poNumber: 'PO005',
    grnNumber: 'GRN008',
    supplier: 'Fresh Farms Pvt Ltd',
    items: ['Fresh Spinach', 'Coriander Bunch'],
    itemsCount: 2,
    totalAmount: 3800,
    status: 'draft',
    createdDate: '2026-02-04',
    expectedDelivery: '2026-02-08',
    itemsList: [
      { name: 'Fresh Spinach', sku: 'SPN01', orderedQty: 60, receivedQty: 0, unit: 'kg', price: 25 },
      { name: 'Coriander Bunch', sku: 'COR02', orderedQty: 60, receivedQty: 0, unit: 'bunches', price: 15 }
    ]
  }
];

// =========================================================================================================
// HELPER FUNCTIONS: SUPPLIER MAPPING FOR CENTRAL HUB PURCHASE ORDERS
// =========================================================================================================
const getDefaultSupplierForProduct = (productName = '') => {
  const name = productName.toLowerCase();
  if (name.includes('amul') || name.includes('paneer') || name.includes('milk') || name.includes('ghee') || name.includes('butter') || name.includes('cheese')) {
    if (name.includes('mother dairy')) return 'Mother Dairy Fruit & Vegetable';
    return 'Amul Dairy India';
  }
  if (name.includes('atta') || name.includes('aashirvaad') || name.includes('sunfeast')) {
    return 'ITC Foods Limited';
  }
  if (name.includes('tata') || name.includes('salt') || name.includes('dal') || name.includes('sampann') || name.includes('tea')) {
    return 'Tata Consumer Products';
  }
  if (name.includes('parle') || name.includes('biscuit') || name.includes('krackjack')) {
    return 'Parle Products Pvt Ltd';
  }
  if (name.includes('maggi') || name.includes('nescafe') || name.includes('kitkat') || name.includes('noodles')) {
    return 'Nestlé India Limited';
  }
  if (name.includes('oil') || name.includes('fortune') || name.includes('daawat') || name.includes('rice') || name.includes('basmati')) {
    return 'Adani Wilmar Limited';
  }
  if (name.includes('tomato') || name.includes('potato') || name.includes('onion') || name.includes('capsicum') || name.includes('apple') || name.includes('vegetable') || name.includes('fruit')) {
    return 'Green Valley Fresh Produce';
  }
  if (name.includes('britannia') || name.includes('good day')) {
    return 'Britannia Industries Ltd';
  }
  if (name.includes('dettol') || name.includes('lizol') || name.includes('harpic')) {
    return 'Reckitt Benckiser India';
  }
  if (name.includes('surf') || name.includes('vim') || name.includes('kissan') || name.includes('dove') || name.includes('rin')) {
    return 'Hindustan Unilever Limited';
  }
  if (name.includes('cadbury') || name.includes('bournvita') || name.includes('silk') || name.includes('oreo')) {
    return 'Mondelez India Foods';
  }
  if (name.includes('haldiram') || name.includes('bhujia') || name.includes('lay')) {
    return 'Haldiram Snacks Pvt Ltd';
  }
  if (name.includes('colgate')) {
    return 'Colgate-Palmolive India';
  }
  if (name.includes('catch') || name.includes('dhaniya') || name.includes('mirch') || name.includes('spice')) {
    return 'DS Group (Catch Spices)';
  }
  if (name.includes('saffola')) {
    return 'Marico Limited';
  }
  if (name.includes('tropicana')) {
    return 'PepsiCo India Holdings';
  }
  if (name.includes('ariel')) {
    return 'Procter & Gamble India';
  }
  return 'Reliance Retail & FMCG Suppliers';
};

const getDefaultCategoryForSupplier = (supplierName = '') => {
  const name = supplierName.toLowerCase();
  if (name.includes('amul') || name.includes('dairy') || name.includes('mother')) return 'Dairy & Milk Products';
  if (name.includes('itc') || name.includes('tata')) return 'Staples, Grains & Pulses';
  if (name.includes('parle') || name.includes('britannia')) return 'Bakery & Confectionery';
  if (name.includes('nestle') || name.includes('mondelez') || name.includes('haldiram') || name.includes('pepsico')) return 'Packaged Foods & Beverages';
  if (name.includes('adani') || name.includes('marico')) return 'Edible Oils & Commodities';
  if (name.includes('green valley') || name.includes('produce')) return 'Fresh Farm Produce';
  if (name.includes('reckitt') || name.includes('unilever') || name.includes('procter') || name.includes('colgate')) return 'Home & Personal Care';
  if (name.includes('catch') || name.includes('ds group')) return 'Spices & Condiments';
  return 'FMCG & Groceries';
};

const getDefaultContactForSupplier = (supplierName = '') => {
  const name = supplierName.toLowerCase();
  if (name.includes('amul')) return { phone: '+91 98765 00010', email: 'orders@amuldairy.com', city: 'Anand' };
  if (name.includes('itc')) return { phone: '+91 98765 00011', email: 'sales@itcportal.com', city: 'Kolkata' };
  if (name.includes('tata')) return { phone: '+91 98765 00012', email: 'b2b@tataconsumer.com', city: 'Mumbai' };
  if (name.includes('parle')) return { phone: '+91 98765 00013', email: 'supply@parle.biz', city: 'Mumbai' };
  if (name.includes('nestle')) return { phone: '+91 98765 00014', email: 'institutional@nestle.in', city: 'Gurugram' };
  if (name.includes('adani')) return { phone: '+91 98765 00015', email: 'orders@adaniwilmar.in', city: 'Ahmedabad' };
  if (name.includes('green valley')) return { phone: '+91 98765 00016', email: 'fresh@greenvalleyfarms.in', city: 'Nashik' };
  if (name.includes('britannia')) return { phone: '+91 98765 00017', email: 'sales@britannia.co.in', city: 'Bengaluru' };
  if (name.includes('reckitt')) return { phone: '+91 98765 00018', email: 'b2b@reckitt.com', city: 'Gurugram' };
  if (name.includes('unilever')) return { phone: '+91 98765 00019', email: 'supply@hul.com', city: 'Mumbai' };
  if (name.includes('haldiram')) return { phone: '+91 98765 00020', email: 'orders@haldirams.com', city: 'Noida' };
  if (name.includes('mother dairy')) return { phone: '+91 98765 00021', email: 'care@motherdairy.com', city: 'Delhi' };
  return { phone: '+91 98765 00099', email: 'supply@adinsi-vendors.in', city: 'Bengaluru' };
};

const getSuppliersForHub = (hub) => {
  if (!hub || !Array.isArray(hub.products)) return [];
  const map = new Map();
  const supplierStatuses = hub.supplierStatuses || {};

  hub.products.forEach((p) => {
    const suppName = p.supplier_name || getDefaultSupplierForProduct(p.product);
    if (!map.has(suppName)) {
      const contactInfo = getDefaultContactForSupplier(suppName);
      const defaultStatus = hub.status === 'Stock Ordered' ? 'Stock Ordered' : 'Pending';
      const currentStatus = supplierStatuses[suppName] || p.supplier_order_status || defaultStatus;

      map.set(suppName, {
        id: `SUP-${suppName.replace(/[^a-zA-Z0-9]/g, '-').toUpperCase()}`,
        supplier_name: suppName,
        category: p.supplier_category || getDefaultCategoryForSupplier(suppName),
        phone: p.supplier_phone || contactInfo.phone,
        email: p.supplier_email || contactInfo.email,
        city: p.supplier_city || contactInfo.city,
        status: currentStatus,
        products: []
      });
    }
    const supp = map.get(suppName);
    supp.products.push(p);
  });

  return Array.from(map.values());
};

// =========================================================================================================
// 3. COMPONENT: SUPER ADMIN CENTRAL HUB-WISE PURCHASE ORDERS VIEW
// =========================================================================================================
const SuperAdminCentralHubPO = () => {
  const [hubOrders, setHubOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('hub_purchase_orders_data');
      return saved ? JSON.parse(saved) : initialHubPurchaseData;
    } catch {
      return initialHubPurchaseData;
    }
  });

  const [selectedHubForView, setSelectedHubForView] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const hubId = params.get('hub_id');
      const saved = sessionStorage.getItem('superadmin_hub_view');
      const targetId = hubId ? Number(hubId) : (saved ? JSON.parse(saved)?.id : null);
      if (targetId) {
        const found = hubOrders.find(h => h.id === targetId || h.hub_id === targetId);
        if (found) return found;
      }
    } catch {}
    return null;
  });
  const [selectedSupplierForView, setSelectedSupplierForView] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const suppName = params.get('supplier_name');
      const saved = sessionStorage.getItem('superadmin_supplier_view');
      if (suppName) return { supplier_name: suppName };
      if (saved) return JSON.parse(saved);
    } catch {}
    return null;
  });
  const [searchQuery, setSearchQuery] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('search') || sessionStorage.getItem('superadmin_hub_search') || '';
    } catch { return ''; }
  });
  const [statusFilter, setStatusFilter] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('status') || sessionStorage.getItem('superadmin_hub_status') || 'All';
    } catch { return 'All'; }
  });
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get('page'), 10);
      if (!isNaN(p) && p > 0) return p;
      const saved = parseInt(sessionStorage.getItem('superadmin_po_hub_page'), 10);
      if (!isNaN(saved) && saved > 0) return saved;
    } catch {}
    return 1;
  });
  const rowsPerPage = 10;

  // Supplier View State (Level 2: Hub's Suppliers List)
  const [supplierSearch, setSupplierSearch] = useState('');
  const [supplierStatusFilter, setSupplierStatusFilter] = useState('All');
  const [supplierPage, setSupplierPage] = useState(1);

  // Detail View State (Level 3: Products of Selected Supplier)
  const [detailSearch, setDetailSearch] = useState('');
  const [detailStatusFilter, setDetailStatusFilter] = useState('All');
  const [detailPage, setDetailPage] = useState(1);

  const saveHubOrders = (updated) => {
    setHubOrders(updated);
    try {
      localStorage.setItem('hub_purchase_orders_data', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save hub purchase data', e);
    }
  };

  const handleToggleOrderStatus = (hubId) => {
    const updated = hubOrders.map((h) => {
      if (h.id === hubId) {
        const nextStatus = h.status === 'Stock Ordered' ? 'Not Ordered' : 'Stock Ordered';
        return { ...h, status: nextStatus };
      }
      return h;
    });

    saveHubOrders(updated);

    if (selectedHubForView && selectedHubForView.id === hubId) {
      const current = updated.find((h) => h.id === hubId);
      setSelectedHubForView(current);
    }

    const currentHub = hubOrders.find((h) => h.id === hubId);
    const newStatus = currentHub?.status === 'Stock Ordered' ? 'Not Ordered' : 'Stock Ordered';
    toast.success(`"${currentHub?.hub_name}" status updated to ${newStatus}`);
  };

  const handleToggleSupplierOrderStatus = (hubId, supplierName) => {
    const updated = hubOrders.map((h) => {
      if (h.id === hubId) {
        const nextSupplierStatuses = { ...(h.supplierStatuses || {}) };
        const current = nextSupplierStatuses[supplierName] || (h.status === 'Stock Ordered' ? 'Stock Ordered' : 'Pending');
        const next = current === 'Stock Ordered' ? 'Pending' : 'Stock Ordered';
        nextSupplierStatuses[supplierName] = next;

        const supps = getSuppliersForHub({ ...h, supplierStatuses: nextSupplierStatuses });
        const allOrdered = supps.every((s) => s.status === 'Stock Ordered');
        const newHubStatus = allOrdered ? 'Stock Ordered' : 'Not Ordered';

        return {
          ...h,
          status: newHubStatus,
          supplierStatuses: nextSupplierStatuses
        };
      }
      return h;
    });

    saveHubOrders(updated);

    if (selectedHubForView && selectedHubForView.id === hubId) {
      const current = updated.find((h) => h.id === hubId);
      setSelectedHubForView(current);
      if (selectedSupplierForView && selectedSupplierForView.supplier_name === supplierName) {
        const supps = getSuppliersForHub(current);
        const freshSupp = supps.find((s) => s.supplier_name === supplierName);
        if (freshSupp) setSelectedSupplierForView(freshSupp);
      }
    }

    toast.success(`"${supplierName}" status updated`);
  };

  const summaryMetrics = useMemo(() => {
    const totalHubs = hubOrders.length;
    const stockOrdered = hubOrders.filter((h) => h.status === 'Stock Ordered').length;
    const notOrdered = hubOrders.filter((h) => h.status === 'Not Ordered').length;

    let totalProducts = 0;
    (hubOrders || []).forEach((h) => {
      totalProducts += (h?.products || []).length;
    });

    return {
      totalHubs,
      stockOrdered,
      notOrdered,
      totalProducts
    };
  }, [hubOrders]);

  const filteredHubs = useMemo(() => {
    return hubOrders.filter((hub) => {
      if (statusFilter !== 'All') {
        if (statusFilter === 'Pending' && hub.status !== 'Pending' && hub.status !== 'Not Ordered') {
          return false;
        }
        if (statusFilter === 'Stock Ordered' && hub.status !== 'Stock Ordered') {
          return false;
        }
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = hub.hub_name.toLowerCase().includes(query);
        const matchesCode = hub.hub_code.toLowerCase().includes(query);
        const matchesCity = hub.city.toLowerCase().includes(query);
        const matchesManager = hub.manager_name.toLowerCase().includes(query);
        if (!matchesName && !matchesCode && !matchesCity && !matchesManager) {
          return false;
        }
      }
      return true;
    });
  }, [hubOrders, statusFilter, searchQuery]);

  const totalResults = filteredHubs.length;
  const totalPages = Math.max(Math.ceil(totalResults / rowsPerPage), 1);

  // Safe clamping for currentPage
  useEffect(() => {
    if (filteredHubs.length > 0 && totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [filteredHubs.length, totalPages, currentPage]);

  // Synchronize state with URL search params and sessionStorage across refreshes
  useEffect(() => {
    try {
      sessionStorage.setItem('superadmin_po_hub_page', String(currentPage));
      sessionStorage.setItem('superadmin_hub_search', searchQuery || '');
      sessionStorage.setItem('superadmin_hub_status', statusFilter || 'All');

      if (selectedHubForView) {
        sessionStorage.setItem('superadmin_hub_view', JSON.stringify(selectedHubForView));
      } else {
        sessionStorage.removeItem('superadmin_hub_view');
      }

      if (selectedSupplierForView) {
        sessionStorage.setItem('superadmin_supplier_view', JSON.stringify(selectedSupplierForView));
      } else {
        sessionStorage.removeItem('superadmin_supplier_view');
      }

      const url = new URL(window.location.href);
      if (currentPage > 1) {
        url.searchParams.set('page', String(currentPage));
      } else {
        url.searchParams.delete('page');
      }

      if (selectedHubForView?.id) {
        url.searchParams.set('hub_id', String(selectedHubForView.id));
      } else {
        url.searchParams.delete('hub_id');
      }

      if (selectedSupplierForView?.supplier_name) {
        url.searchParams.set('supplier_name', selectedSupplierForView.supplier_name);
      } else {
        url.searchParams.delete('supplier_name');
      }

      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch (e) {
      console.error('Failed to sync PO hub state to URL/storage:', e);
    }
  }, [currentPage, searchQuery, statusFilter, selectedHubForView, selectedSupplierForView]);

  const paginatedHubs = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredHubs.slice(start, start + rowsPerPage);
  }, [filteredHubs, currentPage]);

  const hubColumns = [
    {
      id: 'central_hub',
      header: 'CENTRAL HUB',
      accessor: 'hub_name',
      minWidth: '240px',
      headerClassName: 'text-left pl-5',
      cellClassName: 'text-left pl-5',
      render: (row) => (
        <div className="flex items-center gap-3 py-2">
          <div className="w-10 h-10 rounded-xl bg-green-50 border border-green-200 flex items-center justify-center flex-shrink-0 text-green-700">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-inter font-medium text-sm text-dark leading-5">{row.hub_name}</span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="font-inter font-normal text-xs text-[#7E6F67]">{row.hub_code}</span>
              <span className="w-1 h-1 rounded-full bg-gray-300"></span>
              <span className="font-inter font-normal text-xs text-[#7E6F67]">{row.city}, {row.state}</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'count_of_products',
      header: 'COUNT OF PRODUCTS',
      accessor: 'products',
      minWidth: '160px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => (
        <div className="flex items-center justify-center py-2">
          <span className="font-inter font-medium text-sm text-dark">
            {row.products.length} Products
          </span>
        </div>
      )
    },
    {
      id: 'order_status',
      header: 'STOCK ORDERED / NOT ORDERED',
      accessor: 'status',
      minWidth: '220px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => {
        const isOrdered = row.status === 'Stock Ordered';

        return (
          <div className="flex items-center justify-center py-2">
            <button
              type="button"
              onClick={() => handleToggleOrderStatus(row.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition-all cursor-pointer ${
                isOrdered
                  ? 'bg-[#DCFCE7] text-[#008236] border-[#BBF7D0] hover:bg-[#bbf7d0]'
                  : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A] hover:bg-[#fde68a]'
              }`}
              title="Click to toggle status"
            >
              {isOrdered ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Stock Ordered</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Pending</span>
                </>
              )}
            </button>
          </div>
        );
      }
    },
    {
      id: 'action',
      header: 'ACTION',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      minWidth: '120px',
      render: (row) => (
        <div className="flex items-center justify-center py-2">
          <button
            type="button"
            onClick={() => {
              setSelectedHubForView(row);
              setSelectedSupplierForView(null);
              setSupplierSearch('');
              setSupplierStatusFilter('All');
              setSupplierPage(1);
            }}
            className="text-dark px-3 py-1.5 flex items-center gap-1.5 rounded-lg border border-bordrColor hover:bg-gray-100 transition-colors cursor-pointer bg-white"
            title="View suppliers table"
          >
            <Eye className="w-4 h-4 text-dark" />
            <span className="font-inter font-medium text-sm">View</span>
          </button>
        </div>
      )
    }
  ];

  const calculateProgress = (current, max) => {
    if (!max || max === 0) return 0;
    return Math.min(Math.round((current / max) * 100), 100);
  };

  const getProgressColor = (status, current) => {
    if (status === 'Critical' || current <= 0) return 'bg-red-500';
    if (status === 'Low Stock') return 'bg-yellow-500';
    if (status === 'Overstock') return 'bg-purple-500';
    return 'bg-green-500';
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Critical':
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#DC28281A] text-[#DC2828] border border-[#DC282833]">
            Critical
          </span>
        );
      case 'Low Stock':
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#FFEDD5] text-[#C2410C] border border-[#FED7AA]">
            Low Stock
          </span>
        );
      case 'Overstock':
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#B84F0A1A] text-[#B84F0A] border border-[#B84F0A33]">
            Overstock
          </span>
        );
      case 'Optimal':
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#DCFCE7] text-[#15803D] border border-[#DCFCE7]">
            Optimal
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
            {status}
          </span>
        );
    }
  };

  const detailColumns = [
    {
      id: 'product',
      header: 'PRODUCT',
      accessor: 'product',
      minWidth: '220px',
      headerClassName: 'text-left pl-5',
      cellClassName: 'text-left pl-5',
      render: (row) => (
        <div className="flex flex-col py-1">
          <span className="font-inter font-medium text-sm text-dark leading-5">{row.product}</span>
          <span className="font-inter font-normal text-xs text-[#7E6F67] leading-4 mt-0.5">{row.sku}</span>
        </div>
      )
    },
    {
      id: 'stock_level',
      header: 'STOCK LEVEL',
      accessor: 'stockLevel',
      minWidth: '150px',
      headerClassName: 'text-left',
      cellClassName: 'text-left',
      render: (row) => {
        const progress = calculateProgress(row.stockLevel, row.maxStock);
        const progressColor = getProgressColor(row.status, row.stockLevel);

        return (
          <div className="flex flex-col gap-1 py-1">
            <span className="font-inter font-medium text-sm text-dark">
              {row.stockLevel} {row.stockUnit}
            </span>
            <div className="w-24 bg-gray-200 rounded-full h-1.5">
              <div
                className={`${progressColor} h-1.5 rounded-full transition-all duration-300`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        );
      }
    },
    {
      id: 'min_max',
      header: 'MIN / MAX',
      accessor: 'minMax',
      minWidth: '140px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => (
        <span className="font-inter font-normal text-sm text-dark">{row.minMax}</span>
      )
    },
    {
      id: 'reorder_qty',
      header: 'REORDER QTY',
      accessor: 'reorderQty',
      minWidth: '130px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => (
        <span className="font-inter font-normal text-sm text-dark">{row.reorderQty}</span>
      )
    },
    {
      id: 'days_of_stock',
      header: 'DAYS OF STOCK',
      accessor: 'daysOfStock',
      minWidth: '130px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => (
        <span className="font-inter font-medium text-sm text-dark">{row.daysOfStock}</span>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      minWidth: '120px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => getStatusBadge(row.status)
    }
  ];

  // -------------------------------------------------------------------------------------------------
  // LEVEL 2: SUPPLIERS FOR THE SELECTED CENTRAL HUB
  // -------------------------------------------------------------------------------------------------
  const hubSuppliers = useMemo(() => {
    if (!selectedHubForView) return [];
    return getSuppliersForHub(selectedHubForView);
  }, [selectedHubForView]);

  const filteredHubSuppliers = useMemo(() => {
    return hubSuppliers.filter((s) => {
      if (supplierStatusFilter !== 'All') {
        if (supplierStatusFilter === 'Stock Ordered' && s.status !== 'Stock Ordered') return false;
        if (supplierStatusFilter === 'Pending' && s.status === 'Stock Ordered') return false;
      }
      if (supplierSearch.trim()) {
        const q = supplierSearch.toLowerCase();
        const matchName = s.supplier_name.toLowerCase().includes(q);
        const matchCat = s.category.toLowerCase().includes(q);
        const matchCity = s.city.toLowerCase().includes(q);
        const matchPhone = s.phone.includes(q);
        if (!matchName && !matchCat && !matchCity && !matchPhone) return false;
      }
      return true;
    });
  }, [hubSuppliers, supplierStatusFilter, supplierSearch]);

  const totalSupplierResults = filteredHubSuppliers.length;
  const totalSupplierPages = Math.max(Math.ceil(totalSupplierResults / rowsPerPage), 1);
  const paginatedHubSuppliers = useMemo(() => {
    const start = (supplierPage - 1) * rowsPerPage;
    return filteredHubSuppliers.slice(start, start + rowsPerPage);
  }, [filteredHubSuppliers, supplierPage]);

  // Columns for Level 2 (Suppliers Table)
  const supplierColumns = [
    {
      id: 'supplier',
      header: 'SUPPLIER',
      accessor: 'supplier_name',
      minWidth: '220px',
      headerClassName: 'text-left pl-5',
      cellClassName: 'text-left pl-5',
      render: (row) => (
        <div className="flex items-center gap-3 py-2">
          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center flex-shrink-0 text-blue-700 font-semibold text-xs">
            {row.supplier_name?.substring(0, 2).toUpperCase() || 'SP'}
          </div>
          <div className="flex flex-col">
            <span className="font-inter font-medium text-sm text-dark leading-5">{row.supplier_name}</span>
            <span className="font-inter font-normal text-xs text-[#7E6F67] mt-0.5">{row.category}</span>
          </div>
        </div>
      )
    },
    {
      id: 'contact',
      header: 'CONTACT',
      accessor: 'phone',
      minWidth: '180px',
      headerClassName: 'text-left',
      cellClassName: 'text-left',
      render: (row) => (
        <div className="flex flex-col py-2">
          <div className="flex items-center gap-1.5">
            <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="flex-shrink-0" />
            <span className="font-inter text-sm text-[#434241]">{row.phone}</span>
          </div>
          <span className="font-inter text-xs text-[#7E6F67] mt-0.5">{row.email}</span>
        </div>
      )
    },
    {
      id: 'location',
      header: 'LOCATION',
      accessor: 'city',
      minWidth: '130px',
      headerClassName: 'text-left',
      cellClassName: 'text-left',
      render: (row) => (
        <div className="flex items-center gap-1.5 py-2">
          <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="flex-shrink-0" />
          <span className="font-inter text-sm text-[#434241]">{row.city || 'N/A'}</span>
        </div>
      )
    },
    {
      id: 'products_count',
      header: 'PRODUCTS TO RESTOCK',
      accessor: 'products',
      minWidth: '180px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => (
        <div className="flex items-center justify-center py-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-dark border border-gray-200">
            {row.products.length} {row.products.length === 1 ? 'Product' : 'Products'}
          </span>
        </div>
      )
    },
    {
      id: 'stock_health',
      header: 'STOCK HEALTH',
      accessor: 'products',
      minWidth: '180px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => {
        const critical = row.products.filter((p) => p.status === 'Critical').length;
        const low = row.products.filter((p) => p.status === 'Low Stock').length;
        const other = row.products.length - critical - low;

        return (
          <div className="flex items-center justify-center gap-1.5 py-2 flex-wrap">
            {critical > 0 && (
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-[#DC28281A] text-[#DC2828] border border-[#DC282833]">
                {critical} Critical
              </span>
            )}
            {low > 0 && (
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-[#FFEDD5] text-[#C2410C] border border-[#FED7AA]">
                {low} Low
              </span>
            )}
            {other > 0 && (
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-[#DCFCE7] text-[#15803D] border border-[#DCFCE7]">
                {other} Safe
              </span>
            )}
          </div>
        );
      }
    },
    {
      id: 'order_status',
      header: 'ORDER STATUS',
      accessor: 'status',
      minWidth: '180px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => {
        const isOrdered = row.status === 'Stock Ordered';
        return (
          <div className="flex items-center justify-center py-2">
            <button
              type="button"
              onClick={() => handleToggleSupplierOrderStatus(selectedHubForView.id, row.supplier_name)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition-all cursor-pointer ${
                isOrdered
                  ? 'bg-[#DCFCE7] text-[#008236] border-[#BBF7D0] hover:bg-[#bbf7d0]'
                  : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A] hover:bg-[#fde68a]'
              }`}
              title="Click to toggle supplier order status"
            >
              {isOrdered ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Stock Ordered</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Pending</span>
                </>
              )}
            </button>
          </div>
        );
      }
    },
    {
      id: 'action',
      header: 'ACTION',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      minWidth: '140px',
      render: (row) => (
        <div className="flex items-center justify-center py-2">
          <button
            type="button"
            onClick={() => {
              setSelectedSupplierForView(row);
              setDetailSearch('');
              setDetailStatusFilter('All');
              setDetailPage(1);
            }}
            className="text-dark px-3 py-1.5 flex items-center gap-1.5 rounded-lg border border-bordrColor hover:bg-gray-100 transition-colors cursor-pointer bg-white"
            title="View products under this supplier"
          >
            <Eye className="w-4 h-4 text-dark" />
            <span className="font-inter font-medium text-sm">View Products</span>
          </button>
        </div>
      )
    }
  ];

  // -------------------------------------------------------------------------------------------------
  // LEVEL 3: PRODUCTS FOR THE SELECTED SUPPLIER UNDER THIS CENTRAL HUB
  // -------------------------------------------------------------------------------------------------
  const filteredDetailProducts = useMemo(() => {
    if (!selectedSupplierForView) return [];

    return selectedSupplierForView.products.filter((p) => {
      if (detailStatusFilter !== 'All' && p.status !== detailStatusFilter) {
        return false;
      }
      if (detailSearch.trim()) {
        const q = detailSearch.toLowerCase();
        const matchName = p.product.toLowerCase().includes(q);
        const matchSku = p.sku.toLowerCase().includes(q);
        if (!matchName && !matchSku) {
          return false;
        }
      }
      return true;
    });
  }, [selectedSupplierForView, detailSearch, detailStatusFilter]);

  const totalDetailResults = filteredDetailProducts.length;
  const totalDetailPages = Math.max(Math.ceil(totalDetailResults / rowsPerPage), 1);
  const paginatedDetailProducts = useMemo(() => {
    const start = (detailPage - 1) * rowsPerPage;
    return filteredDetailProducts.slice(start, start + rowsPerPage);
  }, [filteredDetailProducts, detailPage]);

  // =================================================================================================
  // LEVEL 3 VIEW: PRODUCTS UNDER A SPECIFIC SUPPLIER
  // =================================================================================================
  if (selectedHubForView && selectedSupplierForView) {
    const isSupplierOrdered = selectedSupplierForView.status === 'Stock Ordered';

    return (
      <div className="flex flex-col w-full h-full px-5 py-3 pb-30 overflow-y-auto hide-scrollbar bg-gray-50">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-inter text-gray-500 mb-2">
          <button
            type="button"
            onClick={() => {
              setSelectedHubForView(null);
              setSelectedSupplierForView(null);
            }}
            className="hover:text-dark hover:underline cursor-pointer"
          >
            Central Hubs
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <button
            type="button"
            onClick={() => setSelectedSupplierForView(null)}
            className="hover:text-dark hover:underline cursor-pointer"
          >
            {selectedHubForView.hub_name} (Suppliers)
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-green font-semibold">{selectedSupplierForView.supplier_name}</span>
        </div>

        {/* Header with Back button and Supplier Info */}
        <div className="inline-flex w-full mb-3 flex-row justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSelectedSupplierForView(null)}
              className="bg-white flex border w-10 h-10 justify-center items-center border-bordrColor rounded-[10px] cursor-pointer hover:bg-gray-50 transition-colors duration-200"
              title="Back to Suppliers"
            >
              <BackArrowIcon />
            </button>
            <div>
              <Title
                title={selectedSupplierForView.supplier_name}
                des={`${selectedSupplierForView.category} • Supplying to ${selectedHubForView.hub_name} (${selectedHubForView.hub_code})`}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleToggleSupplierOrderStatus(selectedHubForView.id, selectedSupplierForView.supplier_name)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer shadow-xs inline-flex items-center gap-1.5 ${
                isSupplierOrdered
                  ? 'bg-[#DCFCE7] text-[#008236] border-[#BBF7D0] hover:bg-[#bbf7d0]'
                  : 'bg-green-600 text-white border-green-600 hover:bg-green-700'
              }`}
            >
              {isSupplierOrdered ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Stock Ordered</span>
                </>
              ) : (
                <span>Mark as Stock Ordered</span>
              )}
            </button>
          </div>
        </div>

        {/* Search & Filter Bar for products */}
        <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4 mb-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white">
              <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
              <input
                type="text"
                placeholder="Search by product name, SKU..."
                className="w-full outline-none bg-transparent text-sm font-inter text-dark placeholder:text-[#99A1AF]"
                value={detailSearch}
                onChange={(e) => {
                  setDetailSearch(e.target.value);
                  setDetailPage(1);
                }}
              />
              {detailSearch && (
                <button
                  type="button"
                  onClick={() => setDetailSearch('')}
                  className="text-gray-400 hover:text-gray-600 text-xs cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Status pills inside table filter */}
            <div className="flex items-center gap-2">
              {['All', 'Critical', 'Low Stock', 'Overstock', 'Optimal'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setDetailStatusFilter(st);
                    setDetailPage(1);
                  }}
                  className={`px-3 py-1.5 text-xs rounded-xl font-medium transition cursor-pointer border ${
                    detailStatusFilter === st
                      ? 'bg-dark text-white border-dark font-semibold'
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Table (Supplier's Products) */}
        <div className="bg-white rounded-2xl border border-[#E9E9E9]">
          <DataTable
            data={paginatedDetailProducts}
            columns={detailColumns}
            showPagination={true}
            currentPage={detailPage}
            totalPages={totalDetailPages}
            totalResults={totalDetailResults}
            onPageChange={setDetailPage}
            emptyMessage="No products found for this supplier matching criteria"
            rowsPerPage={rowsPerPage}
          />
        </div>
      </div>
    );
  }

  // =================================================================================================
  // LEVEL 2 VIEW: SUPPLIERS TABLE FOR THE SELECTED CENTRAL HUB
  // =================================================================================================
  if (selectedHubForView) {
    const isOrdered = selectedHubForView.status === 'Stock Ordered';
    const hubSupplierCount = hubSuppliers.length;
    const criticalCount = selectedHubForView.products.filter((p) => p.status === 'Critical').length;
    const pendingSupplierCount = hubSuppliers.filter((s) => s.status !== 'Stock Ordered').length;

    return (
      <div className="flex flex-col w-full h-full px-5 py-3 pb-30 overflow-y-auto hide-scrollbar bg-gray-50">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-inter text-gray-500 mb-2">
          <button
            type="button"
            onClick={() => setSelectedHubForView(null)}
            className="hover:text-dark hover:underline cursor-pointer"
          >
            Central Hubs
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-green font-semibold">{selectedHubForView.hub_name}</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-dark font-medium">Suppliers List</span>
        </div>

        {/* Header with Back button and Hub Info */}
        <div className="inline-flex w-full mb-3 flex-row justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSelectedHubForView(null)}
              className="bg-white flex border w-10 h-10 justify-center items-center border-bordrColor rounded-[10px] cursor-pointer hover:bg-gray-50 transition-colors duration-200"
              title="Back to Central Hubs"
            >
              <BackArrowIcon />
            </button>
            <div>
              <Title
                title={selectedHubForView.hub_name}
                des={`${selectedHubForView.hub_code} • ${selectedHubForView.city}, ${selectedHubForView.state} • Supplier-wise Purchase Orders`}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!isOrdered ? (
              <button
                type="button"
                onClick={() => handleToggleOrderStatus(selectedHubForView.id)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-green-600 text-white border border-green-600 hover:bg-green-700 transition-all cursor-pointer shadow-xs"
              >
                Mark Hub as Stock Ordered
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#DCFCE7] text-[#008236] border border-[#BBF7D0] inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Hub Stock Ordered
                </span>
                <button
                  type="button"
                  onClick={() => handleToggleOrderStatus(selectedHubForView.id)}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium text-gray-500 hover:text-gray-700 border border-gray-200 hover:bg-gray-50 transition-all cursor-pointer"
                  title="Reset order status"
                >
                  Reset
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Summary KPI Cards for this Central Hub */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div className="flex flex-col bg-white border border-[#E9E9E9] rounded-2xl justify-center items-center py-4 px-6">
            <p className="font-inter font-bold text-2xl leading-8 text-dark">
              {hubSupplierCount}
            </p>
            <p className="font-inter font-normal text-sm text-[#7E6F67] text-center mt-1">
              Total Suppliers
            </p>
          </div>

          <div className="flex flex-col bg-white border border-[#E9E9E9] rounded-2xl justify-center items-center py-4 px-6">
            <p className="font-inter font-bold text-2xl leading-8 text-[#008236]">
              {selectedHubForView.products.length}
            </p>
            <p className="font-inter font-normal text-sm text-[#7E6F67] text-center mt-1">
              Products to Restock
            </p>
          </div>

          <div className="flex flex-col bg-white border border-[#E9E9E9] rounded-2xl justify-center items-center py-4 px-6">
            <p className="font-inter font-bold text-2xl leading-8 text-[#DC2828]">
              {criticalCount}
            </p>
            <p className="font-inter font-normal text-sm text-[#7E6F67] text-center mt-1">
              Critical Items
            </p>
          </div>

          <div className="flex flex-col bg-white border border-[#E9E9E9] rounded-2xl justify-center items-center py-4 px-6">
            <p className="font-inter font-bold text-2xl leading-8 text-[#D97706]">
              {pendingSupplierCount}
            </p>
            <p className="font-inter font-normal text-sm text-[#7E6F67] text-center mt-1">
              Pending Supplier Orders
            </p>
          </div>
        </div>

        {/* Search & Filter Bar for suppliers */}
        <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4 mb-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white">
              <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
              <input
                type="text"
                placeholder="Search supplier by name, category, contact, city..."
                className="w-full outline-none bg-transparent text-sm font-inter text-dark placeholder:text-[#99A1AF]"
                value={supplierSearch}
                onChange={(e) => {
                  setSupplierSearch(e.target.value);
                  setSupplierPage(1);
                }}
              />
              {supplierSearch && (
                <button
                  type="button"
                  onClick={() => setSupplierSearch('')}
                  className="text-gray-400 hover:text-gray-600 text-xs cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Status pills inside table filter */}
            <div className="flex items-center gap-2">
              {[
                { value: 'All', label: 'All Suppliers' },
                { value: 'Pending', label: 'Pending Orders' },
                { value: 'Stock Ordered', label: 'Stock Ordered' }
              ].map((st) => (
                <button
                  key={st.value}
                  type="button"
                  onClick={() => {
                    setSupplierStatusFilter(st.value);
                    setSupplierPage(1);
                  }}
                  className={`px-3 py-1.5 text-xs rounded-xl font-medium transition cursor-pointer border ${
                    supplierStatusFilter === st.value
                      ? 'bg-dark text-white border-dark font-semibold'
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Suppliers Table for this Central Hub */}
        <div className="bg-white rounded-2xl border border-[#E9E9E9]">
          <DataTable
            data={paginatedHubSuppliers}
            columns={supplierColumns}
            showPagination={true}
            currentPage={supplierPage}
            totalPages={totalSupplierPages}
            totalResults={totalSupplierResults}
            onPageChange={setSupplierPage}
            emptyMessage="No suppliers found matching criteria for this central hub"
            rowsPerPage={rowsPerPage}
          />
        </div>
      </div>
    );
  }

  // Main Central Hubs List
  return (
    <div className="flex flex-col w-full h-full px-5 py-3 pb-30 overflow-y-auto hide-scrollbar bg-gray-50">
      {/* Header */}
      <div className="inline-flex w-full mb-3 flex-row justify-between items-center h-16">
        <div>
          <Title
            title="Purchase Orders"
            des="Central Hub-wise restocking requirements, ordered status, and low stock monitoring"
          />
        </div>
      </div>

      {/* Summary KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <div className="flex flex-col bg-white border border-[#E9E9E9] rounded-2xl justify-center items-center py-4 px-6">
          <p className="font-inter font-bold text-2xl leading-8 text-dark">
            {summaryMetrics.totalHubs}
          </p>
          <p className="font-inter font-normal text-sm text-[#7E6F67] text-center mt-1">
            Total Central Hubs
          </p>
        </div>

        <div className="flex flex-col bg-white border border-[#E9E9E9] rounded-2xl justify-center items-center py-4 px-6">
          <p className="font-inter font-bold text-2xl leading-8 text-[#00A63E]">
            {summaryMetrics.stockOrdered}
          </p>
          <p className="font-inter font-normal text-sm text-[#7E6F67] text-center mt-1">
            Stock Ordered
          </p>
        </div>

        <div className="flex flex-col bg-white border border-[#E9E9E9] rounded-2xl justify-center items-center py-4 px-6">
          <p className="font-inter font-bold text-2xl leading-8 text-[#D97706]">
            {summaryMetrics.notOrdered}
          </p>
          <p className="font-inter font-normal text-sm text-[#7E6F67] text-center mt-1">
            Pending Orders
          </p>
        </div>

        <div className="flex flex-col bg-white border border-[#E9E9E9] rounded-2xl justify-center items-center py-4 px-6">
          <p className="font-inter font-bold text-2xl leading-8 text-dark">
            {summaryMetrics.totalProducts}
          </p>
          <p className="font-inter font-normal text-sm text-[#7E6F67] text-center mt-1">
            Products Needing Restock
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4 mb-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white">
            <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
            <input
              type="text"
              placeholder="Search by central hub name, code, manager, city..."
              className="w-full outline-none bg-transparent text-sm font-inter text-dark placeholder:text-[#99A1AF]"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-gray-400 hover:text-gray-600 text-xs cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Status Filter Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowStatusDropdown(!showStatusDropdown)}
              className="h-10 px-4 flex items-center justify-between gap-2 border rounded-xl border-gray-200 bg-white text-sm font-inter text-dark cursor-pointer min-w-[170px]"
            >
              <span>{statusFilter === 'All' ? 'All Status' : statusFilter}</span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>

            {showStatusDropdown && (
              <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1">
                {[
                  { value: 'All', label: 'All Status' },
                  { value: 'Stock Ordered', label: 'Stock Ordered' },
                  { value: 'Pending', label: 'Pending' }
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => {
                      setStatusFilter(item.value);
                      setCurrentPage(1);
                      setShowStatusDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer flex items-center justify-between ${
                      statusFilter === item.value ? 'text-green font-medium bg-green/5' : 'text-dark'
                    }`}
                  >
                    <span>{item.label}</span>
                    {statusFilter === item.value && <Check className="w-3.5 h-3.5 text-green" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Central Hub-wise Table */}
      <div className="bg-white rounded-2xl border border-[#E9E9E9]">
        <DataTable
          data={paginatedHubs}
          columns={hubColumns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={setCurrentPage}
          emptyMessage="No central hubs found matching criteria"
          rowsPerPage={rowsPerPage}
        />
      </div>
    </div>
  );
};

// =========================================================================================================
const StandardPurchaseOrders = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const rawRole = String(user?.user_type || user?.role || '').toUpperCase();
  const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(rawRole) && !rawRole.includes('INVENTORY');
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get('page'), 10);
      if (!isNaN(p) && p > 0) return p;
      const saved = parseInt(sessionStorage.getItem('superadmin_standard_po_page'), 10);
      if (!isNaN(saved) && saved > 0) return saved;
    } catch {}
    return 1;
  });
  const [loading, setLoading] = useState(false);
  const [ordersData, setOrdersData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('search') || sessionStorage.getItem('superadmin_standard_po_search') || '';
    } catch { return ''; }
  });
  const [activeFilter, setActiveFilter] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const f = params.get('filter') || sessionStorage.getItem('superadmin_standard_po_filter');
      if (f && f !== 'all') {
        return { value: f, label: f.charAt(0).toUpperCase() + f.slice(1) };
      }
    } catch {}
    return { value: 'all', label: 'All Status' };
  });
  const [isManualPOOpen, setIsManualPOOpen] = useState(false);

  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'draft', label: 'Draft' }
  ];

  useEffect(() => {
    fetchOrders();
  }, [currentPage, searchQuery, activeFilter]);

  // Safe clamping for currentPage
  useEffect(() => {
    if (totalResults > 0 && totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalResults, totalPages, currentPage]);

  // Synchronize state with URL search params and sessionStorage across refreshes
  useEffect(() => {
    try {
      sessionStorage.setItem('superadmin_standard_po_page', String(currentPage));
      sessionStorage.setItem('superadmin_standard_po_search', searchQuery || '');
      sessionStorage.setItem('superadmin_standard_po_filter', activeFilter?.value || 'all');

      const url = new URL(window.location.href);
      if (currentPage > 1) {
        url.searchParams.set('page', String(currentPage));
      } else {
        url.searchParams.delete('page');
      }

      if (searchQuery && searchQuery.trim()) {
        url.searchParams.set('search', searchQuery.trim());
      } else {
        url.searchParams.delete('search');
      }

      if (activeFilter?.value && activeFilter.value !== 'all') {
        url.searchParams.set('filter', activeFilter.value);
      } else {
        url.searchParams.delete('filter');
      }

      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch (e) {
      console.error('Failed to sync PO state to URL/storage:', e);
    }
  }, [currentPage, searchQuery, activeFilter]);

  const handleCreatePO = (newPO) => {
    setOrdersData((prev) => [newPO, ...prev]);
    setTotalResults((prev) => prev + 1);
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      setTimeout(() => {
        let filteredData = [...standardDummyPOData];

        try {
          const generated = JSON.parse(localStorage.getItem('generated_purchase_orders') || '[]');
          if (Array.isArray(generated) && generated.length > 0) {
            filteredData = [...generated, ...filteredData];
          }
        } catch (e) {
          console.error(e);
        }

        if (activeFilter.value !== 'all') {
          filteredData = filteredData.filter((po) => po.status === activeFilter.value);
        }

        if (searchQuery) {
          filteredData = filteredData.filter(
            (po) =>
              String(po?.poNumber || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
              String(po?.supplier || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
              String(po?.store || '').toLowerCase().includes(searchQuery.toLowerCase())
          );
        }

        const startIndex = (currentPage - 1) * 10;
        const paginatedData = filteredData.slice(startIndex, startIndex + 10);

        setOrdersData(paginatedData);
        setTotalResults(filteredData.length);
        setTotalPages(Math.ceil(filteredData.length / 10) || 1);
        setLoading(false);
      }, 150);
    } catch {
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

  const badge = [
    { title: "Delivered", value: standardDummyPOData.filter((d) => d.status === 'delivered').length, icon: <CheckCircleIcon width={24} height={24} /> },
    { title: "Shipped", value: standardDummyPOData.filter((d) => d.status === 'shipped').length, icon: <TruckIcon width={24} height={24} /> },
    { title: "Confirmed", value: standardDummyPOData.filter((d) => d.status === 'confirmed').length, icon: <DeliveredIcon width={24} height={24} /> },
    { title: "Pending", value: standardDummyPOData.filter((d) => d.status === 'pending').length, icon: <Clock width={24} height={24} /> },
    { title: "Draft", value: standardDummyPOData.filter((d) => d.status === 'draft').length, icon: <FileIcon width={24} height={24} /> },
    { title: "Order Value", value: standardDummyPOData.reduce((acc, d) => acc + (d.totalAmount || 0), 0), icon: <RupeeIcon width={24} height={24} /> }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Status', count: standardDummyPOData.length },
    { value: 'pending', label: 'Pending', count: standardDummyPOData.filter((d) => d.status === 'pending').length },
    { value: 'shipped', label: 'Shipped', count: standardDummyPOData.filter((d) => d.status === 'shipped').length },
    { value: 'confirmed', label: 'Confirmed', count: standardDummyPOData.filter((d) => d.status === 'confirmed').length },
    { value: 'delivered', label: 'Delivered', count: standardDummyPOData.filter((d) => d.status === 'delivered').length },
    { value: 'draft', label: 'Draft', count: standardDummyPOData.filter((d) => d.status === 'draft').length }
  ];

  const getValueColor = (title) => {
    switch (title) {
      case "Delivered":
        return "text-[#00A63E]";
      case "Shipped":
        return "text-[#9810FA]";
      case "Confirmed":
        return "text-[#155DFC]";
      case "Pending":
        return "text-[#F54900]";
      case "Draft":
        return "text-[#5B5B5B]";
      case "Order Value":
        return "text-[#101828]";
      default:
        return 'text-dark';
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-[#DCFCE7] text-[#008236] border border-[#BBF7D0]';
      case 'shipped':
        return 'bg-[#F3E8FF] text-[#8200DB] border border-[#E9D5FF]';
      case 'confirmed':
        return 'bg-[#DBEAFE] text-[#1447E6] border border-[#BFDBFE]';
      case 'pending':
        return 'bg-[#FEF9C3] text-[#854D0E] border border-[#FEF08A]';
      case 'draft':
        return 'bg-[#F3F4F6] text-[#374151] border border-[#E5E7EB]';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const standardColumns = [
    {
      id: 'store',
      header: 'STORE',
      accessor: 'store',
      minWidth: '180px',
      render: (row) => <span className="font-medium text-dark">{row.store}</span>
    },
    {
      id: 'poNumber',
      header: 'PO NUMBER',
      accessor: 'poNumber',
      minWidth: '140px',
      render: (row) => <span className="font-mono text-sm text-dark">{row.poNumber}</span>
    },
    {
      id: 'supplier',
      header: 'SUPPLIER',
      accessor: 'supplier',
      minWidth: '160px',
      render: (row) => <span className="text-dark">{row.supplier}</span>
    },
    {
      id: 'linkedGrn',
      header: 'LINKED GRN',
      accessor: 'grnNumber',
      minWidth: '130px',
      render: (row) => (
        <span className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded-md font-medium">
          {row.grnNumber || 'GRN008'}
        </span>
      )
    },
    {
      id: 'items',
      header: 'ITEMS',
      accessor: 'itemsCount',
      minWidth: '110px',
      render: (row) => <span>{row.itemsCount} items</span>
    },
    {
      id: 'amount',
      header: 'AMOUNT',
      accessor: 'totalAmount',
      minWidth: '120px',
      render: (row) => <span className="font-semibold text-dark">₹{row.totalAmount?.toLocaleString()}</span>
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      minWidth: '130px',
      render: (row) => (
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(row.status)}`}>
          {row.status}
        </span>
      )
    },
    {
      id: 'action',
      header: 'ACTION',
      accessor: 'action',
      minWidth: '110px',
      headerClassName: 'flex justify-center items-center text-center',
      cellClassName: 'flex justify-center items-center text-center',
      render: (row) => (
        <button
          type="button"
          onClick={() => {
            navigate('/dashboard/purchase-order-details', { state: { poData: row } });
          }}
          className="px-3.5 py-1.5 border border-bordrColor rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-1.5 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View</span>
        </button>
      )
    }
  ];

  // Restock Orders columns specifically requested for Central Hub Admin:
  // • Request ID
  // • Date
  // • Items
  // • Amount
  // • Status
  // • View
  const centralHubAdminColumns = [
    {
      id: 'requestId',
      header: 'Request ID',
      accessor: 'poNumber',
      minWidth: '140px',
      render: (row) => (
        <span className="font-mono text-xs font-bold text-[#00A63E] bg-green-50 px-2.5 py-1 rounded-md border border-green-200">
          {row.poNumber || `RO-${row.id}`}
        </span>
      )
    },
    {
      id: 'date',
      header: 'Date',
      accessor: 'createdDate',
      minWidth: '130px',
      render: (row) => (
        <span className="text-sm font-medium text-gray-700">
          {row.createdDate ? new Date(row.createdDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'N/A'}
        </span>
      )
    },
    {
      id: 'items',
      header: 'Items',
      accessor: 'itemsCount',
      minWidth: '120px',
      render: (row) => (
        <span className="text-sm font-semibold text-gray-900">
          {row.itemsCount || row.itemsList?.length || (Array.isArray(row.items) ? row.items.length : 1)} Items
        </span>
      )
    },
    {
      id: 'amount',
      header: 'Amount',
      accessor: 'totalAmount',
      minWidth: '130px',
      render: (row) => (
        <span className="font-bold text-gray-900">
          ₹{row.totalAmount?.toLocaleString()}
        </span>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      minWidth: '130px',
      render: (row) => (
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(row.status)}`}>
          {row.status}
        </span>
      )
    },
    {
      id: 'view',
      header: 'View',
      accessor: 'action',
      minWidth: '110px',
      headerClassName: 'flex justify-center items-center text-center',
      cellClassName: 'flex justify-center items-center text-center',
      render: (row) => (
        <button
          type="button"
          onClick={() => {
            navigate('/dashboard/purchase-order-details', { state: { poData: row } });
          }}
          className="px-3.5 py-1.5 border border-bordrColor rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-1.5 cursor-pointer text-gray-700 shadow-2xs hover:text-gray-900 transition-colors"
        >
          <Eye className="w-3.5 h-3.5 text-gray-500" />
          <span>View</span>
        </button>
      )
    }
  ];

  const columns = isCentralHubAdmin ? centralHubAdminColumns : standardColumns;

  return (
    <div className="w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-50">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <Title
          title={isCentralHubAdmin ? "Restock" : "Purchase Orders"}
          des={isCentralHubAdmin ? "Manage and track central hub restocking orders placed to suppliers" : "Track supplier orders for restocking"}
        />

        {isCentralHubAdmin && (
          <div className="flex items-center gap-2.5">
            <HeaderButton
              icon={<PlusIcon width={16} height={16} stroke={'#fff'} />}
              className={'bg-[#00A63E] hover:bg-green-700 rounded-xl text-white font-semibold cursor-pointer shadow-xs'}
              title={'Restock Request'}
              onClick={() => navigate('/dashboard/manual-purchase-order')}
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {badge.map((item, index) => (
          <Card key={index} className="flex flex-col p-4 bg-white border rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="font-inter text-sm text-[#7E6F67] leading-5">{item.title}</span>
              {item.icon}
            </div>
            <span className={`font-inter font-bold text-2xl leading-8 ${getValueColor(item.title)}`}>
              {item.title === 'Order Value' ? `₹${item.value.toLocaleString()}` : item.value}
            </span>
          </Card>
        ))}
      </div>

      <FilterWithDropDown
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        filters={filterOptions}
        searchPlaceholder="Search by PO number..."
        showSearch={true}
        showFilterCount={true}
      />

      <div className="bg-white rounded-2xl border border-[#E9E9E9]">
        <DataTable
          data={ordersData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={setCurrentPage}
          isLoading={loading}
          emptyMessage={isCentralHubAdmin ? "No restock orders found" : "No purchase orders found"}
          rowsPerPage={10}
        />
      </div>
    </div>
  );
};

// =========================================================================================================
// 5. ROOT COMPONENT: ROLE-AWARE PURCHASE ORDERS
// =========================================================================================================
const PurchaseOrders = () => {
  const { user } = useAuth();
  const rawRole = String(user?.user_type || user?.role || '').toUpperCase();

  const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER'].includes(rawRole) && !rawRole.includes('INVENTORY');

  // Strict check: ONLY Super Admin gets the Central Hub-wise PO view.
  // Central Hub Admin gets the Central Hub Restock Requests view (with navigation to Restock Order Details).
  // All other roles get the standard PO view.
  const isSuperAdminOnly = rawRole === 'SA' || rawRole === 'SUPER_ADMIN';

  if (isSuperAdminOnly) {
    return <SuperAdminCentralHubPO />;
  }

  if (isCentralHubAdmin) {
    return <CentralHubRestockRequests />;
  }

  return <StandardPurchaseOrders />;
};

export default PurchaseOrders;
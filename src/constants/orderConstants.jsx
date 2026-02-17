// src/constants/orderConstants.jsx

// Dummy Orders Data
export const dummyOrdersData = [
  {
    id: '#ORD-001',
    customer: 'John Smith',
    phone: '+1 (555) 123-4567',
    items: 3,
    status: 'Delivered',
    assignTo: '',
    assignToPhoneNumber: '',
    assignToImage: '',
    payment: 'Paid',
    paymentType: 'ONLINE',
    paymentAmount: 2999.00,
    paymentDate: '15 Jun',
    paymentTime: '02:30 PM',
    action: 'View'
  },
  {
    id: '#ORD-002',
    customer: 'Sarah Johnson',
    phone: '+1 (555) 234-5678',
    items: 5,
    status: 'Preparing',
    assignTo: 'Emma Davis',
    assignToPhoneNumber: '+91 8765432109',
    assignToImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60',
    payment: 'Pending',
    paymentType: 'COD',
    paymentAmount: 1599.50,
    paymentDate: '16 Jun',
    paymentTime: '11:45 AM',
    action: 'View'
  },
  {
    id: '#ORD-003',
    customer: 'Michael Brown',
    phone: '+1 (555) 345-6789',
    items: 2,
    status: 'Out for Delivery',
    assignTo: 'Alex Turner',
    assignToPhoneNumber: '+91 7654321098',
    assignToImage: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&auto=format&fit=crop&q=60',
    payment: 'Paid',
    paymentType: 'ONLINE',
    paymentAmount: 899.00,
    paymentDate: '16 Jun',
    paymentTime: '09:15 AM',
    action: 'View'
  },
  {
    id: '#ORD-004',
    customer: 'Emily Davis',
    phone: '+1 (555) 456-7890',
    items: 7,
    status: 'Pending',
    assignTo: 'Chris Lee',
    assignToPhoneNumber: '+91 6543210987',
    assignToImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60',
    payment: 'Unpaid',
    paymentType: 'COD',
    paymentAmount: 4599.75,
    paymentDate: '17 Jun',
    paymentTime: '03:20 PM',
    action: 'View'
  },
  {
    id: '#ORD-005',
    customer: 'David Wilson',
    phone: '+1 (555) 567-8901',
    items: 1,
    status: 'Delivered',
    assignTo: 'Mike Wilson',
    assignToPhoneNumber: '+91 5432109876',
    assignToImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=60',
    payment: 'Paid',
    paymentType: 'ONLINE',
    paymentAmount: 499.00,
    paymentDate: '14 Jun',
    paymentTime: '06:30 PM',
    action: 'View'
  },
  {
    id: '#ORD-006',
    customer: 'Lisa Anderson',
    phone: '+1 (555) 678-9012',
    items: 4,
    status: 'Preparing',
    assignTo: 'Emma Davis',
    assignToPhoneNumber: '+91 8765432109',
    assignToImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60',
    payment: 'Paid',
    paymentType: 'ONLINE',
    paymentAmount: 2199.00,
    paymentDate: '15 Jun',
    paymentTime: '12:10 PM',
    action: 'View'
  },
  {
    id: '#ORD-007',
    customer: 'James Taylor',
    phone: '+1 (555) 789-0123',
    items: 6,
    status: 'Cancelled',
    assignTo: 'Alex Turner',
    assignToPhoneNumber: '+91 7654321098',
    assignToImage: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&auto=format&fit=crop&q=60',
    payment: 'Refunded',
    paymentType: 'ONLINE',
    paymentAmount: 3299.25,
    paymentDate: '13 Jun',
    paymentTime: '10:45 AM',
    action: 'View'
  },
  {
    id: '#ORD-008',
    customer: 'Jennifer Lee',
    phone: '+1 (555) 890-1234',
    items: 3,
    status: 'Out for Delivery',
    assignTo: 'Chris Lee',
    assignToPhoneNumber: '+91 6543210987',
    assignToImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60',
    payment: 'Paid',
    paymentType: 'COD',
    paymentAmount: 1899.00,
    paymentDate: '16 Jun',
    paymentTime: '04:55 PM',
    action: 'View'
  },
  {
    id: '#ORD-009',
    customer: 'Robert Martin',
    phone: '+1 (555) 901-2345',
    items: 8,
    status: 'Delivered',
    assignTo: 'Mike Wilson',
    assignToPhoneNumber: '+91 5432109876',
    assignToImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=60',
    payment: 'Paid',
    paymentType: 'ONLINE',
    paymentAmount: 5299.50,
    paymentDate: '14 Jun',
    paymentTime: '08:20 AM',
    action: 'View'
  },
  {
    id: '#ORD-010',
    customer: 'Patricia White',
    phone: '+1 (555) 012-3456',
    items: 2,
    status: 'Pending',
    assignTo: 'Emma Davis',
    assignToPhoneNumber: '+91 8765432109',
    assignToImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60',
    payment: 'Pending',
    paymentType: 'COD',
    paymentAmount: 799.00,
    paymentDate: '17 Jun',
    paymentTime: '01:35 PM',
    action: 'View'
  },
  {
    id: '#ORD-011',
    customer: 'Thomas Harris',
    phone: '+1 (555) 123-7890',
    items: 5,
    status: 'Preparing',
    assignTo: 'Alex Turner',
    assignToPhoneNumber: '+91 7654321098',
    assignToImage: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&auto=format&fit=crop&q=60',
    payment: 'Paid',
    paymentType: 'ONLINE',
    paymentAmount: 2799.00,
    paymentDate: '15 Jun',
    paymentTime: '07:15 PM',
    action: 'View'
  },
  {
    id: '#ORD-012',
    customer: 'Nancy Clark',
    phone: '+1 (555) 234-8901',
    items: 4,
    status: 'Out for Delivery',
    assignTo: 'Chris Lee',
    assignToPhoneNumber: '+91 6543210987',
    assignToImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60',
    payment: 'Paid',
    paymentType: 'ONLINE',
    paymentAmount: 2399.00,
    paymentDate: '16 Jun',
    paymentTime: '02:05 PM',
    action: 'View'
  },
  {
    id: '#ORD-013',
    customer: 'Charles Lewis',
    phone: '+1 (555) 345-9012',
    items: 9,
    status: 'Delivered',
    assignTo: 'Mike Wilson',
    assignToPhoneNumber: '+91 5432109876',
    assignToImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=60',
    payment: 'Paid',
    paymentType: 'COD',
    paymentAmount: 5999.00,
    paymentDate: '12 Jun',
    paymentTime: '11:30 AM',
    action: 'View'
  },
  {
    id: '#ORD-014',
    customer: 'Karen Walker',
    phone: '+1 (555) 456-0123',
    items: 3,
    status: 'Preparing',
    assignTo: 'Emma Davis',
    assignToPhoneNumber: '+91 8765432109',
    assignToImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60',
    payment: 'Unpaid',
    paymentType: 'COD',
    paymentAmount: 1699.00,
    paymentDate: '16 Jun',
    paymentTime: '05:40 PM',
    action: 'View'
  },
  {
    id: '#ORD-015',
    customer: 'Daniel Hall',
    phone: '+1 (555) 567-1234',
    items: 2,
    status: 'Out for Delivery',
    assignTo: 'Alex Turner',
    assignToPhoneNumber: '+91 7654321098',
    assignToImage: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&auto=format&fit=crop&q=60',
    payment: 'Paid',
    paymentType: 'ONLINE',
    paymentAmount: 899.50,
    paymentDate: '17 Jun',
    paymentTime: '10:25 AM',
    action: 'View'
  },
  {
    id: '#ORD-016',
    customer: 'Betty Young',
    phone: '+1 (555) 678-2345',
    items: 6,
    status: 'Delivered',
    assignTo: 'Chris Lee',
    assignToPhoneNumber: '+91 6543210987',
    assignToImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60',
    payment: 'Paid',
    paymentType: 'ONLINE',
    paymentAmount: 3599.00,
    paymentDate: '15 Jun',
    paymentTime: '09:50 AM',
    action: 'View'
  },
  {
    id: '#ORD-017',
    customer: 'Matthew King',
    phone: '+1 (555) 789-3456',
    items: 4,
    status: 'Pending',
    assignTo: 'Mike Wilson',
    assignToPhoneNumber: '+91 5432109876',
    assignToImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=60',
    payment: 'Pending',
    paymentType: 'COD',
    paymentAmount: 2199.00,
    paymentDate: '17 Jun',
    paymentTime: '03:15 PM',
    action: 'View'
  },
  {
    id: '#ORD-018',
    customer: 'Susan Wright',
    phone: '+1 (555) 890-4567',
    items: 3,
    status: 'Cancelled',
    assignTo: 'Emma Davis',
    assignToPhoneNumber: '+91 8765432109',
    assignToImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60',
    payment: 'Refunded',
    paymentType: 'ONLINE',
    paymentAmount: 1499.00,
    paymentDate: '13 Jun',
    paymentTime: '01:20 PM',
    action: 'View'
  },
  {
    id: '#ORD-019',
    customer: 'Anthony Scott',
    phone: '+1 (555) 901-5678',
    items: 7,
    status: 'Preparing',
    assignTo: 'Alex Turner',
    assignToPhoneNumber: '+91 7654321098',
    assignToImage: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&auto=format&fit=crop&q=60',
    payment: 'Paid',
    paymentType: 'ONLINE',
    paymentAmount: 4199.75,
    paymentDate: '16 Jun',
    paymentTime: '06:10 PM',
    action: 'View'
  },
  {
    id: '#ORD-020',
    customer: 'Margaret Green',
    phone: '+1 (555) 012-6789',
    items: 5,
    status: 'Out for Delivery',
    assignTo: 'Chris Lee',
    assignToPhoneNumber: '+91 6543210987',
    assignToImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60',
    payment: 'Paid',
    paymentType: 'COD',
    paymentAmount: 2899.00,
    paymentDate: '17 Jun',
    paymentTime: '12:45 PM',
    action: 'View'
  }
];

// Status filter configuration
export const statusFilters = [
  {
    id: 1,
    name: "All",
    status: null,
    getBadge: (data) => data.length
  },
  {
    id: 2,
    name: "Pending",
    status: "Pending",
    getBadge: (data) => data.filter(o => o.status === 'Pending').length
  },
  {
    id: 3,
    name: "Confirmed",
    status: "Confirmed",
    getBadge: (data) => data.filter(o => o.status === 'Confirmed').length
  },
  {
    id: 4,
    name: "Preparing",
    status: "Preparing",
    getBadge: (data) => data.filter(o => o.status === 'Preparing').length
  },
  {
    id: 5,
    name: "Out for Delivery",
    status: "Out for Delivery",
    getBadge: (data) => data.filter(o => o.status === 'Out for Delivery').length
  },
  {
    id: 6,
    name: "Delivered",
    status: "Delivered",
    getBadge: (data) => data.filter(o => o.status === 'Delivered').length
  },
  {
    id: 7,
    name: "Cancelled",
    status: "Cancelled",
    getBadge: (data) => data.filter(o => o.status === 'Cancelled').length
  }
];

// Payment type filters (example for reuse)
export const paymentFilters = [
  {
    id: 1,
    name: "All",
    type: null,
    getBadge: (data) => data.length
  },
  {
    id: 2,
    name: "Online",
    type: "ONLINE",
    getBadge: (data) => data.filter(o => o.paymentType === 'ONLINE').length
  },
  {
    id: 3,
    name: "COD",
    type: "COD",
    getBadge: (data) => data.filter(o => o.paymentType === 'COD').length
  }
];

// Helper function to generate filter config with dynamic badges
export const generateFilterConfig = (filters, data, initialTab = "All") => {
  return {
    filterData: filters.map(filter => ({
      id: filter.id,
      name: filter.name,
      badge: filter.getBadge(data),
      status: filter.status || filter.type
    })),
    initialTab
  };
};
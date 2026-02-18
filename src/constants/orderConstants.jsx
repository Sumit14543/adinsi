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

export   const partnersData = [
    {
      id: 1,
      partnerName: 'Faizan Khan',
      phone: '+91 9876543210',
      status: 'Active',
      availability: 'Online',
      activeOrders: 3,
      cashInHand: '₹1,250',
      rating: 4.8,
      email: 'faizan.k@example.com',
      vehicleType: 'Bike',
      totalDeliveries: 1245,
      joinDate: '2024-01-15',
      partnerImage: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      id: 2,
      partnerName: 'Priya Sharma',
      phone: '+91 9876543211',
      status: 'Active',
      availability: 'Online',
      activeOrders: 2,
      cashInHand: '₹850',
      rating: 4.9,
      email: 'priya.s@example.com',
      vehicleType: 'Scooty',
      totalDeliveries: 892,
      joinDate: '2024-02-20',
      partnerImage: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      id: 3,
      partnerName: 'Rajesh Kumar',
      phone: '+91 9876543212',
      status: 'Active',
      availability: 'Offline',
      activeOrders: 0,
      cashInHand: '₹0',
      rating: 4.5,
      email: 'rajesh.k@example.com',
      vehicleType: 'Bike',
      totalDeliveries: 2341,
      joinDate: '2023-11-10',
      partnerImage: 'https://randomuser.me/api/portraits/men/45.jpg'
    },
    {
      id: 4,
      partnerName: 'Sunita Reddy',
      phone: '+91 9876543213',
      status: 'Inactive',
      availability: 'Offline',
      activeOrders: 0,
      cashInHand: '₹0',
      rating: 4.2,
      email: 'sunita.r@example.com',
      vehicleType: 'Bike',
      totalDeliveries: 567,
      joinDate: '2024-03-05',
      partnerImage: 'https://randomuser.me/api/portraits/women/68.jpg'
    },
    {
      id: 5,
      partnerName: 'Amit Patel',
      phone: '+91 9876543214',
      status: 'Active',
      availability: 'Online',
      activeOrders: 4,
      cashInHand: '₹2,100',
      rating: 4.7,
      email: 'amit.p@example.com',
      vehicleType: 'Car',
      totalDeliveries: 1789,
      joinDate: '2023-12-01',
      partnerImage: 'https://randomuser.me/api/portraits/men/22.jpg'
    },
    {
      id: 6,
      partnerName: 'Meera Nair',
      phone: '+91 9876543215',
      status: 'Pending',
      availability: 'Offline',
      activeOrders: 0,
      cashInHand: '₹0',
      rating: 0,
      email: 'meera.n@example.com',
      vehicleType: 'Scooty',
      totalDeliveries: 0,
      joinDate: '2024-04-10',
      partnerImage: 'https://randomuser.me/api/portraits/women/56.jpg',
      documents: {
        aadhar: 'verified',
        pan: 'pending',
        license: 'verified',
        address: 'pending'
      },
      appliedDate: '2024-04-10',
      experience: '2 years'
    },
    {
      id: 7,
      partnerName: 'Vikram Singh',
      phone: '+91 9876543216',
      status: 'Active',
      availability: 'Online',
      activeOrders: 5,
      cashInHand: '₹3,450',
      rating: 4.9,
      email: 'vikram.s@example.com',
      vehicleType: 'Bike',
      totalDeliveries: 2134,
      joinDate: '2023-09-18',
      partnerImage: 'https://randomuser.me/api/portraits/men/56.jpg'
    },
    {
      id: 8,
      partnerName: 'Anjali Desai',
      phone: '+91 9876543217',
      status: 'Active',
      availability: 'Online',
      activeOrders: 2,
      cashInHand: '₹980',
      rating: 4.6,
      email: 'anjali.d@example.com',
      vehicleType: 'Scooty',
      totalDeliveries: 756,
      joinDate: '2024-01-22',
      partnerImage: 'https://randomuser.me/api/portraits/women/33.jpg'
    },
    {
      id: 9,
      partnerName: 'Karthik Menon',
      phone: '+91 9876543218',
      status: 'Inactive',
      availability: 'Offline',
      activeOrders: 0,
      cashInHand: '₹0',
      rating: 4.1,
      email: 'karthik.m@example.com',
      vehicleType: 'Bike',
      totalDeliveries: 432,
      joinDate: '2024-02-28',
      partnerImage: 'https://randomuser.me/api/portraits/men/75.jpg'
    },
    {
      id: 10,
      partnerName: 'Deepa Krishnan',
      phone: '+91 9876543219',
      status: 'Pending',
      availability: 'Offline',
      activeOrders: 0,
      cashInHand: '₹0',
      rating: 0,
      email: 'deepa.k@example.com',
      vehicleType: 'Scooty',
      totalDeliveries: 0,
      joinDate: '2024-04-05',
      partnerImage: 'https://randomuser.me/api/portraits/women/90.jpg',
      documents: {
        aadhar: 'pending',
        pan: 'verified',
        license: 'pending',
        address: 'verified'
      },
      appliedDate: '2024-04-05',
      experience: '1 year'
    },
    {
      id: 11,
      partnerName: 'Rahul Verma',
      phone: '+91 9876543220',
      status: 'Active',
      availability: 'Online',
      activeOrders: 3,
      cashInHand: '₹1,670',
      rating: 4.8,
      email: 'rahul.v@example.com',
      vehicleType: 'Bike',
      totalDeliveries: 1567,
      joinDate: '2023-10-12',
      partnerImage: 'https://randomuser.me/api/portraits/men/86.jpg'
    }
  ];

  export  const PandingForVerify = [
      {
        id: 1,
        name: 'Faizan Khan',
        phone: '7078254220',
        submitted: '10 Feb 2026',
        time: '2:30 PM',
        vehicle: 'Bike',
        documentCount: 3,
        email: 'faizan.k@example.com',
        experience: '2 years',
        partnerImage: 'https://randomuser.me/api/portraits/men/32.jpg',
        address: {
          street: '123 Main Street',
          area: 'Andheri East',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400093'
        },
        documents: {
          aadhar: 'verified',
          pan: 'pending',
          license: 'verified',
          address: 'pending'
        }
      },
      {
        id: 2,
        name: 'Priya Sharma',
        phone: '9876543210',
        submitted: '12 Feb 2026',
        time: '11:15 AM',
        vehicle: 'Scooty',
        documentCount: 2,
        email: 'priya.s@example.com',
        experience: '1 year',
        partnerImage: 'https://randomuser.me/api/portraits/women/44.jpg',
        address: {
          street: '45 Gandhi Nagar',
          area: 'Koramangala',
          city: 'Bangalore',
          state: 'Karnataka',
          pincode: '560034'
        },
        documents: {
          aadhar: 'pending',
          pan: 'verified',
          license: 'pending',
          address: 'verified'
        }
      },
      {
        id: 3,
        name: 'Rajesh Kumar',
        phone: '8765432109',
        submitted: '15 Feb 2026',
        time: '4:45 PM',
        vehicle: 'Bike',
        documentCount: 4,
        email: 'rajesh.k@example.com',
        experience: '3 years',
        partnerImage: 'https://randomuser.me/api/portraits/men/45.jpg',
        address: {
          street: '78 Patel Colony',
          area: 'Borivali West',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400092'
        },
        documents: {
          aadhar: 'verified',
          pan: 'verified',
          license: 'pending',
          address: 'verified'
        }
      },
      {
        id: 4,
        name: 'Sunita Reddy',
        phone: '7654321098',
        submitted: '18 Feb 2026',
        time: '10:00 AM',
        vehicle: 'Scooty',
        documentCount: 3,
        email: 'sunita.r@example.com',
        experience: '6 months',
        partnerImage: 'https://randomuser.me/api/portraits/women/68.jpg',
        address: {
          street: '12 Jubilee Hills',
          area: 'Jubilee Hills',
          city: 'Hyderabad',
          state: 'Telangana',
          pincode: '500033'
        },
        documents: {
          aadhar: 'pending',
          pan: 'pending',
          license: 'verified',
          address: 'verified'
        }
      },
      {
        id: 5,
        name: 'Amit Patel',
        phone: '6543210987',
        submitted: '20 Feb 2026',
        time: '3:20 PM',
        vehicle: 'Car',
        documentCount: 5,
        email: 'amit.p@example.com',
        experience: '4 years',
        partnerImage: 'https://randomuser.me/api/portraits/men/22.jpg',
        address: {
          street: '34 Satellite Road',
          area: 'Navrangpura',
          city: 'Ahmedabad',
          state: 'Gujarat',
          pincode: '380009'
        },
        documents: {
          aadhar: 'verified',
          pan: 'verified',
          license: 'verified',
          address: 'pending'
        }
      },
      {
        id: 6,
        name: 'Meera Nair',
        phone: '5432109876',
        submitted: '22 Feb 2026',
        time: '9:30 AM',
        vehicle: 'Bike',
        documentCount: 3,
        email: 'meera.n@example.com',
        experience: '1.5 years',
        partnerImage: 'https://randomuser.me/api/portraits/women/56.jpg',
        address: {
          street: '56 Panampilly Nagar',
          area: 'Panampilly Nagar',
          city: 'Kochi',
          state: 'Kerala',
          pincode: '682036'
        },
        documents: {
          aadhar: 'verified',
          pan: 'pending',
          license: 'pending',
          address: 'verified'
        }
      },
      {
        id: 7,
        name: 'Vikram Singh',
        phone: '4321098765',
        submitted: '25 Feb 2026',
        time: '1:45 PM',
        vehicle: 'Bike',
        documentCount: 4,
        email: 'vikram.s@example.com',
        experience: '5 years',
        partnerImage: 'https://randomuser.me/api/portraits/men/56.jpg',
        address: {
          street: '89 Civil Lines',
          area: 'Civil Lines',
          city: 'Delhi',
          state: 'Delhi',
          pincode: '110054'
        },
        documents: {
          aadhar: 'verified',
          pan: 'verified',
          license: 'verified',
          address: 'verified'
        }
      },
      {
        id: 8,
        name: 'Anjali Desai',
        phone: '3210987654',
        submitted: '27 Feb 2026',
        time: '5:15 PM',
        vehicle: 'Scooty',
        documentCount: 3,
        email: 'anjali.d@example.com',
        experience: '2 years',
        partnerImage: 'https://randomuser.me/api/portraits/women/33.jpg',
        address: {
          street: '23 FC Road',
          area: 'Shivajinagar',
          city: 'Pune',
          state: 'Maharashtra',
          pincode: '411005'
        },
        documents: {
          aadhar: 'pending',
          pan: 'verified',
          license: 'verified',
          address: 'pending'
        }
      },
      {
        id: 9,
        name: 'Karthik Menon',
        phone: '2109876543',
        submitted: '1 Mar 2026',
        time: '12:00 PM',
        vehicle: 'Bike',
        documentCount: 4,
        email: 'karthik.m@example.com',
        experience: '3 years',
        partnerImage: 'https://randomuser.me/api/portraits/men/75.jpg',
        address: {
          street: '67 Nungambakkam High Road',
          area: 'Nungambakkam',
          city: 'Chennai',
          state: 'Tamil Nadu',
          pincode: '600034'
        },
        documents: {
          aadhar: 'verified',
          pan: 'pending',
          license: 'pending',
          address: 'pending'
        }
      },
      {
        id: 10,
        name: 'Deepa Krishnan',
        phone: '1098765432',
        submitted: '3 Mar 2026',
        time: '2:15 PM',
        vehicle: 'Scooty',
        documentCount: 3,
        email: 'deepa.k@example.com',
        experience: '8 months',
        partnerImage: 'https://randomuser.me/api/portraits/women/90.jpg',
        address: {
          street: '45 Lake View Road',
          area: 'Indiranagar',
          city: 'Bangalore',
          state: 'Karnataka',
          pincode: '560038'
        },
        documents: {
          aadhar: 'pending',
          pan: 'pending',
          license: 'pending',
          address: 'verified'
        }
      }
    ];
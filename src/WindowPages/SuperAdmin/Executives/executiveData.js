// executiveData.js
// Mock & persistent data for Super Admin Executive section

export const initialExecutives = [
  {
    id: 'EX-101',
    initials: 'RS',
    name: 'Rahul Sharma',
    phone: '+91 98765 43210',
    email: 'rahul.s@adinsi.com',
    status: 'Active',
    assignedStore: 'Koramangala Store',
    joinedDate: '15 Jan 2026',
    callOrders: [
      {
        id: 'ORD-5101',
        customerName: 'Aarav Sharma',
        customerPhone: '+91 98111 22334',
        callDuration: '3m 45s',
        callTime: 'Today, 10:24 AM',
        isToday: true,
        items: 4,
        itemsSummary: 'Organic Milk, Brown Eggs, Bread, Butter',
        amount: 850,
        paymentMethod: 'UPI',
        status: 'Delivered',
        callNotes: 'Customer requested same-day morning slot delivery'
      },
      {
        id: 'ORD-5102',
        customerName: 'Priya Patel',
        customerPhone: '+91 91234 56789',
        callDuration: '5m 12s',
        callTime: 'Today, 11:05 AM',
        isToday: true,
        items: 3,
        itemsSummary: 'Farm Fresh Tomatoes, Potatoes, Onions',
        amount: 420,
        paymentMethod: 'Card',
        status: 'Out for Delivery',
        callNotes: 'Repeated customer query, assisted order placed smoothly'
      },
      {
        id: 'ORD-5103',
        customerName: 'Vikram Singh',
        customerPhone: '+91 99887 66554',
        callDuration: '4m 30s',
        callTime: 'Today, 12:40 PM',
        isToday: true,
        items: 6,
        itemsSummary: 'Wheat Flour, Basmati Rice, Sunflower Oil',
        amount: 2150,
        paymentMethod: 'COD',
        status: 'Confirmed',
        callNotes: 'Heavy grocery order assisted via inbound hotline call'
      },
      {
        id: 'ORD-5104',
        customerName: 'Neha Gupta',
        customerPhone: '+91 90000 11223',
        callDuration: '2m 18s',
        callTime: 'Today, 02:15 PM',
        isToday: true,
        items: 2,
        itemsSummary: 'Green Apples, Orange Juice',
        amount: 390,
        paymentMethod: 'UPI',
        status: 'Processing',
        callNotes: 'Quick assisted reorder placed over call'
      },
      {
        id: 'ORD-5105',
        customerName: 'Rohan Mehta',
        customerPhone: '+91 98222 33445',
        callDuration: '4m 05s',
        callTime: 'Today, 03:50 PM',
        isToday: true,
        items: 5,
        itemsSummary: 'Paneer, Curd, Ghee, Spices',
        amount: 1280,
        paymentMethod: 'UPI',
        status: 'Delivered',
        callNotes: 'Customer called inquiring about dairy freshness'
      },
      {
        id: 'ORD-5091',
        customerName: 'Sneha Reddy',
        customerPhone: '+91 97654 32109',
        callDuration: '3m 50s',
        callTime: 'Yesterday, 04:20 PM',
        isToday: false,
        items: 3,
        itemsSummary: 'Coffee Beans, Green Tea, Biscuits',
        amount: 740,
        paymentMethod: 'Card',
        status: 'Delivered',
        callNotes: 'Evening assisted order'
      },
      {
        id: 'ORD-5085',
        customerName: 'Karan Malhotra',
        customerPhone: '+91 96543 21098',
        callDuration: '6m 10s',
        callTime: 'Yesterday, 11:30 AM',
        isToday: false,
        items: 7,
        itemsSummary: 'Exotic Vegetables, Olive Oil, Pasta',
        amount: 3200,
        paymentMethod: 'COD',
        status: 'Delivered',
        callNotes: 'Detailed product suggestions given on call'
      }
    ],
    totalCallsToday: 18,
    totalCalls: 342
  },
  {
    id: 'EX-102',
    initials: 'SP',
    name: 'Sneha Patel',
    phone: '+91 98765 43211',
    email: 'sneha.p@adinsi.com',
    status: 'Active',
    assignedStore: 'Indiranagar Store',
    joinedDate: '20 Jan 2026',
    callOrders: [
      {
        id: 'ORD-5201',
        customerName: 'Anjali Nair',
        customerPhone: '+91 95432 10987',
        callDuration: '3m 22s',
        callTime: 'Today, 09:45 AM',
        isToday: true,
        items: 3,
        itemsSummary: 'Almonds, Walnuts, Cashews',
        amount: 1450,
        paymentMethod: 'UPI',
        status: 'Delivered',
        callNotes: 'Dry fruits query converted to order'
      },
      {
        id: 'ORD-5202',
        customerName: 'Deepak Joshi',
        customerPhone: '+91 94321 09876',
        callDuration: '4m 15s',
        callTime: 'Today, 11:15 AM',
        isToday: true,
        items: 4,
        itemsSummary: 'Pulses, Lentils, Spices',
        amount: 980,
        paymentMethod: 'COD',
        status: 'Out for Delivery',
        callNotes: 'Assisted senior citizen with phone order'
      },
      {
        id: 'ORD-5203',
        customerName: 'Meera Iyer',
        customerPhone: '+91 93210 98765',
        callDuration: '5m 02s',
        callTime: 'Today, 01:30 PM',
        isToday: true,
        items: 5,
        itemsSummary: 'Filter Coffee, Idli Batter, Coconut',
        amount: 520,
        paymentMethod: 'Card',
        status: 'Delivered',
        callNotes: 'Traditional South Indian breakfast items requested'
      },
      {
        id: 'ORD-5192',
        customerName: 'Sanjay Kapoor',
        customerPhone: '+91 92109 87654',
        callDuration: '2m 45s',
        callTime: 'Yesterday, 02:40 PM',
        isToday: false,
        items: 2,
        itemsSummary: 'Cold Pressed Coconut Oil, Honey',
        amount: 890,
        paymentMethod: 'UPI',
        status: 'Delivered',
        callNotes: 'Organic grocery hotline call'
      }
    ],
    totalCallsToday: 14,
    totalCalls: 285
  },
  {
    id: 'EX-103',
    initials: 'VV',
    name: 'Vikram Verma',
    phone: '+91 98765 43212',
    email: 'vikram.v@adinsi.com',
    status: 'Active',
    assignedStore: 'Whitefield Store',
    joinedDate: '01 Feb 2026',
    callOrders: [
      {
        id: 'ORD-5301',
        customerName: 'Pooja Desai',
        customerPhone: '+91 91098 76543',
        callDuration: '4m 50s',
        callTime: 'Today, 10:10 AM',
        isToday: true,
        items: 3,
        itemsSummary: 'Sourdough Bread, Butter, Cheddar Cheese',
        amount: 720,
        paymentMethod: 'UPI',
        status: 'Delivered',
        callNotes: 'Customer asked for bakery item recommendations'
      },
      {
        id: 'ORD-5302',
        customerName: 'Arjun Rao',
        customerPhone: '+91 90987 65432',
        callDuration: '3m 15s',
        callTime: 'Today, 12:20 PM',
        isToday: true,
        items: 4,
        itemsSummary: 'Seasonal Fruits Basket, Coconut Water',
        amount: 1100,
        paymentMethod: 'Card',
        status: 'Confirmed',
        callNotes: 'Assisted fruit basket order'
      }
    ],
    totalCallsToday: 12,
    totalCalls: 198
  },
  {
    id: 'EX-104',
    initials: 'AR',
    name: 'Ananya Roy',
    phone: '+91 98765 43213',
    email: 'ananya.r@adinsi.com',
    status: 'Active',
    assignedStore: 'HSR Layout Store',
    joinedDate: '10 Feb 2026',
    callOrders: [
      {
        id: 'ORD-5401',
        customerName: 'Divya Menon',
        customerPhone: '+91 89876 54321',
        callDuration: '4m 10s',
        callTime: 'Today, 09:15 AM',
        isToday: true,
        items: 4,
        itemsSummary: 'Avocados, Berries, Almond Milk',
        amount: 1350,
        paymentMethod: 'UPI',
        status: 'Delivered',
        callNotes: 'Superfood basket assisted phone order'
      },
      {
        id: 'ORD-5402',
        customerName: 'Rahul Bhat',
        customerPhone: '+91 88765 43210',
        callDuration: '5m 35s',
        callTime: 'Today, 11:50 AM',
        isToday: true,
        items: 5,
        itemsSummary: 'Rice, Dal, Atta, Mustard Oil',
        amount: 1890,
        paymentMethod: 'COD',
        status: 'Out for Delivery',
        callNotes: 'Monthly staple refill placed via customer care call'
      },
      {
        id: 'ORD-5403',
        customerName: 'Kavya Shetty',
        customerPhone: '+91 87654 32109',
        callDuration: '3m 05s',
        callTime: 'Today, 02:45 PM',
        isToday: true,
        items: 2,
        itemsSummary: 'Greek Yogurt, Chia Seeds',
        amount: 480,
        paymentMethod: 'UPI',
        status: 'Confirmed',
        callNotes: 'Quick phone reorder'
      }
    ],
    totalCallsToday: 16,
    totalCalls: 240
  },
  {
    id: 'EX-105',
    initials: 'KM',
    name: 'Karan Malhotra',
    phone: '+91 98765 43214',
    email: 'karan.m@adinsi.com',
    status: 'Inactive',
    assignedStore: 'JP Nagar Store',
    joinedDate: '18 Feb 2026',
    callOrders: [
      {
        id: 'ORD-5501',
        customerName: 'Nikhil Saxena',
        customerPhone: '+91 86543 21098',
        callDuration: '4m 00s',
        callTime: '3 days ago, 03:10 PM',
        isToday: false,
        items: 3,
        itemsSummary: 'Snacks, Soft Drinks, Namkeen',
        amount: 650,
        paymentMethod: 'UPI',
        status: 'Delivered',
        callNotes: 'Party snack order placed on phone'
      }
    ],
    totalCallsToday: 0,
    totalCalls: 95
  }
];

export const getStoredExecutives = () => {
  try {
    const stored = JSON.parse(localStorage.getItem('executives_list') || 'null');
    if (Array.isArray(stored) && stored.length > 0) {
      return stored;
    }
  } catch (e) {
    console.error('Error reading executives_list from localStorage', e);
  }
  return initialExecutives;
};

export const saveExecutive = (executiveData) => {
  try {
    const list = getStoredExecutives();
    const updated = [executiveData, ...list.filter(e => e.id !== executiveData.id && e.email !== executiveData.email)];
    localStorage.setItem('executives_list', JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error saving executive to localStorage', e);
    return [];
  }
};

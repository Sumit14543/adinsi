import React, { useState, useEffect } from 'react'
import Title from '../../components/DeshBoardComponents/common/Title';
import { PlusIcon, RightErrowIcon, EditIcon, PhoneIcon, ViewIcon, CheckIcon, CloseIcon, ClockIcon, IIcon, DropDownIcon } from '../../assets/SvgIcons/SvgIcons';
import Table from '../../components/DeshBoardComponents/DataTable'

const DeliveryPartners = () => {
  const [selectedTab, setSelectedTab] = useState('All Partners');
  const [currentPage, setCurrentPage] = useState(1);
  const [pendingCurrentPage, setPendingCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [availabilityFilter, setAvailabilityFilter] = useState('All Availability');
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showAvailabilityDropdown, setShowAvailabilityDropdown] = useState(false);

  const rowsPerPage = 10;
  const pendingRowsPerPage = 5;

  // Status options
  const statusOptions = ['All Status', 'Active', 'Inactive', 'Pending'];
  const availabilityOptions = ['All Availability', 'Online', 'Offline'];

  // Tab configuration
  const tabs = [
    { id: 'All Partners', label: 'All Partners', count: 11 },
    { id: 'Pending Approvals', label: 'Pending Approvals', count: 10 }
  ];

  const partnersStatus = [
    { id: 1, label: 'Total Partners', count: 23 },
    { id: 2, label: 'Active', count: 12 },
    { id: 3, label: 'Inactive', count: 11 },
    { id: 4, label: 'Online Now', count: 5 },
    { id: 5, label: 'Pending Approval', count: 10 },
  ];

  const getAmountColor = (cash) => {
    // Convert string like "₹1,250" to number 1250
    const numericValue = parseInt(cash.replace(/[^0-9]/g, '')) || 0;

    if (numericValue > 3000) {
      return "text-[#E7000B]"; // Red for high amount
    } else if (numericValue > 1000) {
      return "text-[#F54900]"; // Orange for medium amount
    } else {
      return "text-dark"; // Default dark
    }
  }

  const getColorClass = (label) => {
    switch (label) {
      case "Total Partners":
        return 'text-gray-900';
      case "Active":
        return 'text-green-600';
      case "Inactive":
        return 'text-orange-600';
      case "Online Now":
        return 'text-blue-600';
      case "Pending Approval":
        return 'text-orange-600';
      default:
        return 'text-gray-900';
    }
  };

  // Function to calculate waiting days from submitted date
  const getWaitingDays = (submittedDate) => {
    const months = {
      'Jan': 0, 'Feb': 1, 'Mar': 2, 'Apr': 3, 'May': 4, 'Jun': 5,
      'Jul': 6, 'Aug': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dec': 11
    };

    try {
      const [day, month, year] = submittedDate.split(' ');
      const submitted = new Date(parseInt(year), months[month], parseInt(day));
      const currentDate = new Date();
      const diffTime = Math.abs(currentDate - submitted);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    } catch (error) {
      return 1;
    }
  };

  // Function to get initials from name
  const getInitials = (name) => {
    const nameParts = name.split(' ');
    if (nameParts.length >= 2) {
      return (nameParts[0].charAt(0) + nameParts[nameParts.length - 1].charAt(0)).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  // Function to get avatar color based on name
  const getAvatarColor = (name) => {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500',
      'bg-indigo-500', 'bg-teal-500', 'bg-orange-500', 'bg-cyan-500',
      'bg-red-500', 'bg-yellow-500', 'bg-emerald-500'
    ];
    const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
    return colors[index];
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setShowStatusDropdown(false);
      setShowAvailabilityDropdown(false);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Dummy data for delivery partners
  const partnersData = [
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

  const PandingForVerify = [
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

  // Filter data based on selected tab, search, and filters
  const getFilteredData = () => {
    let data = selectedTab === 'Pending Approvals'
      ? partnersData.filter(partner => partner.status === 'Pending')
      : partnersData;

    // Apply search filter
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase().trim();
      data = data.filter(item =>
        item.partnerName.toLowerCase().includes(searchLower) ||
        item.phone.includes(searchTerm) ||
        item.email.toLowerCase().includes(searchLower)
      );
    }

    // Apply status filter
    if (statusFilter !== 'All Status') {
      data = data.filter(item => item.status === statusFilter);
    }

    // Apply availability filter
    if (availabilityFilter !== 'All Availability') {
      data = data.filter(item => item.availability === availabilityFilter);
    }

    return data;
  };

  // Filter pending approvals based on search term
  const getFilteredPendingData = () => {
    let data = PandingForVerify;

    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase().trim();
      data = data.filter(item =>
        item.name.toLowerCase().includes(searchLower) ||
        item.phone.includes(searchTerm) ||
        item.email.toLowerCase().includes(searchLower) ||
        item.address.city.toLowerCase().includes(searchLower)
      );
    }

    return data;
  };

  const filteredPendingData = getFilteredPendingData();
  const totalPendingResults = filteredPendingData.length;
  const pendingTotalPages = Math.ceil(totalPendingResults / pendingRowsPerPage);

  const filteredData = getFilteredData();
  const totalResults = filteredData.length;
  const totalPages = Math.ceil(totalResults / rowsPerPage);

  // Table columns for All Partners
  const allPartnersColumns = [
    {
      id: 'partnerName',
      header: 'Partner Name',
      accessor: 'partnerName',
      minWidth: '190px',
      cellClassName: 'text-sm font-medium text-gray-900',
      render: (row) => {
        return (
          <div className="flex items-center gap-3">
            {row.partnerImage ? (
              <img
                src={row.partnerImage}
                alt={row.partnerName}
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : (
              <div className={`w-8 h-8 rounded-full ${getAvatarColor(row.partnerName)} flex items-center justify-center text-white font-medium text-sm`}>
                {getInitials(row.partnerName)}
              </div>
            )}
            <div>
              <p className="font-medium text-gray-900">{row.partnerName}</p>
              <p className="text-xs text-gray-500">ID: {row.id}</p>
            </div>
          </div>
        );
      }
    },
    {
      id: 'phone',
      header: 'Phone',
      accessor: 'phone',
      minWidth: '160px',
      cellClassName: "text-xs font-inter text-gray-700",
      render: (row) => (
        <div className="flex items-center gap-2">
          <PhoneIcon width={16} height={16} stroke="#6B7280" />
          <span>{row.phone}</span>
        </div>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      minWidth: '100px',
      cellClassName: "text-sm font-inter flex justify-center items-center",
      render: (row) => {
        const statusColor = {
          'Active': 'bg-green-100 text-green-700',
          'Inactive': 'bg-gray-100 text-gray-700',
          'Pending': 'bg-yellow-100 text-yellow-700'
        }[row.status] || 'bg-gray-100 text-gray-700';

        return (
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor}`}>
            {row.status}
          </span>
        );
      }
    },
    {
      id: 'availability',
      header: 'Availability',
      accessor: 'availability',
      minWidth: '120px',
      cellClassName: "text-sm font-inter",
      render: (row) => {
        const availabilityColor = row.availability === 'Online' ? 'text-green-600' : 'text-gray-500';
        return (
          <div className="flex items-center gap-2 justify-center">
            <span className={`w-2 h-2 rounded-full ${row.availability === 'Online' ? 'bg-green-500' : 'bg-gray-400'}`}></span>
            <span className={availabilityColor}>{row.availability}</span>
          </div>
        );
      }
    },
    {
      id: 'activeOrders',
      header: 'Active Orders',
      accessor: 'activeOrders',
      minWidth: '170px',
      cellClassName: "text-sm font-inter text-gray-700 text-center",
      render: (row) => (
        <span className="font-medium">{row.activeOrders}</span>
      )
    },
    {
      id: 'cashInHand',
      header: 'Cash In Hand',
      accessor: 'cashInHand',
      minWidth: '170px',
      cellClassName: "text-sm font-inter text-gray-700",
      render: (row) => {
        const numericValue = parseInt(row.cashInHand.replace(/[^0-9]/g, '')) || 0;
        return (
          <div className={`font-normal flex flex-col justify-center items-center font-inter ${getAmountColor(row.cashInHand)} leading-6`}>
            <p>{row.cashInHand}</p>
            <p className="text-xs mt-1">
              {numericValue > 3000 ? "High Risk" : numericValue > 1000 ? "Medium Risk" : "Low Risk"}
            </p>
          </div>
        );
      }
    },
    {
      id: 'rating',
      header: 'Rating',
      accessor: 'rating',
      minWidth: '50px',
      cellClassName: "text-sm font-inter",
      render: (row) => (
        <div className="flex items-center gap-1 justify-center">
          <span className="text-yellow-400">★</span>
          <span className="font-normal font-inter text-dark text-sm">{row.rating > 0 ? row.rating.toFixed(1) : 'New'}</span>
        </div>
      )
    },
    {
      id: 'action',
      header: 'Action',
      accessor: 'action',
      minWidth: '120px',
      cellClassName: "text-sm font-inter",
      render: (row) => (
        <div className="flex items-center gap-2 border border-gray-200 rounded-lg justify-center py-2 px-3 hover:bg-gray-50 cursor-pointer">
          <p className='font-inter font-normal text-sm text-dark leading-5'>View</p>
        </div>
      )
    },
  ];

  // Table columns for Pending Approvals
  const pendingApprovalsColumns = [
    {
      id: 'partnerName',
      header: 'Partner Name',
      accessor: 'partnerName',
      minWidth: '180px',
      cellClassName: 'text-sm font-medium text-gray-900',
      render: (row) => {
        return (
          <div className="flex items-center gap-3">
            {row.partnerImage ? (
              <img
                src={row.partnerImage}
                alt={row.partnerName}
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium text-sm">
                {getInitials(row.partnerName)}
              </div>
            )}
            <div>
              <p className="font-medium text-gray-900">{row.partnerName}</p>
              <p className="text-xs text-gray-500">{row.email}</p>
            </div>
          </div>
        );
      }
    },
    {
      id: 'phone',
      header: 'Phone',
      accessor: 'phone',
      minWidth: '130px',
      cellClassName: "text-sm font-inter text-gray-700",
      render: (row) => (
        <div className="flex items-center gap-2">
          <PhoneIcon width={16} height={16} stroke="#6B7280" />
          <span>{row.phone}</span>
        </div>
      )
    },
    {
      id: 'appliedDate',
      header: 'Applied Date',
      accessor: 'appliedDate',
      minWidth: '120px',
      cellClassName: "text-sm font-inter text-gray-700",
      render: (row) => (
        <span>{row.appliedDate || row.joinDate}</span>
      )
    },
    {
      id: 'vehicleType',
      header: 'Vehicle',
      accessor: 'vehicleType',
      minWidth: '100px',
      cellClassName: "text-sm font-inter text-gray-700",
    },
    {
      id: 'experience',
      header: 'Experience',
      accessor: 'experience',
      minWidth: '100px',
      cellClassName: "text-sm font-inter text-gray-700",
      render: (row) => (
        <span>{row.experience || 'Fresher'}</span>
      )
    },
    {
      id: 'documents',
      header: 'Documents',
      accessor: 'documents',
      minWidth: '200px',
      cellClassName: "text-sm font-inter",
      render: (row) => {
        const docs = row.documents || {
          aadhar: 'pending',
          pan: 'pending',
          license: 'pending'
        };
        return (
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="text-xs w-16">Aadhar:</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${docs.aadhar === 'verified' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                {docs.aadhar}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs w-16">PAN:</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${docs.pan === 'verified' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                {docs.pan}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs w-16">License:</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${docs.license === 'verified' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                {docs.license}
              </span>
            </div>
          </div>
        );
      }
    },
    {
      id: 'action',
      header: 'Action',
      accessor: 'action',
      minWidth: '150px',
      cellClassName: "text-sm font-inter",
      render: (row) => (
        <div className="flex items-center gap-2">
          <button className="bg-green-100 text-green-700 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-green-200 transition-colors flex items-center gap-1">
            <span>✓</span> Approve
          </button>
          <button className="bg-red-100 text-red-700 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-red-200 transition-colors flex items-center gap-1">
            <span>✗</span> Reject
          </button>
          <button className="border border-gray-200 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors">
            View
          </button>
        </div>
      )
    },
  ];

  // Select columns based on selected tab
  const getColumns = () => {
    return selectedTab === 'Pending Approvals' ? pendingApprovalsColumns : allPartnersColumns;
  };

  // Get current page data
  const getCurrentPageData = () => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    return filteredData.slice(startIndex, endIndex);
  };

  // Get current page data for pending approvals
  const getPendingCurrentPageData = () => {
    const startIndex = (pendingCurrentPage - 1) * pendingRowsPerPage;
    const endIndex = startIndex + pendingRowsPerPage;
    return filteredPendingData.slice(startIndex, endIndex);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePendingPageChange = (page) => {
    setPendingCurrentPage(page);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
    setPendingCurrentPage(1);
  };

  const handleStatusSelect = (status) => {
    setStatusFilter(status);
    setShowStatusDropdown(false);
    setCurrentPage(1);
  };

  const handleAvailabilitySelect = (availability) => {
    setAvailabilityFilter(availability);
    setShowAvailabilityDropdown(false);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setStatusFilter('All Status');
    setAvailabilityFilter('All Availability');
    setSearchTerm('');
    setCurrentPage(1);
  };

  return (
    <div className='w-full h-screen p-5 overflow-y-auto hide-scrollbar'>
      <style>{`
        .hide-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* Title */}
      <div className='flex justify-between items-center'>
        <Title title={'Delivery Partners'} des={'Manage delivery partner operations'} />
        <button className='bg-[#00A63E] flex flex-row gap-2 items-center justify-center rounded-lg px-5 py-2.5 text-white font-inter font-medium text-sm leading-5 hover:bg-[#008C35] transition-colors'>
          <PlusIcon width={18} height={18} stroke="white" />
          <p>Add Partners</p>
        </button>
      </div>

      {/* Tabs */}
      <div className='border-b border-gray-200 mt-5 flex items-center gap-8'>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setSelectedTab(tab.id);
              setCurrentPage(1);
              setPendingCurrentPage(1);
              setSearchTerm('');
              setStatusFilter('All Status');
              setAvailabilityFilter('All Availability');
            }}
            className={`
              font-inter font-normal text-[16px] leading-6 pb-4 relative
              ${selectedTab === tab.id
                ? 'text-[#00A63E] border-b-2 border-[#00A63E]'
                : 'text-[#4A5565] hover:text-[#00A63E]'
              }
              transition-colors duration-200 flex items-center
            `}
          >
            <p>{tab.label}</p>
            {tab.count > 0 && (
              <span className='ml-2 rounded-full text-xs text-white bg-[#F54900] w-5 h-5 flex justify-center items-center'>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Partner Status Cards - Only show for All Partners */}
      {selectedTab === 'All Partners' && (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5 mt-4'>
          {partnersStatus.map((item, index) => (
            <div key={index} className='p-5 border-2 bg-white border-gray-200 rounded-2xl'>
              <h1 className='font-inter font-normal mb-3 text-gray-600 text-sm leading-5'>{item.label}</h1>
              <h1 className={`font-inter font-bold text-4xl leading-8 ${getColorClass(item.label)}`}>
                {item.count}
              </h1>
            </div>
          ))}
        </div>
      )}

      {/* Search and Filters */}
      <div className='bg-white border border-gray-200 rounded-xl mt-5 px-3 py-3 flex flex-row items-center gap-4 flex-wrap'>
        <input
          placeholder={selectedTab === 'All Partners' ? 'Search by name, phone or email...' : 'Search by name, phone, email or city...'}
          value={searchTerm}
          onChange={handleSearchChange}
          className='border border-gray-200 py-2 px-4 min-w-96 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 flex-1'
        />

        {/* Status Filter Dropdown */}
        <div className="relative">
          <div
            className='border border-gray-200 rounded-lg py-2 px-4 flex flex-row items-center gap-10 cursor-pointer hover:bg-gray-50 min-w-40 justify-between'
            onClick={(e) => {
              e.stopPropagation();
              setShowStatusDropdown(!showStatusDropdown);
              setShowAvailabilityDropdown(false);
            }}
          >
            <h1 className='font-inter font-normal text-gray-700 text-sm leading-6'>
              {statusFilter}
            </h1>
            <RightErrowIcon width={16} height={16} stroke={'#B2B2B2'} className={`transition-transform duration-200 ${showStatusDropdown ? 'rotate-180' : 'rotate-90'}`} />
          </div>

          {showStatusDropdown && (
            <div className='absolute top-12 left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-40'>
              {statusOptions.map((option) => (
                <div
                  key={option}
                  className={`px-4 py-2 cursor-pointer hover:bg-gray-50 text-sm ${statusFilter === option ? 'bg-gray-100 font-medium' : ''}`}
                  onClick={() => handleStatusSelect(option)}
                >
                  {option}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Availability Filter Dropdown */}
        <div className="relative">
          <div
            className='border border-gray-200 rounded-lg py-2 px-4 flex flex-row items-center gap-10 cursor-pointer hover:bg-gray-50 min-w-40 justify-between'
            onClick={(e) => {
              e.stopPropagation();
              setShowAvailabilityDropdown(!showAvailabilityDropdown);
              setShowStatusDropdown(false);
            }}
          >
            <h1 className='font-inter font-normal text-gray-700 text-sm leading-6'>
              {availabilityFilter}
            </h1>
            <DropDownIcon
              width={16}
              height={16}
              stroke={'#B2B2B2'}
              className={`transition-transform duration-200 ${showAvailabilityDropdown ? 'rotate-180' : 'rotate-0'}`}
            />
          </div>


          {showAvailabilityDropdown && (
            <div className='absolute top-12 left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-40'>
              {availabilityOptions.map((option) => (
                <div
                  key={option}
                  className={`px-4 py-2 cursor-pointer hover:bg-gray-50 text-sm ${availabilityFilter === option ? 'bg-gray-100 font-medium' : ''}`}
                  onClick={() => handleAvailabilitySelect(option)}
                >
                  {option}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Clear Filters Button - Show when filters are active */}
        {(statusFilter !== 'All Status' || availabilityFilter !== 'All Availability' || searchTerm) && (
          <button
            onClick={clearFilters}
            className='text-sm text-[#F54900] hover:text-[#d13d00] font-medium px-3 py-2'
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Table with dynamic columns */}
      <div className='mt-4'>
        {
          selectedTab === 'All Partners' ? (
            filteredData.length === 0 ? (
              <div className='bg-white border-2 border-gray-200 rounded-lg p-10 text-center'>
                <p className='text-gray-500 text-lg'>No partners found matching your filters</p>
                <button
                  onClick={clearFilters}
                  className='mt-4 text-[#00A63E] hover:underline'
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <Table
                columns={getColumns()}
                data={getCurrentPageData()}
                showPagination={true}
                currentPage={currentPage}
                totalPages={totalPages}
                totalResults={totalResults}
                onPageChange={handlePageChange}
                rowsPerPage={rowsPerPage}
                emptyMessage={`No ${selectedTab.toLowerCase()} found`}
                maxHeight="500px"
              />
            )
          ) : (
            <div className='bg-white border-2 border-gray-200 rounded-lg overflow-hidden'>
              {filteredPendingData.length === 0 ? (
                <div className='text-center py-10 text-gray-500'>
                  No pending approvals found matching your search.
                </div>
              ) : (
                <>
                  {getPendingCurrentPageData().map((item) => {
                    const waitingDays = getWaitingDays(item.submitted);
                    return (
                      <div key={item.id} className='grid grid-cols-[80px_300px_1fr_1fr_1fr_1fr] border-t border-gray-200 py-4 px-5 transition-colors hover:bg-gray-50'>
                        <div className='flex'>
                          {item.partnerImage ? (
                            <img
                              src={item.partnerImage}
                              alt={item.name}
                              className="w-16 h-16 rounded-full object-cover"
                            />
                          ) : (
                            <div className={`w-16 h-16 ${getAvatarColor(item.name)} flex justify-center items-center rounded-full`}>
                              <p className='text-white font-inter font-bold text-2xl leading-7'>{getInitials(item.name)}</p>
                            </div>
                          )}
                        </div>
                        <div>
                          <div className='flex gap-2 items-center'>
                            <h1 className='font-inter font-bold text-xl text-gray-900 leading-7'>{item?.name || 'Delivery boy name'}</h1>
                            {waitingDays > 4 && (
                              <div className='flex items-center gap-1 bg-red-50 px-2 py-1 rounded-full'>
                                <IIcon width={12} height={12} stroke={'#C10007'} />
                                <p className='font-inter font-medium text-[10px] text-[#C10007] leading-4'>URGENT</p>
                              </div>
                            )}
                          </div>
                          <p className='font-inter font-normal text-gray-500 text-sm mt-1'>Phone</p>
                          <p className='font-inter font-normal text-gray-900 text-sm leading-5'>+91 {item?.phone || '9876543210'}</p>
                          <div className='flex items-center gap-2 mt-1'>
                            <ClockIcon width={16} height={16} stroke={'#6A7282'} />
                            <p className='font-inter font-normal text-gray-600 text-sm leading-5'>Submitted {item.submitted}, {item?.time}</p>
                          </div>
                        </div>
                        <div className='flex flex-col gap-1 justify-center'>
                          <h1 className='font-inter font-normal text-sm text-gray-500 leading-5'>Location</h1>
                          <p className='font-inter font-normal text-sm text-gray-900 leading-5'>
                            {item.address.city}
                          </p>
                          <p className={`font-inter font-normal text-sm ${waitingDays > 2 ? 'text-[#F54900]' : 'text-gray-900'} leading-5`}>{waitingDays} day waiting</p>
                        </div>
                        <div className='flex flex-col gap-2 justify-center'>
                          <h1 className='font-inter font-normal text-sm text-gray-500 leading-5'>Vehicle</h1>
                          <p className='font-inter font-normal text-sm text-gray-900 leading-5'>{item.vehicle}</p>
                        </div>
                        <div className='flex flex-col gap-2 justify-center'>
                          <h1 className='font-inter font-normal text-sm text-gray-500 leading-5'>Documents</h1>
                          <p className='font-inter font-normal text-sm text-gray-900 leading-5'>{item?.documentCount}/4 Uploaded</p>
                        </div>
                        <div className='flex items-center justify-center'>
                          <button className='bg-[#00A63E] rounded-lg px-4 py-2.5 hover:bg-[#008C35] transition-colors'>
                            <p className='font-inter font-normal text-sm text-white leading-5'>Review Application</p>
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  {/* Pagination */}
                  <div className='px-8 py-6 bg-gray-50 border-t border-gray-200 flex justify-between items-center'>
                    <div>
                      <p className='font-inter font-normal text-[13px] text-[#656565] leading-5'>
                        Page {pendingCurrentPage} of {pendingTotalPages} Showing {(pendingCurrentPage - 1) * pendingRowsPerPage + 1}–{Math.min(pendingCurrentPage * pendingRowsPerPage, totalPendingResults)} of {totalPendingResults} results
                      </p>
                    </div>
                    <div className='flex gap-4'>
                      <button
                        onClick={() => handlePendingPageChange(pendingCurrentPage - 1)}
                        disabled={pendingCurrentPage === 1}
                        className={`flex w-30 justify-center items-center border border-gray-200 px-3 py-2 rounded-lg gap-2 transition-colors ${pendingCurrentPage === 1
                          ? 'opacity-50 cursor-not-allowed bg-gray-100'
                          : 'hover:bg-gray-100 cursor-pointer'
                          }`}
                      >
                        <RightErrowIcon width={16} height={16} fill={'black'} className="rotate-180" />
                        <p className='font-inter text-gray-700 font-normal text-[12px] leading-5'>Previous</p>
                      </button>

                      <button
                        onClick={() => handlePendingPageChange(pendingCurrentPage + 1)}
                        disabled={pendingCurrentPage === pendingTotalPages}
                        className={`flex w-30 justify-center items-center border border-gray-200 px-3 py-2 rounded-lg gap-2 transition-colors ${pendingCurrentPage === pendingTotalPages
                          ? 'opacity-50 cursor-not-allowed bg-gray-100'
                          : 'hover:bg-gray-100 cursor-pointer'
                          }`}
                      >
                        <p className='font-inter text-gray-700 font-normal text-[12px] leading-5'>Next</p>
                        <RightErrowIcon width={16} height={16} fill={'#7E6F67'} />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )
        }
      </div>
    </div>
  )
}

export default DeliveryPartners
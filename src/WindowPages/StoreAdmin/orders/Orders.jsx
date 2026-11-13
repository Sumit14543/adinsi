// pages/Orders.jsx
import React, { useState, useEffect } from 'react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { PhoneIcon, ViewIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import TableFilter from '../../../components/DeshBoardComponents/TableFilter';
import {
  dummyOrdersData,
  statusFilters,
  generateFilterConfig
} from '../../../constants/orderConstants';
import DropDownFiltersContainer from '../../../components/DeshBoardComponents/DropDownFiltesContainer'; // Fix typo in import
import { useDashboard } from '../../../hooks/useDashboard';
import { useLocation, useNavigate } from 'react-router-dom';
import AssignDeliveryModal from '../../../components/DeshBoardComponents/common/AssignDeliveryModal';
import ConfirmationDialog from '../../../components/DeshBoardComponents/common/ConfirmationDialog';
import { toast } from 'sonner';

const Orders = () => {
  const [ordersData, setOrdersData] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [selectedStatus, setSelectedStatus] = useState('All');

  const navigate = useNavigate();
  const location = useLocation();


  // New state for dropdown filters
  const [filters, setFilters] = useState({
    paymentType: 'All',
    dateRange: { startDate: '', endDate: '' },
    searchTerm: ''
  });

  // Assign Partner Modal & Confirmation State
  const activeDeliveryPartners = [
    // Online partners
    {
      status: 'online',
      name: 'Faizan Khan',
      numOfOrders: 3,
      partnerImage: 'https://randomuser.me/api/portraits/men/32.jpg',
      phone: '+91 9876543210'
    },
    {
      status: 'online',
      name: 'Rajesh Kumar',
      numOfOrders: 5,
      partnerImage: 'https://randomuser.me/api/portraits/men/45.jpg',
      phone: '+91 9876543211'
    },
    {
      status: 'online',
      name: 'Priya Sharma',
      numOfOrders: 2,
      partnerImage: 'https://randomuser.me/api/portraits/women/68.jpg',
      phone: '+91 9876543212'
    },
    // Offline partners
    {
      status: 'offline',
      name: 'Amit Patel',
      numOfOrders: 0,
      partnerImage: 'https://randomuser.me/api/portraits/men/22.jpg',
      phone: '+91 9876543213'
    },
    {
      status: 'offline',
      name: 'Sunita Reddy',
      numOfOrders: 1,
      partnerImage: 'https://randomuser.me/api/portraits/women/44.jpg',
      phone: '+91 9876543214'
    },
    {
      status: 'offline',
      name: 'Vikram Singh',
      numOfOrders: 4,
      partnerImage: 'https://randomuser.me/api/portraits/men/56.jpg',
      phone: '+91 9876543215'
    }
  ];

  const [selectedOrderForAssign, setSelectedOrderForAssign] = useState(null);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
  const [assignedPartnerInfo, setAssignedPartnerInfo] = useState(null);

  const handleOpenAssignModal = (order) => {
    setSelectedOrderForAssign(order);
    setIsAssignModalOpen(true);
  };

  const handleAssignPartner = (partner) => {
    if (!selectedOrderForAssign) return;

    // Update order in state
    setOrdersData(prev => prev.map(o => {
      if (o.id === selectedOrderForAssign.id) {
        return {
          ...o,
          assignTo: partner.name,
          assignToPhoneNumber: partner.phone,
          assignToImage: partner.partnerImage
        };
      }
      return o;
    }));

    setAssignedPartnerInfo({
      partnerName: partner.name,
      orderId: selectedOrderForAssign.id
    });

    setIsAssignModalOpen(false);
    setIsConfirmationModalOpen(true);
    toast.success(`Partner ${partner.name} assigned to order ${selectedOrderForAssign.id}`);
  };

  const handleConfirmationClose = () => {
    setIsConfirmationModalOpen(false);
    setAssignedPartnerInfo(null);
    setSelectedOrderForAssign(null);
  };

  // Generate filter config dynamically based on data
  const filterConfig = generateFilterConfig(statusFilters, dummyOrdersData, "All");

  // Fetch orders data
  useEffect(() => {
    fetchOrders();
  }, [currentPage]);

  // Apply filters when any filter changes
  useEffect(() => {
    applyAllFilters();
  }, [selectedStatus, filters, ordersData]);

  // Sync status if navigated from sidebar with status state
  useEffect(() => {
    if (location.state?.status) {
      setSelectedStatus(location.state.status);
    }
  }, [location.state]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      // Simulate API call
      setTimeout(() => {
        setOrdersData(dummyOrdersData);
        setTotalResults(dummyOrdersData.length);
        setTotalPages(Math.ceil(dummyOrdersData.length / 10));
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrdersData(dummyOrdersData);
      setTotalResults(dummyOrdersData.length);
      setLoading(false);
    }
  };

  // Apply all filters (status, payment type, date range, search)
  const applyAllFilters = () => {
    let filtered = [...ordersData];

    // Filter by status
    if (selectedStatus !== 'All' && selectedStatus) {
      filtered = filtered.filter(order => order.status === selectedStatus);
    }

    // Filter by payment type
    if (filters.paymentType !== 'All') {
      filtered = filtered.filter(order => order.paymentType === filters.paymentType);
    }

    // Filter by date range
    if (filters.dateRange.startDate && filters.dateRange.endDate) {
      filtered = filtered.filter(order => {
        // Convert paymentDate (e.g., "15 Jun") to comparable format
        // This is a simplified example - you might need to parse dates properly
        const orderDate = new Date(order.paymentDate + ' 2024');
        const start = new Date(filters.dateRange.startDate);
        const end = new Date(filters.dateRange.endDate);
        return orderDate >= start && orderDate <= end;
      });
    }

    // Filter by search term
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(order =>
        order.id.toLowerCase().includes(term) ||
        order.customer.toLowerCase().includes(term) ||
        order.phone.includes(term)
      );
    }

    setFilteredOrders(filtered);
    setTotalResults(filtered.length);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleTabChange = (tabName, tabData) => {
    setSelectedStatus(tabData.status);
  };

  // Dropdown filter handlers
  const handlePaymentTypeChange = (type) => {
    setFilters(prev => ({ ...prev, paymentType: type }));
  };

  const handleDateRangeChange = (range) => {
    setFilters(prev => ({ ...prev, dateRange: range }));
  };

  const handleSearch = (term) => {
    setFilters(prev => ({ ...prev, searchTerm: term }));
  };

  // Status badge color mapping function
  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-[#F8F8F8] text-[#496B5B]';
      case 'Preparing': return 'bg-[#E2DFF2] text-[#4A435C]';
      case 'Packing': return 'bg-purple-100 text-purple-800';
      case 'Packed': return 'bg-indigo-100 text-indigo-800';
      case 'Out for Delivery': return 'bg-[#FFF0DF] text-[#9D633E]';
      case 'Pending': return 'bg-[#E9E9E9] text-[#313131]';
      case 'Confirmed': return 'bg-blue-100 text-blue-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Payment badge color mapping
  const getPaymentColor = (payment) => {
    switch (payment) {
      case 'Paid': return 'text-[#16A34A]';
      case 'Pending': return 'text-yellow-600';
      case 'Unpaid': return 'text-red-600';
      case 'Refunded': return 'text-gray-600';
      default: return 'text-gray-800';
    }
  };

  const handleManageOrder = (order) => {
    console.log('Manage clicked for order:', order.id);
    // Use absolute path with leading slash
    navigate('/dashboard/order-details', {
      state: { orderData: order }
    });

    // If you want to pass order ID:
    // navigate(`/dashboard/order-details/${order.id}`);
  };

  // Define columns configuration
  const columns = [
    {
      id: 'orderId',
      header: 'Order ID',
      accessor: 'id',
      headerClassName:" flex justify-center",
      cellClassName: 'text-sm font-medium text-gray-900 ',
      render: (row) => (
        <div className='flex flex-col gap-1 items-center justify-center'>
          <p className='font-medium font-inter text-sm text-secondary'>{row.id}</p>
          <p className='font-inter font-normal text-xs text-[#757579]'>
            {row.paymentDate}, {row.paymentTime}
          </p>
        </div>
      )
    },
    {
      id: 'customer',
      header: 'Customer',
      headerClassName:" flex justify-center",
      accessor: 'customer',
      render: (row) => (
        <div className="flex flex-col items-center gap-1">
          <p className='font-inter font-medium text-sm'>{row.customer}</p>
          <div className='flex flex-row gap-1 justify-center items-center font-inter font-normal text-[#7E6F67] text-xs'>
            <PhoneIcon width={14} height={14} stroke={'currentColor'} />
            <p>{row.phone}</p>
          </div>
        </div>
      )
    },
    {
      id: 'items',
      header: 'Items',
      accessor: 'items',
      headerClassName:" flex justify-center",
      cellClassName: 'text-sm font-inter font-medium text-[#292929]',
      render: (row) => (
        <div className='flex flex-col justify-center items-center gap-1'>
          <p><span className="font-medium">{row.items}</span> items</p>
          <div className='flex flex-row gap-1 py-1 px-2 text-[#747474] justify-center border border-[#E9E9E9] rounded-md items-center'>
            <p className='text-[13px] font-normal font-inter'>{row.action}</p>
            <ViewIcon width={14} height={14} stroke={'#747474'} />
          </div>
        </div>
      )
    },
    {
      id: 'orderStatus',
      header: 'Order Status',
      accessor: 'status',
      render: (row) => (
        <span className={`px-3 py-1 inline-flex text-[12px] font-medium font-inter leading-5 rounded-xl ${getStatusColor(row.status)}`}>
          {row.status}
        </span>
      )
    },
    {
      id: 'assignTo',
      header: 'Assign To',
      accessor: 'assignTo',
      headerClassName: "flex justify-center",

      render: (row) => {
        const isEmpty = !row.assignTo || row.assignTo === '';
        if (isEmpty) {
          return (
            <button
              type="button"
              onClick={() => handleOpenAssignModal(row)}
              className="border py-2 px-3 justify-center items-center flex rounded-[10px] text-xs font-medium cursor-pointer transition-all bg-[#B84F0A33]/40 border-[#B84F0A33]/90 text-[#B84F0A] hover:bg-[#B84F0A33]/60"
              title="Click to assign delivery partner"
            >
              Assign Partner
            </button>
          );
        }
        return (
          <div className="border py-2 px-3 justify-center items-center flex rounded-[10px] text-xs font-medium bg-light border-[#E9E9E9] text-dark select-none">
            {row.assignTo}
          </div>
        );
      }
    },
    {
      id: 'payment',
      header: 'Payment',
      accessor: 'payment',
      cellClassName: 'text-sm',
      headerClassName:" flex justify-center",

      render: (row) => (
        <div className='px-4 py-1 flex flex-col justify-center  gap-1 font-inter font-medium text-[16px] leading-5 rounded-full'>
          <p>₹ {row.paymentAmount}</p>
          <div className='flex flex-row gap-2  items-center'>
            <div className='py-0.5 min-w-15 flex justify-center font-inter uppercase font-bold text-dark border border-[#E9E6E2] rounded-sm text-[10px] items-center'>
              <p>{row.paymentType}</p>
            </div>
            <p className={`font-inter text-[16px] font-medium ${getPaymentColor(row.payment)}`}>
              {row.payment}
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'action',
      header: 'Action',
      headerClassName:" flex justify-center",
      accessor: 'action',
      render: (row) => {
        return (
          <div className='flex hover:bg-gray-100 flex-row items-center justify-center py-3 px-2 border-[#E9E9E9] hover:border-gray-300 gap-3 border rounded-[10px]'>
            <button
              className="text-dark font-inter font-semibold text-xs"
              onClick={() => handleManageOrder(row)}
            >
              Manage
            </button>
            <EditIcon />
          </div>
        );
      }
    }
  ];

  // Paginate filtered data
  const paginatedData = filteredOrders.slice(
    (currentPage - 1) * 10,
    currentPage * 10
  );

  return (
    <div className="flex-1 px-4  py-4 bg-gray-50 min-h-screen">
      {/* Dropdown Filters Container */}
      <div className='flex flex-row items-center justify-between'>
        <div>
          <h1 className='font-inter font-bold text-dark text-2xl leading-8 '>Orders Management</h1>
          <p className='font-inter text-gray text-sm font-normal'>Manage incoming customer orders</p>
        </div>
        <DropDownFiltersContainer

          onPaymentTypeChange={handlePaymentTypeChange}
          onDateRangeChange={handleDateRangeChange}
          onSearch={handleSearch}
          paymentTypes={['All', 'ONLINE', 'COD', 'UPI', 'CARD']}
        />
      </div>

      {/* Status Filter Tabs */}
      <TableFilter
        filterData={filterConfig.filterData}
        initialTab={filterConfig.initialTab}
        onTabChange={handleTabChange}
        badgeKey="badge"
        nameKey="name"
        idKey="id"
      />

      {/* Data Table */}
      <DataTable
        title="Orders Management"
        data={paginatedData}
        columns={columns}
        showPagination={true}
        currentPage={currentPage}
        totalPages={Math.ceil(totalResults / 10)}
        totalResults={totalResults}
        onPageChange={(page) => setCurrentPage(page)}
        isLoading={loading}
        emptyMessage="No orders found"
        rowsPerPage={10}
      />

      {/* Assign Delivery Modal */}
      <AssignDeliveryModal
        isOpen={isAssignModalOpen}
        onClose={() => {
          setIsAssignModalOpen(false);
          setSelectedOrderForAssign(null);
        }}
        onAssign={handleAssignPartner}
        activeDeliveryPartners={activeDeliveryPartners}
        orderId={selectedOrderForAssign?.id || '#ORD-001'}
        initiallyAssignedPartner={
          selectedOrderForAssign?.assignTo
            ? {
                name: selectedOrderForAssign.assignTo,
                status: 'online'
              }
            : null
        }
      />

      {/* Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={isConfirmationModalOpen}
        onClose={handleConfirmationClose}
        orderId={assignedPartnerInfo?.orderId || selectedOrderForAssign?.id || '#ORD-001'}
        partnerName={assignedPartnerInfo?.partnerName || 'Faizan Khan'}
      />

    </div>
  );
};

export default Orders;
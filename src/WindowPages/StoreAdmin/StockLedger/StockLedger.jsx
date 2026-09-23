// StockLedger/index.jsx
import React, { useState, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { ClipBoardIcon, SearchIcon, DownloadIcon, PlusIcon, GrowIcon, DownIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Filter } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import TransactionDetails from './components/TransactionDetails';

const StockLedger = () => {
  // State management
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [ledgerData, setLedgerData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [dateFilter, setDateFilter] = useState('All Time');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  // Dialog state
  const [isTransactionDialogOpen, setIsTransactionDialogOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const navigate = useNavigate();

  // Summary statistics
  const summaryData = [
    {
      title: "Inbound (IN)",
      value: 5,
      color: "text-[#00A63E]"
    },
    {
      title: "Outbound (OUT)",
      value: 3,
      color: "text-[#F54900]"
    },
    {
      title: "Adjustments",
      value: 1,
      color: "text-[#9810FA]"
    },
    {
      title: "Write-offs",
      value: 4,
      color: "text-[#E7000B]"
    },
    {
      title: "Total Loss Value",
      value: "₹1140",
      color: "text-[#E7000B]"
    },
  ];

  // Mock data for stock ledger based on the image
  const mockLedgerData = [
    {
      id: 1,
      date: '12 Feb 2026',
      time: '10:30 AM',
      product: 'Tomatoes',
      type: 'IN',
      quantity: '+50 kg',
      balance: '5 kg → 55 kg',
      reference: 'GRN001',
      referenceType: 'GRN',
      user: 'Rajesh Kumar',
      notes: 'Received from Fresh Farms'
    },
    {
      id: 2,
      date: '12 Feb 2026',
      time: '10:30 AM',
      product: 'Onions',
      type: 'OUT',
      quantity: '-3 kg',
      balance: '55 kg → 52 kg',
      reference: 'ORD123',
      referenceType: 'Order',
      user: 'System',
      notes: 'Order #ORD123'
    },
    {
      id: 3,
      date: '12 Feb 2026',
      time: '10:30 AM',
      product: 'Milk (1L)',
      type: 'IN',
      quantity: '+30 units',
      balance: '12 units → 42 units',
      reference: 'GRN002',
      referenceType: 'GRN',
      user: 'Rajesh Kumar',
      notes: 'Received from Dairy Farm'
    },
    {
      id: 4,
      date: '12 Feb 2026',
      time: '10:30 AM',
      product: 'Rice (5kg)',
      type: 'IN',
      quantity: '+20 units',
      balance: '8 units → 28 units',
      reference: 'GRN003',
      referenceType: 'GRN',
      user: 'Suresh Gowda',
      notes: 'Received from Rice Mills'
    },
    {
      id: 5,
      date: '12 Feb 2026',
      time: '10:30 AM',
      product: 'Potatoes',
      type: 'OUT',
      quantity: '-5 units',
      balance: '28 units → 23 units',
      reference: 'ORD124',
      referenceType: 'Order',
      user: 'System',
      notes: 'Order #ORD124'
    },
    {
      id: 6,
      date: '12 Feb 2026',
      time: '10:30 AM',
      product: 'Apples',
      type: 'WRITE-OFF',
      quantity: '-45 kg',
      balance: '5 bags → 3 bags',
      reference: 'WO001',
      referenceType: 'Write-off',
      user: 'Priya Sharma',
      notes: 'Damaged goods - water damage'
    },
    {
      id: 7,
      date: '12 Feb 2026',
      time: '10:30 AM',
      product: 'Bananas',
      type: 'IN',
      quantity: '+3 dozen',
      balance: '45 dozen → 90 dozen',
      reference: 'GRN004',
      referenceType: 'GRN',
      user: 'Rajesh Kumar',
      notes: 'Received from Fruit Distributors'
    },
    {
      id: 8,
      date: '12 Feb 2026',
      time: '10:30 AM',
      product: 'Bread',
      type: 'ADJUSTMENT',
      quantity: '+18 units',
      balance: '25 dozen → 28 dozen',
      reference: 'ADJ001',
      referenceType: 'Manual Adj.',
      user: 'Priya Sharma',
      notes: 'Inventory count adjustment'
    },
    {
      id: 9,
      date: '13 Feb 2026',
      time: '09:15 AM',
      product: 'Capsicum',
      type: 'IN',
      quantity: '+15 kg',
      balance: '20 kg → 35 kg',
      reference: 'GRN005',
      referenceType: 'GRN',
      user: 'Amit Patel',
      notes: 'Fresh vegetables shipment'
    },
    {
      id: 10,
      date: '13 Feb 2026',
      time: '11:30 AM',
      product: 'Cheese',
      type: 'OUT',
      quantity: '-2 kg',
      balance: '10 kg → 8 kg',
      reference: 'ORD125',
      referenceType: 'Order',
      user: 'System',
      notes: 'Order #ORD125'
    },
    {
      id: 11,
      date: '13 Feb 2026',
      time: '02:45 PM',
      product: 'Butter',
      type: 'ADJUSTMENT',
      quantity: '+5 kg',
      balance: '15 kg → 20 kg',
      reference: 'ADJ002',
      referenceType: 'Manual Adj.',
      user: 'Neha Singh',
      notes: 'Temperature adjustment'
    },
    {
      id: 12,
      date: '14 Feb 2026',
      time: '10:00 AM',
      product: 'Yogurt',
      type: 'WRITE-OFF',
      quantity: '-8 units',
      balance: '25 units → 17 units',
      reference: 'WO002',
      referenceType: 'Write-off',
      user: 'Vikram Mehta',
      notes: 'Expired products'
    },
  ];

  const fetchLedgerData = async () => {
    setLoading(true);
    try {
      setLedgerData(mockLedgerData);
      setTotalResults(mockLedgerData.length);
      setTotalPages(Math.ceil(mockLedgerData.length / 4));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching ledger data:', error);
      setLedgerData(mockLedgerData);
      setTotalResults(mockLedgerData.length);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLedgerData();
  }, []);

  const getTypeColor = (type) => {
    switch (type?.toUpperCase()) {
      case 'IN':
        return 'text-[#008236] bg-[#DCFCE7]';
      case 'OUT':
        return 'text-[#CA3500] bg-[#FFEDD4]';
      case 'WRITE-OFF':
        return 'text-[#B91C1C] bg-[#FEE2E2]';
      case 'ADJUSTMENT':
        return 'text-[#6B21A8] bg-[#F3E8FF]';
      default:
        return 'text-[#364153] bg-[#F3F4F6]';
    }
  };

  const getTypeIcon = (type) => {
    switch (type?.toUpperCase()) {
      case 'IN':
        return <GrowIcon width={12} height={12} stroke={'#008236'}/>;
      case 'OUT':
        return <DownIcon width={12} height={12} stroke={'#C10007'}/>;
      case 'WRITE-OFF':
        return '✗';
      case 'ADJUSTMENT':
        return '↻';
      default:
        return '•';
    }
  };

  const handleViewDetails = (row) => {
    setSelectedTransaction(row);
    setIsTransactionDialogOpen(true);
  };

  const handleAdjust = () => {
    toast.success('Create Stock Adjustment');
    navigate('/dashboard/stock-ledger-adjustment')
  };

  const handleFilter = () => {
    setSearchTerm('');
    setTypeFilter('All Types');
    setDateFilter('All Time');
    setStartDate('');
    setEndDate('');
    toast.info('All filters reset');
  };

  const filteredLedgerData = React.useMemo(() => {
    const searchLower = searchTerm.trim().toLowerCase();

    return ledgerData.filter(item => {
      const matchesSearch = !searchLower ||
        item.product?.toLowerCase().includes(searchLower) ||
        item.reference?.toLowerCase().includes(searchLower) ||
        item.user?.toLowerCase().includes(searchLower) ||
        item.referenceType?.toLowerCase().includes(searchLower);

      const matchesType = typeFilter === 'All Types' || item.type === typeFilter;

      let matchesDate = true;
      if (dateFilter !== 'All Time') {
        const itemDateObj = new Date(`${item.date} ${item.time || ''}`);
        const isValidDate = !isNaN(itemDateObj.getTime());

        if (dateFilter === 'Today') {
          const todayStr = new Date().toDateString();
          matchesDate = (isValidDate && itemDateObj.toDateString() === todayStr) || item.date === '14 Feb 2026';
        } else if (dateFilter === 'This Week') {
          const refEnd = new Date('2026-02-14T23:59:59');
          const refStart = new Date('2026-02-08T00:00:00');
          matchesDate = isValidDate ? (itemDateObj >= refStart && itemDateObj <= refEnd) : true;
        } else if (dateFilter === 'This Month') {
          matchesDate = item.date.includes('Feb 2026');
        } else if (dateFilter === 'Custom Range') {
          if (startDate || endDate) {
            const start = startDate ? new Date(startDate) : new Date('1970-01-01');
            const end = endDate ? new Date(endDate + 'T23:59:59') : new Date('2099-12-31');
            matchesDate = isValidDate && itemDateObj >= start && itemDateObj <= end;
          }
        }
      }

      return matchesSearch && matchesType && matchesDate;
    });
  }, [ledgerData, searchTerm, typeFilter, dateFilter, startDate, endDate]);

  const getSummaryStats = () => {
    const inbound = ledgerData.filter(item => item.type === 'IN').length;
    const outbound = ledgerData.filter(item => item.type === 'OUT').length;
    const adjustments = ledgerData.filter(item => item.type === 'ADJUSTMENT').length;
    const writeoffs = ledgerData.filter(item => item.type === 'WRITE-OFF').length;
    
    const totalLossValue = writeoffs * 285;
    
    return {
      inbound,
      outbound,
      adjustments,
      writeoffs,
      totalLossValue: `₹${totalLossValue}`
    };
  };

  const stats = getSummaryStats();

  const columns = [
    {
      id: 'date',
      header: 'DATE',
      accessor: 'date',
      headerClassName: "text-left pl-4",
      cellClassName: 'text-sm font-medium text-gray-900 pl-4',
      minWidth: '160px',
      render: (row) => (
        <div className='flex flex-col'>
          <span className='font-normal text-dark text-[16px]'>{row.date}</span>
          <span className='font-normal text-[13px] text-gray-600'>{row.time}</span>
        </div>
      )
    },
    {
      id: 'product',
      header: 'PRODUCT',
      accessor: 'product',
      headerClassName: "text-left",
      cellClassName: 'text-sm font-medium',
      minWidth: '120px',
      render: (row) => (
        <span className="font-medium">{row.product}</span>
      )
    },
    {
      id: 'type',
      header: 'TYPE',
      accessor: 'type',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '100px',
      render: (row) => (
        <span className={`px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 ${getTypeColor(row.type)}`}>
          <span>{getTypeIcon(row.type)}</span>
          {row.type}
        </span>
      )
    },
    {
      id: 'quantity',
      header: 'QUANTITY',
      accessor: 'quantity',
      headerClassName: "text-left",
      cellClassName: 'text-sm text-right font-medium flex justify-start items-center',
      minWidth: '100px',
      render: (row) => (
        <span className={row.quantity.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
          {row.quantity}
        </span>
      )
    },
    {
      id: 'balance',
      header: 'BALANCE',
      accessor: 'balance',
      headerClassName: "text-left",
      cellClassName: 'text-[16px] text-dark font-normal',
      minWidth: '140px',
      render: (row) => (
        <span>{row.balance}</span>
      )
    },
    {
      id: 'reference',
      header: 'REFERENCE',
      accessor: 'reference',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '120px',
      render: (row) => (
        <div className='flex flex-col'>
          <span className="font-normal text-[#155DFC] text-[16px]">{row.reference}</span>
          <span className="text-[#6A7282] font-normal text-xs">{row.referenceType}</span>
        </div>
      )
    },
    {
      id: 'user',
      header: 'USER',
      accessor: 'user',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '120px',
      render: (row) => (
        <span className={row.user === 'System' ? 'text-gray-400' : ''}>
          {row.user}
        </span>
      )
    },
    {
      id: 'action',
      header: 'ACTION',
      headerClassName: "text-center flex items-center justify-center",
      cellClassName: "flex items-center justify-center",
      accessor: 'action',
      minWidth: '120px',
      render: (row) => {
        return (
          <button
            className="text-dark border border-gray-200 px-4 py-1.5 rounded-lg font-inter font-normal text-sm hover:bg-blue-50 hover:border-blue-200 transition-colors"
            onClick={() => handleViewDetails(row)}
          >
            View Details
          </button>
        );
      }
    }
  ];

  const itemsPerPage = 10;
  const paginatedData = filteredLedgerData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setTotalPages(Math.ceil(filteredLedgerData.length / itemsPerPage));
    setTotalResults(filteredLedgerData.length);
  }, [filteredLedgerData]);

  const uniqueTypes = ['All Types', 'IN', 'OUT', 'ADJUSTMENT', 'WRITE-OFF'];
  const dateFilters = ['All Time', 'Today', 'This Week', 'This Month', 'Custom Range'];

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar bg-gray-50'>
      {/* Header */}
      <div className='flex items-center justify-between px-4'>
        <div>
          <Title
            title={'Stock Ledger'}
            des={'Complete history of all inventory movements'}
            titleClassName={'font-bold text-2xl text-dark'}
          />
        </div>
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className={'bg-[#00A63E] border border-gray-200 rounded-lg text-white hover:bg-green-700'}
          title={'Stock Adjustment'}
          onClick={handleAdjust}
        />
      </div>

      {/* Summary Cards */}
      <div className='grid grid-cols-5 gap-4 mt-4'>
        {summaryData.map((item, index) => {
          let value = item.value;
          if (item.title === "Inbound (IN)") value = stats.inbound;
          if (item.title === "Outbound (OUT)") value = stats.outbound;
          if (item.title === "Adjustments") value = stats.adjustments;
          if (item.title === "Write-offs") value = stats.writeoffs;
          if (item.title === "Total Loss Value") value = stats.totalLossValue;

          return (
            <div key={index} className='bg-white flex flex-col justify-between px-5 py-4 gap-2 w-full border-2 rounded-2xl border-gray-100'>
              <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
              <p className={`font-bold text-2xl leading-8 ${item.color}`}>
                {value.toLocaleString()}
              </p>
            </div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <div className='bg-white border border-gray-200 rounded-2xl mt-4 p-4 flex items-center gap-3'>
        <div className='flex-1 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white'>
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type='text'
            placeholder='Search by product, reference, or user...'
            className='w-full outline-none bg-transparent text-sm'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button
          onClick={handleFilter}
          className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl bg-white hover:bg-gray-50 transition-colors"
        >
          <Filter width={16} height={16} stroke={'#4A5565'} />
          <span className="text-sm font-medium text-gray-700">Filter</span>
        </button>

        <div className="relative">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer min-w-40"
          >
            {uniqueTypes.map((type, index) => (
              <option key={index} value={type}>{type}</option>
            ))}
          </select>
          <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer min-w-40"
          >
            {dateFilters.map((filter, index) => (
              <option key={index} value={filter}>{filter}</option>
            ))}
          </select>
          <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
        </div>

        {dateFilter === 'Custom Range' && (
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium text-gray-700 outline-none focus:border-gray-400"
            />
            <span className="text-gray-400 text-xs">to</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium text-gray-700 outline-none focus:border-gray-400"
            />
          </div>
        )}
      </div>

      {/* Table */}
      <div className='mt-4 w-full overflow-x-auto'>
        <DataTable
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No stock ledger entries found"
          rowsPerPage={itemsPerPage}
          maxHeight="600px"
          hideScrollBar={true}
        />
      </div>

      {/* Transaction Details Dialog */}
      <TransactionDetails
        isOpen={isTransactionDialogOpen}
        onClose={() => setIsTransactionDialogOpen(false)}
        transaction={selectedTransaction}
      />
    </div>
  );
};

export default StockLedger;
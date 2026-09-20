import React, { useState, useEffect } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { ClipBoardIcon, PlusIcon, SearchIcon } from '../../../assets/SvgIcons/SvgIcons'
import { ChevronDown } from 'lucide-react'
import DataTable from '../../../components/DeshBoardComponents/DataTable'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

const CycleCount = () => {
  // State management
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [cycleData, setCycleData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');

  const navigate = useNavigate();

  // Mock data for cycle count - 20 records
  const mockCycleData = [
    {
      countId: 'CC001',
      scheduledDate: '08 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Priya Sharma',
      items: 8,
      variance: '±3',
      status: 'Completed',
      completedDate: '10 Feb 2026',
    },
    {
      countId: 'CC002',
      scheduledDate: '08 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Rajesh Kumar',
      items: 12,
      variance: 'No Variance',
      status: 'Partial',
      completedDate: '08 Feb 2026',
    },
    {
      countId: 'CC003',
      scheduledDate: '08 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: '-',
      items: 10,
      variance: 'No Variance',
      status: 'Pending',
      completedDate: '-',
    },
    {
      countId: 'CC004',
      scheduledDate: '08 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Suresh Gowda',
      items: 15,
      variance: '±5',
      status: 'Completed',
      completedDate: '-',
    },
    {
      countId: 'CC005',
      scheduledDate: '08 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Priya Sharma',
      items: 20,
      variance: '±2',
      status: 'Returned',
      completedDate: '08 Feb 2026',
    },
    {
      countId: 'CC006',
      scheduledDate: '08 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Rajesh Kumar',
      items: 15,
      variance: '±5',
      status: 'Pending',
      completedDate: '08 Feb 2026',
    },
    {
      countId: 'CC007',
      scheduledDate: '08 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Rajesh Kumar',
      items: 10,
      variance: 'No Variance',
      status: 'Completed',
      completedDate: '08 Feb 2026',
    },
    {
      countId: 'CC008',
      scheduledDate: '08 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Priya Sharma',
      items: 12,
      variance: 'No Variance',
      status: 'Completed',
      completedDate: '08 Feb 2026',
    },
    {
      countId: 'CC009',
      scheduledDate: '09 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Amit Patel',
      items: 25,
      variance: '±8',
      status: 'In Progress',
      completedDate: '-',
    },
    {
      countId: 'CC010',
      scheduledDate: '09 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Neha Singh',
      items: 18,
      variance: '±4',
      status: 'Scheduled',
      completedDate: '-',
    },
    {
      countId: 'CC011',
      scheduledDate: '09 Feb 2026',
      scheduledBy: 'Manager',
      countedBy: 'Vikram Mehta',
      items: 30,
      variance: '±12',
      status: 'Completed',
      completedDate: '10 Feb 2026',
    },
    {
      countId: 'CC012',
      scheduledDate: '10 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Priya Sharma',
      items: 22,
      variance: '±6',
      status: 'Scheduled',
      completedDate: '-',
    },
    {
      countId: 'CC013',
      scheduledDate: '10 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Rajesh Kumar',
      items: 14,
      variance: 'No Variance',
      status: 'Completed',
      completedDate: '11 Feb 2026',
    },
    {
      countId: 'CC014',
      scheduledDate: '10 Feb 2026',
      scheduledBy: 'Manager',
      countedBy: 'Suresh Gowda',
      items: 28,
      variance: '±9',
      status: 'In Progress',
      completedDate: '-',
    },
    {
      countId: 'CC015',
      scheduledDate: '11 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Amit Patel',
      items: 16,
      variance: 'No Variance',
      status: 'Scheduled',
      completedDate: '-',
    },
    {
      countId: 'CC016',
      scheduledDate: '11 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Neha Singh',
      items: 24,
      variance: '±7',
      status: 'Pending',
      completedDate: '-',
    },
    {
      countId: 'CC017',
      scheduledDate: '11 Feb 2026',
      scheduledBy: 'Manager',
      countedBy: 'Vikram Mehta',
      items: 35,
      variance: '±15',
      status: 'Completed',
      completedDate: '12 Feb 2026',
    },
    {
      countId: 'CC018',
      scheduledDate: '12 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Priya Sharma',
      items: 19,
      variance: '±3',
      status: 'Scheduled',
      completedDate: '-',
    },
    {
      countId: 'CC019',
      scheduledDate: '12 Feb 2026',
      scheduledBy: 'Admin',
      countedBy: 'Rajesh Kumar',
      items: 27,
      variance: '±8',
      status: 'Returned',
      completedDate: '13 Feb 2026',
    },
    {
      countId: 'CC020',
      scheduledDate: '12 Feb 2026',
      scheduledBy: 'Manager',
      countedBy: 'Suresh Gowda',
      items: 32,
      variance: '±11',
      status: 'Completed',
      completedDate: '13 Feb 2026',
    },
  ];

  const badgeData = [
    {
      title: "Total Counts",
      value: 20,
      color: "text-dark"
    },
    {
      title: "Scheduled",
      value: 4,
      color: "text-[#F54900]"
    },
    {
      title: "In Progress",
      value: 2,
      color: "text-[#00A63E]"
    },
    {
      title: "Completed",
      value: 9,
      color: "text-[#9810FA]"
    },
    {
      title: "Total Variance",
      value: 15,
      color: "text-[#E7000B]"
    },
  ];

  const fetchCycleCounts = async () => {
    setLoading(true);
    try {
      // Simulate API call
      setTimeout(() => {
        setCycleData(mockCycleData);
        setTotalResults(mockCycleData.length);
        setTotalPages(Math.ceil(mockCycleData.length / 4)); // 4 items per page as per image
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching cycle counts:', error);
      setCycleData(mockCycleData);
      setTotalResults(mockCycleData.length);
      setLoading(false);
    }
  };

  // Fetch cycle counts data
  useEffect(() => {
    fetchCycleCounts();
  }, [currentPage]);

  const getValueColor = (title) => {
    switch (title) {
      case "Total Counts":
        return "text-dark";
      case "Scheduled":
        return "text-[#F54900]";
      case "In Progress":
        return "text-[#00A63E]";
      case "Completed":
        return "text-[#9810FA]";
      case "Total Variance":
        return "text-[#E7000B]";
      default:
        return 'text-dark';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'text-[#008236] bg-[#DCFCE7]';
      case 'pending':
        return 'text-[#CA3500] bg-[#FFEDD4]';
      case 'partial':
        return 'text-[#6B21A8] bg-[#F3E8FF]';
      case 'returned':
        return 'text-[#B91C1C] bg-[#FEE2E2]';
      case 'in progress':
        return 'text-[#1E40AF] bg-[#DBEAFE]';
      case 'scheduled':
        return 'text-[#854D0E] bg-[#FEF9C3]';
      default:
        return 'text-[#364153] bg-[#F3F4F6]';
    }
  };

  const getVarianceColor = (variance) => {
    if (variance === 'No Variance') {
      return 'text-green-600';
    }
    return 'text-orange-600';
  };

  const handleViewDetails = (row) => {
    console.log('View details:', row);
    navigate('/dashboard/cycle-count-detail', { state: { cycleCount: row } });
  };

  const handleScheduleCount = () => {
    toast.info("Schedule new cycle count");
    navigate('/dashboard/cycle-schedule-count');
  };

  // Filter cycle counts based on search
  const filteredCycleData = cycleData.filter(item => {
    const matchesSearch = searchTerm === '' ||
      item.countId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.scheduledBy?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.countedBy && item.countedBy !== '-' && item.countedBy.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.status?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All Status' || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Define columns for cycle count with increased minWidth
  const columns = [
    {
      id: 'countId',
      header: 'COUNT ID',
      accessor: 'countId',
      headerClassName: "text-left pl-4",
      cellClassName: 'text-sm font-medium text-gray-900 pl-4',
      minWidth: '100px',
      render: (row) => (
        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 rounded-lg flex justify-center items-center bg-[#d7e7fc]'>
            <ClipBoardIcon width={20} height={20} stroke={'#155DFC'} />
          </div>
          <span className="font-medium text-gray-900">{row.countId}</span>
        </div>
      )
    },
    {
      id: 'scheduledDate',
      header: 'SCHEDULED DATE',
      accessor: 'scheduledDate',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '100px',
      render: (row) => (
        <span>{row.scheduledDate}</span>
      )
    },
    {
      id: 'scheduledBy',
      header: 'SCHEDULED BY',
      accessor: 'scheduledBy',
      headerClassName: "text-left",
      cellClassName: 'text-sm',
      minWidth: '100px',
      render: (row) => (
        <span>{row.scheduledBy}</span>
      )
    },
    {
      id: 'countedBy',
      header: 'COUNTED BY',
      accessor: 'countedBy',
      headerClassName: "text-left",

      cellClassName: 'text-sm',
      minWidth: '100px',
      render: (row) => (
        <span className={row.countedBy === '-' ? 'text-gray-400' : ''}>
          {row.countedBy}
        </span>
      )
    },
    {
      id: 'items',
      header: 'ITEMS',
      accessor: 'items',
      headerClassName: "text-center  flex justify-center",

      cellClassName: 'text-sm text-center',
      minWidth: '90px',
      render: (row) => (
        <span>{row.items}</span>
      )
    },
    {
      id: 'variance',
      header: 'VARIANCE',
      accessor: 'variance',
      headerClassName: "text-center flex justify-center",
      cellClassName: `text-sm text-center font-medium`,
      minWidth: '100px',
      render: (row) => (
        <span className={getVarianceColor(row.variance)}>
          {row.variance}
        </span>
      )
    },
    {
      id: 'damagedQty',
      header: 'DAMAGED QTY',
      accessor: 'damagedQty',
      headerClassName: "text-center flex justify-center",
      cellClassName: 'text-sm text-center font-medium text-red-600',
      minWidth: '110px',
      render: (row) => (
        <span>{row.status === 'Completed' || row.status === 'Partial' ? (row.variance === 'No Variance' ? '0' : '2 units') : '-'}</span>
      )
    },
    {
      id: 'writeOff',
      header: 'WRITE-OFF',
      accessor: 'writeOff',
      headerClassName: "text-center flex justify-center",
      cellClassName: 'text-center',
      minWidth: '130px',
      render: (row) => (
        row.status === 'Completed' ? (
          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200 inline-block cursor-pointer" onClick={() => navigate('/dashboard/stock-writeoff')}>
            WO-{row.countId}
          </span>
        ) : (
          <span className="text-xs text-gray-400">-</span>
        )
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      headerClassName: "text-center flex justify-center",
      cellClassName: 'text-center',
      minWidth: '100px',
      render: (row) => (
        <span className={`px-4 py-2 rounded-lg text-xs font-medium ${getStatusColor(row.status)}`}>
          {row.status}
        </span>
      )
    },
    {
      id: 'completedDate',
      header: 'COMPLETED DATE',
      accessor: 'completedDate',
      headerClassName: "text-left",
      cellClassName: 'text-sm font-normal font-dark',
      minWidth: '100px',
      render: (row) => (
        <span className={row.completedDate === '-' ? 'text-gray-400' : ''}>
          {row.completedDate}
        </span>
      )
    },
    {
      id: 'action',
      header: 'ACTION',
      headerClassName: "text-center flex justify-center ",
      cellClassName: " flex -items-center justify-center",
      accessor: 'action',
      minWidth: '110px',
      render: (row) => {
        return (
          <button
            className="text-dark border border-bordrColor px-3 py-1.5 rounded-lg font-inter font-normal text-sm hover:bg-blue-50 transition-colors cursor-pointer"
            onClick={() => handleViewDetails(row)}
          >
            View Details
          </button>
        );
      }
    }
  ];

  // Pagination - 10 items per page for better visibility
  const itemsPerPage = 10;
  const paginatedData = filteredCycleData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Update total pages based on filtered data
  useEffect(() => {
    setTotalPages(Math.ceil(filteredCycleData.length / itemsPerPage));
    setTotalResults(filteredCycleData.length);
  }, [filteredCycleData]);

  // Get unique statuses for filter
  const uniqueStatuses = ['All Status', ...new Set(cycleData.map(item => item.status))];

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar bg-gray-50'>
      {/* Header */}
      <div className='flex items-center justify-between px-4'>
        <Title
          title={'Cycle Count'}
          des={'Schedule and execute periodic inventory counts'}
          titleClassName={'font-bold text-2xl text-dark'}
        />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className={'bg-[#00A63E] rounded-lg text-white'}
          title={'Schedule Count'}
          onClick={handleScheduleCount}
        />
      </div>

      {/* Status Cards */}
      <div className='grid grid-cols-5 gap-4 mt-4'>
        {badgeData.map((item, index) => (
          <div key={index} className='bg-white flex flex-col justify-between px-5 py-4 gap-2 w-full border-2 rounded-2xl border-gray-100'>
            <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${item.color}`}>
              {item.value}
            </p>
          </div>
        ))}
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

        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer min-w-40"
          >
            {uniqueStatuses.map((status, index) => (
              <option key={index} value={status}>{status}</option>
            ))}
          </select>
          <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Table - Full width container */}
      <div className='mt-4 w-full overflow-x-auto'>
        {/* This ensures table doesn't shrink below 1400px */}
        <DataTable
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No cycle counts found"
          rowsPerPage={itemsPerPage}
          maxHeight="600px"
          hideScrollBar={true}
        />
      </div>
    </div>
  );
};

export default CycleCount;
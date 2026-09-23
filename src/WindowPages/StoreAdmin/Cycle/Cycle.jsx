import React, { useState, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { ClipBoardIcon, PlusIcon, SearchIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Eye } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const CycleCount = () => {
  // State management
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');

  const navigate = useNavigate();

  // Helper to render person (name on top, role on bottom)
  const renderPersonCell = (person) => {
    if (!person) return <span className="text-gray-400 text-xs">-</span>;
    let name = '';
    let role = '';
    if (typeof person === 'object') {
      name = person.name;
      role = person.role;
    } else {
      const match = person.match(/^(.*?)(?:\s*\((.*?)\))?$/);
      name = match ? match[1].trim() : person;
      role = match && match[2] ? match[2].trim() : '';
    }
    return (
      <div className="flex flex-col py-0.5 justify-center">
        <span className="font-semibold text-xs text-gray-900 leading-tight">{name}</span>
        {role && <span className="text-[11px] text-gray-500 font-normal leading-tight mt-0.5">{role}</span>}
      </div>
    );
  };

  // Mock data for Stock Audits with all required columns
  const [mockAuditData, setMockAuditData] = useState([
    {
      countId: 'AUD-2026-001',
      requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
      countedBy: { name: 'Priya Sharma', role: 'Inventory Manager' },
      auditType: 'Full Count',
      schedulePattern: 'Once',
      scheduledDate: '24 Sep 2026',
      completedDate: '24 Sep 2026',
      status: 'Completed',
    },
    {
      countId: 'AUD-2026-002',
      requestedBy: { name: 'Ananya Deshmukh', role: 'Super Admin' },
      countedBy: { name: 'Rajesh Kumar', role: 'Inventory Manager' },
      auditType: 'Category Count (Dairy)',
      schedulePattern: 'Weekly',
      scheduledDate: '25 Sep 2026',
      completedDate: '-',
      status: 'In Progress',
    },
    {
      countId: 'AUD-2026-003',
      requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
      countedBy: { name: 'Suresh Gowda', role: 'Inventory Manager' },
      auditType: 'Partial Count',
      schedulePattern: 'Once',
      scheduledDate: '26 Sep 2026',
      completedDate: '-',
      status: 'Pending',
    },
    {
      countId: 'AUD-2026-004',
      requestedBy: { name: 'Ananya Deshmukh', role: 'Super Admin' },
      countedBy: { name: 'Priya Sharma', role: 'Inventory Manager' },
      auditType: 'Location Count (Zone A)',
      schedulePattern: 'Monthly',
      scheduledDate: '28 Sep 2026',
      completedDate: '-',
      status: 'Partial',
    },
    {
      countId: 'AUD-2026-005',
      requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
      countedBy: { name: 'Vikram Mehta', role: 'Inventory Manager' },
      auditType: 'Full Count',
      schedulePattern: 'Bi-Weekly',
      scheduledDate: '20 Sep 2026',
      completedDate: '21 Sep 2026',
      status: 'Completed',
    },
    {
      countId: 'AUD-2026-006',
      requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
      countedBy: { name: 'Amit Patel', role: 'Inventory Manager' },
      auditType: 'Category Count (Produce)',
      schedulePattern: 'Once',
      scheduledDate: '18 Sep 2026',
      completedDate: '18 Sep 2026',
      status: 'Completed',
    },
    {
      countId: 'AUD-2026-007',
      requestedBy: { name: 'Ananya Deshmukh', role: 'Super Admin' },
      countedBy: { name: 'Neha Singh', role: 'Inventory Manager' },
      auditType: 'Location Count (Cold Storage)',
      schedulePattern: 'Weekly',
      scheduledDate: '15 Sep 2026',
      completedDate: '15 Sep 2026',
      status: 'Completed',
    }
  ]);

  const handleScheduleAudit = () => {
    navigate('/dashboard/cycle-count/schedule');
  };

  const handleViewDetails = (row) => {
    // Navigate or view details modal
    navigate('/dashboard/cycle-count-details', { state: { cycleCount: row } });
  };

  // Status Pill Styling Helper
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'text-[#008236] bg-[#DCFCE7] border border-green-300';
      case 'In Progress':
        return 'text-[#CA3500] bg-[#FFEDD4] border border-amber-300';
      case 'Pending':
        return 'text-blue-700 bg-blue-50 border border-blue-200';
      case 'Partial':
        return 'text-purple-700 bg-purple-50 border border-purple-200';
      default:
        return 'text-gray-700 bg-gray-100 border border-gray-200';
    }
  };

  // Filter audit records
  const filteredAuditData = mockAuditData.filter(item => {
    const reqStr = typeof item.requestedBy === 'object' ? `${item.requestedBy.name} ${item.requestedBy.role}` : item.requestedBy;
    const countStr = typeof item.countedBy === 'object' ? `${item.countedBy.name} ${item.countedBy.role}` : item.countedBy;
    const matchesSearch =
      searchTerm === '' ||
      item.countId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reqStr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      countStr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.auditType.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'All Status' || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Table Columns as specified by user
  const columns = [
    {
      id: 'countId',
      header: 'AUDIT ID',
      accessor: 'countId',
      headerClassName: "text-left pl-4 whitespace-nowrap",
      cellClassName: 'text-sm font-semibold text-gray-900 pl-4 whitespace-nowrap',
      minWidth: '140px',
      render: (row) => (
        <div className='flex items-center gap-2.5'>
          <div className='w-8 h-8 rounded-lg flex justify-center items-center bg-[#d7e7fc] flex-shrink-0'>
            <ClipBoardIcon width={16} height={16} stroke={'#155DFC'} />
          </div>
          <span className="font-mono text-xs font-bold text-blue-600">{row.countId}</span>
        </div>
      )
    },
    {
      id: 'requestedBy',
      header: 'REQUESTED BY',
      accessor: 'requestedBy',
      headerClassName: "text-left whitespace-nowrap",
      cellClassName: 'text-xs text-gray-800 whitespace-nowrap',
      minWidth: '190px',
      render: (row) => renderPersonCell(row.requestedBy)
    },
    {
      id: 'countedBy',
      header: 'COUNTED BY',
      accessor: 'countedBy',
      headerClassName: "text-left whitespace-nowrap",
      cellClassName: 'text-xs text-gray-800 whitespace-nowrap',
      minWidth: '190px',
      render: (row) => renderPersonCell(row.countedBy)
    },
    {
      id: 'auditType',
      header: 'AUDIT TYPE',
      accessor: 'auditType',
      headerClassName: "text-left whitespace-nowrap",
      cellClassName: 'text-xs font-semibold text-gray-900 whitespace-nowrap',
      minWidth: '170px',
      render: (row) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-gray-100 text-gray-800 border border-gray-200">
          {row.auditType}
        </span>
      )
    },
    {
      id: 'schedulePattern',
      header: 'SCHEDULE PATTERN',
      accessor: 'schedulePattern',
      headerClassName: "text-left whitespace-nowrap",
      cellClassName: 'text-xs text-gray-600 whitespace-nowrap',
      minWidth: '150px',
      render: (row) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
          {row.schedulePattern}
        </span>
      )
    },
    {
      id: 'scheduledDate',
      header: 'SCHEDULE DATE',
      accessor: 'scheduledDate',
      headerClassName: "text-left whitespace-nowrap",
      cellClassName: 'text-xs text-gray-700 font-medium whitespace-nowrap',
      minWidth: '130px',
      render: (row) => <span>{row.scheduledDate}</span>
    },
    {
      id: 'completedDate',
      header: 'COMPLETED DATE',
      accessor: 'completedDate',
      headerClassName: "text-left whitespace-nowrap",
      cellClassName: 'text-xs text-gray-700 whitespace-nowrap',
      minWidth: '140px',
      render: (row) => (
        <span className={row.completedDate === '-' ? 'text-gray-400 font-medium' : 'font-medium text-gray-800'}>
          {row.completedDate}
        </span>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      headerClassName: "text-center flex justify-center whitespace-nowrap",
      cellClassName: 'text-center whitespace-nowrap',
      minWidth: '120px',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(row.status)}`}>
          {row.status}
        </span>
      )
    },
    {
      id: 'action',
      header: 'VIEW',
      headerClassName: "text-center flex justify-center whitespace-nowrap",
      cellClassName: "flex items-center justify-center whitespace-nowrap",
      accessor: 'action',
      minWidth: '100px',
      render: (row) => (
        <button
          type="button"
          className="text-blue-600 border border-blue-200 bg-blue-50/50 hover:bg-blue-100 px-3 py-1.5 rounded-xl font-medium text-xs transition cursor-pointer flex items-center gap-1"
          onClick={() => handleViewDetails(row)}
        >
          <Eye className="w-3.5 h-3.5" />
          View
        </button>
      )
    }
  ];

  const itemsPerPage = 10;
  const paginatedData = filteredAuditData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.max(1, Math.ceil(filteredAuditData.length / itemsPerPage));

  // Badge statistics summary
  const stats = {
    total: mockAuditData.length,
    completed: mockAuditData.filter(a => a.status === 'Completed').length,
    inProgress: mockAuditData.filter(a => a.status === 'In Progress').length,
    pending: mockAuditData.filter(a => a.status === 'Pending').length,
    partial: mockAuditData.filter(a => a.status === 'Partial').length,
  };

  return (
    <div className='w-full h-full px-5 py-4 overflow-y-auto hide-scrollbar bg-gray-50 pb-20'>
      {/* Header */}
      <div className='flex items-center justify-between px-1'>
        <Title
          title={'Stock Audit'}
          des={'Schedule and execute periodic store inventory stock audits'}
          titleClassName={'font-bold text-2xl text-dark'}
        />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} />}
          className={'bg-[#00A63E] hover:bg-green-700 rounded-xl text-white font-bold cursor-pointer'}
          title={'Schedule Audit'}
          onClick={handleScheduleAudit}
        />
      </div>

      {/* Summary KPI Cards */}
      <div className='grid grid-cols-2 md:grid-cols-5 gap-3 mt-4'>
        <div className='bg-white p-4 border border-gray-200 rounded-2xl shadow-xs'>
          <span className='text-xs font-medium text-gray-500'>Total Audits</span>
          <p className='font-bold text-2xl text-gray-900 mt-1'>{stats.total}</p>
        </div>
        <div className='bg-white p-4 border border-green-200 bg-green-50/20 rounded-2xl shadow-xs'>
          <span className='text-xs font-semibold text-green-700'>Completed</span>
          <p className='font-bold text-2xl text-green-700 mt-1'>{stats.completed}</p>
        </div>
        <div className='bg-white p-4 border border-amber-200 bg-amber-50/20 rounded-2xl shadow-xs'>
          <span className='text-xs font-semibold text-amber-700'>In Progress</span>
          <p className='font-bold text-2xl text-amber-700 mt-1'>{stats.inProgress}</p>
        </div>
        <div className='bg-white p-4 border border-blue-200 bg-blue-50/20 rounded-2xl shadow-xs'>
          <span className='text-xs font-semibold text-blue-700'>Pending</span>
          <p className='font-bold text-2xl text-blue-700 mt-1'>{stats.pending}</p>
        </div>
        <div className='bg-white p-4 border border-purple-200 bg-purple-50/20 rounded-2xl shadow-xs'>
          <span className='text-xs font-semibold text-purple-700'>Partial</span>
          <p className='font-bold text-2xl text-purple-700 mt-1'>{stats.partial}</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className='bg-white border border-gray-200 rounded-2xl mt-4 p-3 flex items-center gap-3 flex-wrap'>
        <div className='flex-1 min-w-60 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white'>
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type='text'
            placeholder='Search by Audit ID, requester, assignee, or audit type...'
            className='w-full outline-none bg-transparent text-sm'
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer min-w-40"
          >
            <option value="All Status">All Status</option>
            <option value="Completed">Completed</option>
            <option value="In Progress">In Progress</option>
            <option value="Pending">Pending</option>
            <option value="Partial">Partial</option>
          </select>
          <ChevronDown width={16} height={16} stroke={'#000'} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Audit Listing Table */}
      <div className='mt-4 w-full overflow-x-auto'>
        <DataTable
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredAuditData.length}
          onPageChange={setCurrentPage}
          isLoading={loading}
          emptyMessage="No stock audits found"
          rowsPerPage={itemsPerPage}
          maxHeight="600px"
          hideScrollBar={false}
        />
      </div>
    </div>
  );
};

export default CycleCount;
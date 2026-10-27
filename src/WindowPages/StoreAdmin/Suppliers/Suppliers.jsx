import React, { useState, useEffect, useCallback, useRef } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import Filter from '../../../components/DeshBoardComponents/common/Filter';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { PhoneIcon, PlusIcon, HorizontalMoreIcon, StarIcon, EmailIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import { getAllSupplier } from '../../../lib/dummyData';
import { getApiError } from '../../../lib/error';

const Suppliers = () => {
  // State management
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get('page'), 10);
      if (!isNaN(p) && p > 0) return p;
      const saved = parseInt(sessionStorage.getItem('storeadmin_suppliers_page'), 10);
      if (!isNaN(saved) && saved > 0) return saved;
    } catch {}
    return 1;
  });
  const [loading, setLoading] = useState(false);
  const [suppliersData, setSuppliersData] = useState([]);
  const [searchTerm, setSearchTerm] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('search') || sessionStorage.getItem('storeadmin_suppliers_search') || '';
    } catch { return ''; }
  });
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('search') || sessionStorage.getItem('storeadmin_suppliers_search') || '';
    } catch { return ''; }
  });
  const [activeActionDropdown, setActiveActionDropdown] = useState(null);
  const navigate = useNavigate();
  const [filterState, setFilterState] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return {
        tab: params.get('tab') || sessionStorage.getItem('storeadmin_suppliers_tab') || 'all',
        search: params.get('search') || sessionStorage.getItem('storeadmin_suppliers_search') || ''
      };
    } catch {
      return { tab: 'all', search: '' };
    }
  });
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  
  // Use ref to track if this is the initial mount
  const isInitialMount = useRef(true);

  const rowsPerPage = 5; // Match API default

  // Define tabs array with dynamic counts
  const [tabs, setTabs] = useState([
    { id: 'all', label: 'All', count: 0 },
    { id: 'active', label: 'Active', count: 0 },
    { id: 'inactive', label: 'Inactive', count: 0 },
    { id: 'blocked', label: 'Blocked', count: 0 }
  ]);

  // Dynamic stats based on API data
  const [stats, setStats] = useState({
    totalSuppliers: 0,
    activeSuppliers: 0,
    inactiveSuppliers: 0,
    blockedSuppliers: 0,
    totalOrders: 0,
    totalPurchases: 0
  });

  // Badge configuration with dynamic values
  const badge = [
    { title: "Total Suppliers", value: stats.totalSuppliers, key: 'totalSuppliers' },
    { title: "Active Suppliers", value: stats.activeSuppliers, key: 'activeSuppliers' },
    { title: "Inactive Suppliers", value: stats.inactiveSuppliers, key: 'inactiveSuppliers' },
    { title: "Blocked Suppliers", value: stats.blockedSuppliers, key: 'blockedSuppliers' },
    { title: "Total Orders", value: stats.totalOrders, key: 'totalOrders' },
    { title: "Total Purchases", value: stats.totalPurchases, key: 'totalPurchases' },
  ];

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm]);

  // Reset to first page when search or tab changes (except on initial mount)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    setCurrentPage(1);
  }, [debouncedSearchTerm, filterState.tab]);

  // Synchronize state with URL search params and sessionStorage across refreshes
  useEffect(() => {
    try {
      sessionStorage.setItem('storeadmin_suppliers_page', String(currentPage));
      sessionStorage.setItem('storeadmin_suppliers_tab', filterState.tab || 'all');
      sessionStorage.setItem('storeadmin_suppliers_search', debouncedSearchTerm || '');

      const url = new URL(window.location.href);
      if (currentPage > 1) {
        url.searchParams.set('page', String(currentPage));
      } else {
        url.searchParams.delete('page');
      }

      if (filterState.tab && filterState.tab !== 'all') {
        url.searchParams.set('tab', filterState.tab);
      } else {
        url.searchParams.delete('tab');
      }

      const activeSearch = (debouncedSearchTerm || '').trim();
      if (activeSearch) {
        url.searchParams.set('search', activeSearch);
      } else {
        url.searchParams.delete('search');
      }

      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch (e) {
      console.error('Failed to sync suppliers state to URL/storage:', e);
    }
  }, [currentPage, filterState.tab, debouncedSearchTerm]);

  // Fetch suppliers data with pagination
  const fetchSuppliers = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = {
        page: page,
        length: rowsPerPage,
      };

      // Add search term if exists
      if (debouncedSearchTerm) {
        params.search = debouncedSearchTerm;
      }

      // Add status filter based on tab
      if (filterState.tab === 'active') {
        params.is_active = true;
      } else if (filterState.tab === 'inactive') {
        params.is_active = false;
      }
      // Note: Add is_blocked filter when API supports it
      if (filterState.tab === 'blocked') {
        params.is_blocked = true;
      }

      const payload = { params };
      console.log("Fetching suppliers with payload:", payload);

      const response = await getAllSupplier(payload);
      console.log("API response:", response.data);

      if (response?.data) {
        const data = response.data.data || [];
        
        // IMPORTANT: Use recordsTotal for ALL tab, recordsFiltered for filtered tabs
        let totalCount;
        if (filterState.tab === 'all' && !debouncedSearchTerm) {
          // On "All" tab without search, use recordsTotal
          totalCount = response.data.recordsTotal || 0;
        } else {
          // On filtered tabs or with search, use recordsFiltered
          totalCount = response.data.recordsFiltered || 0;
        }
        
        const totalRecordsCount = response.data.recordsTotal || 0;
        const totalFilteredCount = response.data.recordsFiltered || 0;
        
        setSuppliersData(data);
        setTotalRecords(totalCount);
        
        // Calculate total pages
        const pages = Math.ceil(totalCount / rowsPerPage);
        setTotalPages(pages > 0 ? pages : 1);

        console.log("Pagination Debug:", {
          tab: filterState.tab,
          hasSearch: !!debouncedSearchTerm,
          totalCount,
          recordsTotal: totalRecordsCount,
          recordsFiltered: totalFilteredCount,
          rowsPerPage,
          calculatedPages: pages,
          currentPage: page
        });

        // For accurate tab counts, you might want to make separate API calls
        // But for now, we'll update only the 'all' tab count accurately
        setTabs(prevTabs => {
          const newTabs = [...prevTabs];
          newTabs[0] = { ...newTabs[0], count: totalRecordsCount };
          return newTabs;
        });

        // Update stats with accurate total
        setStats(prevStats => ({
          ...prevStats,
          totalSuppliers: totalRecordsCount,
          totalOrders: data.reduce((sum, supplier) => sum + (supplier.supp_orders || 0), 0),
          totalPurchases: data.reduce((sum, supplier) => sum + (supplier.total_purchase || 0), 0)
        }));
      } else {
        setSuppliersData([]);
        setTotalRecords(0);
        setTotalPages(1);
      }
    } catch (error) {
      console.error('Error fetching suppliers:', error);
      toast.error(getApiError(error, 'Failed to fetch suppliers'));
      setSuppliersData([]);
      setTotalRecords(0);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearchTerm, filterState.tab, rowsPerPage]);

  // Handle page change with validation
  const handlePageChange = (newPage) => {
    console.log("Page change requested:", { newPage, currentPage, totalPages });
    if (newPage >= 1 && newPage <= totalPages && newPage !== currentPage) {
      setCurrentPage(newPage);
      setActiveActionDropdown(null);
      // Scroll to top of table
      const tableElement = document.querySelector('.data-table-container');
      if (tableElement) {
        tableElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // Fetch data when page, search, or tab changes
  useEffect(() => {
    fetchSuppliers(currentPage);
  }, [currentPage, debouncedSearchTerm, filterState.tab]); // Added proper dependencies

  // Handle filter change
  const handleFilterChange = (filters) => {
    setFilterState(filters);
    setCurrentPage(1);
    console.log('Filters changed:', filters);
  };

  const handleSearch = (searchTerm) => {
    setSearchTerm(searchTerm);
    console.log('Search term:', searchTerm);
  };

  // Clear search
  const handleClearSearch = () => {
    setSearchTerm('');
    setDebouncedSearchTerm('');
    setCurrentPage(1);
  };

  const handleViewDetails = (row) => {
    toast.info(`Viewing Supplier: ${row.supp_name}`);
    console.log('View supplier details:', row);
    navigate('/dashboard/suppliers-details', { state: { supplier: row } });
    setActiveActionDropdown(null);
  };

  const getvalueColor = (title) => {
    switch (title) {
      case "Total Suppliers":
        return "text-dark";
      case "Active Suppliers":
        return "text-[#00A63E]";
      case "Inactive Suppliers":
        return "text-[#4A5565]";
      case "Blocked Suppliers":
        return "text-[#E7000B]";
      case "Total Orders":
        return "text-[#155DFC]";
      case "Total Purchases":
        return "text-[#9810FA]";
      default:
        return 'text-dark';
    }
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  // Get status badge style
  const getStatusBadge = (supplier) => {
    if (supplier.is_blocked) {
      return { text: 'Blocked', className: 'bg-red-100 text-red-600' };
    } else if (supplier.is_active) {
      return { text: 'Active', className: 'bg-green-100 text-[#00A63E]' };
    } else {
      return { text: 'Inactive', className: 'bg-gray-100 text-gray-600' };
    }
  };

  // Get category names as string - Fixed to handle both object and string arrays
  const getCategoryNames = (categories) => {
    if (!categories || categories.length === 0) return 'N/A';
    try {
      if (typeof categories[0] === 'object') {
        return categories.map(cat => cat.category_name || cat.name || 'Unknown').join(', ');
      } else if (typeof categories[0] === 'string') {
        return categories.join(', ');
      }
      return 'N/A';
    } catch (error) {
      console.error('Error parsing categories:', error);
      return 'N/A';
    }
  };

  // Table columns configuration
  const columns = [
    {
      id: 'name',
      header: 'Supplier',
      accessor: 'supp_name',
      minWidth: '200px',
      headerClassName: "text-center flex items-center justify-center",
      render: (row) => (
        <div className="flex items-center pl-2">
          <div className="flex flex-col">
            <span className="font-normal text-[16px] text-gray-900 truncate">{row.supp_name}</span>
            <span className="font-normal text-xs text-[#6A7282] leading-4">ID: {row.id}</span>
          </div>
        </div>
      )
    },
    {
      id: 'contact',
      header: 'Contact',
      accessor: 'contact',
      minWidth: '200px',
      headerClassName: "text-center flex items-center justify-center",
      render: (row) => (
        <div>
          <div className="flex flex-row gap-2 items-center">
            <EmailIcon width={16} height={16} stroke={'#434241'} />
            <span className="text-sm text-[#101828] truncate">{row.supp_email || 'N/A'}</span>
          </div>
          <div className="flex flex-row gap-2 items-center mt-1">
            <PhoneIcon width={16} height={16} stroke={'#434241'} />
            <span className="text-sm text-[#434241]">{row.supp_mobile || 'N/A'}</span>
          </div>
        </div>
      )
    },
    {
      id: 'category',
      header: 'Category',
      accessor: 'category',
      minWidth: '170px',
      headerClassName: "text-center flex items-center justify-center",
      render: (row) => (
        <div className='inline-flex px-3 py-1 border-bordrColor rounded-xl border'>
          <span className="text-sm text-dark leading-5 truncate">{getCategoryNames(row.category)}</span>
        </div>
      )
    },
    {
      id: 'orders',
      header: 'Orders',
      accessor: 'supp_orders',
      minWidth: '100px',
      headerClassName: "text-center flex justify-center",
      cellClassName: "flex justify-center",
      render: (row) => (
        <div className='flex items-center gap-2 ml-2'>
          <span className="font-normal text-sm leading-5 text-gray-900">{row.supp_orders || 0}</span>
        </div>
      )
    },
    {
      id: 'totalValue',
      header: 'Total Purchases',
      accessor: 'total_purchase',
      minWidth: '130px',
      headerClassName: "flex justify-center",
      cellClassName: "flex justify-center items-center",
      render: (row) => (
        <span className="font-normal text-sm leading-5 text-dark">{formatCurrency(row.total_purchase)}</span>
      )
    },
    {
      id: 'rating',
      header: 'Rating',
      accessor: 'rating',
      minWidth: '100px',
      headerClassName: "text-center flex justify-center",
      cellClassName: "flex justify-center items-center",
      render: (row) => (
        <div className='flex items-center gap-1'>
          <StarIcon width={16} height={16} fill={'#EAB308'} />
          <span className="text-sm text-[#4A5565] leading-5">{row.rating || 0}</span>
        </div>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      minWidth: '100px',
      headerClassName: "flex justify-center",
      cellClassName: 'justify-center flex items-center',
      render: (row) => {
        const status = getStatusBadge(row);
        return (
          <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block ${status.className}`}>
            {status.text}
          </span>
        );
      }
    },
    {
      id: 'actions',
      header: 'Action',
      accessor: 'actions',
      headerClassName: "text-center flex justify-center",
      minWidth: '100px',
      render: (row) => (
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
              <div className="absolute left-12 top-10 mt-1 w-30 flex justify-center items-center bg-white rounded-lg shadow-lg border border-gray-200 z-20 -translate-x-3/4">
                <button
                  onClick={() => handleViewDetails(row)}
                  className="w-full px-2 py-2 text-left text-xs text-gray-700 hover:bg-gray-100 flex items-center gap-2 first:rounded-t-lg"
                >
                  <Eye size={16} className="text-gray-500" />
                  View Details
                </button>
              </div>
            </>
          )}
        </div>
      )
    }
  ];

  const handleAdd = () => {
    navigate('/dashboard/suppliers-add-edit');
  };

  // Debug logging
  console.log("Current Page:", currentPage);
  console.log("Total Pages:", totalPages);
  console.log("Total Records:", totalRecords);
  console.log("Rows Per Page:", rowsPerPage);
  console.log("Suppliers Data Length:", suppliersData.length);
  console.log("Can go to next page:", currentPage < totalPages);

  if (loading && suppliersData.length === 0) {
    return <div className='p-5'>
      <Skeleton />
    </div>
  }

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      {/* Header */}
      <div className='flex items-center justify-between px-4'>
        <Title title={'Suppliers'} des={'Manage supplier database and relationships'} />
        <HeaderButton
          title={'Add Supplier'}
          icon={<PlusIcon width={16} height={16} />}
          className={'bg-[#00C900] rounded-2xl px-4'}
          titleClass={'text-white font-normal text-sm leading-5'}
          hoverClass='hover:bg-green-600'
          onClick={() => handleAdd()}
        />
      </div>

      {/* Status Cards */}
      <div
        style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '10px', minHeight: '120px' }}
      >
        {badge.map((item, index) => (
          <div key={index} className='bg-white flex flex-col justify-between px-6 py-3 gap-2 min-w-[180px] border-2 rounded-2xl border-gray-200'>
            <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
              {item.title === "Total Purchases" ? formatCurrency(item.value) : item.value}
            </p>
          </div>
        ))}
      </div>

      <Filter
        tabs={tabs}
        defaultTab="all"
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        showSearch={true}
        searchPlaceholder="Search suppliers by name, email, or mobile..."
        searchValue={searchTerm}
        onClearSearch={handleClearSearch}
      />

      {/* Data Table with Pagination Info */}
      <div className='mt-2'>
        {/* Pagination Info Bar */}
        <div className='flex justify-between items-center mb-4 px-4'>
          <div className='text-sm text-gray-600'>
            Showing {suppliersData.length > 0 ? ((currentPage - 1) * rowsPerPage) + 1 : 0} to{' '}
            {Math.min(currentPage * rowsPerPage, totalRecords)} of {totalRecords} entries
          </div>
          <div className='text-sm text-gray-600'>
            Page {currentPage} of {totalPages}
          </div>
        </div>
        
        <DataTable
          title="Suppliers List"
          data={suppliersData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalRecords}
          onPageChange={handlePageChange}
          isLoading={loading}
          emptyMessage="No suppliers found"
          rowsPerPage={rowsPerPage}
          maxHeight="500px"
        />
      </div>
    </div>
  )
}

export default Suppliers;
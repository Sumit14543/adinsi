import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import { LocationIcon, PhoneIcon, SearchIcon, ViewIcon, PlusIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Building2, User, Store as StoreIconLucide } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { useNavigate } from 'react-router-dom';
import { dummyCentralHubs } from '../../../lib/dummyData';
import { useAuth } from '../../../hooks/useAuth';
import { toast } from 'sonner';

const CentralHub = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [hubs, setHubs] = useState(() => {
        try {
            const saved = localStorage.getItem('central_hubs_data');
            return saved ? JSON.parse(saved) : dummyCentralHubs;
        } catch {
            return dummyCentralHubs;
        }
    });

    useEffect(() => {
        const refreshHubs = () => {
            try {
                const saved = localStorage.getItem('central_hubs_data');
                if (saved) setHubs(JSON.parse(saved));
            } catch {}
        };
        window.addEventListener('storage', refreshHubs);
        window.addEventListener('focus', refreshHubs);
        return () => {
            window.removeEventListener('storage', refreshHubs);
            window.removeEventListener('focus', refreshHubs);
        };
    }, []);

    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const rowsPerPage = 10;

    // Filter hubs based on search term & status
    const filteredHubs = useMemo(() => {
        return hubs.filter((hub) => {
            const matchesStatus =
                statusFilter === 'All' ? true :
                statusFilter === 'Active' ? hub.is_active :
                !hub.is_active;

            if (!matchesStatus) return false;

            if (searchTerm.trim()) {
                const q = searchTerm.toLowerCase();
                const matchesSearch =
                    (hub.hub_name || '').toLowerCase().includes(q) ||
                    (hub.hub_code || '').toLowerCase().includes(q) ||
                    (hub.city || '').toLowerCase().includes(q) ||
                    (hub.manager_name || '').toLowerCase().includes(q) ||
                    (hub.email || '').toLowerCase().includes(q) ||
                    (hub.phone || '').toLowerCase().includes(q);
                if (!matchesSearch) return false;
            }
            return true;
        });
    }, [hubs, statusFilter, searchTerm]);

    const totalResults = filteredHubs.length;
    const totalPages = Math.max(Math.ceil(totalResults / rowsPerPage), 1);
    const paginatedHubs = useMemo(() => {
        const start = (currentPage - 1) * rowsPerPage;
        return filteredHubs.slice(start, start + rowsPerPage);
    }, [filteredHubs, currentPage, rowsPerPage]);

    // Status counts
    const statusCounts = useMemo(() => {
        const counts = { Active: 0, Inactive: 0 };
        hubs.forEach((h) => {
            if (h.is_active) counts.Active++;
            else counts.Inactive++;
        });
        return counts;
    }, [hubs]);

    const statusbadge = [
        { title: 'All Central Hubs', status: 'All', valueColor: '#166534', value: hubs.length },
        { title: 'Active Hubs', status: 'Active', valueColor: '#16A34A', value: statusCounts.Active },
        { title: 'Inactive Hubs', status: 'Inactive', valueColor: '#4B5563', value: statusCounts.Inactive },
    ];

    const handleStatusToggle = (row) => {
        const updated = hubs.map((h) => {
            if (h.id === row.id) {
                return { ...h, is_active: !h.is_active };
            }
            return h;
        });
        setHubs(updated);
        try {
            localStorage.setItem('central_hubs_data', JSON.stringify(updated));
        } catch {}
        toast.success(`Central Hub "${row.hub_name}" status updated`);
    };

    const handleViewHub = (hub) => {
        navigate('/dashboard/central-hub-details', {
            state: { hub, hub_id: hub.id }
        });
    };

    const columns = [
        {
            id: 'hub',
            header: 'Central Hub',
            accessor: 'hub_name',
            cellClassName: 'text-sm pl-3 font-medium text-gray-900',
            headerClassName: 'flex justify-center',
            minWidth: '200px',
            render: (row) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-50 border border-green-200 flex items-center justify-center flex-shrink-0 text-green-700">
                        <Building2 className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-inter font-medium text-sm text-dark leading-5">{row.hub_name}</span>
                        <span className="font-inter font-normal text-[#7E6F67] text-[12px] leading-4">{row.hub_code}</span>
                    </div>
                </div>
            )
        },
        {
            id: 'location',
            header: 'Location',
            accessor: 'city',
            cellClassName: 'px-0',
            headerClassName: 'flex justify-center',
            minWidth: '150px',
            render: (row) => (
                <div className="flex items-start gap-2">
                    <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1 flex-shrink-0" />
                    <div className="flex flex-col">
                        <span className="font-inter font-normal text-sm text-[#7E6F67]">{row.city}, {row.state}</span>
                        <span className="font-inter font-normal text-xs text-[#7E6F67]">{row.pincode}</span>
                    </div>
                </div>
            )
        },
        {
            id: 'contact',
            header: 'Contact',
            accessor: 'phone',
            minWidth: '230px',
            headerClassName: 'flex justify-center',
            render: (row) => (
                <div className="flex gap-2">
                    <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1 flex-shrink-0" />
                    <div className="flex flex-col min-w-0">
                        <p className="font-inter font-normal text-sm text-[#7E6F67] leading-5 whitespace-nowrap">{row.phone}</p>
                        <p className="font-inter font-normal text-sm text-[#7E6F67] leading-5 break-all" title={row.email}>
                            {row.email}
                        </p>
                    </div>
                </div>
            )
        },
        {
            id: 'manager',
            header: 'Hub Manager',
            accessor: 'manager_name',
            minWidth: '150px',
            headerClassName: 'flex justify-center',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="font-inter font-medium text-sm text-dark">{row.manager_name}</span>
                    <span className="font-inter font-normal text-xs text-gray-500">{row.active_staff} Staff Members</span>
                </div>
            )
        },
        {
            id: 'coverage',
            header: 'Stores Served',
            accessor: 'total_stores_served',
            minWidth: '110px',
            headerClassName: 'flex justify-center',
            render: (row) => (
                <div className="flex justify-center items-center gap-1.5">
                    <StoreIconLucide className="w-4 h-4 text-[#7E6F67]" />
                    <span className="font-inter font-medium text-sm text-dark">{row.total_stores_served} Stores</span>
                </div>
            )
        },
        {
            id: 'status',
            header: 'Status',
            accessor: 'is_active',
            minWidth: '85px',
            headerClassName: 'items-center flex justify-center',
            cellClassName: 'flex items-center justify-center',
            render: (row) => (
                <button
                    type="button"
                    onClick={() => handleStatusToggle(row)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                        row.is_active ? 'bg-green' : 'bg-gray-300'
                    }`}
                    title={row.is_active ? 'Active' : 'Inactive'}
                >
                    <span
                        className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
                            row.is_active ? 'translate-x-[22px]' : 'translate-x-[3px]'
                        }`}
                    />
                </button>
            )
        },
        {
            id: 'actions',
            header: 'Actions',
            accessor: 'id',
            minWidth: '80px',
            cellClassName: 'flex justify-center text-center',
            headerClassName: 'flex justify-center',
            render: (row) => (
                <button
                    type="button"
                    onClick={() => handleViewHub(row)}
                    className="flex items-center justify-center p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                    title="View Central Hub Details & Child Modules"
                >
                    <ViewIcon width={20} height={20} />
                </button>
            )
        }
    ];

    return (
        <div className="flex flex-col w-full h-full px-5 py-3 pb-30 overflow-y-auto hide-scrollbar bg-gray-50">
            {/* Header */}
            <div className="inline-flex w-full mb-3 flex-row justify-between items-center h-16">
                <div>
                    <Title
                        title="Central Hubs"
                        des="Manage Central Hub facilities, view inventory, GRN, audits and operations"
                    />
                </div>
                <button
                    type="button"
                    onClick={() => navigate('/dashboard/central-hub-add')}
                    className="flex items-center gap-2.5 bg-[#12BC12] hover:bg-[#118911] px-4 py-2.5 rounded-2xl h-fit text-white transition-colors cursor-pointer shadow-sm"
                >
                    <PlusIcon width={18} height={18} />
                    <span className="font-inter font-medium text-[13px] leading-4">Add Central Hub</span>
                </button>
            </div>

            {/* Badges / KPI Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                {statusbadge.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col bg-white border border-[#E9E9E9] rounded-2xl justify-center items-center py-4 px-6"
                    >
                        <p className="font-inter font-bold text-2xl leading-8" style={{ color: item.valueColor }}>
                            {item.value}
                        </p>
                        <p className="font-inter font-normal text-sm text-[#7E6F67] text-center mt-1">
                            {item.title}
                        </p>
                    </div>
                ))}
            </div>

            {/* Search & Filter Bar */}
            <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4 mb-4">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    {/* Search Input */}
                    <div className="flex-1 px-3 py-2 flex gap-2 items-center border rounded-xl border-gray-200 bg-white">
                        <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
                        <input
                            type="text"
                            placeholder="Search by hub name, code, manager, city, phone..."
                            className="w-full outline-none bg-transparent text-sm font-inter text-dark placeholder:text-[#99A1AF]"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>

                    {/* Status Dropdown */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                            className="h-10 px-4 flex items-center justify-between gap-2 border rounded-xl border-gray-200 bg-white text-sm font-inter text-dark cursor-pointer min-w-[130px]"
                        >
                            <span>{statusFilter === 'All' ? 'All Status' : statusFilter}</span>
                            <ChevronDown className="w-4 h-4 text-gray-500" />
                        </button>
                        {showStatusDropdown && (
                            <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1">
                                {['All', 'Active', 'Inactive'].map((status) => (
                                    <button
                                        key={status}
                                        type="button"
                                        onClick={() => {
                                            setStatusFilter(status);
                                            setCurrentPage(1);
                                            setShowStatusDropdown(false);
                                        }}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer ${
                                            statusFilter === status ? 'text-green font-medium bg-green/5' : 'text-dark'
                                        }`}
                                    >
                                        {status === 'All' ? 'All Status' : status}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Hubs Data Table */}
            <div className="bg-white rounded-2xl border border-[#E9E9E9] p-4">
                <DataTable
                    columns={columns}
                    data={paginatedHubs}
                    showPagination={true}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalResults={totalResults}
                    onPageChange={setCurrentPage}
                    rowsPerPage={rowsPerPage}
                    emptyMessage="No central hubs found matching your criteria"
                    onRowClick={(row) => handleViewHub(row)}
                />
            </div>
        </div>
    );
};

export default CentralHub;

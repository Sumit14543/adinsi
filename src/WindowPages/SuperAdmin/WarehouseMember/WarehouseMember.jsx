import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import { PlusIcon } from '../../../assets/SvgIcons/SvgIcons';
import { EmailIcon, PhoneIcon, HorizontalMoreIcon } from '../../../assets/SvgIcons/SvgIcons';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { GetL1Users, UpdateL1UserStatus } from '../../../lib/CS_Api';
import { getApiError } from '../../../lib/error';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';

const WarehouseMember = () => {
    const [members, setMembers] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [loading, setLoading] = useState(false);
    const [tableloading, setTableLoading] = useState(false);

    const [activeType, setActiveType] = useState('OPERATIONS_MANAGER');
    const navigate = useNavigate();

    const userTypeTabs = [
        { key: 'OPERATIONS_MANAGER', label: 'Operations Manager' },
        { key: 'INVENTORY_MANAGER', label: 'Inventory Manager' },
    ];

    const rowsPerPage = 10;

    const fetchData = async (page = currentPage) => {
        setTableLoading(true);
        try {
            const response = await GetL1Users({ page, length: rowsPerPage });
            const payload = response.data;
            const result = payload.data || [];
            setMembers(result);
            setTotalResults(payload.total || 0);
            setTotalPages(Math.ceil((payload.total || 0) / rowsPerPage) || 1);
        } catch (error) {
            console.error('Failed to fetch warehouse members:', error);
            toast.error(getApiError(error, 'Failed to load warehouse members'));
            setMembers([]);
            setTotalResults(0);
            setTotalPages(1);
        } finally {
            setTableLoading(false);
        }
    };

    useEffect(() => {
        fetchData(currentPage);
    }, [currentPage]);

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const getUserTypeDisplay = (type) => {
        const map = {
            OPERATIONS_MANAGER: 'Operations Manager',
            INVENTORY_MANAGER: 'Inventory Manager',
            STORE_ADMIN: 'Store Admin',
            SUPER_ADMIN: 'Super Admin',
            EXECUTIVE: 'Executive',
        };
        return map[type] || type || 'N/A';
    };

    const getStatusColor = (isActive) => {
        return isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
    };

    const handleViewDetails = (memberId) => {
        console.log('Navigating with memberId:', memberId);
        navigate('/dashboard/warehouse-member-details', {
            state: { member_id: memberId }
        });
    };

    const handleStatusToggle = async (member) => {
        const newStatus = !member.is_active;
        try {
            const response = await UpdateL1UserStatus(member.user_id, { is_active: newStatus });
            const message = response.data?.message || 'Status Updated Successfully';
            setMembers(prev => prev.map(m => m.user_id === member.user_id ? { ...m, is_active: newStatus } : m));
            toast.success(message);
        } catch (error) {
            console.error('Failed to update member status:', error);
            toast.error(getApiError(error, 'Failed to update member status'));
        }
    };

    const filteredMembers = members
        .filter((m) => activeType ? m.user_type === activeType : true);

    const columns = [
        {
            id: 'name',
            header: 'Name',
            accessor: 'name',
            minWidth: '160px',
            cellClassName: "pl-3",
            render: (row) => (
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#BFE9F6] flex items-center justify-center text-sm font-semibold text-gray-700 uppercase">
                        {row.image_urls || row.image
                            ? null
                            : `${(row.first_name || 'U')[0]}${(row.last_name || '') ? (row.last_name)[0] : ''}`}
                    </div>
                    <div className="flex flex-col">
                        <span className="font-inter font-medium text-sm text-dark leading-5">
                            {row.first_name || ''} {row.last_name || ''}
                        </span>
                        <span className="font-inter font-normal text-[#7E6F67] text-[12px] leading-4">ID: {row.user_id}</span>
                    </div>
                </div>
            )
        },
        {
            id: 'mobile',
            header: 'Mobile',
            accessor: 'mobile',
            minWidth: '140px',
            render: (row) => (
                <div className="flex items-center gap-2">
                    <PhoneIcon width={14} height={14} stroke={'#7E6F67'} />
                    <span className="font-inter font-normal text-sm text-[#7E6F67]">{row.mobile || 'N/A'}</span>
                </div>
            )
        },
        {
            id: 'email',
            header: 'Email',
            accessor: 'email',
            minWidth: '180px',
            render: (row) => (
                <div className="flex items-center gap-2">
                    <EmailIcon width={14} height={14} stroke={'#7E6F67'} />
                    <span className="font-inter font-normal text-sm text-[#7E6F67]">{row.email || 'N/A'}</span>
                </div>
            )
        },
        {
            id: 'user_type',
            header: 'Role',
            accessor: 'user_type',
            minWidth: '150px',
            render: (row) => (
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                    {getUserTypeDisplay(row.user_type)}
                </span>
            )
        },
        {
            id: 'status',
            header: 'Status',
            accessor: 'status',
            minWidth: '100px',
            headerClassName: "items-center flex justify-center",
            cellClassName: "text-center",
            render: (row) => (
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(row.is_active)}`}>
                    {row.is_active ? 'Active' : 'Inactive'}
                </span>
            )
        },
        {
            id: 'action',
            header: 'Action',
            accessor: 'action',
            minWidth: '80px',
            headerClassName: "items-center flex justify-center",
            cellClassName: "text-center",
            render: (row) => (
                <button
                    onClick={() => handleViewDetails( row.user_id)}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="View Details"
                >
                    <HorizontalMoreIcon width={20} height={20} stroke={'#7E6F67'} />
                </button>
            )
        },
    ];

    if (loading) {
        return <Skeleton />;
    }

    return (
        <div className='px-3 bg-gray-100 py-4 w-full'>
            <div className='flex w-full justify-between items-center'>
                <Title title={'Warehouse Members'} des={'Manage warehouse and L1 users'} />
                <div className='flex items-center gap-2'>
                    <div className='flex items-center gap-2 bg-light border border-bordrColor rounded-xl p-1'>
                        {userTypeTabs.map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveType(tab.key)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    activeType === tab.key
                                        ? 'bg-[#12BC12] text-white'
                                        : 'text-gray-600 hover:bg-gray-100'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={() => navigate('/dashboard/warehouse-member/add')}
                        className="flex items-center gap-2 px-4 py-2 bg-[#00A63E] text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors"
                    >
                        <PlusIcon width={16} height={16} />
                        <span>Add Member</span>
                    </button>
                </div>
            </div>

            <div className="mt-4">
                {tableloading ? (
                    <Skeleton />
                ) : (
                    <DataTable
                        title="Warehouse Members"
                        data={filteredMembers}
                        columns={columns}
                        showPagination={true}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalResults={totalResults}
                        onPageChange={handlePageChange}
                        isLoading={loading}
                        emptyMessage="No warehouse members found"
                        rowsPerPage={rowsPerPage}
                        hideScrollBar={false}
                    />
                )}
            </div>
        </div>
    );
};

export default WarehouseMember;

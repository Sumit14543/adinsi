import React, { useState } from 'react'
import FilterWithDropDown from '../../../../components/DeshBoardComponents/common/FilterWithDropDown'
import Title from '../../../../components/DeshBoardComponents/common/Title'
import { ClipBoardIcon, CubeIcon, PhoneIcon, ScannerIcon2 } from '../../../../assets/SvgIcons/SvgIcons'
import DataTable from '../../../../components/DeshBoardComponents/DataTable'

// Dummy data based on your image
const dummyPicklists = [
    {
        id: 1,
        store: 'Mumbai Central Store',
        picklist: 'PL-2024-001',
        order: 'ORD-2024-1234',
        customer: {
            name: 'Rahul Sharma',
            phone: '+91 98765 43210'
        },
        items: { picked: 3, total: 3 },
        assignedTo: 'Picker 1',
        priority: 'HIGH',
        status: 'Packing',
        action: 'Pick'
    },
    {
        id: 2,
        store: 'Mumbai Central Store',
        picklist: 'PL-2024-002',
        order: 'ORD-2024-1235',
        customer: {
            name: 'Priya Patel',
            phone: '+91 98765 43211'
        },
        items: { picked: 0, total: 2 },
        assignedTo: null,
        priority: 'EXPRESS',
        status: 'Pending',
        action: null
    },
    {
        id: 3,
        store: 'Delhi South Store',
        picklist: 'PL-2024-003',
        order: 'ORD-2024-1236',
        customer: {
            name: 'Amit Kumar',
            phone: '+91 98765 43210'
        },
        items: { picked: 2, total: 2 },
        assignedTo: 'Picker 2',
        priority: 'NORMAL',
        status: 'Packed',
        action: 'Dispatch'
    },
    {
        id: 4,
        store: 'Delhi South Store',
        picklist: 'PL-2024-004',
        order: 'ORD-2024-1237',
        customer: {
            name: 'Sneha Reddy',
            phone: '+91 98765 43212'
        },
        items: { picked: 1, total: 1 },
        assignedTo: 'Picker 2',
        priority: 'NORMAL',
        status: 'Packing',
        action: 'Pick'
    },
    {
        id: 5,
        store: 'Bangalore East Store',
        picklist: 'PL-2024-005',
        order: 'ORD-2024-1238',
        customer: {
            name: 'Rahul Sharma',
            phone: '+91 98765 43217'
        },
        items: { picked: 0, total: 2 },
        assignedTo: null,
        priority: 'EXPRESS',
        status: 'Pending',
        action: null
    },
    {
        id: 6,
        store: 'Bangalore East Store',
        picklist: 'PL-2024-006',
        order: 'ORD-2024-1239',
        customer: {
            name: 'Rahul Sharma',
            phone: '+91 98765 43219'
        },
        items: { picked: 1, total: 1 },
        assignedTo: 'Picker 2',
        priority: 'HIGH',
        status: 'Packed',
        action: 'Dispatch'
    },
    {
        id: 7,
        store: 'Chennai North Store',
        picklist: 'PL-2024-008',
        order: 'ORD-2024-1240',
        customer: {
            name: 'Rahul Sharma',
            phone: '+91 98765 43215'
        },
        items: { picked: 3, total: 3 },
        assignedTo: 'Picker 2',
        priority: 'NORMAL',
        status: 'Dispatched',
        action: null
    }
];

// Calculate counts for each filter
const getFilterCounts = (data) => {
    return {
        all: data.length,
        pending: data.filter(item => item.status === 'Pending').length,
        packing: data.filter(item => item.status === 'Packing').length,
        packed: data.filter(item => item.status === 'Packed').length,
        dispatched: data.filter(item => item.status === 'Dispatched').length,
        high: data.filter(item => item.priority === 'HIGH').length,
        express: data.filter(item => item.priority === 'EXPRESS').length,
        normal: data.filter(item => item.priority === 'NORMAL').length
    }
}

const Picklists = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [activeFilter, setActiveFilter] = useState({ value: 'all', label: 'All' })
    const rowsPerPage = 10

    // Get filter counts
    const counts = getFilterCounts(dummyPicklists)

    // Define filter options
    const filterOptions = [
        { value: 'all', label: 'All Status', count: counts.all },
        { value: 'pending', label: 'Pending', count: counts.pending },
        { value: 'packing', label: 'Packing', count: counts.packing },
        { value: 'packed', label: 'Packed', count: counts.packed },
        { value: 'dispatched', label: 'Dispatched', count: counts.dispatched },
        { value: 'high', label: 'High Priority', count: counts.high },
        { value: 'express', label: 'Express', count: counts.express },
        { value: 'normal', label: 'Normal', count: counts.normal }
    ]

    // Handle search
    const handleSearch = (value) => {
        setSearchTerm(value)
        setCurrentPage(1)
    }

    // Handle filter change
    const handleFilterChange = (filter) => {
        setActiveFilter(filter)
        setCurrentPage(1)
    }

    // Filter data based on search and filter
    const filteredData = dummyPicklists.filter(item => {
        // Search filter
        const matchesSearch = searchTerm === '' ||
            item.picklist.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.order.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.customer.phone.includes(searchTerm)

        // Filter by selected option
        let matchesFilter = true
        if (activeFilter.value !== 'all') {
            switch (activeFilter.value) {
                case 'pending':
                    matchesFilter = item.status === 'Pending'
                    break
                case 'packing':
                    matchesFilter = item.status === 'Packing'
                    break
                case 'packed':
                    matchesFilter = item.status === 'Packed'
                    break
                case 'dispatched':
                    matchesFilter = item.status === 'Dispatched'
                    break
                case 'high':
                    matchesFilter = item.priority === 'HIGH'
                    break
                case 'express':
                    matchesFilter = item.priority === 'EXPRESS'
                    break
                case 'normal':
                    matchesFilter = item.priority === 'NORMAL'
                    break
                default:
                    matchesFilter = true
            }
        }

        return matchesSearch && matchesFilter
    })

    // Pagination
    const totalResults = filteredData.length
    const totalPages = Math.ceil(totalResults / rowsPerPage)
    const paginatedData = filteredData.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    )

    // Table columns definition
    const columns = [
        {
            header: 'Store',
            accessor: 'store',
            minWidth: '200px',
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className=' flex ml-4 items-center gap-2'>
                    <div className='w-12 h-12 bg-[#d8e7fb] flex justify-center items-center rounded-xl'>
                        <ClipBoardIcon />
                    </div>
                    <span className="text-sm font-medium text-[#1A1C1E]">{row.store}</span>
                </div>
            )
        },
        {
            header: 'PICKLIST',
            accessor: 'picklist',
            minWidth: '200px',
            headerClassName: "flex justify-center",
            render: (row) => (
                <div className=' flex ml-4 items-center gap-2'>

                    <span className="text-sm font-medium text-[#1A1C1E]">{row.picklist}</span>
                </div>
            )
        },
        {
            header: 'ORDER',
            accessor: 'order',
            minWidth: '140px',
            render: (row) => (
                <span className="text-sm text-[#4A5565]">{row.order}</span>
            )
        },
        {
            header: 'CUSTOMER',
            accessor: 'customer',
            minWidth: '200px',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-[#1A1C1E]">{row.customer.name}</span>
                    <div className="flex items-center gap-1 text-xs text-[#5F6A7A]">
                        <PhoneIcon width={12} height={12} stroke={'#5F6A7A'} />
                        {row.customer.phone}
                    </div>
                </div>
            )
        },
        {
            header: 'ITEMS',
            accessor: 'items',
            minWidth: '100px',
            render: (row) => (
                <span className={`text-sm ${row.items.picked === row.items.total ? 'text-[#00A63E]' : 'text-[#F97316]'}`}>
                    {row.items.picked}/{row.items.total} items
                </span>
            )
        },
        {
            header: 'ASSIGNED TO',
            accessor: 'assignedTo',
            minWidth: '120px',
            render: (row) => (
                row.assignedTo ? (
                    <span className="text-sm text-[#1A1C1E]">{row.assignedTo}</span>
                ) : (
                    <button className="text-sm text-[#00A63E] hover:text-green-700 font-medium">
                        Assign
                    </button>
                )
            )
        },
        {
            header: 'PRIORITY',
            accessor: 'priority',
            minWidth: '100px',
            render: (row) => {
                const priorityColors = {
                    'HIGH': 'text-[#C2410C] bg-[#FFEDD5]',
                    'EXPRESS': 'text-[#DC2828] bg-[#DC28281A]',
                    'NORMAL': 'text-[#7E6F67] bg-[#F6F5F4]'
                }
                return (
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${priorityColors[row.priority]}`}>
                        {row.priority}
                    </span>
                )
            }
        },
        {
            header: 'STATUS',
            accessor: 'status',
            minWidth: '120px',
            render: (row) => {
                const statusColors = {
                    'Pending': 'text-[#008236] bg-[#F5FCDC]',
                    'Packing': 'text-[#1447E6] bg-[#DBEAFE]',
                    'Packed': 'text-[#00A63E] bg-[#E3FFF3]',
                    'Dispatched': 'text-[#00A63E] bg-[#E3FFF3]'
                }
                return (
                    <span className={`text-xs font-medium px-2 py-1 rounded-lg ${statusColors[row.status]}`}>
                        {row.status}
                    </span>
                )
            }
        },

    ]

    return (
        <div className='w-full h-full mt-4'>


            {/* FilterWithDropDown Component */}
            <FilterWithDropDown
                onSearch={handleSearch}
                onFilterChange={handleFilterChange}
                filters={filterOptions}
                searchPlaceholder="Search by picklist, order, or customer..."
                showSearch={true}
                showFilterCount={true}
                className="mb-4"
            />

            {/* Data Table */}
            <div className='mt-4'>
                <DataTable
                    data={paginatedData}
                    columns={columns}
                    showPagination={true}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalResults={totalResults}
                    onPageChange={setCurrentPage}
                    rowsPerPage={rowsPerPage}
                    maxHeight="calc(100vh - 350px)"
                    emptyMessage="No picklists found"
                />
            </div>
        </div>
    )
}

export default Picklists
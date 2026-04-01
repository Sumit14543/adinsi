import React, { useState } from 'react'
import { ClockIcon, IIcon, PhoneIcon, RightErrowIcon } from '../../../../assets/SvgIcons/SvgIcons';
import { ChevronDown } from 'lucide-react';
import { PandingForVerify } from '../../../../constants/orderConstants';
import { useNavigate } from 'react-router-dom';

const PendingAprrolvalComp = () => {

    const [searchTerm, setSearchTerm] = useState('');
    const [pendingCurrentPage, setPendingCurrentPage] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);

    const navigate = useNavigate();

    const pendingRowsPerPage = 5;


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

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
        setPendingCurrentPage(1);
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

    // Get current page data for pending approvals
    const getPendingCurrentPageData = () => {
        const startIndex = (pendingCurrentPage - 1) * pendingRowsPerPage;
        const endIndex = startIndex + pendingRowsPerPage;
        return filteredPendingData.slice(startIndex, endIndex);
    };


    const filteredPendingData = getFilteredPendingData();
    const totalPendingResults = filteredPendingData.length;
    const pendingTotalPages = Math.ceil(totalPendingResults / pendingRowsPerPage);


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


    const handleReviewClick = () => {
        console.log('review burtton')
        navigate('/dashboard/delivery-panding-approval')
    }
    return (
        <>
            <div className='bg-[#FFF7ED] border border-[#FFD6A8] flex items-center gap-4 rounded-xl mt-4 p-3'>
                <IIcon width={20} height={20} stroke={'#F54900'} />
                <div>
                    <h1 className='font-normal text-[16px] text-[#7E2A0C] leading-6'>{PandingForVerify.length} applications waiting for review</h1>
                    <p className='font-normal text-sm text-[#CA3500] leading-5'>Review applications to approve or reject new delivery partners</p>
                </div>

            </div>
            <div className='bg-white border-2 mt-5 border-gray-200 rounded-lg overflow-hidden'>

                <input
                    placeholder={'Search by name, phone, email or city...'}
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className='border max-w-150 mx-4 my-3 border-gray-200 py-2 px-4 min-w-110 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 flex-1'
                />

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
                                    <div onClick={() => handleReviewClick()} className='flex items-center justify-center'>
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
                                    <ChevronDown width={16} height={16} stroke={'#7E6F67'} className="rotate-90" />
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
        </>
    )
}

export default PendingAprrolvalComp
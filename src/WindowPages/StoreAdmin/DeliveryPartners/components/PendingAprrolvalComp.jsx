import React, {useState, useEffect} from 'react';
import { Clock, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const initialPendingPartners = [
  {
    id: 1,
    name: 'Amit Patel',
    initials: 'AP',
    phone: '+91 9876543216',
    email: 'amit.patel@example.com',
    submittedDate: '10 Feb 2026, 2:30 PM',
    location: 'Koppa',
    waitingText: '2 days waiting',
    waitingDays: 2,
    vehicleType: 'Bike',
    documentsText: '4/4 Uploaded',
    documentCount: 4,
    totalDocuments: 4,
    isUrgent: false,
    experience: '2 years',
    gender: 'Male',
    dob: '15 Mar 1995 (31 years)',
    address: {
      street: '123 Main Road',
      area: 'Koppa Town',
      city: 'Koppa',
      state: 'Karnataka',
      pincode: '577126'
    }
  },
  {
    id: 2,
    name: 'Sunil Kumar',
    initials: 'SK',
    phone: '+91 9876543217',
    email: 'sunil.kumar@example.com',
    submittedDate: '11 Feb 2026, 10:15 AM',
    location: 'Bangalore',
    waitingText: '1 day waiting',
    waitingDays: 1,
    vehicleType: 'Scooter',
    documentsText: '4/4 Uploaded',
    documentCount: 4,
    totalDocuments: 4,
    isUrgent: false,
    experience: '3 years',
    gender: 'Male',
    dob: '22 Aug 1996 (29 years)',
    address: {
      street: '45 MG Road',
      area: 'Indiranagar',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560038'
    }
  },
  {
    id: 3,
    name: 'Prakash Reddy',
    initials: 'PR',
    phone: '+91 9876543218',
    email: 'prakash.reddy@example.com',
    submittedDate: '09 Feb 2026, 5:45 PM',
    location: 'Koppa',
    waitingText: '3 days waiting',
    waitingDays: 3,
    vehicleType: 'Bike',
    documentsText: '3/4 Uploaded',
    documentCount: 3,
    totalDocuments: 4,
    isUrgent: true,
    experience: '1 year',
    gender: 'Male',
    dob: '10 Jan 1998 (28 years)',
    address: {
      street: '12 Temple Street',
      area: 'Koppa Market',
      city: 'Koppa',
      state: 'Karnataka',
      pincode: '577126'
    }
  }
];

const PendingAprrolvalComp = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [pendingList, setPendingList] = useState(() => {
    try {
      const saved = localStorage.getItem('store_pending_partners_list');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.filter(item => !item.status || item.status === 'Pending Approval');
      }
    } catch {}
    return initialPendingPartners;
  });
  const navigate = useNavigate();

  // Keep list updated if changed
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('store_pending_partners_list');
      if (saved) {
        const parsed = JSON.parse(saved);
        setPendingList(parsed.filter(item => !item.status || item.status === 'Pending Approval'));
      }
    } catch {}
  }, []);

  const handleReviewApplication = (partner) => {
    navigate('/dashboard/delivery-panding-approval', {
      state: { data: partner }
    });
  };

  const filteredData = pendingList.filter((item) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase().trim();
    return (
      item.name.toLowerCase().includes(term) ||
      item.phone.includes(term) ||
      item.email?.toLowerCase().includes(term) ||
      item.location?.toLowerCase().includes(term) ||
      item.vehicleType?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="font-inter">
      {/* Orange Review Notice Banner matching Figma */}
      <div className="bg-[#FFF8F3] border border-[#FED7AA] rounded-xl p-4 flex items-center gap-3.5 mb-6">
        {/* Exclamation Icon in Circle */}
        <div className="w-5 h-5 rounded-full border-[1.5px] border-[#EA580C] text-[#EA580C] flex items-center justify-center flex-shrink-0 text-[12px] font-bold">
          !
        </div>
        <div>
          <h4 className="text-[14px] font-medium text-[#9A3412] leading-5">
            {pendingList.length} applications waiting for review
          </h4>
          <p className="text-[13px] font-normal text-[#C2410C] leading-4 mt-0.5">
            Review applications to approve or reject new delivery partners
          </p>
        </div>
      </div>

      {/* Main Content White Card matching Figma */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-2xs">
        {/* Search Bar Row matching Figma (clean input, no icon inside) */}
        <div className="p-4 border-b border-[#F3F4F6]">
          <div className="relative max-w-[360px]">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name or phone..."
              className="w-full h-[38px] px-3.5 border border-[#E5E7EB] rounded-lg text-[13px] font-inter text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#00A63E] focus:ring-1 focus:ring-green-400 transition-all"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Application List */}
        {filteredData.length === 0 ? (
          <div className="py-12 text-center text-[#6B7280] text-[13px] font-inter">
            No applications found matching "{searchTerm}"
          </div>
        ) : (
          <div className="divide-y divide-[#F3F4F6]">
            {filteredData.map((item) => (
              <div
                key={item.id}
                className="py-5 px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F9FAFB]/50 transition-colors"
              >
                {/* Col 1: Avatar + Name + Urgent Tag + Phone + Submitted */}
                <div className="flex items-start gap-3.5 min-w-[270px]">
                  {/* Initials Avatar */}
                  <div className="w-[52px] h-[52px] rounded-full bg-[#5C7FEA] text-white font-bold text-[17px] font-inter flex items-center justify-center flex-shrink-0 shadow-xs">
                    {item.initials}
                  </div>

                  <div className="flex flex-col">
                    {/* Name + Urgent Tag */}
                    <div className="flex items-center gap-2">
                      <span className="text-[16px] font-bold text-[#111827] font-inter leading-tight">
                        {item.name}
                      </span>
                      {item.isUrgent && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#FEE2E2] text-[#DC2626]">
                          <span className="w-3.5 h-3.5 rounded-full border border-[#DC2626] text-[#DC2626] flex items-center justify-center text-[10px] font-bold leading-none">
                            !
                          </span>
                          <span>Urgent</span>
                        </span>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="mt-1.5">
                      <span className="text-[12px] font-normal text-[#9CA3AF] block leading-tight font-inter">
                        Phone
                      </span>
                      <span className="text-[14px] font-normal text-[#374151] block mt-0.5 leading-tight font-inter">
                        {item.phone}
                      </span>
                    </div>

                    {/* Submitted Date */}
                    <div className="flex items-center gap-1.5 text-[12px] font-normal text-[#9CA3AF] mt-1.5 leading-tight font-inter">
                      <Clock className="w-3.5 h-3.5 text-[#9CA3AF] flex-shrink-0" />
                      <span>Submitted {item.submittedDate} •</span>
                    </div>
                  </div>
                </div>

                {/* Col 2: Location */}
                <div className="min-w-[130px]">
                  <span className="text-[12px] font-normal text-[#9CA3AF] block leading-tight font-inter">
                    Location
                  </span>
                  <span className="text-[14px] font-normal text-[#111827] block mt-0.5 leading-tight font-inter">
                    {item.location}
                  </span>
                  <span className="text-[13px] font-normal text-[#EA580C] block mt-1 leading-tight font-inter">
                    {item.waitingText}
                  </span>
                </div>

                {/* Col 3: Vehicle Type */}
                <div className="min-w-[130px]">
                  <span className="text-[12px] font-normal text-[#9CA3AF] block leading-tight font-inter">
                    Vehicle Type
                  </span>
                  <span className="text-[14px] font-normal text-[#111827] block mt-0.5 leading-tight font-inter">
                    {item.vehicleType}
                  </span>
                </div>

                {/* Col 4: Documents */}
                <div className="min-w-[130px]">
                  <span className="text-[12px] font-normal text-[#9CA3AF] block leading-tight font-inter">
                    Documents
                  </span>
                  <span className="text-[14px] font-normal text-[#111827] block mt-0.5 leading-tight font-inter">
                    {item.documentsText}
                  </span>
                </div>

                {/* Col 5: Review Application Button */}
                <div className="flex items-center justify-start lg:justify-end flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => handleReviewApplication(item)}
                    className="bg-[#00A63E] hover:bg-[#008C35] text-white text-[13px] font-medium font-inter px-5 py-2.5 rounded-lg transition-colors cursor-pointer shadow-2xs inline-flex items-center justify-center whitespace-nowrap"
                  >
                    Review Application
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingAprrolvalComp;

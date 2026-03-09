import React, { useRef, useState } from 'react'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { BlockIcon, CheckCircleIcon, CrossCircleIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast, Toaster } from 'sonner'
import DeliveryPartnerBadge from './components/DeliveryPartnerBadge'
import ActiveOrders from './components/ActiveOrders'
import SettlementHistory from './components/SettlementHistory'
import Card from './components/Card'
import Financial from './components/Financial'
import Status from './components/Status'
import ContactInformation from './components/ContactInformation'
import VehicleDetails from './components/PartnerVehicleDetails'
import PartnerVehicleDetails from './components/PartnerVehicleDetails'
import Documents from './components/Documents'

const partners = [
  {
    id: 1,
    name: "Faizan Khan",
    email: "faizan.khan@example.com",
    phone: "+91 98765 43210",
    city: "Mumbai",
    status: "active",
    rating: 4.5,
    totalDeliveries: 1250,
    joinDate: "2023-01-15"
  },
  {
    id: 2,
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    phone: "+91 98765 43211",
    city: "Delhi",
    status: "active",
    rating: 4.8,
    totalDeliveries: 890,
    joinDate: "2023-03-20"
  },
  {
    id: 3,
    name: "Priya Patel",
    email: "priya.patel@example.com",
    phone: "+91 98765 43212",
    city: "Ahmedabad",
    status: "active",
    rating: 4.9,
    totalDeliveries: 2100,
    joinDate: "2022-11-05"
  },
  {
    id: 4,
    name: "Amit Kumar",
    email: "amit.kumar@example.com",
    phone: "+91 98765 43213",
    city: "Bangalore",
    status: "inactive",
    rating: 4.2,
    totalDeliveries: 450,
    joinDate: "2023-06-12"
  },
  {
    id: 5,
    name: "Sneha Reddy",
    email: "sneha.reddy@example.com",
    phone: "+91 98765 43214",
    city: "Hyderabad",
    status: "active",
    rating: 4.7,
    totalDeliveries: 1675,
    joinDate: "2023-02-08"
  },
  {
    id: 6,
    name: "Vikram Singh",
    email: "vikram.singh@example.com",
    phone: "+91 98765 43215",
    city: "Jaipur",
    status: "active",
    rating: 4.4,
    totalDeliveries: 780,
    joinDate: "2023-04-17"
  },
  {
    id: 7,
    name: "Deepa Nair",
    email: "deepa.nair@example.com",
    phone: "+91 98765 43216",
    city: "Kochi",
    status: "active",
    rating: 4.6,
    totalDeliveries: 1120,
    joinDate: "2023-01-22"
  },
  {
    id: 8,
    name: "Rajesh Gupta",
    email: "rajesh.gupta@example.com",
    phone: "+91 98765 43217",
    city: "Lucknow",
    status: "suspended",
    rating: 3.9,
    totalDeliveries: 320,
    joinDate: "2023-07-03"
  },
  {
    id: 9,
    name: "Meera Joshi",
    email: "meera.joshi@example.com",
    phone: "+91 98765 43218",
    city: "Pune",
    status: "active",
    rating: 5.0,
    totalDeliveries: 1850,
    joinDate: "2022-12-11"
  },
  {
    id: 10,
    name: "Arjun Menon",
    email: "arjun.menon@example.com",
    phone: "+91 98765 43219",
    city: "Chennai",
    status: "active",
    rating: 4.3,
    totalDeliveries: 920,
    joinDate: "2023-05-29"
  },
  {
    id: 11,
    name: "Kavita Desai",
    email: "kavita.desai@example.com",
    phone: "+91 98765 43220",
    city: "Surat",
    status: "active",
    rating: 4.7,
    totalDeliveries: 1340,
    joinDate: "2023-02-14"
  },
  {
    id: 12,
    name: "Sanjay Mishra",
    email: "sanjay.mishra@example.com",
    phone: "+91 98765 43221",
    city: "Patna",
    status: "inactive",
    rating: 4.1,
    totalDeliveries: 560,
    joinDate: "2023-06-05"
  },
  {
    id: 13,
    name: "Anjali Verma",
    email: "anjali.verma@example.com",
    phone: "+91 98765 43222",
    city: "Indore",
    status: "active",
    rating: 4.8,
    totalDeliveries: 1560,
    joinDate: "2023-03-03"
  },
  {
    id: 14,
    name: "Karthik Iyer",
    email: "karthik.iyer@example.com",
    phone: "+91 98765 43223",
    city: "Coimbatore",
    status: "active",
    rating: 4.5,
    totalDeliveries: 890,
    joinDate: "2023-04-21"
  },
  {
    id: 15,
    name: "Pooja Malhotra",
    email: "pooja.malhotra@example.com",
    phone: "+91 98765 43224",
    city: "Chandigarh",
    status: "active",
    rating: 4.9,
    totalDeliveries: 2010,
    joinDate: "2022-10-18"
  },
  {
    id: 16,
    name: "Suresh Yadav",
    email: "suresh.yadav@example.com",
    phone: "+91 98765 43225",
    city: "Agra",
    status: "active",
    rating: 4.2,
    totalDeliveries: 670,
    joinDate: "2023-05-08"
  },
  {
    id: 17,
    name: "Lakshmi Krishnan",
    email: "lakshmi.krishnan@example.com",
    phone: "+91 98765 43226",
    city: "Madurai",
    status: "inactive",
    rating: 4.0,
    totalDeliveries: 430,
    joinDate: "2023-07-19"
  },
  {
    id: 18,
    name: "Mohammed Ali",
    email: "mohammed.ali@example.com",
    phone: "+91 98765 43227",
    city: "Bhopal",
    status: "active",
    rating: 4.6,
    totalDeliveries: 1450,
    joinDate: "2023-01-30"
  },
  {
    id: 19,
    name: "Neha Gupta",
    email: "neha.gupta@example.com",
    phone: "+91 98765 43228",
    city: "Nagpur",
    status: "active",
    rating: 4.4,
    totalDeliveries: 780,
    joinDate: "2023-04-12"
  },
  {
    id: 20,
    name: "Ravi Shastri",
    email: "ravi.shastri@example.com",
    phone: "+91 98765 43229",
    city: "Visakhapatnam",
    status: "active",
    rating: 4.7,
    totalDeliveries: 1125,
    joinDate: "2023-02-25"
  }
];
const DeliveryPartnerDetails = () => {
  const [SelectePartner, setSeleectedPartner] = useState(partners[0].id)

  // Refs for draggable scroll
  const scrollRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleSuspend = () => {
    toast.success('Partner Suspended Successfully')
  }

  // Draggable scroll handlers
  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
    scrollRef.current.style.cursor = 'grabbing';
    scrollRef.current.style.userSelect = 'none';
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab';
      scrollRef.current.style.userSelect = 'auto';
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab';
      scrollRef.current.style.userSelect = 'auto';
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();

    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 2; // Scroll speed multiplier
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const statusStyles = {
    'Active': 'bg-[#DCFCE7] text-green-700 border border-[#0000001A]',
    'Inactive': 'bg-gray-100 text-gray-700 border border-[#0000001A]',
    'Suspended': 'bg-[#FFE2E2] text-[#C10007] border border-[#0000001A]',
    'Pending Approval': 'bg-[#FFEDD4] text-[#CA3500] border border-[#0000001A]'
  };



  // Helper function to get initials for avatar
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className='p-6 bg-gray-100 min-h-screen'>

      {/* Header */}
      <div className='flex justify-between items-center '>
        <div className='flex items-center gap-3'>
          <BackButton fallbackPath='/dashboard/inventory' />
          <Title title={`Store : Jayanagar 4th Block`} />
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles['Active'] || 'bg-gray-100 text-gray-700'}`}>
            {'Active'}
          </span>
        </div>
        <div className='inline-flex gap-3'>
          <HeaderButton
            onClick={() => handleSuspend()}
            icon={<BlockIcon />}
            title={'Suspend Partner'}
            titleClass={'text-[#E7000B]'}
            hoverClass={'hover:bg-gray-100'}
            className={'bg-white border border-[#FFC9C9] rounded-xl'}
          />
        </div>
      </div>

      {/* Partners List - Draggable Scroll */}
      <div
        ref={scrollRef}
        className='flex p-4 gap-3 max-w-290 scrollbar-hide  overflow-auto cursor-grab select-none rounded-lg mb-1'
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        style={{ scrollBehavior: 'auto' }}
      >
        {partners.map((item, index) => (
          <div
            key={`user-${index}`}
            onClick={() => setSeleectedPartner(item.id)}
            className={`flex min-w-50 items-center gap-3 ${SelectePartner === item.id ? 'bg-[#F0FFF6] border-[#004200CC]' : 'bg-gray-100 border-[#E9E6E2]'} border-2  rounded-xl px-4 py-2 pointer-events-auto hover:border-[#004200] transition-colors`}
          >
            <div className={`w-9 h-9 rounded-full flex justify-center items-center  shrink-0 ${SelectePartner === item.id  ? 'bg-[#AAE3AA]':'#EAEAEA'}`}>
              <p className={`font-bold font-inter text-sm  ${SelectePartner === item.id ? 'text-[#146714]':'text-[#565C68]'}`}>
                {getInitials(item.name)}
              </p>
            </div>
            <p className={` text-[18px] font-bold leading-5 truncate ${SelectePartner === item.id ? "text-[#146714]":"text-[#565C68]"}`}>
              {item.name}
            </p>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className='grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4 mt-4'>
        {/* Left Column */}
        <div className='flex flex-col gap-4'>
          <DeliveryPartnerBadge />
          <ActiveOrders />
          <SettlementHistory />
        </div>

        {/* Right Column */}
        <div className='flex flex-col gap-4'>
          <Financial />
          <Status />
          <ContactInformation />
          <PartnerVehicleDetails />
          <Documents />
        </div>
      </div>
    </div>
  )
}

export default DeliveryPartnerDetails
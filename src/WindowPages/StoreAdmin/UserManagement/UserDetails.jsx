import React, { useState } from 'react'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { CalenderIcon, CardIcon, CheckCircleIcon, ClockIcon, CrossCircleIcon, DusterbeenIcon, EditIcon, EmailIcon, LocationIcon, LockIcon, PhoneIcon, ProtectedIcon, UserIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import Card from '../DeliveryPartners/components/Card'
import { CalendarHeartIcon } from 'lucide-react'
import AddUser from './AddUser'
import DeleteUser from './DeleteUser'

const UserDetails = () => {
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [isDeleteUserOpen, setIsDeleteUserOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Sample user data for edit mode
  const userData = {
    fullName: 'Priya Sharma',
    email: 'priya.sharma@grocery.com',
    phone: '+91 98765 43211',
    role: 'Admin',
    department: 'Operations'
  };

  const handleEdit = () => {
    setSelectedUser(userData);
    setIsAddUserOpen(true);
  };

  const handleCloseDialog = () => {
    setIsAddUserOpen(false);
    setSelectedUser(null);
  };

  const handleStatusChange = () => {
    toast.success('Status change Click');
  };

  const handleDelete = () => {
    setSelectedUser(userData);
    setIsDeleteUserOpen(true);
  };

  const handleDeleteSuccess = () => {
    // Add any additional logic after successful deletion
    // For example: refresh user list, navigate away, etc.
    console.log('User deleted successfully');
  };

  const badge = [
    {
      title: "Orders Managed",
      value: 8,
    },
    {
      title: "Inventory Updates",
      value: 8,
    },
    {
      title: "Approvals",
      value: 8,
    },
    {
      title: "Deliveries Assigned",
      value: 8,
    },
  ];

  const getvalueColor = (value) => {
    switch (value) {
      case "Orders Managed":
        return "text-dark";
      case "Inventory Updates":
        return "text-[#00A63E]";
      case "Approvals":
        return "text-[#155DFC]";
      case "Deliveries Assigned":
        return "text-[#E7000B]";
      default:
        return 'text-dark';
    }
  };

  const ContactInformation = [
    {
      title: 'Email',
      value: "priya.sharma@grocery.com",
      icon: <EmailIcon width={20} height={20} stroke={'#99A1AF'} />
    },
    {
      title: 'Phone',
      value: "+91 98765 43211",
      icon: <PhoneIcon width={20} height={20} stroke={'#99A1AF'} />
    }, {
      title: 'Location',
      value: "Mumbai, Maharashtra, India",
      icon: <LocationIcon width={20} height={20} stroke={'#99A1AF'} />
    }, {
      title: 'Joined Date',
      value: "20 Feb 2024",
      icon: <CalenderIcon width={20} height={20} stroke={'#99A1AF'} />
    },
  ];

  const RoleDepartment = [
    {
      title: 'Role',
      value: "Admin",
      icon: <ProtectedIcon width={20} height={20} stroke={'#99A1AF'} />
    },
    {
      title: 'Department',
      value: "Operations",
      icon: <UserIcon width={20} height={20} stroke={'#99A1AF'} />
    }
  ];

  const getRoleColor = (role) => {
    switch (role) {
      case 'Admin':
        return ' text-blue-600 bg-[#dbeafd]';
      case 'Inavantry':
        return ' text-blue-600 bg-[#dbeafd]';
      case 'delivry boy ':
        return ' text-blue-600 bg-[#dbeafd]';
      case 'faizan':
        return ' text-blue-600 bg-[#dbeafd]';
      default:
        return ' text-blue-600 bg-[#dbeafd]'
    }
  };

  const permissions = [
    {
      title: 'Dashboard',
      des: 'View dashboard and analytics',
      permissions: false,
    },
    {
      title: 'Orders',
      des: 'Manage customer orders',
      permissions: true,
    },
    {
      title: 'Delivery Partners',
      des: 'Manage delivery partners',
      permissions: true,
    },
    {
      title: 'Customers',
      des: 'Manage customers',
      permissions: true,
    },
    {
      title: 'Inventory',
      des: 'Manage stock and inventory',
      permissions: true,
    },
    {
      title: 'Purchase Orders',
      des: 'Create and manage POs',
      permissions: true,
    },
    {
      title: 'GRN',
      des: 'Goods Receipt Notes',
      permissions: true,
    },
    {
      title: 'Suppliers',
      des: 'Manage suppliers',
      permissions: false,
    },
    {
      title: 'Reports',
      des: 'View and export reports',
      permissions: false,
    },
    {
      title: 'Settings',
      des: 'System settings',
      permissions: false,
    },

  ];

  const activity = [
    {
      title: "Updated Order #ORD-2026-189",
      time: "15 mins ago",
      icon: "📝",
    },
    {
      title: "Approved Delivery Partner #DP-015",
      time: "2 hours ago",
      icon: "✅",
    },
    {
      title: "Created Purchase Order #PO004",
      time: "5 hours ago",
      icon: "➕",
    },

    {
      title: "Logged In",
      time: "Today, 9:00 AM",
      icon: "🔐",
    },
    {
      title: "Updated Inventory - Tomatoes",
      time: "Yesterday, 6:30 PM",
      icon: "📝",
    },
    {
      title: "Assigned Order #ORD-2026-185",
      time: "Yesterday, 4:15 PM",
      icon: "📦",
    },
  ];

  const handleViewAll = () => {
    toast.success("View all activity");
  };

  return (
    <div className='p-5'>
      {/* header  */}
      <div className='flex items-center justify-between'>
        {/* left  */}
        <div className='flex gap-3 items-center'>
          <BackButton fallbackPath="/dashboard/orders" />

          <div className='flex flex-col'>
            <div className='flex items-center gap-3'>
              <Title title={'Priya Sharma'} />
              <div className='bg-[#DCFCE7] px-3 py-1 rounded-full '>
                <p className='font-normal text-xs text-[#008236] leading-4'>Active</p>
              </div>
            </div>

            <div className='flex gap-2 items-center'>
              <p className='font-normal text-dark text-[16px] leading-6'>Admin</p>
              <div className='border-l-2 border-gray-300 h-6 ' />
              <p className='font-normal text-dark text-[16px] leading-6'>Operations</p>
              <div className='border-l-2 border-gray-300 h-6 ' />
              <p className='font-normal text-dark text-[16px] leading-6'>User ID: USR001</p>
            </div>
          </div>
        </div>

        {/* right  */}
        <div className='flex items-center gap-2'>
          <HeaderButton
            title={'Edit'}
            icon={<EditIcon width={16} height={16} />}
            className={'bg-white border-2 border-bordrColor rounded-xl px-4'}
            titleClass={'text-black font-normal text-sm leading-5'}
            hoverClass='hover:bg-gray-200'
            onClick={handleEdit}
          />
          <HeaderButton
            title={'Change Status'}
            icon={<LockIcon width={16} height={16} />}
            className={'bg-white border-2 border-bordrColor rounded-xl px-4'}
            titleClass={'text-black font-normal text-sm leading-5'}
            hoverClass='hover:bg-gray-200'
            onClick={handleStatusChange}
          />
          <HeaderButton
            title={'Delete'}
            icon={<DusterbeenIcon width={16} height={16} stroke={'#E7000B'} />}
            className={'bg-white border-2 border-bordrColor rounded-xl px-4'}
            titleClass={'text-[#E7000B] font-normal text-sm leading-5'}
            hoverClass='hover:bg-gray-200'
            onClick={handleDelete}
          />
        </div>
      </div>

      {/* status Badge  */}
      <div className='flex gap-4 mt-4'>
        {badge.map((item, index) => (
          <div key={index} className='bg-light flex flex-col justify-between p-6 w-full border-2 rounded-2xl border-bordrColor h-35'>
            <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-[1fr_2fr] mt-4 gap-4'>
        {/* left  */}
        <div className='gap-4 flex flex-col'>
          <Card title={'Contact Information'} className={''}>
            <div className='mt-4'>
              {ContactInformation.map((item, index) => (
                <div key={index}>
                  <div className='flex gap-3 py-2'>
                    {item.icon}
                    <div>
                      <p className='font-normal text-sm text-[#4A5565] leading-5'>{item.title}</p>
                      <p className='font-normal text-sm text-dark leading-6'>{item.value}</p>
                    </div>
                  </div>
                  {index < ContactInformation.length - 1 && (
                    <div className='border-t-2 border-bordrColor py-1' />
                  )}
                </div>
              ))}
            </div>
          </Card>

          <Card title={'Role & Department'} className={''}>
            <div className='mt-4'>
              {RoleDepartment.map((item, index) => (
                <div key={index}>
                  <div className='flex gap-3 py-2'>
                    {item.icon}
                    <div>
                      <p className='font-normal text-sm text-[#4A5565] leading-5'>{item.title}</p>
                      {
                        item.title == 'Role' ? (
                          <div className={`${getRoleColor(item.title)} px-3 py-1 rounded-full mt-2`}>
                            <p className='font-normal text-sm leading-6'>{item.value}</p>
                          </div>
                        ) : (
                          <p className='font-normal text-sm text-dark leading-6'>{item.value}</p>
                        )
                      }
                    </div>
                  </div>
                  {index < RoleDepartment.length - 1 && (
                    <div className='border-t-2 border-bordrColor py-1' />
                  )}
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className='flex items-center gap-2'>
              <ProtectedIcon width={20} height={20} stroke={'#000'} />
              <h1 className='font-normal text-dark text-[16px] leading-4'>Permissions</h1>
            </div>

            <div className='flex flex-col gap-4 mt-4'>
              {permissions.map((item, index) => (
                <div key={index} className={`border ${item.permissions ? 'border-[#B9F8CF] bg-[#F0FDF4]' : 'border-bordrColor bg-[#F9FAFB]'} rounded-xl px-4 py-3 flex gap-2`}>
                  {item.permissions ? (
                    <CheckCircleIcon width={17} height={17} stroke={'#00A63E'} className={'mt-1'} />
                  ) : (
                    <CrossCircleIcon width={17} height={17} stroke={'#99A1AF'} className={'mt-1'} />
                  )}
                  <div>
                    <h1 className={`font-normal text-sm leading-5 ${item.permissions ? 'text-[#0D542B]' : 'text-[#4A5565]'}`}>{item.title}</h1>
                    <p className={`font-normal text-xs leading-4 ${item.permissions ? 'text-[#008236]' : 'text-[#6A7282]'}`}>{item.des}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* right  */}
        <div>
          <Card>
            <div className='flex items-center gap-3'>
              <ClockIcon width={20} height={20} stroke={'#000'} />
              <h1 className='font-normal text-[16px] leading-4'>Recent Activity</h1>
            </div>

            <div className='mt-4 gap-4 flex flex-col'>
              {activity.map((item, index) => (
                <React.Fragment key={index}>
                  <div className='flex items-center gap-3'>
                    <div className='w-10 h-10 rounded-full bg-[#F3F4F6] flex justify-center items-center'>{item.icon}</div>
                    <div>
                      <h1 className='font-normal text-[16px] text-dark leading-6'>{item.title}</h1>
                      <p className='font-normal text-sm text-[#6A7282] leading-5'> {item.time}</p>
                    </div>
                  </div>
                  {index < activity.length - 1 && (
                    <div className='border-t-2 border-bordrColor py-1' />
                  )}
                </React.Fragment>
              ))}
            </div>

            <div onClick={handleViewAll} className='font-normal text-sm text-dark leading-5 bg-white border-2 border-bordrColor rounded-lg w-full py-3 hover:bg-gray-100 flex justify-center mt-4 cursor-pointer'>
              View All Activity
            </div>
          </Card>
        </div>
      </div>

      {/* Add/Edit User Dialog */}
      <AddUser
        isOpen={isAddUserOpen}
        onClose={handleCloseDialog}
        user={selectedUser}
        mode="edit"
      />
      
      {/* Delete User Dialog */}
      <DeleteUser
        isOpen={isDeleteUserOpen}
        onClose={() => setIsDeleteUserOpen(false)}
        user={selectedUser}
        onDeleteSuccess={handleDeleteSuccess}
      />
    </div>
  )
}

export default UserDetails;
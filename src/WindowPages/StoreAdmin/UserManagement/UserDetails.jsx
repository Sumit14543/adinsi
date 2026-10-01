import React, { useEffect, useState } from 'react';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import {
  CalenderIcon,
  CheckCircleIcon,
  ClockIcon,
  CrossCircleIcon,
  EditIcon,
  EmailIcon,
  LocationIcon,
  LockIcon,
  PhoneIcon,
  ProtectedIcon,
  UserIcon,
} from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import Card from '../DeliveryPartners/components/Card';
import AddUser from './AddUser';
import DeleteUser from './DeleteUser';
import { useLocation, useNavigate } from 'react-router-dom';
import { CSupdateUser, CsUserById } from '../../../lib/dummyData';
import { getApiError } from '../../../lib/error';

const UserDetails = () => {
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [isDeleteUserOpen, setIsDeleteUserOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const passedUser = location.state?.user;
  console.log("pass user :", passedUser);
  const [userData, setUserData] = useState(passedUser);

  const fetchUserDetails = async (id, user_type) => {
    try {
      setIsFetching(true);
      const response = await CsUserById({ id, user_type });
      if (response?.status === 200) {
        console.log("User details fetched successfully:", response.data);
        // Extract the data object from the response
        const userDataFromApi = response.data.data;
        console.log("User data:", userDataFromApi);
        
        setUserData(userDataFromApi);
      } else {
        throw new Error(response?.data?.message || 'Failed to fetch user details');
      }
    } catch (error) {
      console.error('Error fetching user details:', error);
      toast.error(getApiError(error, 'Failed to fetch user details. Please try again.'));
    } finally {
      setIsFetching(false);
    }
  }

  useEffect(() => {
    if (passedUser) {
      fetchUserDetails(passedUser.id, passedUser.user_type);
    }
  }, [passedUser]);

  // If no user data and not fetching, redirect or show message
  if (!userData && !isFetching) {
    return (
      <div className="p-5 text-center">
        <p className="text-red-600">No user data available. Please go back and select a user.</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  // Show loading state while fetching
  if (isFetching) {
    return (
      <div className="p-5 flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <svg className="animate-spin h-10 w-10 text-[#00A63E] mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-2 text-gray-600">Loading user details...</p>
        </div>
      </div>
    );
  }

  // Helper to get full name
  const getFullName = () => {
    return `${userData.first_name || ''} ${userData.last_name || ''}`.trim() || 'N/A';
  };

  // Helper to get display role from user_type
  const getRoleDisplay = (userType) => {
    switch (userType) {
      case 'AD': return 'Admin';
      case 'IM': return 'CH-Inventory Manager';
      case 'DM': return 'Delivery Boy';
      default: return userType || 'N/A';
    }
  };

  // Helper to format date
  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch {
      return dateString;
    }
  };

  // Sample stats (placeholder)
  const badge = [
    { title: 'Orders Managed', value: 8 },
    { title: 'Inventory Updates', value: 8 },
    { title: 'Approvals', value: 8 },
    { title: 'Deliveries Assigned', value: 8 },
  ];

  const getvalueColor = (title) => {
    switch (title) {
      case 'Orders Managed': return 'text-dark';
      case 'Inventory Updates': return 'text-[#00A63E]';
      case 'Approvals': return 'text-[#155DFC]';
      case 'Deliveries Assigned': return 'text-[#E7000B]';
      default: return 'text-dark';
    }
  };

  // Contact information with verification status
  const contactInfo = [
    {
      title: 'Email',
      value: userData.email || 'N/A',
      icon: <EmailIcon width={20} height={20} stroke={'#99A1AF'} />,
      is_verified: userData.is_email_verified || false,
    },
    {
      title: 'Phone',
      value: userData.mobile ? `+91 ${userData.mobile}` : 'N/A',
      icon: <PhoneIcon width={20} height={20} stroke={'#99A1AF'} />,
      is_verified: userData.is_mobile_verified || false,
    },
    {
      title: 'Location',
      value: '—',
      icon: <LocationIcon width={20} height={20} stroke={'#99A1AF'} />,
    },
    {
      title: 'Joined Date',
      value: formatDate(userData.created_at || userData.date_joined),
      icon: <CalenderIcon width={20} height={20} stroke={'#99A1AF'} />,
    },
  ];

  const roleDeptInfo = [
    {
      title: 'Role',
      value: getRoleDisplay(userData.user_type),
      icon: <ProtectedIcon width={20} height={20} stroke={'#99A1AF'} />,
    },
    {
      title: 'Department',
      value: '—',
      icon: <UserIcon width={20} height={20} stroke={'#99A1AF'} />,
    },
  ];

  const getRoleColor = (role) => {
    switch (role) {
      case 'Admin': return 'text-blue-600 bg-[#dbeafd]';
      case 'CH-Inventory Manager':
      case 'Inventory Manager': return 'text-gray-700 bg-gray-100';
      case 'Delivery Boy': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // Permissions (static)
  const permissions = [
    { title: 'Dashboard', des: 'View dashboard and analytics', permissions: false },
    { title: 'Orders', des: 'Manage customer orders', permissions: true },
    { title: 'Delivery Partners', des: 'Manage delivery partners', permissions: true },
    { title: 'Customers', des: 'Manage customers', permissions: true },
    { title: 'Inventory', des: 'Manage stock and inventory', permissions: true },
    { title: 'Purchase Orders', des: 'Create and manage POs', permissions: true },
    { title: 'GRN', des: 'Goods Receipt Notes', permissions: true },
    { title: 'Suppliers', des: 'Manage suppliers', permissions: false },
    { title: 'Reports', des: 'View and export reports', permissions: false },
    { title: 'Settings', des: 'System settings', permissions: false },
  ];

  // Recent activity (static)
  const activity = [
    { title: 'Updated Order #ORD-2026-189', time: '15 mins ago', icon: '📝' },
    { title: 'Approved Delivery Partner #DP-015', time: '2 hours ago', icon: '✅' },
    { title: 'Created Purchase Order #PO004', time: '5 hours ago', icon: '➕' },
    { title: 'Logged In', time: 'Today, 9:00 AM', icon: '🔐' },
    { title: 'Updated Inventory - Tomatoes', time: 'Yesterday, 6:30 PM', icon: '📝' },
    { title: 'Assigned Order #ORD-2026-185', time: 'Yesterday, 4:15 PM', icon: '📦' },
  ];

  const handleEdit = () => {
    const editUser = {
      id: userData.id,
      firstName: userData.first_name,
      lastName: userData.last_name,
      email: userData.email,
      phone: userData.mobile,
      role: userData.user_type,
    };
    setSelectedUser(editUser);
    setIsAddUserOpen(true);
  };

  const handleCloseDialog = () => {
    setIsAddUserOpen(false);
    setSelectedUser(null);
    // Refresh user details after edit
    if (passedUser) {
      fetchUserDetails(passedUser.id, passedUser.user_type);
    }
  };

  const handleStatusChange = async () => {
    setIsLoading(true);
    try {
      // Determine new status string for API
      const newStatusString = userData.is_active ? "INACTIVE" : "ACTIVE";

      // Call API with status string
      const response = await CSupdateUser({
        id: userData.id,
        first_name: userData.first_name,
        last_name: userData.last_name,
        user_type: userData.user_type,
        is_active: newStatusString,
      });

      if (response?.status === 200) {
        // Toggle local state
        setUserData({ ...userData, is_active: !userData.is_active });
        toast.success(`User ${newStatusString.toLowerCase()}d successfully`);
      } else {
        throw new Error(response?.data?.message || 'Failed to update status');
      }
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error(error?.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = () => {
    setSelectedUser(userData);
    setIsDeleteUserOpen(true);
  };

  const handleDeleteSuccess = () => {
    console.log('User deleted successfully');
    navigate('/dashboard/user-management');
  };

  const handleViewAll = () => {
    toast.success('View all activity');
  };

  return (
    <div className="p-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex gap-3 items-center">
          <BackButton fallbackPath="/dashboard/user-management" />
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
              <Title title={getFullName()} />
              <div
                className={`px-3 py-1 rounded-full ${userData.is_active ? 'bg-[#DCFCE7]' : 'bg-gray-200'
                  }`}
              >
                <p
                  className={`font-normal text-xs leading-4 ${userData.is_active ? 'text-[#008236]' : 'text-gray-600'
                    }`}
                >
                  {userData.is_active ? 'Active' : 'Inactive'}
                </p>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <p className="font-normal text-dark text-[16px] leading-6">
                {getRoleDisplay(userData.user_type)}
              </p>
              <div className="border-l-2 border-gray-300 h-6" />
              <p className="font-normal text-dark text-[16px] leading-6">—</p>
              <div className="border-l-2 border-gray-300 h-6" />
              <p className="font-normal text-dark text-[16px] leading-6">
                User ID: {userData.id}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <HeaderButton
            title={'Edit'}
            icon={<EditIcon width={16} height={16} />}
            className={'bg-white border-2 border-bordrColor rounded-xl px-4'}
            titleClass={'text-black font-normal text-sm leading-5'}
            hoverClass="hover:bg-gray-200"
            onClick={handleEdit}
          />
          <HeaderButton
            title={'Change Status'}
            icon={<LockIcon width={16} height={16} />}
            className={'bg-white border-2 border-bordrColor rounded-xl px-4'}
            titleClass={'text-black font-normal text-sm leading-5'}
            hoverClass="hover:bg-gray-200"
            onClick={handleStatusChange}
            disabled={isLoading}
            loading={isLoading}
          />
        </div>
      </div>

      {/* Stats badges */}
      <div className="flex gap-4 mt-4">
        {badge.map((item, index) => (
          <div
            key={index}
            className="bg-light flex flex-col justify-between p-6 w-full border-2 rounded-2xl border-bordrColor h-35"
          >
            <h1 className="font-normal text-[#4A5565] text-sm leading-5">{item.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] mt-4 gap-4">
        {/* Left column */}
        <div className="gap-4 flex flex-col">
          <Card title={'Contact Information'} className={''}>
            <div className="mt-4">
              {contactInfo.map((item, index) => (
                <div key={index}>
                  <div className="flex gap-3 py-2">
                    {item.icon}
                    <div>
                      <p className="font-normal text-sm text-[#4A5565] leading-5">{item.title}</p>
                      <div className="flex items-center gap-2">
                        <p className="font-normal text-sm text-dark leading-6">{item.value}</p>
                        {item.is_verified !== undefined && (
                          <div className="flex items-center gap-1">
                            <div className={`w-2 h-2 rounded-full ${item.is_verified ? 'bg-green-500' : 'bg-red-500'}`} />
                            <span className="text-xs text-gray-500">
                              {item.is_verified ? 'Verified' : 'Not verified'}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  {index < contactInfo.length - 1 && <div className="border-t-2 border-bordrColor py-1" />}
                </div>
              ))}
            </div>
          </Card>

          <Card title={'Role & Department'} className={''}>
            <div className="mt-4">
              {roleDeptInfo.map((item, index) => (
                <div key={index}>
                  <div className="flex gap-3 py-2">
                    {item.icon}
                    <div>
                      <p className="font-normal text-sm text-[#4A5565] leading-5">{item.title}</p>
                      {item.title === 'Role' ? (
                        <div
                          className={`${getRoleColor(item.value)} px-3 py-1 rounded-full mt-2 inline-block`}
                        >
                          <p className="font-normal text-sm leading-6">{item.value}</p>
                        </div>
                      ) : (
                        <p className="font-normal text-sm text-dark leading-6">{item.value}</p>
                      )}
                    </div>
                  </div>
                  {index < roleDeptInfo.length - 1 && <div className="border-t-2 border-bordrColor py-1" />}
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2">
              <ProtectedIcon width={20} height={20} stroke={'#000'} />
              <h1 className="font-normal text-dark text-[16px] leading-4">Permissions</h1>
            </div>
            <div className="flex flex-col gap-4 mt-4">
              {permissions.map((item, index) => (
                <div
                  key={index}
                  className={`border ${item.permissions ? 'border-[#B9F8CF] bg-[#F0FDF4]' : 'border-bordrColor bg-[#F9FAFB]'
                    } rounded-xl px-4 py-3 flex gap-2`}
                >
                  {item.permissions ? (
                    <CheckCircleIcon width={17} height={17} stroke={'#00A63E'} className={'mt-1'} />
                  ) : (
                    <CrossCircleIcon width={17} height={17} stroke={'#99A1AF'} className={'mt-1'} />
                  )}
                  <div>
                    <h1
                      className={`font-normal text-sm leading-5 ${item.permissions ? 'text-[#0D542B]' : 'text-[#4A5565]'
                        }`}
                    >
                      {item.title}
                    </h1>
                    <p
                      className={`font-normal text-xs leading-4 ${item.permissions ? 'text-[#008236]' : 'text-[#6A7282]'
                        }`}
                    >
                      {item.des}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div>
          <Card>
            <div className="flex items-center gap-3">
              <ClockIcon width={20} height={20} stroke={'#000'} />
              <h1 className="font-normal text-[16px] leading-4">Recent Activity</h1>
            </div>
            <div className="mt-4 gap-4 flex flex-col">
              {activity.map((item, index) => (
                <React.Fragment key={index}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#F3F4F6] flex justify-center items-center">
                      {item.icon}
                    </div>
                    <div>
                      <h1 className="font-normal text-[16px] text-dark leading-6">{item.title}</h1>
                      <p className="font-normal text-sm text-[#6A7282] leading-5">{item.time}</p>
                    </div>
                  </div>
                  {index < activity.length - 1 && <div className="border-t-2 border-bordrColor py-1" />}
                </React.Fragment>
              ))}
            </div>
            <div
              onClick={handleViewAll}
              className="font-normal text-sm text-dark leading-5 bg-white border-2 border-bordrColor rounded-lg w-full py-3 hover:bg-gray-100 flex justify-center mt-4 cursor-pointer"
            >
              View All Activity
            </div>
          </Card>
        </div>
      </div>

      {/* Dialogs */}
      <AddUser
        isOpen={isAddUserOpen}
        onClose={handleCloseDialog}
        user={selectedUser}
        mode="edit"
        onUserCreated={() => {
          // Refresh user details after successful update
          if (passedUser) {
            fetchUserDetails(passedUser.id, passedUser.user_type);
          }
        }}
      />
      <DeleteUser
        isOpen={isDeleteUserOpen}
        onClose={() => setIsDeleteUserOpen(false)}
        user={selectedUser}
        onDeleteSuccess={handleDeleteSuccess}
      />
    </div>
  );
};

export default UserDetails;
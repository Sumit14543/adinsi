import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Title from '../../../components/DeshBoardComponents/common/Title'
import { CalenderIcon, ClockIcon, UserIcon, NotesIcon, ClipBoardIcon, IIcon, CubeIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Card from '../DeliveryPartners/components/Card'
import { ChevronDown } from 'lucide-react'

const ScheduleCount = () => {
  const navigate = useNavigate();

  // State for form fields
  const [countType, setCountType] = useState('full');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [assignTo, setAssignTo] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);

  // Mock data for dropdowns
  const users = [
    'Priya Sharma',
    'Rajesh Kumar',
    'Suresh Gowda',
    'Amit Patel',
    'Neha Singh',
    'Vikram Mehta'
  ];

  const categories = [
    'Vegetables',
    'Fruits',
    'Dairy',
    'Bakery',
    'Beverages',
    'Snacks',
    'Grains',
    'Spices'
  ];

  const locations = [
    'A-01-01 to A-01-10',
    'A-02-01 to A-02-15',
    'B-01-01 to B-01-20',
    'B-02-01 to B-02-12',
    'C-01-01 to C-01-08',
    'Cold Storage - Section 1',
    'Cold Storage - Section 2',
    'Warehouse - Zone A'
  ];

  const mockItems = [
    { id: 1, name: 'Fresh Carrots 500g', sku: 'VEG-CAR-001', category: 'Vegetables', location: 'A-02-01' },
    { id: 2, name: 'Capsicum (Green)', sku: 'VEG-CAP-001', category: 'Vegetables', location: 'A-02-03' },
    { id: 3, name: 'Cucumber 500g', sku: 'VEG-CUC-001', category: 'Vegetables', location: 'A-03-01' },
    { id: 4, name: 'Amul Paneer 200g', sku: 'DAI-PNR-001', category: 'Dairy', location: 'C-04-02' },
    { id: 5, name: 'Tomatoes kg', sku: 'VEG-TOM-001', category: 'Vegetables', location: 'A-01-04' },
    { id: 6, name: 'Onions kg', sku: 'VEG-ONI-001', category: 'Vegetables', location: 'A-01-05' },
    { id: 7, name: 'Potatoes kg', sku: 'VEG-POT-001', category: 'Vegetables', location: 'A-01-06' },
    { id: 8, name: 'Milk (1L) units', sku: 'DAI-MIL-001', category: 'Dairy', location: 'C-01-01' },
    { id: 9, name: 'Bananas dozen', sku: 'FRT-BAN-001', category: 'Fruits', location: 'B-02-01' },
    { id: 10, name: 'Apples kg', sku: 'FRT-APP-001', category: 'Fruits', location: 'B-02-03' },
    { id: 11, name: 'Bread units', sku: 'BAK-BRD-001', category: 'Bakery', location: 'D-01-01' },
    { id: 12, name: 'Rice (5kg) bags', sku: 'GRN-RIC-001', category: 'Grains', location: 'E-01-01' },
    { id: 13, name: 'Sugar kg', sku: 'GRN-SUG-001', category: 'Grains', location: 'E-01-02' },
    { id: 14, name: 'Tea 250g', sku: 'BEV-TEA-001', category: 'Beverages', location: 'F-01-01' },
    { id: 15, name: 'Coffee 200g', sku: 'BEV-COF-001', category: 'Beverages', location: 'F-01-02' }
  ];

  // Calculate items to count based on count type and selections
  const getItemsToCount = () => {
    switch (countType) {
      case 'full':
        return mockItems.length;
      case 'partial':
        return selectedItems.length;
      case 'category':
        return selectedCategory
          ? mockItems.filter(item => item.category === selectedCategory).length
          : 0;
      case 'location':
        return selectedLocation
          ? mockItems.filter(item => {
            // Simple location matching logic
            const locationPrefix = selectedLocation.split(' ')[0];
            return item.location.startsWith(locationPrefix);
          }).length
          : 0;
      default:
        return 0;
    }
  };

  const handleAddItems = () => {
    toast.info('Open item selection modal');
    // In a real app, this would open a modal to select items
  };

  const handleScheduleCount = () => {
    // Validation
    if (!scheduledDate) {
      toast.error('Please select a scheduled date');
      return;
    }
    if (!scheduledTime) {
      toast.error('Please select a scheduled time');
      return;
    }
    if (!assignTo) {
      toast.error('Please assign to a user');
      return;
    }

    if (countType === 'category' && !selectedCategory) {
      toast.error('Please select a category');
      return;
    }

    if (countType === 'location' && !selectedLocation) {
      toast.error('Please select a location');
      return;
    }

    if (countType === 'partial' && selectedItems.length === 0) {
      toast.error('Please select at least one item to count');
      return;
    }

    toast.success('Cycle count scheduled successfully');
    // navigate('/dashboard/cycle-count');
  };

  const renderCountConfiguration = () => {
    switch (countType) {
      case 'full':
        return (
          <div className="space-y-4">
            <div className="bg-[#e4f0ff] border flex gap-2 border-[#c0d6f5] rounded-lg p-4">
              <IIcon width={20} height={20} stroke={'#155DFC'} className={'mt-1'} />
              <div>
                <span className="font-bold text-[#1C398E] text-[16px]">Full Inventory Count</span>
                <p className="text-sm text-[#193CB8] font-normal">

                  This will count all {mockItems.length} items in the inventory.
                </p>
              </div>
            </div>
          </div>
        );

      case 'partial':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-medium text-dark">Selected Items<span className="text-red-500"> *</span></h3>
              <button
                onClick={handleAddItems}
                className="flex items-center gap-2 px-4 py-2 border-bordrColor border bg-white text-dark rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
              >
                <span>+</span> Add Items
              </button>
            </div>

            {selectedItems.length > 0 ? (
              <div className="border border-gray-200 rounded-lg divide-y">
                {selectedItems.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3">
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-gray-500">SKU: {item.sku}</p>
                    </div>
                    <button
                      onClick={() => setSelectedItems(selectedItems.filter((_, i) => i !== index))}
                      className="text-red-600 text-sm hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center flex flex-col items-center py-8 gap-3 border-2 border-dashed border-gray-200 rounded-lg">
                <CubeIcon width={40} height={40} stroke={'#99A1AF'}/>
                <p className="text-[#4A5565] test-sm font-normal mb-2">No items selected</p>
                <button
                  onClick={handleAddItems}
                  className="text-dark text-sm font-medium hover:bg-gray-100 border border-bordrColor px-5 py-2 rounded-xl"
                >
                  + Add Items
                </button>
              </div>
            )}
          </div>
        );

      case 'category':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark mb-2">
                Select Category <span className="text-red-500">*</span>
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none "
              >
                <option value="">Choose a category</option>
                {categories.map((category, index) => (
                  <option key={index} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        );

      case 'location':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark mb-2">
                Select Location <span className="text-red-500">*</span>
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none"
              >
                <option value="">Choose a location/zone</option>
                {locations.map((location, index) => (
                  <option key={index} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar bg-gray-50'>
      {/* Header with Back Button */}
      <div className='flex items-center gap-4 mb-6'>
        <BackButton fallbackPath='/dashboard/cycle-count' />
        <Title
          title={'Schedule Cycle Count'}
          des={'Set up a new inventory cycle count'}
          titleClassName={'font-bold text-2xl text-dark'}
        />
      </div>

      <div className='grid grid-cols-[2fr_0.9fr] gap-4'>
        {/* Left Column - Count Type */}
        <div className='col-span-1 space-y-4'>
          <Card >
            <h1 className='font-bold text-[20px] text-dark'>Count Type</h1>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <label className={`flex border-2 p-5  rounded-2xl items-start gap-3 cursor-pointer ${countType === 'full' ? 'bg-[#F0FDF4] border-[#00C950]' : 'bg-white border-bordrColor'}`}>
                <span className="relative mt-1">
                  <input
                    type="radio"
                    name="countType"
                    value="full"
                    checked={countType === 'full'}
                    onChange={(e) => setCountType(e.target.value)}
                    className="sr-only"
                  />
                  <span className={` w-5 h-5 flex justify-between items-center rounded-full border-2 transition-all duration-200
      ${countType === 'full'
                      ? 'border-[#00C950] bg-[#00C950]'
                      : 'border-gray-300 bg-white'
                    }`}
                  >
                    {/* Inner dot for checked state */}
                    {countType === 'full' && (
                      <span className=" w-2 h-2 m-auto  rounded-full bg-white"></span>
                    )}
                  </span>
                </span>

                <div>
                  <span className="block font-bold text-[16px] text-dark">Full Count</span>
                  <span className="block font-normal text-sm text-[#4A5565]">Count all inventory items</span>
                </div>
              </label>

              <label className={`flex border-2 p-5 rounded-2xl items-start gap-3 cursor-pointer ${countType === 'partial' ? 'bg-[#F0FDF4] border-[#00C950]' : 'bg-white border-bordrColor'}`}>
                {/* Custom styled radio button */}
                <span className="relative mt-1">
                  <input
                    type="radio"
                    name="countType"
                    value="partial"
                    checked={countType === 'partial'}
                    onChange={(e) => setCountType(e.target.value)}
                    className="sr-only" // Hide the default radio button
                  />
                  <span className={` w-5 h-5 flex justify-between items-center rounded-full border-2 transition-all duration-200
      ${countType === 'partial'
                      ? 'border-[#00C950] bg-[#00C950]'
                      : 'border-gray-300 bg-white'
                    }`}
                  >
                    {/* Inner dot for checked state */}
                    {countType === 'partial' && (
                      <span className=" w-2 h-2 m-auto  rounded-full bg-white"></span>
                    )}
                  </span>
                </span>
                <div>
                  <span className="block font-bold text-[16px] text-dark">Partial Count</span>
                  <span className="block font-normal text-sm text-[#4A5565]">Count selected items only</span>
                </div>
              </label>


              <label className={`flex border-2 p-5 rounded-2xl items-start gap-3 cursor-pointer ${countType === 'category' ? 'bg-[#F0FDF4] border-[#00C950]' : 'bg-white border-bordrColor'}`}>
                {/* Custom styled radio button */}
                <span className="relative mt-1">
                  <input
                    type="radio"
                    name="countType"
                    value="category"
                    checked={countType === 'category'}
                    onChange={(e) => setCountType(e.target.value)}
                    className="sr-only" // Hide the default radio button
                  />
                  <span className={` w-5 h-5 flex justify-between items-center rounded-full border-2 transition-all duration-200
      ${countType === 'category'
                      ? 'border-[#00C950] bg-[#00C950]'
                      : 'border-gray-300 bg-white'
                    }`}
                  >
                    {/* Inner dot for checked state */}
                    {countType === 'category' && (
                      <span className=" w-2 h-2 m-auto  rounded-full bg-white"></span>
                    )}
                  </span>
                </span>
                <div>
                  <span className="block font-bold text-[16px] text-dark">Category Count</span>
                  <span className="block font-normal text-sm text-[#4A5565]">Count by category</span>
                </div>
              </label>

              <label className={`flex border-2 p-5 rounded-2xl items-start gap-3 cursor-pointer ${countType === 'location' ? 'bg-[#F0FDF4] border-[#00C950]' : 'bg-white border-bordrColor'}`}>
                {/* Custom styled radio button */}
                <span className="relative mt-1">
                  <input
                    type="radio"
                    name="countType"
                    value="location"
                    checked={countType === 'location'}
                    onChange={(e) => setCountType(e.target.value)}
                    className="sr-only" // Hide the default radio button
                  />
                  <span className={` w-5 h-5 flex justify-between items-center rounded-full border-2 transition-all duration-200
      ${countType === 'location'
                      ? 'border-[#00C950] bg-[#00C950]'
                      : 'border-gray-300 bg-white'
                    }`}
                  >
                    {/* Inner dot for checked state */}
                    {countType === 'location' && (
                      <span className=" w-2 h-2 m-auto  rounded-full bg-white"></span>
                    )}
                  </span>
                </span>
                <div>
                  <span className="block font-bold text-[16px] text-dark">Location Count</span>
                  <span className="block font-normal text-sm text-[#4A5565]">Count by location/zone</span>
                </div>
              </label>





            </div>
          </Card>
          {/* Count Configuration Card */}
          <Card  >
            <h1 className='font-bold text-[20px] text-dark leading-7 mb-5'>Count Configuration </h1>

            {renderCountConfiguration()}



            <div className="grid grid-cols-2 gap-4 mt-6">
              <div>
                <label className="block text-[16px] font-bold text-dark mb-2">
                  Scheduled Date <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    onFocus={(e) => e.target.showPicker()}
                    onClick={(e) => e.target.showPicker()}
                    className="w-full p-3 pl-15 border border-gray-200 rounded-xl bg-[#F3F3F5] focus:bg-white focus:outline-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-0 [&::-webkit-calendar-picker-indicator]:p-0 [&::-webkit-inner-spin-button]:hidden"
                    placeholder="dd-mm-yyyy"
                  />
                  <CalenderIcon
                    className="absolute left-5 top-1/4 pointer-events-none"
                    width={24}
                    height={24}
                    stroke="#000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[16px] font-bold text-dark mb-2">
                  Scheduled Time <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    onFocus={(e) => e.target.showPicker()}
                    onClick={(e) => e.target.showPicker()}
                    className="w-full p-3 pl-15 border border-gray-200 rounded-lg bg-[#F3F3F5] focus:bg-white focus:outline-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-0 [&::-webkit-calendar-picker-indicator]:p-0 [&::-webkit-inner-spin-button]:hidden"
                  />
                  <ClockIcon
                    className="absolute left-5 top-1/4 pointer-events-none"
                    width={24}
                    height={24}
                    stroke="#000"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-[16px] font-bold text-dark mb-2">
                Assign To <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={assignTo}
                  onChange={(e) => setAssignTo(e.target.value)}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none appearance-none"
                >
                  <option value="">Select user</option>
                  {users.map((user, index) => (
                    <option key={index} value={user}>{user}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/3 2 text-gray-400" width={18} height={18} stroke={'gray'} />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-[16px] font-bold text-dark mb-2">
                Notes (Optional)
              </label>
              <div className="relative">
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add any special instructions or notes..."
                  className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 min-h-[100px]"
                />
                <NotesIcon className="absolute right-3 top-3 text-gray-400" width={18} height={18} />
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - Count Summary and Configuration */}
        <div className=''>
          {/* Count Summary Card */}
          <Card >
            <h1 className='font-bold text-[20px] text-dark leading-7'>Count Summary</h1>

            <div className="space-y-3">
              <div className="flex flex-col border-b pb-7 mt-3 border-bordrColor">
                <span className="text-[#4A5565] text-xs font-normal">Count Type</span>
                <span className="font-bold text-[18px] text-dark">
                  {countType === 'full' && 'Full Count'}
                  {countType === 'partial' && 'Partial Count'}
                  {countType === 'category' && 'Category Count'}
                  {countType === 'location' && 'Location Count'}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[#4A5565] text-xs font-normal">Items to Count</span>
                <span className="font-bold text-[#00A63E] text-[30px] ">{getItemsToCount()}</span>
              </div>
            </div>

            <div className="flex gap-3 mt-6 flex-col">
              <button
                onClick={handleScheduleCount}
                className="flex justify-center gap-3 px-4 py-3 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
              >
                <ClipBoardIcon width={20} height={20} stroke={'#fff'} />

                <p className='font-bold text-[16px] text-white'> Schedule Count</p>
              </button>
              <button
                onClick={() => navigate('/dashboard/cycle-count')}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </Card>


        </div>
      </div>
    </div>
  );
};

export default ScheduleCount;
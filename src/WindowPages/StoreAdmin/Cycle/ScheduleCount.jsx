import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Title from '../../../components/DeshBoardComponents/common/Title'
import { CalenderIcon, ClockIcon, UserIcon, NotesIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Card from '../DeliveryPartners/components/Card'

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
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <span className="font-semibold">Full Inventory Count</span>
                <br />
                This will count all {mockItems.length} items in the inventory.
              </p>
            </div>
          </div>
        );

      case 'partial':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-medium text-dark">Selected Items</h3>
              <button
                onClick={handleAddItems}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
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
              <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
                <p className="text-gray-500 mb-2">No items selected</p>
                <button
                  onClick={handleAddItems}
                  className="text-blue-600 text-sm font-medium hover:text-blue-700"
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
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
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
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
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

      <div className='grid grid-cols-3 gap-6'>
        {/* Left Column - Count Type */}
        <div className='col-span-1 space-y-4'>
          <Card title="Count Type" className="p-6">
            <div className="space-y-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="countType"
                  value="full"
                  checked={countType === 'full'}
                  onChange={(e) => setCountType(e.target.value)}
                  className="mt-1 w-4 h-4 text-blue-600"
                />
                <div>
                  <span className="block font-medium text-dark">Full Count</span>
                  <span className="block text-sm text-gray-500">Count all inventory items</span>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="countType"
                  value="partial"
                  checked={countType === 'partial'}
                  onChange={(e) => setCountType(e.target.value)}
                  className="mt-1 w-4 h-4 text-blue-600"
                />
                <div>
                  <span className="block font-medium text-dark">Partial Count</span>
                  <span className="block text-sm text-gray-500">Count selected items only</span>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="countType"
                  value="category"
                  checked={countType === 'category'}
                  onChange={(e) => setCountType(e.target.value)}
                  className="mt-1 w-4 h-4 text-blue-600"
                />
                <div>
                  <span className="block font-medium text-dark">Category Count</span>
                  <span className="block text-sm text-gray-500">Count by category</span>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="countType"
                  value="location"
                  checked={countType === 'location'}
                  onChange={(e) => setCountType(e.target.value)}
                  className="mt-1 w-4 h-4 text-blue-600"
                />
                <div>
                  <span className="block font-medium text-dark">Location Count</span>
                  <span className="block text-sm text-gray-500">Count by location/zone</span>
                </div>
              </label>
            </div>
          </Card>
        </div>

        {/* Right Column - Count Summary and Configuration */}
        <div className='col-span-2 space-y-4'>
          {/* Count Summary Card */}
          <Card title="Count Summary" className="p-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Count Type</span>
                <span className="font-medium text-dark">
                  {countType === 'full' && 'Full Count'}
                  {countType === 'partial' && 'Partial Count'}
                  {countType === 'category' && 'Category Count'}
                  {countType === 'location' && 'Location Count'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Items to Count</span>
                <span className="font-medium text-dark">{getItemsToCount()}</span>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleScheduleCount}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
              >
                Schedule Count
              </button>
              <button
                onClick={() => navigate('/dashboard/cycle-count')}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </Card>

          {/* Count Configuration Card */}
          <Card title="Count Configuration" className="p-6">
            {renderCountConfiguration()}

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div>
                <label className="block text-sm font-medium text-dark mb-2">
                  Scheduled Date <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                    placeholder="dd-mm-yyyy"
                  />
                  <CalenderIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" width={18} height={18} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark mb-2">
                  Scheduled Time <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                  <ClockIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" width={18} height={18} />
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-dark mb-2">
                Assign To <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={assignTo}
                  onChange={(e) => setAssignTo(e.target.value)}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 appearance-none"
                >
                  <option value="">Select user</option>
                  {users.map((user, index) => (
                    <option key={index} value={user}>{user}</option>
                  ))}
                </select>
                <UserIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" width={18} height={18} />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-dark mb-2">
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
      </div>
    </div>
  );
};

export default ScheduleCount;
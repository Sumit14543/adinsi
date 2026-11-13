import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import { CalenderIcon, ClockIcon, NotesIcon, ClipBoardIcon, IIcon, CubeIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import Card from '../../StoreAdmin/DeliveryPartners/components/Card';
import { ChevronDown, Calendar, Repeat, Eye, X, CheckCircle2 } from 'lucide-react';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import MultiSelectDropdown from '../../../components/DeshBoardComponents/common/MultiSelectDropdown';

const REPEAT_PATTERN_OPTIONS = [
  { value: 'daily', label: 'Daily' },
  { value: 'alternate', label: 'Alternative Days (Every 2 Days)' },
  { value: 'three_days', label: 'Once in 3 Days (Every 3 Days)' },
  { value: 'weekly', label: 'Weekly (Every 7 Days)' },
  { value: 'biweekly', label: 'Bi-Weekly (Every 14 Days)' },
  { value: 'monthly', label: 'Monthly (1st of Month)' },
];

const ScheduleCount = () => {
  const navigate = useNavigate();

  // Form State
  const [countType, setCountType] = useState('full'); // full | partial | category | location
  const [scheduleType, setScheduleType] = useState('once'); // once | recurring
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('10:00');
  const [repeatPattern, setRepeatPattern] = useState('weekly'); // daily | weekly | biweekly | monthly
  const [untilDate, setUntilDate] = useState('');
  const [assignTo, setAssignTo] = useState('Priya Sharma (CH-Inventory Manager)');
  const [notes, setNotes] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedItemIds, setSelectedItemIds] = useState([]);
  
  // Preview Modal
  const [previewModalOpen, setPreviewModalOpen] = useState(false);

  // Mock data for Inventory Managers associated with Store
  const inventoryManagers = [
    'Priya Sharma (CH-Inventory Manager)',
    'Rajesh Kumar (CH-Inventory Manager)',
    'Suresh Gowda (CH-Inventory Manager)',
    'Amit Patel (CH-Inventory Manager)',
    'Neha Singh (CH-Inventory Manager)',
    'Vikram Mehta (CH-Inventory Manager)'
  ];

  const categories = [
    'Vegetables & Fruits',
    'Dairy & Eggs',
    'Bakery & Snacks',
    'Beverages & Smoothies',
    'Grains & Staples',
    'Frozen Foods'
  ];

  const locations = [
    'Zone A - Fresh Produce Aisle',
    'Zone B - Dairy Cold Storage',
    'Zone C - Dry Goods & Grains Racks',
    'Zone D - Frozen Food Freezers',
    'Warehouse Shelf 01-10',
    'Warehouse Shelf 11-20'
  ];

  const mockItems = [
    { id: 1, name: 'Fresh Carrots 500g', sku: 'VEG-CAR-001', category: 'Vegetables & Fruits', location: 'Zone A' },
    { id: 2, name: 'Capsicum (Green) 500g', sku: 'VEG-CAP-001', category: 'Vegetables & Fruits', location: 'Zone A' },
    { id: 3, name: 'Cucumber 500g', sku: 'VEG-CUC-001', category: 'Vegetables & Fruits', location: 'Zone A' },
    { id: 4, name: 'Amul Paneer 200g', sku: 'DAI-PNR-001', category: 'Dairy & Eggs', location: 'Zone B' },
    { id: 5, name: 'Fresh Tomatoes 1kg', sku: 'VEG-TOM-001', category: 'Vegetables & Fruits', location: 'Zone A' },
    { id: 6, name: 'Red Onions 1kg', sku: 'VEG-ONI-001', category: 'Vegetables & Fruits', location: 'Zone A' },
    { id: 7, name: 'Amul Taaza Whole Milk 1L', sku: 'DAI-MIL-001', category: 'Dairy & Eggs', location: 'Zone B' },
    { id: 8, name: 'Gluten Free Oats 1kg', sku: 'GRN-OAT-001', category: 'Grains & Staples', location: 'Zone C' },
    { id: 9, name: 'Modern White Sandwich Bread', sku: 'BAK-BRD-001', category: 'Bakery & Snacks', location: 'Zone B' },
    { id: 10, name: 'Tata Tea Gold Leaf Tea 500g', sku: 'BEV-TEA-001', category: 'Beverages & Smoothies', location: 'Zone C' },
    { id: 11, name: 'Fortune Sunlite Sunflower Oil 1L', sku: 'OIL-SUN-001', category: 'Grains & Staples', location: 'Zone C' },
    { id: 12, name: 'Aashirvaad Sharbati Atta 5kg', sku: 'GRN-ATT-001', category: 'Grains & Staples', location: 'Zone C' },
    { id: 13, name: 'India Gate Basmati Rice 5kg', sku: 'GRN-RIC-001', category: 'Grains & Staples', location: 'Zone C' },
    { id: 14, name: 'Cadbury Dairy Milk Silk 150g', sku: 'SNK-CHOC-001', category: 'Bakery & Snacks', location: 'Zone D' },
    { id: 15, name: 'Frozen Green Peas 500g', sku: 'FRZ-PEA-001', category: 'Frozen Foods', location: 'Zone D' }
  ];

  const getItemsToCount = () => {
    switch (countType) {
      case 'full':
        return mockItems.length * 15;
      case 'partial':
        return selectedItemIds.length;
      case 'category':
        return selectedCategories.length * 24;
      case 'location':
        return selectedLocation ? 18 : 0;
      default:
        return 0;
    }
  };

  const handleToggleAssignee = (manager) => {
    if (assignTo.includes(manager)) {
      if (assignTo.length > 1) {
        setAssignTo(assignTo.filter(m => m !== manager));
      } else {
        toast.info('At least one inventory manager must be assigned');
      }
    } else {
      setAssignTo([...assignTo, manager]);
    }
  };

  const generatePreviewDates = () => {
    const dates = [];
    const baseDate = scheduledDate ? new Date(scheduledDate) : new Date();
    const until = untilDate ? new Date(untilDate) : new Date(baseDate.getTime() + 60 * 24 * 60 * 60 * 1000);

    let currentDate = new Date(baseDate);
    let count = 0;

    while (currentDate <= until && count < 8) {
      dates.push(new Date(currentDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', weekday: 'short' }));
      count++;
      if (repeatPattern === 'daily') {
        currentDate.setDate(currentDate.getDate() + 1);
      } else if (repeatPattern === 'alternate') {
        currentDate.setDate(currentDate.getDate() + 2);
      } else if (repeatPattern === 'three_days') {
        currentDate.setDate(currentDate.getDate() + 3);
      } else if (repeatPattern === 'weekly') {
        currentDate.setDate(currentDate.getDate() + 7);
      } else if (repeatPattern === 'biweekly') {
        currentDate.setDate(currentDate.getDate() + 14);
      } else if (repeatPattern === 'monthly') {
        currentDate.setMonth(currentDate.getMonth() + 1);
      }
    }
    return dates;
  };

  const handleScheduleAuditSubmit = () => {
    if (!scheduledDate) {
      toast.error('Please select a scheduled start date for the audit');
      return;
    }
    if (scheduleType === 'recurring' && !untilDate) {
      toast.error('Please select an "Until" end date for the recurring audit');
      return;
    }
    if (countType === 'category' && selectedCategories.length === 0) {
      toast.error('Please select at least one category for Category Count');
      return;
    }
    if (countType === 'location' && !selectedLocation) {
      toast.error('Please select a location/zone for Location Count');
      return;
    }
    if (countType === 'partial' && selectedItemIds.length === 0) {
      toast.error('Please select at least one item to audit for Partial Count');
      return;
    }

    const generatedAuditId = `AUD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    let generatedItems = [];
    if (countType === 'category') {
      const matched = mockItems.filter(item => selectedCategories.includes(item.category));
      generatedItems = (matched.length > 0 ? matched : mockItems.slice(0, 4)).map(item => ({
        product: item.name,
        sku: item.sku,
        systemCount: item.systemCount || 45,
        physicalCount: item.systemCount || 45,
        variance: 0,
        reason: 'Matched',
        reasons: ['Matched']
      }));
    } else if (countType === 'partial') {
      generatedItems = mockItems.filter(item => selectedItemIds.includes(item.id)).map(item => ({
        product: item.name,
        sku: item.sku,
        systemCount: item.systemCount || 40,
        physicalCount: item.systemCount || 40,
        variance: 0,
        reason: 'Matched',
        reasons: ['Matched']
      }));
    } else if (countType === 'location') {
      const zoneLetter = selectedLocation ? selectedLocation.split('-')[0].trim() : 'Zone A';
      const matched = mockItems.filter(item => item.location.includes(zoneLetter));
      generatedItems = (matched.length > 0 ? matched : mockItems.slice(0, 4)).map(item => ({
        product: item.name,
        sku: item.sku,
        systemCount: item.systemCount || 35,
        physicalCount: item.systemCount || 35,
        variance: 0,
        reason: 'Matched',
        reasons: ['Matched']
      }));
    } else {
      generatedItems = mockItems.map(item => ({
        product: item.name,
        sku: item.sku,
        systemCount: item.systemCount || 50,
        physicalCount: item.systemCount || 50,
        variance: 0,
        reason: 'Matched',
        reasons: ['Matched']
      }));
    }

    const newAudit = {
      countId: generatedAuditId,
      requestedBy: { name: 'Central Hub Admin', role: 'Central Hub Admin' },
      countedBy: {
        name: (typeof assignTo === 'string' ? assignTo : (assignTo?.[0] || 'Priya Sharma')).split('(')[0]?.trim(),
        role: 'CH-Inventory Manager'
      },
      auditType: countType === 'full' 
        ? 'Full Count' 
        : countType === 'partial' 
        ? `Partial Count (${selectedItemIds.length} Items)` 
        : countType === 'category' 
        ? `Category Count (${selectedCategories.length} ${selectedCategories.length === 1 ? 'Category' : 'Categories'})` 
        : `Location Count (${selectedLocation || 'Zone A'})`,
      selectedCategories: countType === 'category' ? selectedCategories : [],
      schedulePattern: scheduleType === 'once' ? 'Once' : repeatPattern === 'daily' ? 'Daily' : repeatPattern === 'weekly' ? 'Weekly' : repeatPattern === 'biweekly' ? 'Bi-Weekly' : 'Monthly',
      scheduledDate: scheduledDate,
      completedDate: '-',
      store: 'Central Hub Bengaluru',
      systemItems: generatedItems.reduce((sum, it) => sum + (it.systemCount || 0), 0) || getItemsToCount(),
      physicalItems: 0,
      varianceQty: 0,
      damageQty: 0,
      writeOffGenerated: false,
      status: 'Pending',
      itemsList: generatedItems
    };
    try {
      const existing = JSON.parse(localStorage.getItem('adinsi_stock_audits') || 'null');
      const base = existing && Array.isArray(existing) ? existing : [];
      localStorage.setItem('adinsi_stock_audits', JSON.stringify([newAudit, ...base]));
    } catch (e) {
      console.error(e);
    }
    toast.success(`Stock Audit ${generatedAuditId} scheduled successfully!`);
    navigate('/dashboard/stock-control');
  };

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar bg-gray-50 pb-20'>
      {/* Header with Back Button */}
      <div className='flex items-center gap-4 mb-6'>
        <BackButton fallbackPath='/dashboard/stock-control' />
        <Title
          title={'Create Stock Audit'}
          des={'Set up a new inventory audit cycle for store verification'}
          titleClassName={'font-bold text-2xl text-dark'}
        />
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-[2fr_0.9fr] gap-5'>
        {/* Left Column - Configurations */}
        <div className='space-y-5'>
          {/* 1. Audit Type Card */}
          <Card>
            <h1 className='font-bold text-[18px] text-dark mb-1'>1. Audit Type</h1>
            <p className="text-xs text-gray-500 mb-4">Select the inventory count scope for this audit</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Count */}
              <label onClick={() => setCountType('full')} className={`flex border-2 p-4 rounded-2xl items-start gap-3 cursor-pointer transition ${countType === 'full' ? 'bg-[#F0FDF4] border-[#00C950]' : 'bg-white border-gray-200 hover:border-gray-300'}`}>
                <input
                  type="radio"
                  name="countType"
                  value="full"
                  checked={countType === 'full'}
                  onChange={() => setCountType('full')}
                  className="mt-1 accent-[#00C950]"
                />
                <div>
                  <span className="block font-bold text-[15px] text-gray-900">Full Count</span>
                  <span className="block font-normal text-xs text-gray-500 mt-0.5">Count all inventory items across the store</span>
                </div>
              </label>

              {/* Partial Count */}
              <label onClick={() => setCountType('partial')} className={`flex border-2 p-4 rounded-2xl items-start gap-3 cursor-pointer transition ${countType === 'partial' ? 'bg-[#F0FDF4] border-[#00C950]' : 'bg-white border-gray-200 hover:border-gray-300'}`}>
                <input
                  type="radio"
                  name="countType"
                  value="partial"
                  checked={countType === 'partial'}
                  onChange={() => setCountType('partial')}
                  className="mt-1 accent-[#00C950]"
                />
                <div>
                  <span className="block font-bold text-[15px] text-gray-900">Partial Count</span>
                  <span className="block font-normal text-xs text-gray-500 mt-0.5">Count only selected inventory items</span>
                </div>
              </label>

              {/* Category Count */}
              <label onClick={() => setCountType('category')} className={`flex border-2 p-4 rounded-2xl items-start gap-3 cursor-pointer transition ${countType === 'category' ? 'bg-[#F0FDF4] border-[#00C950]' : 'bg-white border-gray-200 hover:border-gray-300'}`}>
                <input
                  type="radio"
                  name="countType"
                  value="category"
                  checked={countType === 'category'}
                  onChange={() => setCountType('category')}
                  className="mt-1 accent-[#00C950]"
                />
                <div>
                  <span className="block font-bold text-[15px] text-gray-900">Category Count</span>
                  <span className="block font-normal text-xs text-gray-500 mt-0.5">Count inventory items by category</span>
                </div>
              </label>

              {/* Location Count */}
              <label onClick={() => setCountType('location')} className={`flex border-2 p-4 rounded-2xl items-start gap-3 cursor-pointer transition ${countType === 'location' ? 'bg-[#F0FDF4] border-[#00C950]' : 'bg-white border-gray-200 hover:border-gray-300'}`}>
                <input
                  type="radio"
                  name="countType"
                  value="location"
                  checked={countType === 'location'}
                  onChange={() => setCountType('location')}
                  className="mt-1 accent-[#00C950]"
                />
                <div>
                  <span className="block font-bold text-[15px] text-gray-900">Location Count</span>
                  <span className="block font-normal text-xs text-gray-500 mt-0.5">Count inventory items by location/zone</span>
                </div>
              </label>
            </div>

            {/* Scope Details depending on Audit Type */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              {countType === 'full' && (
                <div className="bg-[#e4f0ff] border flex gap-3 border-[#c0d6f5] rounded-xl p-3.5 items-center">
                  <IIcon width={20} height={20} stroke={'#155DFC'} />
                  <p className="text-xs text-[#193CB8] font-medium">
                    This will schedule a full count covering all SKUs and stock batches in the store.
                  </p>
                </div>
              )}

              {countType === 'category' && (
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-semibold text-gray-700">
                      Select Category <span className="text-red-500">*</span>
                    </label>
                    {selectedCategories.length > 0 && (
                      <span className="text-xs text-[#00A63E] font-medium">
                        {selectedCategories.length} {selectedCategories.length === 1 ? 'category' : 'categories'} selected
                      </span>
                    )}
                  </div>
                  <MultiSelectDropdown
                    selectedValues={selectedCategories}
                    onChange={(vals) => setSelectedCategories(vals)}
                    options={categories.map((c) => ({ value: c, label: c }))}
                    placeholder="Choose a category to audit..."
                    className="w-full"
                    triggerClassName="py-2.5 px-3.5 rounded-xl border-gray-200 text-sm"
                  />
                </div>
              )}

              {countType === 'location' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Select Location / Zone <span className="text-red-500">*</span>
                  </label>
                  <CustomDropdown
                    value={selectedLocation}
                    onChange={(val) => setSelectedLocation(val)}
                    options={locations}
                    placeholder="Choose a location / zone to audit..."
                    className="w-full"
                    triggerClassName="py-2.5 px-3.5 rounded-xl border-gray-200 text-sm"
                  />
                </div>
              )}

              {countType === 'partial' && (
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-xs font-semibold text-gray-700">
                        Select Items to Count <span className="text-red-500">*</span>
                      </label>
                      {selectedItemIds.length > 0 && (
                        <span className="text-xs text-[#00A63E] font-medium">
                          {selectedItemIds.length} {selectedItemIds.length === 1 ? 'item' : 'items'} selected
                        </span>
                      )}
                    </div>
                    <MultiSelectDropdown
                      selectedValues={selectedItemIds}
                      onChange={(newIds) => setSelectedItemIds(newIds)}
                      options={mockItems.map((item) => ({
                        value: item.id,
                        label: item.name,
                        sublabel: `SKU: ${item.sku} • ${item.category}`,
                      }))}
                      placeholder="Choose items to count..."
                      searchable={true}
                      className="w-full"
                      triggerClassName="py-2.5 px-3.5 rounded-xl border-gray-200 text-sm"
                    />
                  </div>

                  {/* Selected Specific Items Preview */}
                  {selectedItemIds.length > 0 ? (
                    <div className="border border-gray-200 rounded-xl overflow-hidden text-xs">
                      <div className="bg-gray-50 px-3 py-2 border-b border-gray-200 flex justify-between items-center">
                        <span className="font-semibold text-gray-700">Selected Specific Items ({selectedItemIds.length})</span>
                        <button
                          type="button"
                          onClick={() => setSelectedItemIds([])}
                          className="text-red-500 hover:text-red-700 font-medium cursor-pointer"
                        >
                          Clear All
                        </button>
                      </div>
                      <div className="divide-y divide-gray-100 max-h-56 overflow-y-auto">
                        {mockItems.filter((item) => selectedItemIds.includes(item.id)).map((item) => (
                          <div key={item.id} className="p-2.5 flex justify-between items-center hover:bg-gray-50/60 transition-colors">
                            <div>
                              <span className="font-semibold text-gray-900">{item.name}</span>
                              <span className="text-gray-500 ml-2">SKU: {item.sku}</span>
                              <span className="text-gray-400 ml-2">({item.category})</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setSelectedItemIds(selectedItemIds.filter((id) => id !== item.id))}
                              className="text-red-600 hover:text-red-700 font-medium cursor-pointer ml-2"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-5 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 text-xs text-gray-500">
                      No items selected yet. Use the dropdown above to choose specific items to audit.
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>

          {/* 2. Schedule Type & Repeat Pattern Card */}
          <Card>
            <h1 className='font-bold text-[18px] text-dark mb-1'>2. Schedule Type</h1>
            <p className="text-xs text-gray-500 mb-4">Choose whether this audit is a one-time count or recurring cycle</p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <label onClick={() => setScheduleType('once')} className={`flex border-2 p-3.5 rounded-xl items-center gap-3 cursor-pointer transition ${scheduleType === 'once' ? 'bg-[#F0FDF4] border-[#00C950]' : 'bg-white border-gray-200 hover:border-gray-300'}`}>
                <input
                  type="radio"
                  name="scheduleType"
                  value="once"
                  checked={scheduleType === 'once'}
                  onChange={() => setScheduleType('once')}
                  className="accent-[#00C950]"
                />
                <div>
                  <span className="block font-bold text-sm text-gray-900">Once</span>
                  <span className="block font-normal text-xs text-gray-500">One-time audit run</span>
                </div>
              </label>

              <label onClick={() => setScheduleType('recurring')} className={`flex border-2 p-3.5 rounded-xl items-center gap-3 cursor-pointer transition ${scheduleType === 'recurring' ? 'bg-[#F0FDF4] border-[#00C950]' : 'bg-white border-gray-200 hover:border-gray-300'}`}>
                <input
                  type="radio"
                  name="scheduleType"
                  value="recurring"
                  checked={scheduleType === 'recurring'}
                  onChange={() => setScheduleType('recurring')}
                  className="accent-[#00C950]"
                />
                <div>
                  <span className="block font-bold text-sm text-gray-900">Recurring Schedule</span>
                  <span className="block font-normal text-xs text-gray-500">Repeats automatically</span>
                </div>
              </label>
            </div>

            {/* Date & Time Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Scheduled Start Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="w-full p-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Scheduled Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                  className="w-full p-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-gray-400"
                />
              </div>
            </div>

            {/* Recurring Options Fields */}
            {scheduleType === 'recurring' && (
              <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in duration-200">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Repeat Pattern <span className="text-red-500">*</span>
                  </label>
                  <CustomDropdown
                    value={repeatPattern}
                    onChange={(val) => setRepeatPattern(val)}
                    options={REPEAT_PATTERN_OPTIONS}
                    className="w-full"
                    triggerClassName="py-2.5 px-3.5 rounded-xl border-gray-200 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Until (End Date) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={untilDate}
                    onChange={(e) => setUntilDate(e.target.value)}
                    className="w-full p-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-gray-400"
                  />
                </div>

                <div className="md:col-span-2 pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (!scheduledDate) {
                        toast.error('Please set start date first');
                        return;
                      }
                      setPreviewModalOpen(true);
                    }}
                    className="flex items-center gap-1.5 px-3.5 py-2 border border-gray-300 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-50 transition"
                  >
                    <Eye className="w-4 h-4 text-blue-600" />
                    Preview Schedule Dates
                  </button>
                </div>
              </div>
            )}
          </Card>

          {/* 3. Assign To Card */}
          <Card>
            <h1 className='font-bold text-[18px] text-dark mb-1'>3. Assign To</h1>
            <p className="text-xs text-gray-500 mb-4">Select relevant Inventory Manager for the audit</p>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Assign Inventory Manager <span className="text-red-500">*</span>
              </label>
              <CustomDropdown
                value={typeof assignTo === 'string' ? assignTo : (assignTo[0] || inventoryManagers[0])}
                onChange={(val) => setAssignTo(val)}
                options={inventoryManagers}
                placeholder="Choose an inventory manager..."
                className="w-full"
                triggerClassName="py-2.5 px-3.5 rounded-xl border-gray-200 text-sm"
              />
            </div>
          </Card>

          {/* 4. Note Field Card */}
          <Card>
            <h1 className='font-bold text-[18px] text-dark mb-1'>4. Additional Instructions (Note)</h1>
            <p className="text-xs text-gray-500 mb-3">Add any special notes or comments for the assigned Inventory Manager</p>

            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Enter special instructions or notes for this audit (e.g. check shelf rear side, verify expiry batch numbers)..."
              rows={3}
              className="w-full p-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-gray-400"
            />
          </Card>
        </div>

        {/* Right Column - Summary & Schedule Audit Button */}
        <div>
          <div className="sticky top-4 space-y-4">
            <Card>
              <h1 className='font-bold text-[18px] text-dark border-b pb-3 mb-4'>Audit Summary</h1>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-xs text-gray-500">Audit Scope:</span>
                  <span className="font-semibold text-gray-900 capitalize">{countType} Count</span>
                </div>

                {countType === 'category' && selectedCategories.length > 0 && (
                  <div className="flex justify-between items-start gap-2 border-b pb-2 text-xs">
                    <span className="text-gray-500 shrink-0 pt-0.5">Categories:</span>
                    <span className="font-semibold text-gray-900 text-right break-words max-w-[65%] leading-relaxed" title={selectedCategories.join(', ')}>
                      {selectedCategories.join(', ')}
                    </span>
                  </div>
                )}

                {countType === 'partial' && selectedItemIds.length > 0 && (
                  <div className="flex justify-between items-center border-b pb-2 text-xs">
                    <span className="text-gray-500">Selected Items:</span>
                    <span className="font-semibold text-gray-900">
                      {selectedItemIds.length} {selectedItemIds.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-xs text-gray-500">Schedule Pattern:</span>
                  <span className="font-semibold text-gray-900 capitalize">
                    {scheduleType === 'once'
                      ? 'Once'
                      : repeatPattern === 'alternate'
                      ? 'Recurring (Alternative Days)'
                      : repeatPattern === 'three_days'
                      ? 'Recurring (Once in 3 Days)'
                      : `Recurring (${repeatPattern})`}
                  </span>
                </div>

                <div className="flex justify-between items-start gap-2 border-b pb-2">
                  <span className="text-xs text-gray-500 shrink-0 pt-0.5">Assigned To:</span>
                  <span className="font-semibold text-gray-900 text-xs text-right break-words max-w-[65%] leading-relaxed">
                    {typeof assignTo === 'string' ? assignTo : (Array.isArray(assignTo) ? assignTo.join(', ') : (assignTo?.[0] || 'Priya Sharma'))}
                  </span>
                </div>

                <div className="pt-2">
                  <span className="text-xs text-gray-500 block mb-1">Estimated Items to Count</span>
                  <span className="text-3xl font-bold text-[#00A63E]">{getItemsToCount()}</span>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={handleScheduleAuditSubmit}
                  className="w-full py-3 bg-[#00A63E] hover:bg-green-700 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-sm"
                >
                  <ClipBoardIcon width={18} height={18} stroke={'#fff'} />
                  Schedule Audit
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/dashboard/stock-control')}
                  className="w-full py-2.5 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-100 transition cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Preview Schedule Modal */}
      <Dialog
        isOpen={previewModalOpen}
        onClose={() => setPreviewModalOpen(false)}
        title="Generated Schedule Dates Preview"
        className="max-w-md"
      >
        <div className="p-4 space-y-4">
          <p className="text-xs text-gray-600">
            Preview of upcoming audit execution dates based on <span className="font-semibold">{repeatPattern}</span> pattern:
          </p>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 space-y-2 max-h-60 overflow-y-auto text-xs">
            {generatePreviewDates().map((d, i) => (
              <div key={i} className="flex justify-between items-center p-2 bg-white rounded-lg border border-gray-100">
                <span className="font-medium text-gray-800">Run #{i + 1}</span>
                <span className="font-bold text-gray-900">{d}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setPreviewModalOpen(false)}
              className="px-4 py-2 bg-gray-900 text-white rounded-xl text-xs font-semibold hover:bg-gray-800"
            >
              Close Preview
            </button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default ScheduleCount;
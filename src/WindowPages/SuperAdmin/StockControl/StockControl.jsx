import React, { useState, useEffect, useRef, useMemo } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { SearchIcon, PlusIcon, ClipBoardIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Eye, AlertTriangle, CheckCircle, Clock, XCircle, FileText, Package, Check, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import { toast } from 'sonner';

const MultiReasonModalSelect = ({
  reasons = [],
  reasonCounts = {},
  onChange,
  options = [],
  disabled = false,
  direction = 'up',
  variance = 0
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [customOtherText, setCustomOtherText] = useState('');
  const [customOtherQty, setCustomOtherQty] = useState('1');
  const [inputDrafts, setInputDrafts] = useState({});
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
        setShowOtherInput(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isOpen]);

  // Parse raw reasons (strings or objects) into a clean list of reason names and counts
  const { currentList, countsMap } = useMemo(() => {
    const rawList = Array.isArray(reasons)
      ? reasons
      : (reasons ? String(reasons).split(',').map(s => s.trim()).filter(Boolean) : ['Matched']);

    const list = [];
    const counts = { ...(reasonCounts || {}) };

    rawList.forEach(item => {
      if (!item) return;
      if (typeof item === 'object' && item.reason) {
        list.push(item.reason);
        if (item.count !== undefined) counts[item.reason] = Number(item.count) || 1;
      } else {
        const str = String(item).trim();
        const match = str.match(/^(.+?)\s*\((?:(\d+)\s*(?:pcs)?|(\d+))\)$/i);
        if (match) {
          const name = match[1].trim();
          const parsedCount = parseInt(match[2] || match[3], 10) || 1;
          list.push(name);
          if (!counts[name]) counts[name] = parsedCount;
        } else {
          list.push(str);
          if (!counts[str] && str !== 'Matched') {
            const absVar = Math.abs(Number(variance) || 0);
            counts[str] = (rawList.length === 1 && absVar > 0) ? absVar : 1;
          }
        }
      }
    });

    return {
      currentList: list.length > 0 ? list : ['Matched'],
      countsMap: counts
    };
  }, [reasons, reasonCounts, variance]);

  const emitChange = (newList, newCounts) => {
    if (!onChange) return;
    const cleanedCounts = {};
    newList.forEach(r => {
      if (r !== 'Matched') {
        cleanedCounts[r] = Number(newCounts[r]) > 0 ? Number(newCounts[r]) : 1;
      }
    });
    const formattedString = newList.includes('Matched') && newList.length === 1
      ? 'Matched'
      : newList.map(r => r === 'Matched' ? 'Matched' : `${r} (${cleanedCounts[r] || 1} pcs)`).join(', ');

    onChange(newList, cleanedCounts, formattedString);
  };

  const handleToggleOption = (opt) => {
    if (disabled) return;
    if (opt === 'Other') {
      setShowOtherInput(prev => !prev);
      return;
    }
    if (opt === 'Matched') {
      emitChange(['Matched'], {});
      return;
    }

    const filtered = currentList.filter(r => r !== 'Matched');
    const newCounts = { ...countsMap };

    if (filtered.includes(opt)) {
      const next = filtered.filter(r => r !== opt);
      delete newCounts[opt];
      setInputDrafts(prev => {
        const copy = { ...prev };
        delete copy[opt];
        return copy;
      });
      if (next.length === 0) {
        emitChange(['Matched'], {});
      } else {
        emitChange(next, newCounts);
      }
    } else {
      const absVar = Math.abs(Number(variance) || 0);
      const defaultQty = (filtered.length === 0 && absVar > 0) ? absVar : 1;
      newCounts[opt] = defaultQty;
      setInputDrafts(prev => ({ ...prev, [opt]: String(defaultQty) }));
      emitChange([...filtered, opt], newCounts);
    }
  };

  const handleStepCount = (opt, delta) => {
    if (disabled) return;
    const current = Number(countsMap[opt]) || 1;
    const nextVal = Math.max(1, current + delta);
    setInputDrafts(prev => ({ ...prev, [opt]: String(nextVal) }));
    const newCounts = {
      ...countsMap,
      [opt]: nextVal
    };
    emitChange(currentList, newCounts);
  };

  const handleCountInputChange = (opt, val) => {
    if (disabled) return;
    setInputDrafts(prev => ({ ...prev, [opt]: val }));
    if (val === '') return;
    const parsed = parseInt(val, 10);
    if (!isNaN(parsed) && parsed > 0) {
      const newCounts = {
        ...countsMap,
        [opt]: parsed
      };
      emitChange(currentList, newCounts);
    }
  };

  const handleCountInputBlur = (opt) => {
    const raw = inputDrafts[opt];
    const parsed = parseInt(raw, 10);
    const valid = isNaN(parsed) || parsed < 1 ? 1 : parsed;
    setInputDrafts(prev => ({ ...prev, [opt]: String(valid) }));
    const newCounts = {
      ...countsMap,
      [opt]: valid
    };
    emitChange(currentList, newCounts);
  };

  const handleRemove = (opt) => {
    if (disabled) return;
    const next = currentList.filter(r => r !== opt);
    const newCounts = { ...countsMap };
    delete newCounts[opt];
    setInputDrafts(prev => {
      const copy = { ...prev };
      delete copy[opt];
      return copy;
    });
    if (next.length === 0) {
      emitChange(['Matched'], {});
    } else {
      emitChange(next, newCounts);
    }
  };

  const handleAddCustomOther = () => {
    const trimmed = customOtherText.trim();
    if (trimmed) {
      const parsedQty = parseInt(customOtherQty, 10);
      const qty = !isNaN(parsedQty) && parsedQty > 0 ? parsedQty : 1;
      const filtered = currentList.filter(r => r !== 'Matched');
      const nextList = filtered.includes(trimmed) ? filtered : [...filtered, trimmed];
      const newCounts = { ...countsMap, [trimmed]: qty };
      setInputDrafts(prev => ({ ...prev, [trimmed]: String(qty) }));
      emitChange(nextList, newCounts);
    }
    setCustomOtherText('');
    setCustomOtherQty('1');
    setShowOtherInput(false);
  };

  const isMatchedOnly = currentList.length === 0 || (currentList.length === 1 && currentList[0] === 'Matched');

  return (
    <div className="relative w-full min-w-[200px] max-w-[290px] mx-auto text-left" ref={dropdownRef}>
      {/* Trigger Button - displays selected reasons with product counts and multi-line wrap */}
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => {
          e.stopPropagation();
          if (!disabled) setIsOpen(prev => !prev);
        }}
        className={`w-full max-w-full flex items-center justify-between gap-1.5 bg-white border border-gray-300 rounded-xl px-2.5 py-1.5 min-h-[38px] text-xs font-medium text-gray-700 hover:border-gray-400 focus:outline-none transition-colors cursor-pointer select-none shadow-2xs ${
          disabled ? 'opacity-90 bg-gray-50/60 cursor-default' : ''
        } ${isOpen ? 'border-[#00A63E] ring-1 ring-[#00A63E]/20' : ''}`}
      >
        <div className="flex flex-wrap gap-1.5 items-center flex-1 py-0.5 text-left min-w-0 max-w-full overflow-hidden">
          {isMatchedOnly ? (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-50 text-[#008236] border border-green-200">
              Matched
            </span>
          ) : (
            currentList.map((r, i) => {
              const count = countsMap[r] || 1;
              return (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200/90 px-2 py-1 rounded-md text-[11px] font-medium shadow-2xs max-w-full text-left"
                >
                  <span className="break-all [word-break:break-word] [overflow-wrap:anywhere] whitespace-normal leading-tight flex-1 min-w-0">
                    {r} <span className="font-bold text-amber-950 font-mono">({count} pcs)</span>
                  </span>
                  {!disabled && (
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemove(r);
                      }}
                      className="text-amber-700 hover:text-red-700 cursor-pointer p-0.5 rounded hover:bg-amber-100 shrink-0 self-center"
                      title="Remove"
                    >
                      <X className="w-3 h-3" />
                    </span>
                  )}
                </span>
              );
            })
          )}
        </div>
        {!disabled && (
          <ChevronDown
            className={`w-4 h-4 text-gray-400 shrink-0 self-center transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-[#00A63E]' : ''
            }`}
          />
        )}
      </button>

      {/* Dropdown Menu - opens dynamically with quantity stepper input for each selected reason */}
      {isOpen && !disabled && (
        <div
          className={`absolute z-[9999] right-0 ${
            direction === 'down' ? 'top-full mt-1.5' : 'bottom-full mb-1.5'
          } w-full min-w-[310px] max-w-[370px] bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden py-1 max-h-64 overflow-y-auto animate-in fade-in duration-150`}
        >
          {[
            ...options.filter(o => o !== 'Other'),
            ...currentList.filter(r => r !== 'Matched' && !options.includes(r))
          ].map((opt, idx) => {
            const isSelected = currentList.includes(opt);
            const currentCountVal = inputDrafts[opt] !== undefined ? inputDrafts[opt] : (countsMap[opt] || 1);
            return (
              <div
                key={`${opt}-${idx}`}
                className={`px-3 py-2 text-xs flex items-center justify-between gap-2 transition-colors select-none ${
                  isSelected
                    ? 'bg-green-50/70 text-gray-900 font-semibold'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900 font-medium'
                }`}
              >
                <div
                  className="flex items-center gap-2.5 flex-1 min-w-0 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleOption(opt);
                  }}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    readOnly
                    className="w-4 h-4 rounded text-[#00A63E] border-gray-300 focus:ring-0 cursor-pointer accent-[#00A63E] shrink-0"
                  />
                  <span className="truncate">{opt}</span>
                </div>

                {isSelected && opt !== 'Matched' && (
                  <div
                    className="flex items-center gap-1.5 shrink-0 ml-1 bg-white border border-gray-200 rounded-lg px-2 py-1 shadow-2xs"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-[10px] text-gray-400 font-medium">Qty:</span>
                    <div className="flex items-center border border-gray-300 rounded-md bg-white overflow-hidden shadow-2xs">
                      <button
                        type="button"
                        onClick={() => handleStepCount(opt, -1)}
                        className="w-5 h-6 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs cursor-pointer select-none transition"
                        title="Decrease"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={currentCountVal}
                        onChange={(e) => handleCountInputChange(opt, e.target.value)}
                        onBlur={() => handleCountInputBlur(opt)}
                        className="w-10 h-6 px-1 text-center text-xs font-bold text-gray-900 focus:outline-none bg-white [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        title="Specify quantity for this reason"
                      />
                      <button
                        type="button"
                        onClick={() => handleStepCount(opt, 1)}
                        className="w-5 h-6 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs cursor-pointer select-none transition"
                        title="Increase"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-[10px] text-gray-500 font-medium">pcs</span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Add custom reason */}
          <div className="border-t border-gray-100 pt-1 mt-1">
            {!showOtherInput ? (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setShowOtherInput(true);
                }}
                className="px-3.5 py-2 text-xs cursor-pointer flex items-center gap-2 text-blue-600 hover:bg-blue-50/70 font-medium transition select-none"
              >
                <span className="font-bold text-sm leading-none">+</span>
                <span>Add Custom Reason</span>
              </div>
            ) : (
              <div className="p-2.5 flex flex-col gap-2 bg-gray-50/70" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    autoFocus
                    maxLength={40}
                    placeholder="Type custom reason..."
                    value={customOtherText}
                    onChange={(e) => setCustomOtherText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomOther();
                      }
                    }}
                    className="flex-1 min-w-0 text-xs border border-gray-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#00A63E] focus:ring-1 focus:ring-[#00A63E] bg-white font-medium text-gray-900"
                  />
                  <button
                    type="button"
                    title="Cancel"
                    onClick={() => setShowOtherInput(false)}
                    className="p-1 hover:bg-gray-200 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer transition shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg px-2 py-1 shadow-2xs">
                    <span className="text-[10px] text-gray-400 font-medium">Qty:</span>
                    <div className="flex items-center border border-gray-300 rounded-md bg-white overflow-hidden shadow-2xs">
                      <button
                        type="button"
                        onClick={() => setCustomOtherQty(prev => String(Math.max(1, (parseInt(prev, 10) || 1) - 1)))}
                        className="w-5 h-6 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs cursor-pointer select-none transition"
                        title="Decrease"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={customOtherQty}
                        onChange={(e) => setCustomOtherQty(e.target.value)}
                        onBlur={() => {
                          const parsed = parseInt(customOtherQty, 10);
                          setCustomOtherQty(isNaN(parsed) || parsed < 1 ? '1' : String(parsed));
                        }}
                        className="w-10 h-6 px-1 text-center text-xs font-bold text-gray-900 focus:outline-none bg-white [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        title="Specify quantity for custom reason"
                      />
                      <button
                        type="button"
                        onClick={() => setCustomOtherQty(prev => String((parseInt(prev, 10) || 1) + 1))}
                        className="w-5 h-6 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs cursor-pointer select-none transition"
                        title="Increase"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-[10px] text-gray-500 font-medium">pcs</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddCustomOther}
                    className="px-3 py-1.5 bg-[#00A63E] hover:bg-green-700 text-white text-xs font-semibold rounded-lg cursor-pointer shadow-xs shrink-0"
                  >
                    Add
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const REASON_OPTIONS = [
  'Matched',
  'Leakage / Seal Broken',
  'Packaging Torn',
  'Near Expiry Spoilage',
  'Transit Bag Leakage',
  'Damaged in Handling',
  'Missing / Shortage',
  'Surplus / Excess Count',
  'Other'
];


// Helper to format audit type to always show numbers instead of long lists
export const formatAuditType = (type) => {
  if (!type) return '-';
  const str = String(type).trim();
  const match = str.match(/^Category Count \((.+)\)$/);
  if (match) {
    const content = match[1].trim();
    if (/^\d+\s+Categor/i.test(content)) {
      return str;
    }
    const items = content.split(',').map(s => s.trim()).filter(Boolean);
    const count = items.length;
    return `Category Count (${count} ${count === 1 ? 'Category' : 'Categories'})`;
  }
  return str;
};

// Helper to render person (name on top, role on bottom)
const renderPersonCell = (person) => {
  if (!person) return <span className="text-gray-400 text-xs font-inter">-</span>;
  let name = '';
  let role = '';
  if (typeof person === 'object') {
    name = person.name;
    role = person.role;
  } else {
    const match = person.match(/^(.*?)(?:\s*\((.*?)\))?$/);
    name = match ? match[1].trim() : person;
    role = match && match[2] ? match[2].trim() : '';
  }
  return (
    <div className="flex flex-col py-0.5 justify-center">
      <span className="font-inter font-medium text-[13px] text-dark leading-tight">{name}</span>
      {role && <span className="font-inter font-normal text-[11px] text-[#7E6F67] leading-tight mt-0.5">{role}</span>}
    </div>
  );
};

const mockCycleCounts = [
  {
    countId: 'AUD-2026-001',
    requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
    countedBy: { name: 'Priya Sharma', role: 'CH-Inventory Manager' },
    auditType: 'Full Count',
    schedulePattern: 'Once',
    scheduledDate: '24 Sep 2026',
    completedDate: '24 Sep 2026',
    store: 'Adinsi Store HSR Layout',
    systemItems: 190,
    physicalItems: 183,
    varianceQty: -7,
    damageQty: 5,
    writeOffGenerated: true,
    status: 'Completed',
    itemsList: [
      { product: 'Fortune Sunlite Refined Sunflower Oil 1L', sku: 'SKU-OIL-1024', systemCount: 45, physicalCount: 42, variance: -3, reason: 'Leakage / Seal Broken (3 pcs)', reasons: ['Leakage / Seal Broken'], reasonCounts: { 'Leakage / Seal Broken': 3 } },
      { product: 'Aashirvaad Select Sharbati Atta 5kg', sku: 'SKU-ATT-5082', systemCount: 60, physicalCount: 58, variance: -2, reason: 'Packaging Torn (2 pcs)', reasons: ['Packaging Torn'], reasonCounts: { 'Packaging Torn': 2 } },
      { product: 'Amul Salted Butter Pasteurized 500g', sku: 'SKU-BTR-2041', systemCount: 35, physicalCount: 33, variance: -2, reason: 'Near Expiry Spoilage (2 pcs)', reasons: ['Near Expiry Spoilage'], reasonCounts: { 'Near Expiry Spoilage': 2 } },
      { product: 'Tata Tea Gold Premium Leaf Tea 500g', sku: 'SKU-TEA-3301', systemCount: 50, physicalCount: 50, variance: 0, reason: 'Matched', reasons: ['Matched'], reasonCounts: {} },
    ]
  },
  {
    countId: 'AUD-2026-002',
    requestedBy: { name: 'Ananya Deshmukh', role: 'Super Admin' },
    countedBy: { name: 'Rajesh Kumar', role: 'CH-Inventory Manager' },
    auditType: 'Category Count (Dairy)',
    schedulePattern: 'Weekly',
    scheduledDate: '25 Sep 2026',
    completedDate: '-',
    store: 'Adinsi Store Indiranagar',
    systemItems: 80,
    physicalItems: 80,
    varianceQty: 0,
    damageQty: 0,
    writeOffGenerated: false,
    status: 'In Progress',
    itemsList: [
      { product: 'India Gate Feast Rozzana Basmati Rice 5kg', sku: 'SKU-RCE-8812', systemCount: 80, physicalCount: 80, variance: 0, reason: 'Matched', reasons: ['Matched'], reasonCounts: {} }
    ]
  },
  {
    countId: 'AUD-2026-003',
    requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
    countedBy: { name: 'Suresh Gowda', role: 'CH-Inventory Manager' },
    auditType: 'Partial Count',
    schedulePattern: 'Once',
    scheduledDate: '26 Sep 2026',
    completedDate: '-',
    store: 'Adinsi Store Koramangala',
    systemItems: 40,
    physicalItems: 35,
    varianceQty: -5,
    damageQty: 5,
    writeOffGenerated: true,
    status: 'Pending',
    itemsList: [
      { product: 'Cadbury Celebrations Rich Dry Fruit Box 177g', sku: 'SKU-BOX-4410', systemCount: 40, physicalCount: 35, variance: -5, reason: 'Outer Box Crushed (5 pcs)', reasons: ['Outer Box Crushed'], reasonCounts: { 'Outer Box Crushed': 5 } }
    ]
  },
  {
    countId: 'AUD-2026-004',
    requestedBy: { name: 'Ananya Deshmukh', role: 'Super Admin' },
    countedBy: { name: 'Priya Sharma', role: 'CH-Inventory Manager' },
    auditType: 'Location Count (Zone A)',
    schedulePattern: 'Monthly',
    scheduledDate: '28 Sep 2026',
    completedDate: '-',
    store: 'Adinsi Store Whitefield',
    systemItems: 65,
    physicalItems: 62,
    varianceQty: -3,
    damageQty: 3,
    writeOffGenerated: true,
    status: 'Partial',
    itemsList: [
      { product: 'Nescafe Classic Instant Coffee Glass Jar 200g', sku: 'SKU-COF-9022', systemCount: 65, physicalCount: 62, variance: -3, reason: 'Glass Jar Damaged (3 pcs)', reasons: ['Glass Jar Damaged'], reasonCounts: { 'Glass Jar Damaged': 3 } }
    ]
  },
  {
    countId: 'AUD-2026-005',
    requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
    countedBy: { name: 'Vikram Mehta', role: 'CH-Inventory Manager' },
    auditType: 'Full Count',
    schedulePattern: 'Bi-Weekly',
    scheduledDate: '20 Sep 2026',
    completedDate: '21 Sep 2026',
    store: 'Adinsi Store HSR Layout',
    systemItems: 100,
    physicalItems: 90,
    varianceQty: -10,
    damageQty: 8,
    writeOffGenerated: true,
    status: 'Completed',
    itemsList: [
      { product: 'Surf Excel Matic Front Load Detergent 2kg', sku: 'SKU-DET-6110', systemCount: 100, physicalCount: 90, variance: -10, reason: 'Transit Bag Leakage (10 pcs)', reasons: ['Transit Bag Leakage'], reasonCounts: { 'Transit Bag Leakage': 10 } }
    ]
  }
];

const mockWriteOffs = [
  {
    id: 'WO-1001',
    countId: 'AUD-2026-001',
    date: '24 Sep 2026',
    store: 'Adinsi Store HSR Layout',
    product: 'Fortune Sunlite Refined Sunflower Oil 1L',
    sku: 'SKU-OIL-1024',
    reason: 'Leakage / Seal Broken',
    qty: 3,
    unitPrice: 145,
    valueLost: 435,
    approvedBy: 'Super Admin',
    status: 'Approved'
  },
  {
    id: 'WO-1002',
    countId: 'AUD-2026-003',
    date: '26 Sep 2026',
    store: 'Adinsi Store Koramangala',
    product: 'Refined Sunflower Oil 1L',
    sku: 'OIL-004',
    reason: 'Leakage',
    qty: 5,
    unitPrice: 140,
    valueLost: 700,
    approvedBy: 'Pending Review',
    status: 'Pending'
  },
  {
    id: 'WO-1003',
    countId: 'AUD-2026-005',
    date: '21 Sep 2026',
    store: 'Adinsi Store HSR Layout',
    product: 'Instant Noodles Pack',
    sku: 'NDL-012',
    reason: 'Lost in Transit',
    qty: 8,
    unitPrice: 25,
    valueLost: 200,
    approvedBy: 'Super Admin',
    status: 'Approved'
  }
];

const StockControl = ({ embedded = false, context = '' }) => {
  const { user } = useAuth();
  let storedUserType = '';
  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    storedUserType = u?.user_type || u?.role || '';
  } catch (e) {}

  const normalizedRole = String(user?.user_type || user?.role || user?.role_name || storedUserType || localStorage.getItem('role') || localStorage.getItem('userRole') || '').toUpperCase();
  const isSuperAdmin = (['SA', 'SUPER_ADMIN', 'SUPERADMIN'].includes(normalizedRole) || normalizedRole === 'ADMIN') && !normalizedRole.includes('STORE') && !normalizedRole.includes('CENTRAL') && !normalizedRole.includes('HUB');
  const isCentralHubAdmin = ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER', 'CENTRAL_HUB'].includes(normalizedRole) || (normalizedRole.includes('CENTRAL') || normalizedRole.includes('HUB')) && !normalizedRole.includes('INVENTORY');
  const isCHInventoryManager = ['INVENTORY_MANAGER', 'IM', 'HUB_INVENTORY_MANAGER', 'CENTRAL_HUB_INVENTORY_MANAGER'].includes(normalizedRole) || (normalizedRole.includes('INVENTORY') && !normalizedRole.includes('STORE') && !normalizedRole.includes('SUPER'));

  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('tab') || '').toLowerCase().trim();
      if (q === 'write_offs' || q === 'writeoffs' || q === 'write-off' || q === 'history') return 'write_offs';
      if (q === 'cycle_counts' || q === 'audits') return 'cycle_counts';
      const saved = sessionStorage.getItem('stock_control_active_tab');
      if (saved && (saved === 'write_offs' || saved === 'cycle_counts')) return saved;
    } catch {}
    const tabState = location.state?.tab || location.state?.activeTab;
    if (tabState === 'history' || tabState === 'write_offs' || tabState === 'past_requests' || tabState === 'past_history') {
      return 'write_offs';
    }
    return 'cycle_counts';
  });

  useEffect(() => {
    try {
      sessionStorage.setItem('stock_control_active_tab', activeTab);
      if (!embedded) {
        const url = new URL(window.location.href);
        if (activeTab === 'write_offs') url.searchParams.set('tab', 'write_offs');
        else url.searchParams.delete('tab');
        window.history.replaceState({ ...window.history.state, usr: { ...window.history.state?.usr, tab: activeTab } }, '', url.pathname + url.search);
      }
    } catch {}
  }, [activeTab, embedded]);

  useEffect(() => {
    const params = new URLSearchParams(location.search || window.location.search);
    const q = (params.get('tab') || '').toLowerCase().trim();
    if (q === 'write_offs' || q === 'writeoffs' || q === 'write-off' || q === 'history') {
      setActiveTab('write_offs');
      return;
    } else if (q === 'cycle_counts' || q === 'audits') {
      setActiveTab('cycle_counts');
      return;
    }
    const tabState = location.state?.tab || location.state?.activeTab;
    if (tabState === 'history' || tabState === 'write_offs' || tabState === 'past_requests' || tabState === 'past_history') {
      setActiveTab('write_offs');
    } else if (tabState === 'cycle_counts' || tabState === 'audits' || tabState === 'receive_request') {
      setActiveTab('cycle_counts');
    }
  }, [location.search, location.state]);
  const [searchTerm, setSearchTerm] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const s = params.get('search');
      if (s !== null) return s;
      return sessionStorage.getItem('stock_control_search') || '';
    } catch { return ''; }
  });
  const [statusFilter, setStatusFilter] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const s = params.get('status');
      if (s) return s;
      return sessionStorage.getItem('stock_control_status') || 'All Status';
    } catch { return 'All Status'; }
  });

  // Stock Audits state with localStorage persistence
  const [cycleCounts, setCycleCounts] = useState(() => {
    try {
      const saved = localStorage.getItem('adinsi_stock_audits');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.map(item => ({
            ...item,
            auditType: formatAuditType(item.auditType)
          }));
        }
      }
    } catch (e) {
      console.error('Failed to load audits from localStorage', e);
    }
    return mockCycleCounts;
  });

  // Modal State - with URL search params & sessionStorage persistence on refresh
  const [selectedAudit, setSelectedAudit] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const auditId = params.get('audit_id') || params.get('audit') || sessionStorage.getItem('stock_control_selected_audit');
      if (auditId) {
        let list = mockCycleCounts;
        try {
          const saved = localStorage.getItem('adinsi_stock_audits');
          if (saved) list = JSON.parse(saved);
        } catch {}
        const found = list.find(c => c.countId === auditId);
        if (found) return found;
      }
    } catch {}
    return null;
  });
  const [selectedWriteOff, setSelectedWriteOff] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const woId = params.get('writeoff_id') || params.get('writeoff') || sessionStorage.getItem('stock_control_selected_writeoff');
      if (woId) {
        const found = mockMergedWriteOffs.find(w => w.writeOffId === woId);
        if (found) return found;
      }
    } catch {}
    return null;
  });

  const [writeOffsList, setWriteOffsList] = useState(() => {
    try {
      const saved = localStorage.getItem('super_stock_writeoff_data');
      if (saved) return JSON.parse(saved);
    } catch {}
    return mockWriteOffs.map(item => ({
      ...item,
      disposition: item.disposition || (item.id === 'WO-1001' ? 'Disposed' : ''),
      comment: item.comment || (item.id === 'WO-1001' ? 'Damaged bottles disposed at store bio-waste area.' : '')
    }));
  });
  const [modalDisposition, setModalDisposition] = useState('Disposed');
  const [modalComment, setModalComment] = useState('');

  const handleOpenWriteOffModal = (row) => {
    setSelectedWriteOff(row);
    setModalDisposition(row.disposition || 'Disposed');
    setModalComment(row.comment || '');
  };

  const handleSaveWriteOffDisposition = () => {
    if (!selectedWriteOff) return;
    const targetId = selectedWriteOff.id || selectedWriteOff.writeOffId;
    const updated = writeOffsList.map(item => {
      if ((item.id || item.writeOffId) === targetId) {
        return {
          ...item,
          disposition: modalDisposition,
          comment: modalComment.trim()
        };
      }
      return item;
    });
    setWriteOffsList(updated);
    try {
      localStorage.setItem('super_stock_writeoff_data', JSON.stringify(updated));
    } catch {}
    toast.success(`Write-off ${targetId} disposition updated successfully!`);
    setSelectedWriteOff(null);
  };
  const [editableItems, setEditableItems] = useState([]);

  // Keep filter, search, and active popup modal synchronized with URL search params and sessionStorage on refresh
  useEffect(() => {
    try {
      sessionStorage.setItem('stock_control_search', searchTerm);
      sessionStorage.setItem('stock_control_status', statusFilter);
      if (selectedAudit) {
        sessionStorage.setItem('stock_control_selected_audit', selectedAudit.countId);
      } else {
        sessionStorage.removeItem('stock_control_selected_audit');
      }
      if (selectedWriteOff) {
        sessionStorage.setItem('stock_control_selected_writeoff', selectedWriteOff.writeOffId);
      } else {
        sessionStorage.removeItem('stock_control_selected_writeoff');
      }

      if (!embedded) {
        const url = new URL(window.location.href);
        if (searchTerm) url.searchParams.set('search', searchTerm);
        else url.searchParams.delete('search');

        if (statusFilter && statusFilter !== 'All Status') url.searchParams.set('status', statusFilter);
        else url.searchParams.delete('status');

        if (selectedAudit) url.searchParams.set('audit_id', selectedAudit.countId);
        else url.searchParams.delete('audit_id');

        if (selectedWriteOff) url.searchParams.set('writeoff_id', selectedWriteOff.writeOffId);
        else url.searchParams.delete('writeoff_id');

        window.history.replaceState({ ...window.history.state, usr: { ...window.history.state?.usr, tab: activeTab, audit: selectedAudit?.countId } }, '', url.pathname + url.search);
      }
    } catch {}
  }, [searchTerm, statusFilter, selectedAudit, selectedWriteOff, embedded, activeTab]);

  // Check if viewing a store stock audit (under Store Details or an audit for a store)
  const isStoreStockAudit = 
    context === 'store' || 
    location.pathname.includes('store-details') ||
    location.pathname.includes('/store') ||
    Boolean(
      selectedAudit?.store && 
      !selectedAudit.store.toLowerCase().includes('central hub') &&
      (selectedAudit.store.toLowerCase().includes('store') || !selectedAudit.store.toLowerCase().includes('hub'))
    );

  // Requirement: Once a stock edit is completed and saved, the status should be locked, and the user should no longer be able to edit that stock entry.
  // Also: Super Admin should NOT have the edit option for store stock audit (view-only).
  const isAuditLocked = Boolean(
    selectedAudit?.isLocked ||
    selectedAudit?.status === 'Completed' ||
    selectedAudit?.status === 'Approved'
  );
  const isEditDisabled = Boolean((isSuperAdmin && isStoreStockAudit) || isAuditLocked);

const defaultAuditProducts = [
  { product: 'Amul Taaza Whole Milk 1L', sku: 'DAI-MIL-001', category: 'Dairy & Eggs', systemCount: 50 },
  { product: 'Amul Paneer 200g', sku: 'DAI-PNR-001', category: 'Dairy & Eggs', systemCount: 25 },
  { product: 'Modern White Sandwich Bread', sku: 'BAK-BRD-001', category: 'Bakery & Snacks', systemCount: 40 },
  { product: 'Cadbury Dairy Milk Silk 150g', sku: 'SNK-CHOC-001', category: 'Bakery & Snacks', systemCount: 65 },
  { product: 'Fortune Sunlite Refined Sunflower Oil 1L', sku: 'OIL-SUN-001', category: 'Grains & Staples', systemCount: 45 },
  { product: 'Aashirvaad Select Sharbati Atta 5kg', sku: 'GRN-ATT-5082', category: 'Grains & Staples', systemCount: 60 },
  { product: 'Tata Tea Gold Premium Leaf Tea 500g', sku: 'BEV-TEA-001', category: 'Beverages & Smoothies', systemCount: 55 },
  { product: 'Fresh Carrots 500g', sku: 'VEG-CAR-001', category: 'Vegetables & Fruits', systemCount: 45 },
  { product: 'Fresh Tomatoes 1kg', sku: 'VEG-TOM-001', category: 'Vegetables & Fruits', systemCount: 60 },
  { product: 'Frozen Green Peas 500g', sku: 'FRZ-PEA-001', category: 'Frozen Foods', systemCount: 50 }
];

const getFallbackItemsForAudit = (audit) => {
  if (!audit) return [];
  const type = String(audit.auditType || '').toLowerCase();
  let matched = [];

  if (type.includes('category')) {
    const cats = Array.isArray(audit.selectedCategories) ? audit.selectedCategories : [];
    if (cats.length > 0) {
      matched = defaultAuditProducts.filter(p => cats.some(c => c.toLowerCase() === (p.category || '').toLowerCase()));
    }
    if (matched.length === 0) {
      matched = defaultAuditProducts.slice(0, 4);
    }
  } else if (type.includes('location')) {
    matched = defaultAuditProducts.slice(0, 3);
  } else if (type.includes('partial')) {
    matched = defaultAuditProducts.slice(0, 3);
  } else {
    matched = defaultAuditProducts.slice(0, 5);
  }

  return matched.map(item => ({
    product: item.product,
    sku: item.sku,
    systemCount: item.systemCount,
    physicalCount: item.systemCount,
    variance: 0,
    reason: 'Matched',
    reasons: ['Matched']
  }));
};

  // Sync editable items when selectedAudit changes
  useEffect(() => {
    if (selectedAudit) {
      const current = cycleCounts.find(c => c.countId === selectedAudit.countId) || selectedAudit;
      let rawList = (current.itemsList && current.itemsList.length > 0)
        ? current.itemsList
        : getFallbackItemsForAudit(current);

      setEditableItems(
        rawList.map(item => {
          const rawReason = item.reason || (item.variance === 0 ? 'Matched' : 'Damaged in Handling');
          const reasonsList = item.reasons
            ? item.reasons
            : (rawReason ? String(rawReason).split(',').map(s => s.trim()).filter(Boolean) : ['Matched']);
          return {
            ...item,
            product: item.product || item.name || 'Store Item',
            sku: item.sku || 'SKU-001',
            systemCount: item.systemCount ?? 40,
            physicalCount: item.physicalCount !== undefined ? item.physicalCount : (item.systemCount ?? 40),
            variance: item.variance !== undefined ? item.variance : 0,
            reasons: reasonsList,
            reasonCounts: item.reasonCounts || {},
            reason: rawReason
          };
        })
      );
    } else {
      setEditableItems([]);
    }
  }, [selectedAudit?.countId]);

  const handlePhysicalChange = (idx, value) => {
    setEditableItems(prev => {
      const next = [...prev];
      const parsedVal = value === '' ? '' : Number(value);
      const system = Number(next[idx]?.systemCount) || 0;
      const physical = value === '' ? 0 : Number(value);
      const variance = physical - system;
      const item = {
        ...next[idx],
        physicalCount: parsedVal,
        variance: variance
      };
      if (variance === 0) {
        item.reasons = ['Matched'];
        item.reason = 'Matched';
        item.reasonCounts = {};
      } else if (!item.reason || item.reason === 'Matched') {
        const absVar = Math.abs(variance);
        item.reasons = ['Leakage / Seal Broken'];
        item.reasonCounts = { 'Leakage / Seal Broken': absVar };
        item.reason = `Leakage / Seal Broken (${absVar} pcs)`;
      }
      next[idx] = item;
      return next;
    });
  };

  const handleReasonChange = (idx, newReasons, newCounts, formattedReason) => {
    setEditableItems(prev => {
      const next = [...prev];
      const current = next[idx];
      const reasonsList = Array.isArray(newReasons) ? newReasons : [newReasons];
      const finalFormatted = formattedReason || (
        reasonsList.includes('Matched') && reasonsList.length === 1
          ? 'Matched'
          : reasonsList.map(r => newCounts?.[r] ? `${r} (${newCounts[r]} pcs)` : r).join(', ')
      );
      next[idx] = {
        ...current,
        reasons: reasonsList,
        reasonCounts: newCounts || {},
        reason: finalFormatted
      };
      return next;
    });
  };

  const handleSaveChanges = () => {
    if (!selectedAudit || isEditDisabled) return;

    const updatedItems = editableItems.map(item => {
      const physical = item.physicalCount === '' ? 0 : Number(item.physicalCount);
      const system = Number(item.systemCount) || 0;
      const finalReason = item.reason || (
        Array.isArray(item.reasons) && item.reasons.length > 0
          ? item.reasons.join(', ')
          : 'Matched'
      );

      return {
        ...item,
        physicalCount: physical,
        variance: physical - system,
        reason: finalReason,
        reasons: item.reasons || ['Matched'],
        reasonCounts: item.reasonCounts || {}
      };
    });

    const totalPhysical = updatedItems.reduce((acc, curr) => acc + curr.physicalCount, 0);
    const totalVariance = updatedItems.reduce((acc, curr) => acc + curr.variance, 0);
    const totalDamage = updatedItems.filter(i => i.variance < 0).reduce((acc, curr) => acc + Math.abs(curr.variance), 0);

    const updatedAudit = {
      ...selectedAudit,
      status: 'Completed',
      isLocked: true,
      completedDate: (selectedAudit.completedDate && selectedAudit.completedDate !== '-')
        ? selectedAudit.completedDate
        : new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      physicalItems: totalPhysical,
      varianceQty: totalVariance,
      damageQty: totalDamage,
      itemsList: updatedItems
    };

    const nextCycleCounts = cycleCounts.map(c => 
      c.countId === selectedAudit.countId ? updatedAudit : c
    );

    setCycleCounts(nextCycleCounts);
    setSelectedAudit(updatedAudit);

    try {
      localStorage.setItem('adinsi_stock_audits', JSON.stringify(nextCycleCounts));
    } catch (e) {
      console.error('Failed to save audits to localStorage', e);
    }

    toast.success('Stock edit completed and locked successfully. Entries can no longer be edited.');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
      case 'Approved':
        return 'text-[#008236] bg-[#DCFCE7] border-green-300';
      case 'In Progress':
        return 'text-[#CA3500] bg-[#FFEDD4] border-amber-300';
      case 'Pending':
        return 'text-blue-700 bg-blue-50 border-blue-200';
      case 'Partial':
        return 'text-purple-700 bg-purple-50 border-purple-200';
      default:
        return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const filteredCycleCounts = cycleCounts.filter(item => {
    const reqStr = typeof item.requestedBy === 'object' ? `${item.requestedBy.name} ${item.requestedBy.role}` : item.requestedBy;
    const countStr = typeof item.countedBy === 'object' ? `${item.countedBy.name} ${item.countedBy.role}` : item.countedBy;
    const matchesSearch =
      searchTerm === '' ||
      item.countId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.store.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reqStr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      countStr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.auditType.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'All Status' || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const filteredWriteOffs = writeOffsList.filter(item => {
    const matchesSearch =
      searchTerm === '' ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.countId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.store && item.store.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus =
      statusFilter === 'All Status' || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Table Columns for Stock Audit Records (Matching requested specification)
  const cycleCountColumns = [
    {
      id: 'countId',
      header: 'AUDIT ID',
      accessor: 'countId',
      headerClassName: "text-left pl-4 whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-sm font-medium text-gray-900 pl-4 whitespace-nowrap',
      minWidth: '200px',
      render: (row) => (
        <div
          className='flex items-center gap-2.5 cursor-pointer group'
          onClick={(e) => {
            e.stopPropagation();
            const latestAudit = cycleCounts.find(c => c.countId === row.countId) || row;
            setSelectedAudit(latestAudit);
          }}
        >
          <div className='w-8 h-8 rounded-lg flex justify-center items-center bg-[#d7e7fc] group-hover:bg-blue-100 flex-shrink-0 transition'>
            <ClipBoardIcon width={16} height={16} stroke={'#155DFC'} />
          </div>
          <span className="font-inter font-medium text-[13px] text-blue-600 tracking-wide group-hover:underline">{row.countId}</span>
        </div>
      )
    },
    ...(!isCentralHubAdmin && !isCHInventoryManager ? [{
      id: 'store',
      header: 'CENTRAL HUB',
      accessor: 'store',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-900 font-medium whitespace-nowrap',
      minWidth: '220px',
      render: (row) => <span className="font-inter font-medium text-[13px] text-dark tracking-wide">{row.store}</span>
    }] : []),
    {
      id: 'requestedBy',
      header: 'REQUESTED BY',
      accessor: 'requestedBy',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-800 whitespace-nowrap',
      minWidth: '200px',
      render: (row) => renderPersonCell(row.requestedBy)
    },
    {
      id: 'countedBy',
      header: 'COUNTED BY',
      accessor: 'countedBy',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-800 whitespace-nowrap',
      minWidth: '200px',
      render: (row) => renderPersonCell(row.countedBy)
    },
    {
      id: 'auditType',
      header: 'AUDIT TYPE',
      accessor: 'auditType',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs font-semibold text-gray-900 whitespace-nowrap',
      minWidth: '240px',
      render: (row) => (
        <span
          title={row.auditType}
          className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-inter font-medium bg-gray-100 text-gray-800 border border-gray-200"
        >
          {formatAuditType(row.auditType)}
        </span>
      )
    },
    {
      id: 'schedulePattern',
      header: 'SCHEDULE PATTERN',
      accessor: 'schedulePattern',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-600 whitespace-nowrap',
      minWidth: '170px',
      render: (row) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-inter font-medium bg-blue-50 text-blue-700 border border-blue-200">
          {row.schedulePattern}
        </span>
      )
    },
    {
      id: 'scheduledDate',
      header: 'SCHEDULE DATE',
      accessor: 'scheduledDate',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-700 font-medium whitespace-nowrap',
      minWidth: '150px',
      render: (row) => <span className="font-inter font-medium text-xs text-dark">{row.scheduledDate}</span>
    },
    {
      id: 'completedDate',
      header: 'COMPLETED DATE',
      accessor: 'completedDate',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-700 whitespace-nowrap',
      minWidth: '160px',
      render: (row) => (
        <span className={row.completedDate === '-' ? 'font-inter font-medium text-xs text-gray-400' : 'font-inter font-medium text-xs text-dark'}>
          {row.completedDate}
        </span>
      )
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      headerClassName: "text-center flex justify-center whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-center whitespace-nowrap',
      minWidth: '140px',
      render: (row) => {
        let badgeClass = 'bg-gray-100 text-gray-700 border-gray-200';
        if (row.status === 'Completed') badgeClass = 'bg-[#DCFCE7] text-[#008236] border-green-300';
        if (row.status === 'In Progress') badgeClass = 'bg-[#FFEDD4] text-[#CA3500] border-amber-300';
        if (row.status === 'Pending') badgeClass = 'bg-blue-50 text-blue-700 border-blue-200';
        if (row.status === 'Partial') badgeClass = 'bg-purple-50 text-purple-700 border-purple-200';

        return (
          <span className={`px-3 py-1 rounded-full text-xs font-inter font-medium border ${badgeClass}`}>
            {row.status}
          </span>
        );
      }
    },
    {
      id: 'action',
      header: 'VIEW',
      headerClassName: "text-center flex justify-center whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider bg-[#BFE9F6]",
      cellClassName: "flex items-center justify-center whitespace-nowrap",
      accessor: 'action',
      minWidth: '110px',
      render: (row) => (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            const latestAudit = cycleCounts.find(c => c.countId === row.countId) || row;
            setSelectedAudit(latestAudit);
          }}
          className="text-blue-600 border border-blue-200 bg-blue-50/50 hover:bg-blue-100 px-3 py-1.5 rounded-xl font-medium text-xs transition cursor-pointer flex items-center gap-1 shadow-xs hover:shadow"
        >
          <Eye className="w-3.5 h-3.5" />
          View
        </button>
      )
    }
  ];

  const writeOffColumns = [
    {
      id: 'id',
      header: 'WRITE-OFF ID',
      accessor: 'id',
      minWidth: '120px',
      render: (row) => <span className="font-mono text-xs font-bold text-red-600">{row.id}</span>
    },
    {
      id: 'countId',
      header: 'AUDIT ID',
      accessor: 'countId',
      minWidth: '120px',
      render: (row) => <span className="font-mono text-xs text-blue-600 font-bold">{row.countId}</span>
    },
    ...(!isCentralHubAdmin && !isCHInventoryManager ? [{
      id: 'store',
      header: 'CENTRAL HUB',
      accessor: 'store',
      minWidth: '180px',
      render: (row) => <span className="text-sm font-medium text-gray-900">{row.store}</span>
    }] : []),
    {
      id: 'product',
      header: 'PRODUCT & SKU',
      accessor: 'product',
      minWidth: '320px',
      render: (row) => (
        <div className="flex flex-col py-1 justify-center max-w-[310px]">
          <p className="text-sm font-semibold text-gray-900 leading-snug break-words">{row.product}</p>
          <p className="text-xs text-gray-500 font-mono mt-0.5">SKU: {row.sku}</p>
        </div>
      )
    },
    {
      id: 'qty',
      header: 'QTY LOST',
      accessor: 'qty',
      minWidth: '110px',
      render: (row) => <span className="text-sm font-bold text-red-600">{row.qtyLost || `${row.qty} pcs`}</span>
    },
    {
      id: 'valueLost',
      header: 'TOTAL VALUE',
      accessor: 'valueLost',
      minWidth: '120px',
      render: (row) => <span className="text-sm font-bold text-gray-900">{row.totalValue || `₹${row.valueLost}`}</span>
    },
    {
      id: 'reason',
      header: 'REASON',
      accessor: 'reason',
      minWidth: '170px',
      render: (row) => <span className="text-xs text-gray-700 bg-gray-100 px-2 py-1 rounded-md">{row.reason}</span>
    },
    ...(isSuperAdmin ? [
      {
        id: 'status',
        header: 'STATUS',
        accessor: 'status',
        minWidth: '120px',
        render: (row) => (
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${row.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
            {row.status}
          </span>
        )
      }
    ] : []),
    ...(!isSuperAdmin ? [
      {
        id: 'disposition',
        header: 'DISPOSITION STATUS',
        accessor: 'disposition',
        minWidth: '170px',
        render: (row) => {
          if (row.status !== 'Approved') {
            return <span className="text-xs text-gray-400 font-inter">-</span>;
          }
          if (row.disposition === 'Return Pending') {
            return (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-300 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                Return Pending
              </span>
            );
          }
          if (row.disposition === 'Disposed') {
            return (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-300 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                Disposed
              </span>
            );
          }
          return (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium text-gray-500 bg-gray-100 border border-gray-200 w-fit">
              Pending Action
            </span>
          );
        }
      },
      {
        id: 'comment',
        header: 'COMMENTS',
        accessor: 'comment',
        minWidth: '240px',
        render: (row) => (
          <div className="py-1">
            {row.comment ? (
              <span className="font-inter text-xs text-gray-700 leading-relaxed break-words">
                {row.comment}
              </span>
            ) : (
              <span className="text-xs text-gray-400 font-inter">-</span>
            )}
          </div>
        )
      }
    ] : []),
    {
      id: 'action',
      header: 'VIEW',
      minWidth: '100px',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleOpenWriteOffModal(row)}
          className="text-blue-600 border border-blue-200 bg-blue-50/50 hover:bg-blue-100 px-3 py-1.5 rounded-xl font-medium text-xs transition cursor-pointer flex items-center gap-1"
        >
          <Eye className="w-3.5 h-3.5" />
          View
        </button>
      )
    }
  ];

  const finalCycleCountColumns = embedded 
    ? cycleCountColumns.filter(c => c.id !== 'store') 
    : cycleCountColumns;

  const finalWriteOffColumns = embedded 
    ? writeOffColumns.filter(c => c.id !== 'store') 
    : writeOffColumns;

  return (
    <div className={`flex flex-col w-full ${embedded ? 'px-0 py-0 pb-6' : 'px-4 py-2 pb-20'}`}>
      {/* Page Header - Only shown for Central Hub, not in Store Details */}
      {(!embedded || context === 'hub') && !isStoreStockAudit && (
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <Title
              title="Stock Audit"
              des="Central hub stock audits, cycle counts, variances, and write-off records"
              titleClassName="font-bold text-2xl text-dark"
            />
          </div>
          {(!isCHInventoryManager || isSuperAdmin || isCentralHubAdmin) && (
            <HeaderButton
              icon={<PlusIcon width={16} height={16} />}
              className="bg-[#00A63E] hover:bg-green-700 rounded-xl text-white font-bold cursor-pointer"
              title="Schedule Audit"
              onClick={() => navigate('/dashboard/stock-control/schedule')}
            />
          )}
        </div>
      )}

      {/* KPI Cards Summary */}
      {!embedded && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
            <span className="text-xs font-medium text-gray-500">Total Audits</span>
            <div className="text-2xl font-bold text-gray-900 mt-1">{cycleCounts.length}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
            <span className="text-xs font-medium text-gray-500">Pending Audits</span>
            <div className="text-2xl font-bold text-amber-600 mt-1">
              {cycleCounts.filter(c => c.status === 'Pending' || c.status === 'In Progress').length}
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
            <span className="text-xs font-medium text-gray-500">Total Variance Items</span>
            <div className="text-2xl font-bold text-red-600 mt-1">
              {cycleCounts.reduce((acc, c) => acc + Math.abs(c.varianceQty || 0), 0)} pcs
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
            <span className="text-xs font-medium text-gray-500">Total Write-Off Value</span>
            <div className="text-2xl font-bold text-[#155DFC] mt-1">
              ₹{mockWriteOffs.reduce((acc, w) => acc + w.valueLost, 0).toLocaleString()}
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs Switcher */}
      <div className="flex items-center gap-2 border-b border-gray-200 mb-4">
        <button
          type="button"
          onClick={() => setActiveTab('cycle_counts')}
          className={`px-4 py-2.5 text-sm font-semibold transition border-b-2 cursor-pointer ${
            activeTab === 'cycle_counts'
              ? 'border-[#00A63E] text-[#00A63E]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Stock Audits ({filteredCycleCounts.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('write_offs')}
          className={`px-4 py-2.5 text-sm font-semibold transition border-b-2 cursor-pointer ${
            activeTab === 'write_offs'
              ? 'border-[#00A63E] text-[#00A63E]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Stock Write-Offs & Variances ({filteredWriteOffs.length})
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-gray-200 rounded-2xl p-3 mb-4 flex items-center gap-3 flex-wrap">
        <div className="flex-1 min-w-50 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white">
          <SearchIcon width={16} height={16} stroke="#99A1AF" />
          <input
            type="text"
            placeholder={activeTab === 'cycle_counts' ? (embedded || isCHInventoryManager ? "Search by Audit ID, requester, or assignee..." : "Search by Audit ID, Central Hub, requester, or assignee...") : (embedded || isCHInventoryManager ? "Search by Write-off ID, SKU, or Product..." : "Search by Write-off ID, SKU, Product, or Central Hub...")}
            className="w-full outline-none bg-transparent text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <CustomDropdown
          value={statusFilter}
          onChange={(val) => setStatusFilter(val)}
          options={['All Status', 'Completed', 'In Progress', 'Pending', 'Partial']}
          className="min-w-40"
        />
      </div>

      {/* Data Tables */}
      {activeTab === 'cycle_counts' ? (
        <DataTable
          title={embedded || isCHInventoryManager ? "Stock Audit Records" : "Central Hub Stock Audit Records"}
          data={filteredCycleCounts}
          columns={finalCycleCountColumns}
          emptyMessage="No stock audits found matching filters"
          hideScrollBar={false}
          onRowClick={(row) => {
            const latestAudit = cycleCounts.find(c => c.countId === row.countId) || row;
            setSelectedAudit(latestAudit);
          }}
        />
      ) : (
        <DataTable
          title="Merged Stock Write-Off & Damage Logs"
          data={filteredWriteOffs}
          columns={finalWriteOffColumns}
          emptyMessage="No write-off logs found matching filters"
          hideScrollBar={false}
          onRowClick={(row) => setSelectedWriteOff(row)}
        />
      )}

      {/* Audit Detail Modal */}
      {selectedAudit && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
            <div className="sticky -top-6 -mx-6 px-6 pt-6 pb-3 bg-white z-50 border-b border-gray-100 flex justify-between items-center mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-inter font-bold text-dark">
                  Stock Audit Details
                  </h3>
                  {isAuditLocked ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-green-50 text-[#008236] border border-green-200">
                      Completed & Locked
                    </span>
                  ) : isEditDisabled && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gray-100 text-gray-600 border border-gray-200">
                      View Only
                    </span>
                  )}
                </div>
                <p className="text-xs font-inter font-normal text-[#7E6F67] mt-0.5">
                  Audit ID: <span className="font-medium text-blue-600">{selectedAudit.countId}</span>{!embedded && !isCHInventoryManager && <> • Central Hub: <span className="font-medium text-dark">{selectedAudit.store}</span></>}
                </p>
              </div>
              <button onClick={() => setSelectedAudit(null)} className="text-gray-400 hover:text-gray-600 font-bold text-xl cursor-pointer p-1 bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center">✕</button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-[#F9FAFB] p-4 rounded-xl border border-gray-100">
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Requested By</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">
                    {typeof selectedAudit.requestedBy === 'object' ? `${selectedAudit.requestedBy.name} (${selectedAudit.requestedBy.role})` : selectedAudit.requestedBy}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Counted By</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">
                    {typeof selectedAudit.countedBy === 'object' ? `${selectedAudit.countedBy.name} (${selectedAudit.countedBy.role})` : selectedAudit.countedBy}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Audit Type</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1" title={selectedAudit.auditType}>
                    {formatAuditType(selectedAudit.auditType)}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Schedule Pattern</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">{selectedAudit.schedulePattern}</p>
                </div>
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Scheduled Date</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">{selectedAudit.scheduledDate || '-'}</p>
                </div>
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Completion Date</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">{selectedAudit.completedDate || '-'}</p>
                </div>
                <div>
                  <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Status</span>
                  <p className="font-inter font-medium text-[13px] text-dark mt-1">{selectedAudit.status || '-'}</p>
                </div>
                {!embedded && !isCHInventoryManager && (
                  <div>
                    <span className="text-[11px] font-inter font-medium text-[#7E6F67] uppercase tracking-wider block">Central Hub</span>
                    <p className="font-inter font-medium text-[13px] text-dark mt-1 truncate" title={selectedAudit.store}>{selectedAudit.store}</p>
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h4 className="font-inter font-bold text-dark text-sm">Item Variance & Damage Log</h4>
                  {editableItems && (
                    <span className="text-xs text-gray-500 font-medium">
                      {editableItems.length} items logged
                    </span>
                  )}
                </div>

                {/* Item Variance & Damage Log Table */}
                <div className="border border-gray-200 rounded-xl overflow-visible bg-white shadow-2xs">
                    <div className="overflow-visible min-h-[260px]">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-[#F8FAFC] border-b border-gray-200">
                          <tr>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-[#4A5565] tracking-wider min-w-[200px]">
                              Product & SKU
                            </th>
                            <th scope="col" className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] tracking-wider min-w-[90px]">
                              System
                            </th>
                            <th scope="col" className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] tracking-wider min-w-[120px]">
                              Physical
                            </th>
                            <th scope="col" className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] tracking-wider min-w-[90px]">
                              Variance
                            </th>
                            <th scope="col" className="px-4 py-3 text-center text-xs font-semibold text-[#4A5565] tracking-wider min-w-[180px]">
                              Reason
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                          {(!editableItems || editableItems.length === 0) ? (
                            <tr>
                              <td colSpan={5} className="px-4 py-6 text-center text-xs text-gray-500">
                                No item variance or damage records found for this audit.
                              </td>
                            </tr>
                          ) : (
                            editableItems.map((item, idx) => {
                              const varianceNum = Number(item.variance) || 0;
                              const isNegativeVariance = varianceNum < 0;
                              const isPositiveVariance = varianceNum > 0;
                              return (
                                <tr key={idx} className="hover:bg-gray-50/70 transition-colors">
                                  {/* Product & SKU Column (Unchanged / Read-only) */}
                                  <td className="px-4 py-3.5">
                                    <div className="flex flex-col">
                                      <span className="font-semibold text-dark text-sm leading-tight">
                                        {item.product}
                                      </span>
                                      <span className="text-[12px] font-mono text-[#7E6F67] mt-0.5">
                                        SKU: {item.sku}
                                      </span>
                                    </div>
                                  </td>

                                  {/* System Column (Unchanged / Read-only) */}
                                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                                    <span className="font-bold text-sm text-dark">
                                      {item.systemCount ?? '-'}
                                    </span>
                                  </td>

                                  {/* Physical Column (Editable) */}
                                  <td className="px-4 py-3 text-center whitespace-nowrap">
                                    {isEditDisabled ? (
                                      <span className="font-bold text-sm text-[#155DFC]">
                                        {item.physicalCount === '' ? 0 : item.physicalCount}
                                      </span>
                                    ) : (
                                      <input
                                        type="number"
                                        min="0"
                                        value={item.physicalCount === '' ? '' : item.physicalCount}
                                        onChange={(e) => handlePhysicalChange(idx, e.target.value)}
                                        className="w-24 px-3 py-1.5 border border-gray-300 rounded-lg text-center font-bold text-sm text-[#155DFC] focus:outline-none focus:ring-2 focus:ring-[#00A63E]/30 focus:border-[#00A63E] bg-white transition shadow-2xs"
                                      />
                                    )}
                                  </td>

                                  {/* Variance Column (Auto-calculated) */}
                                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                                    <span className={`font-bold text-sm ${
                                      isNegativeVariance 
                                        ? 'text-[#E7000B]' 
                                        : isPositiveVariance 
                                          ? 'text-[#008236]' 
                                          : 'text-gray-700'
                                    }`}>
                                      {isPositiveVariance ? `+${varianceNum}` : varianceNum}
                                    </span>
                                  </td>

                                  {/* Reason Column (Supports multiple selected reasons with checkboxes, quantity input, and multi-line wrapping) */}
                                  <td className="px-4 py-3 text-center whitespace-normal min-w-[220px] max-w-[280px]">
                                    <MultiReasonModalSelect
                                      reasons={item.reasons || (item.reason ? item.reason.split(',').map(s => s.trim()).filter(Boolean) : ['Matched'])}
                                      reasonCounts={item.reasonCounts}
                                      onChange={(newReasons, newCounts, formattedReason) => handleReasonChange(idx, newReasons, newCounts, formattedReason)}
                                      options={REASON_OPTIONS}
                                      disabled={isEditDisabled}
                                      direction={idx < 2 ? 'down' : 'up'}
                                      variance={varianceNum}
                                    />
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 items-center border-t border-gray-100 pt-4">
              {isEditDisabled ? (
                <button 
                  type="button"
                  onClick={() => setSelectedAudit(null)} 
                  className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-inter font-semibold transition cursor-pointer"
                >
                  Close
                </button>
              ) : (
                <>
                  <button 
                    type="button"
                    onClick={() => setSelectedAudit(null)} 
                    className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-inter font-medium transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="button"
                    onClick={handleSaveChanges} 
                    className="px-6 py-2.5 bg-[#00A63E] hover:bg-green-700 text-white rounded-xl text-xs font-inter font-bold transition shadow-xs cursor-pointer flex items-center gap-1.5"
                  >
                    Save Changes
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Write Off Detail Modal */}
      {selectedWriteOff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
            <div className="sticky -top-6 -mx-6 px-6 pt-6 pb-3 bg-white z-50 border-b border-gray-100 flex justify-between items-center mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Write-Off Record Details</h3>
                <p className="text-xs text-gray-500">ID: {selectedWriteOff.id} • Linked Audit: {selectedWriteOff.countId}</p>
              </div>
              <button onClick={() => setSelectedWriteOff(null)} className="text-gray-400 hover:text-gray-600 font-bold text-xl cursor-pointer p-1 bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Product:</span>
                <span className="font-bold text-gray-900">{selectedWriteOff.product} ({selectedWriteOff.sku})</span>
              </div>
              {!embedded && !isCHInventoryManager && (
                <div className="flex justify-between py-1 border-b">
                  <span className="text-gray-500">Central Hub:</span>
                  <span className="font-semibold text-gray-900">{selectedWriteOff.store}</span>
                </div>
              )}
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Qty Lost / Damaged:</span>
                <span className="font-bold text-red-600">{selectedWriteOff.qty} pcs</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Total Value Lost:</span>
                <span className="font-bold text-gray-900">₹{selectedWriteOff.valueLost}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Reason:</span>
                <span className="font-semibold text-gray-800">{selectedWriteOff.reason}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Approved By:</span>
                <span className="font-semibold text-gray-900">{selectedWriteOff.approvedBy}</span>
              </div>

              {!isSuperAdmin && selectedWriteOff.status === 'Approved' && (
                <div className="pt-2 mt-2 border-t border-gray-100 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Disposition Action <span className="text-red-500">*</span>
                    </label>
                    <CustomDropdown
                      value={modalDisposition}
                      onChange={(val) => setModalDisposition(val)}
                      options={[
                        { value: 'Disposed', label: 'Disposed' },
                        { value: 'Return Pending', label: 'Return Pending' }
                      ]}
                      placeholder="Select disposition action..."
                      className="w-full"
                      triggerClassName="w-full text-xs py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl font-medium text-gray-800 hover:bg-white focus:ring-2 focus:ring-green-500/20"
                      menuClassName="z-[9999] shadow-xl border border-gray-100 rounded-xl bg-white"
                      showCheckmark={true}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Comment / Remarks
                    </label>
                    <textarea
                      rows={3}
                      value={modalComment}
                      onChange={(e) => setModalComment(e.target.value)}
                      placeholder="Enter remarks or disposal notes..."
                      className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-[#00A63E] transition resize-none text-gray-800 placeholder:text-gray-400"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedWriteOff(null)}
                className="px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-xl text-xs font-semibold transition cursor-pointer"
              >
                Close
              </button>
              {!isSuperAdmin && selectedWriteOff.status === 'Approved' && (
                <button
                  type="button"
                  onClick={handleSaveWriteOffDisposition}
                  className="px-5 py-2 bg-[#00A63E] hover:bg-green-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer shadow-xs"
                >
                  Save
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockControl;

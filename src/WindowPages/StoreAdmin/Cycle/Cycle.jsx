import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { ClipBoardIcon, PlusIcon, SearchIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, Eye, X, Check } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../../../hooks/useAuth';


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
const modalReasonOptions = [
  'Matched',
  'Leakage / Seal Broken',
  'Packaging Torn',
  'Near Expiry Spoilage',
  'Damaged (Handling)',
  'Expired / Spoilage',
  'Lost in Transit',
  'Shortage / Missing',
  'Other'
];

const defaultAuditItems = [
  {
    product: 'Fortune Sunlite Refined Sunflower Oil 1L',
    sku: 'SKU-OIL-1024',
    systemQty: 45,
    physicalQty: 42,
    variance: -3,
    reason: 'Leakage / Seal Broken (3 pcs)',
    reasons: ['Leakage / Seal Broken'],
    reasonCounts: { 'Leakage / Seal Broken': 3 },
    reasonType: 'amber',
    isOther: false
  },
  {
    product: 'Aashirvaad Select Sharbati Atta 5kg',
    sku: 'SKU-ATT-5082',
    systemQty: 60,
    physicalQty: 58,
    variance: -2,
    reason: 'Packaging Torn (2 pcs)',
    reasons: ['Packaging Torn'],
    reasonCounts: { 'Packaging Torn': 2 },
    reasonType: 'amber',
    isOther: false
  },
  {
    product: 'Amul Salted Butter Pasteurized 500g',
    sku: 'SKU-BTR-2041',
    systemQty: 35,
    physicalQty: 33,
    variance: -2,
    reason: 'Near Expiry Spoilage (2 pcs)',
    reasons: ['Near Expiry Spoilage'],
    reasonCounts: { 'Near Expiry Spoilage': 2 },
    reasonType: 'amber',
    isOther: false
  },
  {
    product: 'Tata Tea Gold Premium Leaf Tea 500g',
    sku: 'SKU-TEA-3301',
    systemQty: 50,
    physicalQty: 50,
    variance: 0,
    reason: 'Matched',
    reasons: ['Matched'],
    reasonCounts: {},
    reasonType: 'green',
    isOther: false
  }
];

const CycleCount = ({ defaultTab }) => {
  const { user } = useAuth();
  let storedUserType = '';
  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    storedUserType = u?.user_type || u?.role || '';
  } catch (e) {}

  const rawRole = String(user?.user_type || user?.role || storedUserType || localStorage.getItem('role') || localStorage.getItem('userRole') || '').toUpperCase();
  const isSuperAdmin = (['SA', 'SUPER_ADMIN'].includes(rawRole)) && !rawRole.includes('STORE');
  const isStoreInventoryManager = rawRole === 'STORE_INVENTORY_MANAGER' || rawRole === 'SIM' || (rawRole.includes('INVENTORY') && !rawRole.includes('CENTRAL'));

  const navigate = useNavigate();
  const location = useLocation();

  // Active tab state ('audits' | 'writeoffs')
  const [activeTab, setActiveTab] = useState(() => {
    if (defaultTab) return defaultTab;
    if (location.state?.tab === 'writeoffs' || location.state?.tab === 'write_offs') return 'writeoffs';
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('tab') === 'writeoffs' || params.get('tab') === 'write_offs') return 'writeoffs';
      const saved = sessionStorage.getItem('store_cycle_active_tab');
      if (saved && (saved === 'audits' || saved === 'writeoffs')) return saved;
    } catch {}
    return 'audits';
  });



  useEffect(() => {
    if (location.state?.tab === 'writeoffs' || location.state?.tab === 'write_offs') {
      setActiveTab('writeoffs');
    } else if (location.state?.tab === 'audits' || location.state?.tab === 'cycle_counts') {
      setActiveTab('audits');
    }
  }, [location.state]);

  // State management with URL query & sessionStorage persistence on refresh
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get('page'), 10);
      if (p && p > 0) return p;
      const s = parseInt(sessionStorage.getItem('store_cycle_current_page'), 10);
      if (s && s > 0) return s;
    } catch {}
    return 1;
  });

  const [searchTerm, setSearchTerm] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const s = params.get('search');
      if (s !== null) return s;
      return sessionStorage.getItem('store_cycle_search') || '';
    } catch { return ''; }
  });

  const [statusFilter, setStatusFilter] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const s = params.get('status');
      if (s) return s;
      return sessionStorage.getItem('store_cycle_status') || 'All Status';
    } catch { return 'All Status'; }
  });

  const [selectedAudit, setSelectedAudit] = useState(null);
  const [modalAuditItems, setModalAuditItems] = useState([]);
  const [selectedWriteOff, setSelectedWriteOff] = useState(null);

  // Helper to determine logged-in manager name
  const currentManagerName = useMemo(() => {
    return user?.name ||
      ([user?.first_name, user?.last_name].filter(Boolean).join(' ')) ||
      'Priya Sharma';
  }, [user]);

  // Helper to format audit type to always show numbers instead of long lists
  const formatAuditType = (type) => {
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

  // Mock data for Stock Audits
  const [mockAuditData, setMockAuditData] = useState([
    {
      countId: 'AUD-2026-001',
      requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
      countedBy: { name: 'Priya Sharma', role: 'Store Inventory Manager' },
      auditType: 'Full Count',
      schedulePattern: 'Once',
      scheduledDate: '24 Sep 2026',
      completedDate: '24 Sep 2026',
      status: 'Completed',
      assignedTo: 'Priya Sharma',
      isAssignedToCurrentManager: true,
      items: [
        {
          product: 'Fortune Sunlite Refined Sunflower Oil 1L',
          sku: 'SKU-OIL-1024',
          systemQty: 45,
          physicalQty: 42,
          variance: -3,
          reason: 'Leakage / Seal Broken (3 pcs)',
          reasons: ['Leakage / Seal Broken'],
          reasonCounts: { 'Leakage / Seal Broken': 3 },
          reasonType: 'amber',
          isOther: false
        },
        {
          product: 'Aashirvaad Select Sharbati Atta 5kg',
          sku: 'SKU-ATT-5082',
          systemQty: 60,
          physicalQty: 58,
          variance: -2,
          reason: 'Packaging Torn (2 pcs)',
          reasons: ['Packaging Torn'],
          reasonCounts: { 'Packaging Torn': 2 },
          reasonType: 'amber',
          isOther: false
        },
        {
          product: 'Amul Salted Butter Pasteurized 500g',
          sku: 'SKU-BTR-2041',
          systemQty: 35,
          physicalQty: 33,
          variance: -2,
          reason: 'Near Expiry Spoilage (2 pcs)',
          reasons: ['Near Expiry Spoilage'],
          reasonCounts: { 'Near Expiry Spoilage': 2 },
          reasonType: 'amber',
          isOther: false
        },
        {
          product: 'Tata Tea Gold Premium Leaf Tea 500g',
          sku: 'SKU-TEA-3301',
          systemQty: 50,
          physicalQty: 50,
          variance: 0,
          reason: 'Matched',
          reasons: ['Matched'],
          reasonCounts: {},
          reasonType: 'green',
          isOther: false
        }
      ]
    },
    {
      countId: 'AUD-2026-002',
      requestedBy: { name: 'Ananya Deshmukh', role: 'Super Admin' },
      countedBy: { name: 'Priya Sharma', role: 'Store Inventory Manager' },
      auditType: 'Category Count (Dairy)',
      schedulePattern: 'Weekly',
      scheduledDate: '25 Sep 2026',
      completedDate: '-',
      status: 'In Progress',
      assignedTo: 'Priya Sharma',
      isAssignedToCurrentManager: true,
      items: [
        {
          product: 'Fresh Whole Milk 1L',
          sku: 'SKU-MLK-001',
          systemQty: 25,
          physicalQty: 24,
          variance: -1,
          reason: 'Near Expiry Spoilage (1 pcs)',
          reasons: ['Near Expiry Spoilage'],
          reasonCounts: { 'Near Expiry Spoilage': 1 },
          reasonType: 'amber',
          isOther: false
        },
        {
          product: 'Amul Butter 500g',
          sku: 'SKU-BTR-2041',
          systemQty: 30,
          physicalQty: 30,
          variance: 0,
          reason: 'Matched',
          reasons: ['Matched'],
          reasonCounts: {},
          reasonType: 'green',
          isOther: false
        }
      ]
    },
    {
      countId: 'AUD-2026-003',
      requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
      countedBy: { name: 'Priya Sharma', role: 'Store Inventory Manager' },
      auditType: 'Partial Count',
      schedulePattern: 'Once',
      scheduledDate: '26 Sep 2026',
      completedDate: '-',
      status: 'Pending',
      assignedTo: 'Priya Sharma',
      isAssignedToCurrentManager: true,
      items: [
        {
          product: 'Fortune Sunlite Refined Sunflower Oil 1L',
          sku: 'SKU-OIL-1024',
          systemQty: 50,
          physicalQty: 47,
          variance: -3,
          reason: 'Leakage / Seal Broken (3 pcs)',
          reasons: ['Leakage / Seal Broken'],
          reasonCounts: { 'Leakage / Seal Broken': 3 },
          reasonType: 'amber',
          isOther: false
        }
      ]
    },
    {
      countId: 'AUD-2026-004',
      requestedBy: { name: 'Ananya Deshmukh', role: 'Super Admin' },
      countedBy: { name: 'Priya Sharma', role: 'Store Inventory Manager' },
      auditType: 'Location Count (Zone A)',
      schedulePattern: 'Monthly',
      scheduledDate: '28 Sep 2026',
      completedDate: '-',
      status: 'Partial',
      assignedTo: 'Priya Sharma',
      isAssignedToCurrentManager: true,
      items: [
        {
          product: 'Aashirvaad Select Sharbati Atta 5kg',
          sku: 'SKU-ATT-5082',
          systemQty: 40,
          physicalQty: 39,
          variance: -1,
          reason: 'Packaging Torn',
          reasonType: 'amber',
          isOther: false
        }
      ]
    },
    {
      countId: 'AUD-2026-005',
      requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
      countedBy: { name: 'Priya Sharma', role: 'Store Inventory Manager' },
      auditType: 'Full Count',
      schedulePattern: 'Bi-Weekly',
      scheduledDate: '20 Sep 2026',
      completedDate: '-',
      status: 'Pending',
      assignedTo: 'Priya Sharma',
      isAssignedToCurrentManager: true,
      items: [
        {
          product: 'Brown Eggs (Pack of 12)',
          sku: 'SKU-EGG-108',
          systemQty: 40,
          physicalQty: 32,
          variance: -8,
          reason: 'Lost in Transit',
          reasonType: 'amber',
          isOther: false
        }
      ]
    },
    {
      countId: 'AUD-2026-006',
      requestedBy: { name: 'Rahul Verma', role: 'Store Admin' },
      countedBy: { name: 'Amit Patel', role: 'Store Inventory Assistant' },
      auditType: 'Category Count (Produce)',
      schedulePattern: 'Once',
      scheduledDate: '18 Sep 2026',
      completedDate: '18 Sep 2026',
      status: 'Completed',
      assignedTo: 'Amit Patel',
      isAssignedToCurrentManager: false,
    },
    {
      countId: 'AUD-2026-007',
      requestedBy: { name: 'Ananya Deshmukh', role: 'Super Admin' },
      countedBy: { name: 'Neha Singh', role: 'Store Inventory Assistant' },
      auditType: 'Location Count (Cold Storage)',
      schedulePattern: 'Weekly',
      scheduledDate: '15 Sep 2026',
      completedDate: '15 Sep 2026',
      status: 'Completed',
      assignedTo: 'Neha Singh',
      isAssignedToCurrentManager: false,
    }
  ]);

  // Update countedBy name for assigned audits to reflect the logged in manager name if different
  useEffect(() => {
    if (isStoreInventoryManager && currentManagerName) {
      setMockAuditData(prev =>
        prev.map(item =>
          item.isAssignedToCurrentManager
            ? {
                ...item,
                countedBy: { name: currentManagerName, role: 'Store Inventory Manager' },
                assignedTo: currentManagerName
              }
            : item
        )
      );
    }
  }, [isStoreInventoryManager, currentManagerName]);

  // Mock data for Tab 2: Stock Write-Offs & Variances (matching Image 2)
  const [mockWriteOffData, setMockWriteOffData] = useState(() => {
    try {
      const saved = localStorage.getItem('store_stock_writeoff_data');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        writeOffId: 'WO-1001',
        auditId: 'AUD-2026-001',
        product: 'Fortune Sunlite Refined Sunflower Oil 1L',
        sku: 'SKU-OIL-1024',
        qtyLost: '3 pcs',
        totalValue: '₹435',
        reason: 'Leakage / Seal Broken',
        status: 'Approved',
        approvedBy: 'Super Admin',
        disposition: 'Disposed',
        comment: 'Damaged bottles disposed at store bio-waste area.'
      },
      {
        writeOffId: 'WO-1002',
        auditId: 'AUD-2026-003',
        product: 'Aashirvaad Select Sharbati Atta 5kg',
        sku: 'SKU-ATT-5082',
        qtyLost: '5 pcs',
        totalValue: '₹700',
        reason: 'Packaging Torn',
        status: 'Pending',
        approvedBy: 'Pending Approval',
        disposition: '',
        comment: ''
      },
      {
        writeOffId: 'WO-1003',
        auditId: 'AUD-2026-005',
        product: 'Brown Eggs (Pack of 12)',
        sku: 'EGG-108',
        qtyLost: '8 pcs',
        totalValue: '₹200',
        reason: 'Lost in Transit',
        status: 'Pending',
        approvedBy: 'Pending Approval',
        disposition: '',
        comment: ''
      }
    ];
  });

  const [modalDisposition, setModalDisposition] = useState('Disposed');
  const [modalComment, setModalComment] = useState('');

  // Restore open popup modal on initial load or refresh from URL search params & sessionStorage
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const auditId = params.get('audit_id') || params.get('audit') || sessionStorage.getItem('store_cycle_selected_audit');
      if (auditId) {
        const found = mockAuditData.find(a => a.countId === auditId);
        if (found) {
          setSelectedAudit(found);
          const savedItems = sessionStorage.getItem('store_cycle_audit_items');
          if (savedItems) {
            try {
              setModalAuditItems(JSON.parse(savedItems));
            } catch {
              setModalAuditItems(found.items ? JSON.parse(JSON.stringify(found.items)) : defaultAuditItems);
            }
          } else {
            setModalAuditItems(found.items ? JSON.parse(JSON.stringify(found.items)) : defaultAuditItems);
          }
        }
      }

      const woId = params.get('writeoff_id') || params.get('writeoff') || sessionStorage.getItem('store_cycle_selected_writeoff');
      if (woId) {
        const found = mockWriteOffData.find(w => w.writeOffId === woId);
        if (found) {
          setSelectedWriteOff(found);
          setModalDisposition(found.disposition || 'Disposed');
          setModalComment(found.comment || '');
        }
      }
    } catch {}
  }, []);

  // Keep filter, search, page, tab, and active popup modal synchronized with URL search params and sessionStorage on refresh
  useEffect(() => {
    try {
      sessionStorage.setItem('store_cycle_active_tab', activeTab);
      sessionStorage.setItem('store_cycle_search', searchTerm);
      sessionStorage.setItem('store_cycle_status', statusFilter);
      sessionStorage.setItem('store_cycle_current_page', String(currentPage));

      if (selectedAudit) {
        sessionStorage.setItem('store_cycle_selected_audit', selectedAudit.countId);
        if (modalAuditItems && modalAuditItems.length > 0) {
          sessionStorage.setItem('store_cycle_audit_items', JSON.stringify(modalAuditItems));
        }
      } else {
        sessionStorage.removeItem('store_cycle_selected_audit');
        sessionStorage.removeItem('store_cycle_audit_items');
      }

      if (selectedWriteOff) {
        sessionStorage.setItem('store_cycle_selected_writeoff', selectedWriteOff.writeOffId);
      } else {
        sessionStorage.removeItem('store_cycle_selected_writeoff');
      }

      const url = new URL(window.location.href);

      if (activeTab === 'writeoffs') url.searchParams.set('tab', 'writeoffs');
      else url.searchParams.delete('tab');

      if (currentPage > 1) url.searchParams.set('page', String(currentPage));
      else url.searchParams.delete('page');

      if (searchTerm) url.searchParams.set('search', searchTerm);
      else url.searchParams.delete('search');

      if (statusFilter && statusFilter !== 'All Status') url.searchParams.set('status', statusFilter);
      else url.searchParams.delete('status');

      if (selectedAudit) url.searchParams.set('audit_id', selectedAudit.countId);
      else url.searchParams.delete('audit_id');

      if (selectedWriteOff) url.searchParams.set('writeoff_id', selectedWriteOff.writeOffId);
      else url.searchParams.delete('writeoff_id');

      window.history.replaceState(window.history.state, '', url.pathname + url.search);
    } catch {}
  }, [activeTab, currentPage, searchTerm, statusFilter, selectedAudit, selectedWriteOff, modalAuditItems]);

  const handleScheduleAudit = () => {
    navigate('/dashboard/cycle-count/schedule');
  };

  const handleViewAuditDetails = (row) => {
    setSelectedAudit(row);
    let items = defaultAuditItems;
    if (row.items && Array.isArray(row.items) && row.items.length > 0) {
      items = JSON.parse(JSON.stringify(row.items));
    } else if (row.itemsList && Array.isArray(row.itemsList) && row.itemsList.length > 0) {
      items = row.itemsList.map(it => ({
        product: it.product || it.name,
        sku: it.sku,
        systemQty: it.systemCount || 40,
        physicalQty: it.physicalCount || 40,
        variance: it.variance || 0,
        reason: it.reason || 'Matched',
        reasonType: (it.variance || 0) === 0 ? 'green' : 'amber',
        isOther: false
      }));
    }
    setModalAuditItems(items);
  };

  const handleModalPhysicalChange = (idx, value) => {
    if (selectedAudit?.status?.toLowerCase() === 'completed' || selectedAudit?.isLocked) return;
    const val = value === '' ? 0 : parseInt(value, 10) || 0;
    setModalAuditItems(prev => {
      const updated = [...prev];
      const item = { ...updated[idx] };
      item.physicalQty = val;
      item.variance = val - item.systemQty;
      if (item.variance === 0) {
        item.reason = 'Matched';
        item.reasons = ['Matched'];
        item.reasonCounts = {};
        item.reasonType = 'green';
        item.isOther = false;
      } else if (!item.reason || item.reason === 'Matched') {
        const absVar = Math.abs(item.variance);
        item.reason = `Leakage / Seal Broken (${absVar} pcs)`;
        item.reasons = ['Leakage / Seal Broken'];
        item.reasonCounts = { 'Leakage / Seal Broken': absVar };
        item.reasonType = 'amber';
      }
      updated[idx] = item;
      return updated;
    });
  };

  const handleModalReasonSelect = (idx, value) => {
    if (selectedAudit?.status?.toLowerCase() === 'completed' || selectedAudit?.isLocked) return;
    setModalAuditItems(prev => {
      const updated = [...prev];
      const item = { ...updated[idx] };
      item.reason = value;
      item.reasonType = value === 'Matched' ? 'green' : 'amber';
      item.isOther = false;
      updated[idx] = item;
      return updated;
    });
  };

  const handleToggleOtherReason = (idx, isOther) => {
    if (selectedAudit?.status?.toLowerCase() === 'completed' || selectedAudit?.isLocked) return;
    setModalAuditItems(prev => {
      const updated = [...prev];
      const item = { ...updated[idx] };
      item.isOther = isOther;
      if (isOther && (!item.reason || item.reason === 'Matched')) {
        item.reason = '';
      }
      item.reasonType = 'amber';
      updated[idx] = item;
      return updated;
    });
  };

  const handleCustomReasonTextChange = (idx, text) => {
    if (selectedAudit?.status?.toLowerCase() === 'completed' || selectedAudit?.isLocked) return;
    setModalAuditItems(prev => {
      const updated = [...prev];
      const item = { ...updated[idx] };
      item.reason = text;
      item.reasonType = 'amber';
      updated[idx] = item;
      return updated;
    });
  };

  const handleSaveModalAudit = () => {
    if (!selectedAudit) return;
    const isCompleted = selectedAudit.status?.toLowerCase() === 'completed' || selectedAudit.isLocked;
    if (isCompleted) {
      toast.info('Completed audits are locked and cannot be edited.');
      setSelectedAudit(null);
      return;
    }

    setMockAuditData(prev =>
      prev.map(a =>
        a.countId === selectedAudit.countId
          ? {
              ...a,
              items: modalAuditItems
            }
          : a
      )
    );
    toast.success(`Audit counts for ${selectedAudit.countId} updated successfully!`);
    setSelectedAudit(null);
  };

  const handleViewWriteOffDetails = (row) => {
    setSelectedWriteOff(row);
    setModalDisposition(row.disposition || 'Disposed');
    setModalComment(row.comment || '');
  };

  const handleSaveWriteOffDisposition = () => {
    if (!selectedWriteOff) return;
    const targetId = selectedWriteOff.writeOffId || selectedWriteOff.id;
    const updated = mockWriteOffData.map(item => {
      if ((item.writeOffId || item.id) === targetId) {
        return {
          ...item,
          disposition: modalDisposition,
          comment: modalComment.trim()
        };
      }
      return item;
    });
    setMockWriteOffData(updated);
    try {
      localStorage.setItem('store_stock_writeoff_data', JSON.stringify(updated));
    } catch {}
    toast.success(`Write-off ${targetId} disposition updated successfully!`);
    setSelectedWriteOff(null);
  };

  // Status Pill Styling Helper
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
      case 'Approved':
        return 'text-[#008236] bg-[#DCFCE7] border border-green-300';
      case 'In Progress':
        return 'text-[#CA3500] bg-[#FFEDD4] border border-amber-300';
      case 'Pending':
        return 'text-blue-700 bg-blue-50 border border-blue-200';
      case 'Partial':
        return 'text-purple-700 bg-purple-50 border border-purple-200';
      default:
        return 'text-gray-700 bg-gray-100 border border-gray-200';
    }
  };

  // 1. Filtered Audits: For Store Inventory Manager, show assigned audits (including completed)
  const baseAuditList = useMemo(() => {
    if (isStoreInventoryManager) {
      return mockAuditData.filter(
        item => item.isAssignedToCurrentManager
      );
    }
    return mockAuditData;
  }, [isStoreInventoryManager, mockAuditData]);

  // Search & Status filter for Stock Audits
  const filteredAuditData = useMemo(() => {
    return baseAuditList.filter(item => {
      const reqStr = typeof item.requestedBy === 'object' ? `${item.requestedBy.name} ${item.requestedBy.role}` : item.requestedBy;
      const countStr = typeof item.countedBy === 'object' ? `${item.countedBy.name} ${item.countedBy.role}` : item.countedBy;
      const matchesSearch =
        searchTerm === '' ||
        item.countId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reqStr.toLowerCase().includes(searchTerm.toLowerCase()) ||
        countStr.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.auditType.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === 'All Status' || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [baseAuditList, searchTerm, statusFilter]);

  // Search & Status filter for Stock Write-Offs & Variances (Tab 2)
  const filteredWriteOffData = useMemo(() => {
    return mockWriteOffData.filter(item => {
      const matchesSearch =
        searchTerm === '' ||
        item.writeOffId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.auditId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.reason.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === 'All Status' || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [mockWriteOffData, searchTerm, statusFilter]);

  // Table Columns for Stock Audits (Tab 1)
  const auditColumns = [
    {
      id: 'countId',
      header: 'AUDIT ID',
      accessor: 'countId',
      headerClassName: "text-left pl-4 whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-sm font-medium text-gray-900 pl-4 whitespace-nowrap',
      minWidth: '200px',
      render: (row) => (
        <div className='flex items-center gap-2.5'>
          <div className='w-8 h-8 rounded-lg flex justify-center items-center bg-[#d7e7fc] flex-shrink-0'>
            <ClipBoardIcon width={16} height={16} stroke={'#155DFC'} />
          </div>
          <span
            onClick={() => handleViewAuditDetails(row)}
            className="font-inter font-medium text-[13px] text-blue-600 tracking-wide hover:underline cursor-pointer"
          >
            {row.countId}
          </span>
        </div>
      )
    },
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
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-inter font-medium ${getStatusColor(row.status)}`}>
          {row.status}
        </span>
      )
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
          className="text-blue-600 border border-blue-200 bg-blue-50/50 hover:bg-blue-100 px-3 py-1.5 rounded-xl font-medium text-xs transition cursor-pointer flex items-center gap-1 shadow-xs hover:shadow"
          onClick={(e) => {
            e.stopPropagation();
            handleViewAuditDetails(row);
          }}
        >
          <Eye className="w-3.5 h-3.5" />
          View
        </button>
      )
    }
  ];

  // Table Columns for Stock Write-Offs & Variances (Tab 2, matching Image 2)
  const writeOffColumns = [
    {
      id: 'writeOffId',
      header: 'WRITE-OFF ID',
      accessor: 'writeOffId',
      headerClassName: "text-left pl-4 whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-sm font-medium pl-4 whitespace-nowrap',
      minWidth: '160px',
      render: (row) => (
        <div className='flex items-center gap-2'>
          <span className="font-inter font-semibold text-xs text-[#D92D20]">{row.writeOffId}</span>
        </div>
      )
    },
    {
      id: 'auditId',
      header: 'AUDIT ID',
      accessor: 'auditId',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-blue-600 font-medium whitespace-nowrap',
      minWidth: '150px',
      render: (row) => (
        <span
          onClick={() => {
            const matchedAudit = mockAuditData.find(a => a.countId === row.auditId);
            if (matchedAudit) {
              handleViewAuditDetails(matchedAudit);
            }
          }}
          className="hover:underline cursor-pointer"
        >
          {row.auditId}
        </span>
      )
    },
    {
      id: 'product',
      header: 'PRODUCT & SKU',
      accessor: 'product',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-800',
      minWidth: '320px',
      render: (row) => (
        <div className="flex flex-col py-1 justify-center max-w-[310px]">
          <span className="font-inter font-bold text-[13px] text-dark leading-snug break-words">{row.product}</span>
          <span className="font-inter font-normal text-[11px] text-[#7E6F67] leading-tight mt-0.5">SKU: {row.sku}</span>
        </div>
      )
    },
    {
      id: 'qtyLost',
      header: 'QTY LOST',
      accessor: 'qtyLost',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs text-gray-800 whitespace-nowrap',
      minWidth: '110px',
      render: (row) => (
        <span className="font-inter font-medium text-xs text-[#D92D20]">{row.qtyLost}</span>
      )
    },
    {
      id: 'totalValue',
      header: 'TOTAL VALUE',
      accessor: 'totalValue',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs font-semibold text-gray-900 whitespace-nowrap',
      minWidth: '120px',
      render: (row) => (
        <span className="font-inter font-semibold text-xs text-dark">{row.totalValue}</span>
      )
    },
    {
      id: 'reason',
      header: 'REASON',
      accessor: 'reason',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-xs whitespace-nowrap',
      minWidth: '170px',
      render: (row) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-inter font-medium bg-gray-100 text-gray-700 border border-gray-200">
          {row.reason}
        </span>
      )
    },
    ...(isSuperAdmin ? [{
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      headerClassName: "text-center flex justify-center whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-center whitespace-nowrap',
      minWidth: '120px',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-inter font-medium ${
          row.status === 'Approved'
            ? 'text-[#008236] bg-[#DCFCE7] border border-green-300'
            : 'text-[#CA3500] bg-[#FFEDD4] border border-amber-300'
        }`}>
          {row.status}
        </span>
      )
    }] : []),
    {
      id: 'disposition',
      header: 'DISPOSITION STATUS',
      accessor: 'disposition',
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-left whitespace-nowrap',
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
      headerClassName: "text-left whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: 'text-left',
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
    },
    {
      id: 'action',
      header: 'VIEW',
      headerClassName: "text-center flex justify-center whitespace-nowrap text-[11px] font-medium text-[#7E6F67] uppercase tracking-wider",
      cellClassName: "flex items-center justify-center whitespace-nowrap",
      accessor: 'action',
      minWidth: '110px',
      render: (row) => (
        <button
          type="button"
          className="text-blue-600 border border-blue-200 bg-blue-50/50 hover:bg-blue-100 px-3 py-1.5 rounded-xl font-medium text-xs transition cursor-pointer flex items-center gap-1 shadow-xs hover:shadow"
          onClick={(e) => {
            e.stopPropagation();
            handleViewWriteOffDetails(row);
          }}
        >
          <Eye className="w-3.5 h-3.5" />
          View
        </button>
      )
    }
  ];

  const itemsPerPage = 10;
  const currentDataset = activeTab === 'writeoffs' ? filteredWriteOffData : filteredAuditData;
  const paginatedData = currentDataset.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.max(1, Math.ceil(currentDataset.length / itemsPerPage));

  return (
    <div className='w-full h-full px-5 py-4 overflow-y-auto hide-scrollbar bg-gray-50 pb-20'>
      {/* Header */}
      <div className='flex items-center justify-between px-1'>
        <Title
          title={'Stock Audit'}
          des={'Schedule and execute periodic store inventory stock audits'}
          titleClassName={'font-bold text-2xl text-dark'}
        />
        {/* Requirement 1: Remove "+ Stock Audit" button for Store Inventory Manager */}
        {!isStoreInventoryManager && (
          <HeaderButton
            icon={<PlusIcon width={16} height={16} />}
            className={'bg-[#00A63E] hover:bg-green-700 rounded-xl text-white font-bold cursor-pointer'}
            title={'Schedule Audit'}
            onClick={handleScheduleAudit}
          />
        )}
      </div>

      {/* KPI Cards: 4 cards for merged view matching Central Hub Admin */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mt-4'>
        <div className='bg-white p-4 border border-gray-200 rounded-2xl shadow-xs'>
          <span className='text-xs font-medium text-gray-500'>Total Audits</span>
          <p className='font-bold text-2xl text-gray-900 mt-1'>{baseAuditList.length}</p>
        </div>
        <div className='bg-white p-4 border border-amber-200 bg-amber-50/20 rounded-2xl shadow-xs'>
          <span className='text-xs font-semibold text-amber-700'>Pending Audits</span>
          <p className='font-bold text-2xl text-amber-700 mt-1'>
            {baseAuditList.filter(a => a.status === 'Pending' || a.status === 'In Progress').length}
          </p>
        </div>
        <div className='bg-white p-4 border border-red-200 bg-red-50/20 rounded-2xl shadow-xs'>
          <span className='text-xs font-semibold text-red-600'>Total Variance Items</span>
          <p className='font-bold text-2xl text-red-600 mt-1'>25 pcs</p>
        </div>
        <div className='bg-white p-4 border border-blue-200 bg-blue-50/20 rounded-2xl shadow-xs'>
          <span className='text-xs font-semibold text-blue-600'>Total Write-Off Value</span>
          <p className='font-bold text-2xl text-[#155DFC] mt-1'>₹1,335</p>
        </div>
      </div>

      {/* Navigation Tabs Switcher */}
      <div className="flex items-center gap-2 border-b border-gray-200 mt-5 mb-4">
        <button
          type="button"
          onClick={() => {
            setActiveTab('audits');
            setCurrentPage(1);
            setStatusFilter('All Status');
          }}
          className={`px-4 py-2.5 text-sm font-semibold transition border-b-2 cursor-pointer ${
            activeTab === 'audits'
              ? 'border-[#00A63E] text-[#00A63E]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Stock Audits ({filteredAuditData.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('writeoffs');
            setCurrentPage(1);
            setStatusFilter('All Status');
          }}
          className={`px-4 py-2.5 text-sm font-semibold transition border-b-2 cursor-pointer ${
            activeTab === 'writeoffs'
              ? 'border-[#00A63E] text-[#00A63E]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Stock Write-Offs & Variances ({filteredWriteOffData.length})
        </button>
      </div>

      {/* Search and Filters */}
      <div className='bg-white border border-gray-200 rounded-2xl p-3 mb-4 flex items-center gap-3 flex-wrap'>
        <div className='flex-1 min-w-60 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white'>
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type='text'
            placeholder={
              activeTab === 'writeoffs'
                ? 'Search by Write-Off ID, Audit ID, product, or reason...'
                : 'Search by Audit ID, requester, assignee, or audit type...'
            }
            className='w-full outline-none bg-transparent text-sm'
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <CustomDropdown
          value={statusFilter}
          onChange={(val) => {
            setStatusFilter(val);
            setCurrentPage(1);
          }}
          options={
            activeTab === 'writeoffs'
              ? ['All Status', 'Approved', 'Pending']
              : ['All Status', 'Completed', 'In Progress', 'Pending', 'Partial']
          }
          className="min-w-40"
        />
      </div>

      {/* Table Listing */}
      <div className='w-full overflow-x-auto'>
        {activeTab === 'writeoffs' ? (
          <DataTable
            title="Merged Stock Write-Off & Damage Logs"
            data={paginatedData}
            columns={writeOffColumns}
            showPagination={true}
            currentPage={currentPage}
            totalPages={totalPages}
            totalResults={filteredWriteOffData.length}
            onPageChange={setCurrentPage}
            rowsPerPage={itemsPerPage}
            maxHeight="600px"
            hideScrollBar={false}
            emptyMessage="No stock write-offs or variances found"
            onRowClick={(row) => handleViewWriteOffDetails(row)}
          />
        ) : (
          <DataTable
            data={paginatedData}
            columns={auditColumns}
            showPagination={true}
            currentPage={currentPage}
            totalPages={totalPages}
            totalResults={filteredAuditData.length}
            onPageChange={setCurrentPage}
            rowsPerPage={itemsPerPage}
            maxHeight="600px"
            hideScrollBar={false}
            emptyMessage="No stock audits found"
            onRowClick={(row) => handleViewAuditDetails(row)}
          />
        )}
      </div>

      {/* 1. Stock Audit Details Modal (Matching Image 1, NO Central Hub name, Custom Reason Dropdown with Other, Editable Physical & Reason, NO Go to Execution Sheet) */}
      {selectedAudit && (() => {
        const isAuditCompleted = Boolean(
          selectedAudit.status?.toLowerCase() === 'completed' || selectedAudit.isLocked
        );
        return (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-3xl max-w-4xl w-full p-6 shadow-2xl overflow-visible animate-in fade-in zoom-in-95 duration-150">
              {/* Modal Header */}
              <div className="flex justify-between items-start border-b border-gray-100 pb-4 mb-4">
                <div>
                  <h2 className="text-xl font-bold font-inter text-gray-900">
                    Stock Audit Details
                  </h2>
                  <p className="text-xs font-inter font-normal text-[#7E6F67] mt-1">
                    Audit ID: <span className="font-bold text-blue-600">{selectedAudit.countId}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAudit(null)}
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Audit Metadata Summary Grid (Central Hub explicitly omitted) */}
              <div className="bg-[#F9FAFB] rounded-2xl p-4 border border-gray-100 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-[11px] font-semibold text-[#7E6F67] uppercase tracking-wider block">REQUESTED BY</span>
                  <p className="font-bold text-xs text-gray-900 mt-1">
                    {typeof selectedAudit.requestedBy === 'object'
                      ? `${selectedAudit.requestedBy.name} (${selectedAudit.requestedBy.role})`
                      : selectedAudit.requestedBy}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-[#7E6F67] uppercase tracking-wider block">COUNTED BY</span>
                  <p className="font-bold text-xs text-gray-900 mt-1">
                    {typeof selectedAudit.countedBy === 'object'
                      ? `${selectedAudit.countedBy.name} (${selectedAudit.countedBy.role})`
                      : selectedAudit.countedBy}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-[#7E6F67] uppercase tracking-wider block">AUDIT TYPE</span>
                  <p className="font-bold text-xs text-gray-900 mt-1" title={selectedAudit.auditType}>
                    {formatAuditType(selectedAudit.auditType)}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-[#7E6F67] uppercase tracking-wider block">SCHEDULE PATTERN</span>
                  <p className="font-bold text-xs text-gray-900 mt-1">{selectedAudit.schedulePattern}</p>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-[#7E6F67] uppercase tracking-wider block">SCHEDULED DATE</span>
                  <p className="font-bold text-xs text-gray-900 mt-1">{selectedAudit.scheduledDate}</p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-[#7E6F67] uppercase tracking-wider block">COMPLETION DATE</span>
                  <p className="font-bold text-xs text-gray-900 mt-1">{selectedAudit.completedDate || '-'}</p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-[#7E6F67] uppercase tracking-wider block">STATUS</span>
                  <p className="font-bold text-xs text-gray-900 mt-1">{selectedAudit.status}</p>
                </div>
              </div>

              {/* Item Variance & Damage Log Section */}
              <div className="mt-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm text-gray-900">Item Variance & Damage Log</h3>
                  <span className="text-xs text-gray-500 font-medium">{modalAuditItems.length} items logged</span>
                </div>

                <div className="border border-gray-200 rounded-xl overflow-visible min-h-[260px]">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F9FAFB] border-b border-gray-200 text-[#7E6F67] text-[11px] font-semibold uppercase tracking-wider">
                        <th className="py-2.5 px-4 font-semibold">Product & SKU</th>
                        <th className="py-2.5 px-4 font-semibold text-center">System</th>
                        <th className="py-2.5 px-4 font-semibold text-center">Physical</th>
                        <th className="py-2.5 px-4 font-semibold text-center">Variance</th>
                        <th className="py-2.5 px-4 font-semibold text-center">Reason</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-xs">
                      {modalAuditItems.map((item, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/60 transition-colors">
                          <td className="py-3 px-4">
                            <p className="font-bold text-xs text-gray-900 leading-tight">{item.product}</p>
                            <p className="text-[11px] text-[#7E6F67] mt-0.5">SKU: {item.sku}</p>
                          </td>
                          <td className="py-3 px-4 text-center font-bold text-gray-900">
                            {item.systemQty}
                          </td>
                          {/* Physical Quantity (Read-only if SuperAdmin or Completed) */}
                          <td className="py-3 px-4 text-center">
                            {isSuperAdmin || isAuditCompleted ? (
                              <span className="font-bold text-xs text-gray-900">
                                {item.physicalQty}
                              </span>
                            ) : (
                              <input
                                type="number"
                                min="0"
                                value={item.physicalQty}
                                onChange={(e) => handleModalPhysicalChange(idx, e.target.value)}
                                className="w-18 mx-auto text-center font-bold text-blue-600 bg-blue-50/60 border border-blue-300 rounded-lg py-1 px-1.5 text-xs focus:outline-none focus:border-blue-600 focus:bg-white transition shadow-2xs"
                              />
                            )}
                          </td>
                          {/* Auto-recalculated Variance */}
                          <td className="py-3 px-4 text-center font-bold">
                            <span className={item.variance === 0 ? 'text-gray-900' : item.variance < 0 ? 'text-red-600' : 'text-green-600'}>
                              {item.variance > 0 ? `+${item.variance}` : item.variance}
                            </span>
                          </td>
                          {/* Reasons (Supports multiple selected reasons with quantity input) */}
                          <td className="py-3 px-4 text-center relative min-w-[220px] max-w-[280px]">
                            <MultiReasonModalSelect
                              reasons={item.reasons || (item.reason ? item.reason.split(',').map(s => s.trim()).filter(Boolean) : ['Matched'])}
                              reasonCounts={item.reasonCounts}
                              onChange={(newReasons, newCounts, formattedReason) => {
                                setModalAuditItems(prev => {
                                  const updated = [...prev];
                                  const itm = { ...updated[idx] };
                                  itm.reasons = newReasons;
                                  itm.reasonCounts = newCounts || {};
                                  itm.reason = formattedReason || (
                                    newReasons.includes('Matched') && newReasons.length === 1
                                      ? 'Matched'
                                      : newReasons.map(r => newCounts?.[r] ? `${r} (${newCounts[r]} pcs)` : r).join(', ')
                                  );
                                  itm.reasonType = newReasons.includes('Matched') && newReasons.length === 1 ? 'green' : 'amber';
                                  updated[idx] = itm;
                                  return updated;
                                });
                              }}
                              options={modalReasonOptions}
                              disabled={isSuperAdmin || isAuditCompleted}
                              direction={idx < 2 ? 'down' : 'up'}
                              variance={item.variance}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedAudit(null)}
                  className="px-5 py-2 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs font-medium rounded-xl transition cursor-pointer shadow-xs"
                >
                  Close
                </button>
                {!isSuperAdmin && !isAuditCompleted && (
                  <button
                    type="button"
                    onClick={handleSaveModalAudit}
                    className="px-6 py-2 bg-[#00A63E] hover:bg-green-700 text-white text-xs font-semibold rounded-xl transition cursor-pointer shadow-xs"
                  >
                    Save Changes
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* 2. Write-Off Record Details Modal */}
      {selectedWriteOff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
            <div className="sticky -top-6 -mx-6 px-6 pt-6 pb-3 bg-white z-50 border-b border-gray-100 flex justify-between items-center mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Write-Off Record Details</h3>
                <p className="text-xs text-gray-500">
                  ID: {selectedWriteOff.writeOffId || selectedWriteOff.id} • Linked Audit: {selectedWriteOff.auditId || selectedWriteOff.countId}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedWriteOff(null)}
                className="text-gray-400 hover:text-gray-600 font-bold text-xl cursor-pointer p-1 bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Product:</span>
                <span className="font-bold text-gray-900">{selectedWriteOff.product} ({selectedWriteOff.sku})</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Store:</span>
                <span className="font-semibold text-gray-900">{selectedWriteOff.store || 'Adinsi Store HSR Layout'}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Qty Lost / Damaged:</span>
                <span className="font-bold text-red-600">{selectedWriteOff.qtyLost || (selectedWriteOff.qty ? selectedWriteOff.qty + ' pcs' : '')}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Total Value Lost:</span>
                <span className="font-bold text-gray-900">{selectedWriteOff.totalValue || (selectedWriteOff.valueLost ? '₹' + selectedWriteOff.valueLost : '')}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Reason:</span>
                <span className="font-semibold text-gray-800">{selectedWriteOff.reason}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-gray-500">Approved By:</span>
                <span className="font-semibold text-gray-900">{selectedWriteOff.approvedBy || 'Super Admin'}</span>
              </div>

              {selectedWriteOff.status === 'Approved' && (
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
              {selectedWriteOff.status === 'Approved' && (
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

export default CycleCount;

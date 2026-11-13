import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { CheckCircleIcon, AlertIcon, ClockIcon, PlusIcon, CubeIcon, FileIcon } from '../../../assets/SvgIcons/SvgIcons';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { toast } from 'sonner';
import { AlertTriangle, Check, FileText, ArrowRight, DollarSign, Edit3, X, ChevronDown, Plus } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';


const MultiReasonDropdown = ({
  selectedReasons = [],
  reasonCounts = {},
  onChange,
  options = [],
  disabled = false,
  direction = 'up',
  variance = 0
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [customText, setCustomText] = useState('');
  const [customQty, setCustomQty] = useState('1');
  const [inputDrafts, setInputDrafts] = useState({});
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setShowOtherInput(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Parse raw selectedReasons (strings or objects) into a clean list of reason names and counts
  const { activeNonNone, countsMap } = useMemo(() => {
    const rawList = Array.isArray(selectedReasons)
      ? selectedReasons
      : (selectedReasons ? String(selectedReasons).split(',').map(s => s.trim()).filter(Boolean) : ['None']);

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
          if (!counts[str] && str !== 'None') {
            const absVar = Math.abs(Number(variance) || 0);
            counts[str] = (rawList.length === 1 && absVar > 0) ? absVar : 1;
          }
        }
      }
    });

    const filtered = list.filter(r => r && r !== 'None');
    return {
      activeNonNone: filtered,
      countsMap: counts
    };
  }, [selectedReasons, reasonCounts, variance]);

  const emitChange = (newList, newCounts) => {
    if (!onChange) return;
    const cleanedCounts = {};
    newList.forEach(r => {
      if (r !== 'None') {
        cleanedCounts[r] = Number(newCounts[r]) > 0 ? Number(newCounts[r]) : 1;
      }
    });
    const formattedString = newList.includes('None') && newList.length === 1
      ? 'None'
      : newList.map(r => r === 'None' ? 'None' : `${r} (${cleanedCounts[r] || 1} pcs)`).join(', ');

    onChange(newList, cleanedCounts, formattedString);
  };

  const handleToggleReason = (reason) => {
    if (disabled) return;
    if (reason === 'Other') {
      setShowOtherInput(prev => !prev);
      return;
    }
    if (reason === 'None') {
      emitChange(['None'], {});
      return;
    }

    const filtered = activeNonNone;
    const newCounts = { ...countsMap };

    if (filtered.includes(reason)) {
      const next = filtered.filter(r => r !== reason);
      delete newCounts[reason];
      setInputDrafts(prev => {
        const copy = { ...prev };
        delete copy[reason];
        return copy;
      });
      if (next.length === 0) {
        emitChange(['None'], {});
      } else {
        emitChange(next, newCounts);
      }
    } else {
      const absVar = Math.abs(Number(variance) || 0);
      const defaultQty = (filtered.length === 0 && absVar > 0) ? absVar : 1;
      newCounts[reason] = defaultQty;
      setInputDrafts(prev => ({ ...prev, [reason]: String(defaultQty) }));
      emitChange([...filtered, reason], newCounts);
    }
  };

  const handleStepCount = (reason, delta) => {
    if (disabled) return;
    const current = Number(countsMap[reason]) || 1;
    const nextVal = Math.max(1, current + delta);
    setInputDrafts(prev => ({ ...prev, [reason]: String(nextVal) }));
    const newCounts = {
      ...countsMap,
      [reason]: nextVal
    };
    emitChange(activeNonNone, newCounts);
  };

  const handleCountInputChange = (reason, val) => {
    if (disabled) return;
    setInputDrafts(prev => ({ ...prev, [reason]: val }));
    if (val === '') return;
    const parsed = parseInt(val, 10);
    if (!isNaN(parsed) && parsed > 0) {
      const newCounts = {
        ...countsMap,
        [reason]: parsed
      };
      emitChange(activeNonNone, newCounts);
    }
  };

  const handleCountInputBlur = (reason) => {
    const raw = inputDrafts[reason];
    const parsed = parseInt(raw, 10);
    const valid = isNaN(parsed) || parsed < 1 ? 1 : parsed;
    setInputDrafts(prev => ({ ...prev, [reason]: String(valid) }));
    const newCounts = {
      ...countsMap,
      [reason]: valid
    };
    emitChange(activeNonNone, newCounts);
  };

  const handleRemove = (reason) => {
    if (disabled) return;
    const next = activeNonNone.filter(r => r !== reason);
    const newCounts = { ...countsMap };
    delete newCounts[reason];
    setInputDrafts(prev => {
      const copy = { ...prev };
      delete copy[reason];
      return copy;
    });
    if (next.length === 0) {
      emitChange(['None'], {});
    } else {
      emitChange(next, newCounts);
    }
  };

  const handleAddCustom = () => {
    const trimmed = customText.trim();
    if (trimmed) {
      const parsedQty = parseInt(customQty, 10);
      const qty = !isNaN(parsedQty) && parsedQty > 0 ? parsedQty : 1;
      const filtered = activeNonNone;
      const nextList = filtered.includes(trimmed) ? filtered : [...filtered, trimmed];
      const newCounts = { ...countsMap, [trimmed]: qty };
      setInputDrafts(prev => ({ ...prev, [trimmed]: String(qty) }));
      emitChange(nextList, newCounts);
    }
    setCustomText('');
    setCustomQty('1');
    setShowOtherInput(false);
  };

  const isNoneOnly = activeNonNone.length === 0;

  return (
    <div className="relative w-full min-w-[200px] max-w-[290px] text-left" ref={containerRef}>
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
          {isNoneOnly ? (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-200">
              None
            </span>
          ) : (
            activeNonNone.map((r, i) => {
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

      {/* Dropdown Menu - with checkboxes and stepper/inputs for counts */}
      {isOpen && !disabled && (
        <div
          className={`absolute z-[9999] right-0 ${
            direction === 'up' ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          } w-full min-w-[270px] max-w-[320px] bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden py-1 max-h-64 overflow-y-auto animate-in fade-in duration-150`}
        >
          {[
            ...options.filter(o => o !== 'Other'),
            ...activeNonNone.filter(r => !options.includes(r))
          ].map((opt, idx) => {
            const isSelected = opt === 'None'
              ? isNoneOnly
              : activeNonNone.includes(opt);
            const currentCount = countsMap[opt] !== undefined
              ? countsMap[opt]
              : (opt === 'None' ? 0 : 1);
            const draftVal = inputDrafts[opt] !== undefined ? inputDrafts[opt] : String(currentCount);

            return (
              <div
                key={`${opt}-${idx}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleReason(opt);
                }}
                className={`px-3 py-2 text-xs cursor-pointer flex items-center justify-between gap-2 transition-colors select-none ${
                  isSelected
                    ? 'bg-green-50/70 text-gray-900 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    readOnly
                    className="w-4 h-4 rounded text-[#00A63E] border-gray-300 focus:ring-0 cursor-pointer accent-[#00A63E] shrink-0"
                  />
                  <span className="truncate text-xs font-medium">{opt}</span>
                </div>

                {/* Stepper + Input for selected non-None option */}
                {isSelected && opt !== 'None' && (
                  <div
                    className="flex items-center gap-1 shrink-0 bg-white border border-gray-300 rounded-md px-1 py-0.5 shadow-2xs"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => handleStepCount(opt, -1)}
                      className="w-4 h-4 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded font-bold text-xs leading-none"
                      title="Decrease"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={draftVal}
                      onChange={(e) => handleCountInputChange(opt, e.target.value)}
                      onBlur={() => handleCountInputBlur(opt)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleCountInputBlur(opt);
                        }
                      }}
                      className="w-9 text-center font-bold text-[11px] text-gray-900 border-0 p-0 focus:outline-none focus:ring-0"
                    />
                    <button
                      type="button"
                      onClick={() => handleStepCount(opt, 1)}
                      className="w-4 h-4 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded font-bold text-xs leading-none"
                      title="Increase"
                    >
                      +
                    </button>
                    <span className="text-[10px] text-gray-500 font-semibold pr-0.5 select-none">pcs</span>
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
                    placeholder="Enter reason..."
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustom();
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
                        onClick={() => setCustomQty(prev => String(Math.max(1, (parseInt(prev, 10) || 1) - 1)))}
                        className="w-5 h-6 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs cursor-pointer select-none transition"
                        title="Decrease"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={customQty}
                        onChange={(e) => setCustomQty(e.target.value)}
                        onBlur={() => {
                          const parsed = parseInt(customQty, 10);
                          setCustomQty(isNaN(parsed) || parsed < 1 ? '1' : String(parsed));
                        }}
                        className="w-10 h-6 px-1 text-center text-xs font-bold text-gray-900 focus:outline-none bg-white [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        title="Specify quantity for custom reason"
                      />
                      <button
                        type="button"
                        onClick={() => setCustomQty(prev => String((parseInt(prev, 10) || 1) + 1))}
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
                    onClick={handleAddCustom}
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
const reasonOptions = [
    'None',
    'Damaged (Handling)',
    'Expired / Spoilage',
    'Leakage / Seal Broken',
    'Packaging Tear',
    'Missing / Shortage'
];

const CycleCountDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();

    let storedUserType = '';
    try {
        const u = JSON.parse(localStorage.getItem('user') || '{}');
        storedUserType = u?.user_type || u?.role || '';
    } catch (e) {}

    const rawRole = String(user?.user_type || user?.role || storedUserType || localStorage.getItem('role') || localStorage.getItem('userRole') || '').toUpperCase();
    const isSuperAdmin = (['SA', 'SUPER_ADMIN'].includes(rawRole)) && !rawRole.includes('STORE');
    const isStoreInventoryManager = rawRole === 'STORE_INVENTORY_MANAGER' || rawRole === 'SIM' || (rawRole.includes('INVENTORY') && !rawRole.includes('CENTRAL'));

    const initialCycleCount = useMemo(() => location.state?.cycleCount || {
        countId: 'AUD-2026-001',
        status: 'In Progress',
        scheduledDate: '24 Sep 2026',
        completedDate: '-',
        requestedBy: 'Rahul Verma',
        countedBy: 'Priya Sharma'
    }, [location.state?.cycleCount]);

    const [cycleCount, setCycleCount] = useState(initialCycleCount);
    const [isCompleteModalOpen, setIsCompleteModalOpen] = useState(false);
    
    // State to toggle editing recorded counts after submission
    const [isEditingCount, setIsEditingCount] = useState(false);
    const [originalItemsBeforeEdit, setOriginalItemsBeforeEdit] = useState(null);

    const [linkedWriteOff, setLinkedWriteOff] = useState(
        initialCycleCount.status === 'Completed' ? { id: `WO-${initialCycleCount.countId || '1001'}`, status: 'Approved', totalValue: 435 } : null
    );

    const [countItems, setCountItems] = useState([
        {
            id: 1,
            product: 'Tomatoes',
            systemQty: 52,
            actualQty: 50,
            damagedQty: 2,
            damageReason: 'Damaged (Handling) (2 pcs)',
            damageReasons: ['Damaged (Handling)'],
            damageReasonCounts: { 'Damaged (Handling)': 2 },
            status: 'Counted',
            unit: 'kg',
            unitPrice: 40
        },
        {
            id: 2,
            product: 'Onions',
            systemQty: 42,
            actualQty: 40,
            damagedQty: 1,
            damageReason: 'Expired / Spoilage (1 pcs)',
            damageReasons: ['Expired / Spoilage'],
            damageReasonCounts: { 'Expired / Spoilage': 1 },
            status: 'Counted',
            unit: 'kg',
            unitPrice: 35
        },
        {
            id: 3,
            product: 'Potatoes',
            systemQty: 90,
            actualQty: 90,
            damagedQty: 0,
            damageReason: 'None',
            damageReasons: ['None'],
            damageReasonCounts: {},
            status: 'Counted',
            unit: 'kg',
            unitPrice: 30
        },
        {
            id: 4,
            product: 'Fresh Whole Milk 1L',
            systemQty: 23,
            actualQty: 20,
            damagedQty: 3,
            damageReason: 'Leakage / Seal Broken (3 pcs)',
            damageReasons: ['Leakage / Seal Broken'],
            damageReasonCounts: { 'Leakage / Seal Broken': 3 },
            status: 'Counted',
            unit: '1l',
            unitPrice: 60
        },
        {
            id: 5,
            product: 'Bananas',
            systemQty: 28,
            actualQty: 28,
            damagedQty: 0,
            damageReason: 'None',
            damageReasons: ['None'],
            damageReasonCounts: {},
            status: 'Counted',
            unit: 'dozen',
            unitPrice: 50
        },
        {
            id: 6,
            product: 'Apples',
            systemQty: 34,
            actualQty: 34,
            damagedQty: 0,
            damageReason: 'None',
            damageReasons: ['None'],
            damageReasonCounts: {},
            status: 'Counted',
            unit: 'kg',
            unitPrice: 120
        },
        {
            id: 7,
            product: 'Organic White Bread',
            systemQty: 22,
            actualQty: 20,
            damagedQty: 2,
            damageReason: 'Expired / Spoilage (2 pcs)',
            damageReasons: ['Expired / Spoilage'],
            damageReasonCounts: { 'Expired / Spoilage': 2 },
            status: 'Counted',
            unit: '1 Pcs',
            unitPrice: 40
        },
        {
            id: 8,
            product: 'Basmati Rice',
            systemQty: 5,
            actualQty: 5,
            damagedQty: 0,
            damageReason: 'None',
            damageReasons: ['None'],
            damageReasonCounts: {},
            status: 'Counted',
            unit: '(5kg) bags',
            unitPrice: 350
        }
    ]);

    const handleActualQtyChange = useCallback((id, newQty) => {
        const val = parseInt(newQty) || 0;
        setCountItems(prev => prev.map(item => item.id === id ? { ...item, actualQty: val, status: 'Counted' } : item));
    }, []);

    const handleDamagedQtyChange = useCallback((id, newQty) => {
        const val = parseInt(newQty) || 0;
        setCountItems(prev => prev.map(item => {
            if (item.id !== id) return item;
            const updated = { ...item, damagedQty: val };
            if (val > 0 && (!item.damageReason || item.damageReason === 'None')) {
                updated.damageReason = `Damaged (Handling) (${val} pcs)`;
                updated.damageReasons = ['Damaged (Handling)'];
                updated.damageReasonCounts = { 'Damaged (Handling)': val };
            } else if (val === 0 && (item.actualQty - item.systemQty) === 0) {
                updated.damageReason = 'None';
                updated.damageReasons = ['None'];
                updated.damageReasonCounts = {};
            }
            return updated;
        }));
    }, []);

    const handleReasonChange = useCallback((id, newReasons, newCounts, formattedReason) => {
        setCountItems(prev => prev.map(item => {
            if (item.id !== id) return item;
            const reasonsArr = Array.isArray(newReasons) ? newReasons : [newReasons];
            const finalFormatted = formattedReason || (
                reasonsArr.includes('None') && reasonsArr.length === 1
                    ? 'None'
                    : reasonsArr.map(r => newCounts?.[r] ? `${r} (${newCounts[r]} pcs)` : r).join(', ')
            );
            return {
                ...item,
                damageReason: finalFormatted,
                damageReasons: reasonsArr,
                damageReasonCounts: newCounts || {}
            };
        }));
    }, []);

    // Calculate Summary Statistics using useMemo
    const stats = useMemo(() => {
        const totalItemsCount = countItems.length;
        const countedItemsCount = countItems.filter(i => i.status === 'Counted').length;
        const itemsWithVariance = countItems.filter(i => (i.actualQty - i.systemQty) !== 0 || i.damagedQty > 0);
        
        const netVariance = countItems.reduce((acc, curr) => acc + (curr.actualQty - curr.systemQty), 0);
        const totalDamagedQty = countItems.reduce((acc, curr) => acc + curr.damagedQty, 0);
        const estimatedWriteOffValue = countItems.reduce((acc, curr) => {
            const shortage = Math.max(0, curr.systemQty - curr.actualQty);
            const writeOffQty = Math.max(curr.damagedQty, shortage);
            return acc + (writeOffQty * curr.unitPrice);
        }, 0);

        const itemsForWriteOff = countItems.filter(i => i.damagedQty > 0 || (i.systemQty - i.actualQty) > 0);

        return {
            totalItemsCount,
            countedItemsCount,
            itemsWithVariance,
            netVariance,
            totalDamagedQty,
            estimatedWriteOffValue,
            itemsForWriteOff
        };
    }, [countItems]);

    const isAuditLocked = Boolean(cycleCount.status === 'Completed' || cycleCount.isLocked);

    const handleCompleteAndWriteOff = useCallback(() => {
        const todayStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        setCycleCount(prev => ({ ...prev, status: 'Completed', isLocked: true, completedDate: todayStr }));
        const generatedWO = {
            id: `WO-${cycleCount.countId}`,
            date: todayStr,
            status: 'Approved',
            totalValue: stats.estimatedWriteOffValue,
            itemsCount: stats.itemsForWriteOff.length,
            totalQty: stats.itemsForWriteOff.reduce((acc, i) => acc + Math.max(i.damagedQty, Math.max(0, i.systemQty - i.actualQty)), 0)
        };
        setLinkedWriteOff(generatedWO);
        setIsCompleteModalOpen(false);
        setIsEditingCount(false);
        toast.success(`Stock audit completed! Stock Write-Off ${generatedWO.id} generated.`);
    }, [cycleCount.countId, stats.estimatedWriteOffValue, stats.itemsForWriteOff]);

    const getStatusColor = useCallback((status) => {
        switch (status?.toLowerCase()) {
            case 'in progress':
                return 'text-[#CA3500] bg-[#FFEDD4] border border-amber-300';
            case 'completed':
                return 'text-[#008236] bg-[#DCFCE7] border border-green-300';
            case 'pending':
                return 'text-blue-700 bg-blue-50 border border-blue-200';
            case 'partial':
                return 'text-purple-700 bg-purple-50 border border-purple-200';
            default:
                return 'text-gray-700 bg-gray-100 border border-gray-200';
        }
    }, []);

    const summaryCards = useMemo(() => [
        {
            title: 'Total Items',
            value: stats.totalItemsCount,
            icon: <CheckCircleIcon width={24} height={24} stroke={'#008236'} />,
            color: 'text-[#008236]'
        },
        {
            title: 'Counted Status',
            value: `${stats.countedItemsCount} / ${stats.totalItemsCount}`,
            subValue: `${Math.round((stats.countedItemsCount / stats.totalItemsCount) * 100)}% completed`,
            icon: <CheckCircleIcon width={24} height={24} stroke={'#00A63E'} />,
            color: 'text-[#00A63E]'
        },
        {
            title: 'Variance & Damaged',
            value: `${stats.itemsWithVariance.length} Items`,
            subValue: `Net Var: ${stats.netVariance > 0 ? `+${stats.netVariance}` : stats.netVariance}`,
            icon: <AlertIcon width={24} height={24} stroke={'#F54900'} />,
            color: 'text-[#F54900]'
        },
        {
            title: 'Auto Write-Off Value',
            value: `₹${stats.estimatedWriteOffValue.toLocaleString()}`,
            subValue: `${stats.totalDamagedQty} units damaged/shortage`,
            icon: <AlertIcon width={24} height={24} stroke={'#E7000B'} />,
            color: 'text-[#E7000B]'
        }
    ], [stats]);

    const columns = useMemo(() => [
        {
            id: 'product',
            header: 'PRODUCT',
            accessor: 'product',
            headerClassName: 'text-left pl-4',
            cellClassName: 'text-sm font-medium text-gray-900 pl-4',
            minWidth: '180px',
            render: (row) => (
                <div>
                    <span className="font-medium text-gray-900">{row.product}</span>
                    <p className='text-[#6A7282] text-xs font-normal'>Unit: {row.unit} | ₹{row.unitPrice}/unit</p>
                </div>
            )
        },
        {
            id: 'systemQty',
            header: 'SYSTEM QTY',
            accessor: 'systemQty',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-sm text-center font-medium',
            minWidth: '110px',
            render: (row) => (
                <span className="px-2.5 py-1 bg-gray-100 rounded-md text-gray-800 font-semibold">{row.systemQty}</span>
            )
        },
        {
            id: 'actualQty',
            header: 'ACTUAL COUNT',
            accessor: 'actualQty',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-sm text-center',
            minWidth: '130px',
            render: (row) => {
                const isEditable = !isAuditLocked && (cycleCount.status !== 'Completed' || isEditingCount);
                return !isEditable ? (
                    <span className="font-semibold text-gray-900">{row.actualQty}</span>
                ) : (
                    <input
                        type="number"
                        min="0"
                        value={row.actualQty}
                        onChange={(e) => handleActualQtyChange(row.id, e.target.value)}
                        className={`w-20 border rounded-lg px-2 py-1 text-center font-medium text-sm focus:outline-none bg-white ${
                            isEditingCount ? 'border-blue-400 focus:border-blue-600 bg-blue-50/30' : 'border-gray-300 focus:border-blue-500'
                        }`}
                    />
                );
            }
        },
        {
            id: 'variance',
            header: 'VARIANCE',
            accessor: 'variance',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-sm text-center font-medium',
            minWidth: '110px',
            render: (row) => {
                const diff = row.actualQty - row.systemQty;
                if (diff === 0) return <span className="text-green-600 font-medium">0</span>;
                return (
                    <span className={`font-semibold px-2 py-0.5 rounded-full text-xs ${diff > 0 ? 'text-green-700 bg-green-50 border border-green-200' : 'text-red-700 bg-red-50 border border-red-200'}`}>
                        {diff > 0 ? `+${diff}` : diff}
                    </span>
                );
            }
        },
        {
            id: 'damagedQty',
            header: 'DAMAGED QTY',
            accessor: 'damagedQty',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-sm text-center',
            minWidth: '130px',
            render: (row) => {
                const isEditable = !isAuditLocked && (cycleCount.status !== 'Completed' || isEditingCount);
                return !isEditable ? (
                    <span className={`font-medium ${row.damagedQty > 0 ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>{row.damagedQty}</span>
                ) : (
                    <input
                        type="number"
                        min="0"
                        value={row.damagedQty}
                        onChange={(e) => handleDamagedQtyChange(row.id, e.target.value)}
                        className="w-20 border border-red-200 rounded-lg px-2 py-1 text-center font-medium text-sm focus:outline-none focus:border-red-500 bg-red-50/50"
                    />
                );
            }
        },
        {
            id: 'damageReason',
            header: 'WRITE-OFF REASONS',
            accessor: 'damageReason',
            headerClassName: 'text-left pl-2',
            cellClassName: 'text-sm pl-2',
            minWidth: '220px',
            render: (row) => {
                const isEditable = !isAuditLocked && (cycleCount.status !== 'Completed' || isEditingCount);
                const currentReasons = Array.isArray(row.damageReasons)
                    ? row.damageReasons
                    : (row.damageReason ? row.damageReason.split(',').map(s => s.trim()).filter(Boolean) : ['None']);

                return (
                    <MultiReasonDropdown
                        selectedReasons={currentReasons}
                        reasonCounts={row.damageReasonCounts}
                        onChange={(reasons, counts, formattedReason) => handleReasonChange(row.id, reasons, counts, formattedReason)}
                        options={reasonOptions}
                        disabled={!isEditable}
                        variance={row.damagedQty || Math.abs((row.actualQty || 0) - (row.systemQty || 0))}
                    />
                );
            }
        },
        {
            id: 'status',
            header: 'STATUS',
            accessor: 'status',
            headerClassName: 'text-center flex justify-center',
            cellClassName: 'text-center',
            minWidth: '100px',
            render: (row) => (
                <span className="px-3 py-1 rounded-full text-xs font-medium text-[#008236] bg-[#DCFCE7] border border-green-200">
                    {row.status}
                </span>
            )
        }
    ], [cycleCount.status, isEditingCount, handleActualQtyChange, handleDamagedQtyChange, handleReasonChange]);

    return (
        <div className='w-full h-full px-5 py-4 overflow-y-auto hide-scrollbar bg-gray-50 pb-20'>
            {/* Header with Back Button */}
            <div className='flex items-center justify-between mb-4 flex-wrap gap-3'>
                <div className='flex items-center gap-4'>
                    <BackButton fallbackPath='/dashboard/cycle-count' />
                    <div>
                        <div className='flex items-center gap-3'>
                            <Title
                                title={`${cycleCount.countId} Details`}
                                titleClassName={'font-bold text-2xl text-dark'}
                            />
                            <span className={`px-3.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(cycleCount.status)}`}>
                                {cycleCount.status}
                            </span>
                        </div>
                        <p className="text-xs font-inter font-normal text-[#7E6F67] mt-1">
                            Scheduled Date: <span className="font-medium text-dark">{cycleCount.scheduledDate || '-'}</span> | Completion Date: <span className="font-medium text-dark">{cycleCount.completedDate || '-'}</span> | Assigned To: <span className="font-medium text-dark">{typeof cycleCount.countedBy === 'object' ? `${cycleCount.countedBy.name} (${cycleCount.countedBy.role})` : (cycleCount.countedBy || cycleCount.scheduledBy)}</span>
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                    {linkedWriteOff && (
                        <button
                            type="button"
                            onClick={() => navigate('/dashboard/cycle-count')}
                            className="flex items-center gap-2 bg-purple-50 text-purple-700 border border-purple-200 px-3.5 py-2 rounded-xl text-xs font-medium hover:bg-purple-100 transition-colors cursor-pointer shadow-xs"
                        >
                            <FileIcon width={16} height={16} stroke="#7E22CE" />
                            <span>Linked Write-Off: <strong>{linkedWriteOff.id}</strong> ({linkedWriteOff.status})</span>
                        </button>
                    )}

                    {/* Submit count button if not yet completed */}
                    {cycleCount.status !== 'Completed' && (
                        <button
                            type="button"
                            onClick={() => setIsCompleteModalOpen(true)}
                            className="flex items-center gap-2 bg-[#00A63E] text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-green-700 transition-colors shadow-sm cursor-pointer"
                        >
                            <Check className="w-4 h-4" />
                            Complete Count & Auto Write-Off
                        </button>
                    )}

                    {/* Once a stock edit is completed and saved, status is locked */}
                    {isAuditLocked && (
                        <span className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-green-50 text-[#008236] border border-green-200">
                            Completed & Locked
                        </span>
                    )}

                    {!isSuperAdmin && !isAuditLocked && cycleCount.status !== 'Completed' && (
                        isEditingCount ? (
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (originalItemsBeforeEdit) {
                                            setCountItems(originalItemsBeforeEdit);
                                        }
                                        setIsEditingCount(false);
                                        toast.info('Count edits discarded.');
                                    }}
                                    className="flex items-center gap-1.5 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer shadow-xs"
                                >
                                    <X className="w-4 h-4" />
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsEditingCount(false);
                                        setCycleCount(prev => ({ ...prev, status: 'Completed', isLocked: true }));
                                        if (linkedWriteOff) {
                                            setLinkedWriteOff(prev => ({
                                                ...prev,
                                                totalValue: stats.estimatedWriteOffValue,
                                                itemsCount: stats.itemsForWriteOff.length,
                                                totalQty: stats.itemsForWriteOff.reduce((acc, i) => acc + Math.max(i.damagedQty, Math.max(0, i.systemQty - i.actualQty)), 0)
                                            }));
                                        }
                                        toast.success('Recorded stock counts saved and locked successfully! Variances recalculated.');
                                    }}
                                    className="flex items-center gap-1.5 bg-[#00A63E] text-white hover:bg-green-700 px-4 py-2 rounded-xl text-xs font-medium transition-colors shadow-xs cursor-pointer"
                                >
                                    <Check className="w-4 h-4" />
                                    Save Count Changes
                                </button>
                            </div>
                        ) : null
                    )}
                </div>
            </div>

            {/* Active editing mode notification banner */}
            {isEditingCount && (
                <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between text-xs text-amber-900 shadow-xs">
                    <div className="flex items-center gap-2">
                        <span className="font-bold">✏️ Editing Recorded Count:</span>
                        <span>You can adjust actual counts and damaged quantities below. Click <strong>"Save Count Changes"</strong> when done to update variances.</span>
                    </div>
                </div>
            )}

            {/* Summary Cards */}
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-6'>
                {summaryCards.map((card, index) => (
                    <div
                        key={index}
                        className='bg-white border border-gray-200 rounded-xl p-4 flex items-start justify-between shadow-xs'
                    >
                        <div>
                            <p className='text-xs text-gray-500 font-medium mb-1'>{card.title}</p>
                            <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
                            {card.subValue && (
                                <p className='text-xs text-gray-500 mt-1'>{card.subValue}</p>
                            )}
                        </div>
                        <div className='p-2 bg-gray-50 rounded-lg'>
                            {card.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Count Items Section */}
            <div className='bg-white border border-gray-200 rounded-xl p-4 shadow-xs'>
                <div className='flex items-center justify-between mb-4 flex-wrap gap-2'>
                    <div className='flex items-center gap-3'>
                        <CubeIcon width={20} height={20} stroke={'#000'} />
                        <h2 className='text-base font-inter font-bold text-dark'>Item Variance & Damage Log ({countItems.length})</h2>
                    </div>
                    <span className="text-xs text-gray-500 italic">
                        {isEditingCount
                            ? '* Update physical counts or damage reasons directly in the table.'
                            : '* Physical count vs system inventory. Variances reflect immediately.'}
                    </span>
                </div>
                <DataTable
                    data={countItems}
                    columns={columns}
                    showPagination={false}
                    isLoading={false}
                    emptyMessage="No items found"
                    maxHeight="450px"
                    hideScrollBar={false}
                />
            </div>

            {/* Complete Count & Write Off Confirmation Modal */}
            {isCompleteModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-gray-100">
                        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-green-50 rounded-xl">
                                    <AlertTriangle className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">Complete Stock Audit</h3>
                                    <p className="text-xs text-gray-500">Audit ID: {cycleCount.countId}</p>
                                </div>
                            </div>
                            <button onClick={() => setIsCompleteModalOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer">✕</button>
                        </div>

                        <div className="py-4 space-y-4">
                            <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Total Items Audited:</span>
                                    <span className="font-semibold text-gray-900">{stats.totalItemsCount}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Net Variance Quantity:</span>
                                    <span className={`font-semibold ${stats.netVariance < 0 ? 'text-red-600' : 'text-green-600'}`}>
                                        {stats.netVariance > 0 ? `+${stats.netVariance}` : stats.netVariance}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Total Damaged / Shortage Qty:</span>
                                    <span className="font-semibold text-red-600">{stats.totalDamagedQty} units</span>
                                </div>
                                <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                                    <span className="font-semibold text-gray-800">Auto Write-Off Value:</span>
                                    <span className="font-bold text-red-600 text-base">₹{stats.estimatedWriteOffValue.toLocaleString()}</span>
                                </div>
                            </div>

                            {stats.itemsForWriteOff.length > 0 && (
                                <div>
                                    <p className="text-xs font-semibold text-gray-700 mb-2">Items to be Written Off ({stats.itemsForWriteOff.length}):</p>
                                    <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
                                        {stats.itemsForWriteOff.map((item, idx) => (
                                            <div key={idx} className="flex justify-between items-center text-xs bg-red-50/60 border border-red-100 rounded-lg p-2">
                                                <div>
                                                    <p className="font-medium text-gray-900">{item.product}</p>
                                                    <p className="text-[11px] text-gray-500">Reason: {item.damageReason}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-semibold text-red-700">{item.damagedQty || Math.abs(item.actualQty - item.systemQty)} {item.unit}</p>
                                                    <p className="text-[11px] text-gray-500">₹{((item.damagedQty || Math.abs(item.actualQty - item.systemQty)) * item.unitPrice).toLocaleString()}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800">
                                ℹ️ Upon completion, a <strong>Stock Write-Off (WO-{cycleCount.countId})</strong> record will be automatically generated and linked to this audit.
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setIsCompleteModalOpen(false)}
                                className="px-4 py-2 text-xs font-medium text-gray-700 border border-gray-300 rounded-xl hover:bg-gray-50 cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleCompleteAndWriteOff}
                                className="px-4 py-2 text-xs font-medium text-white bg-[#00A63E] rounded-xl hover:bg-green-700 cursor-pointer"
                            >
                                Complete Count & Create Write-Off
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CycleCountDetails;

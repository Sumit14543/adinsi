import React, { useState, useMemo, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { PlusIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Eye, Clock, CheckCircle2, AlertCircle, Package, Plus, Layers, Building2, Check, ArrowRight, Save } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../../hooks/useAuth';
import {
  getStoredRawMaterialProducts,
  saveStoredRawMaterialProducts,
  addPacketSizeToProduct,
  getStoredPackingAllocations,
  saveStoredPackingAllocations,
  updatePackingProgress
} from './looseProductData';

const LooseProducts = () => {
  const { user } = useAuth();
  const normalizedRole = String(user?.user_type || user?.role || user?.role_name || '').toUpperCase();
  const isCentralHubRole = [
    'OPERATIONS_MANAGER',
    'CENTRAL_HUB_ADMIN',
    'CHA',
    'CENTRAL_HUB_MANAGER',
    'INVENTORY_MANAGER',
    'IM',
    'HUB_INVENTORY_MANAGER',
    'CENTRAL_HUB_INVENTORY_MANAGER'
  ].includes(normalizedRole);

  // Allow Super Admin to view both Super Admin and Central Hub perspective
  const [portalMode, setPortalMode] = useState(isCentralHubRole ? 'central_hub' : 'super_admin');

  // Super Admin active tab: 'packet_config' | 'allocation' | 'status'
  const [superAdminTab, setSuperAdminTab] = useState('packet_config');

  // Master State
  const [products, setProducts] = useState(() => getStoredRawMaterialProducts());
  const [allocations, setAllocations] = useState(() => getStoredPackingAllocations());

  // Listen to cross-tab storage changes
  useEffect(() => {
    const handleSync = () => {
      setProducts(getStoredRawMaterialProducts());
      setAllocations(getStoredPackingAllocations());
    };
    window.addEventListener('storage', handleSync);
    window.addEventListener('focus', handleSync);
    return () => {
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('focus', handleSync);
    };
  }, []);

  // =========================================================================
  // SECTION 2: PACKET CONFIG (SUPER ADMIN)
  // =========================================================================
  const [selectedProductForConfig, setSelectedProductForConfig] = useState(null);
  const [isPacketConfigModalOpen, setIsPacketConfigModalOpen] = useState(false);
  const [newSizeValue, setNewSizeValue] = useState('');
  const [newSizeUnit, setNewSizeUnit] = useState('kg');

  const handleOpenPacketConfigModal = (prod) => {
    setSelectedProductForConfig(prod);
    setNewSizeValue('');
    setNewSizeUnit(prod.base_unit || 'kg');
    setIsPacketConfigModalOpen(true);
  };

  const handleAddPacketSize = () => {
    if (!newSizeValue || Number(newSizeValue) <= 0) {
      toast.error('Please enter a valid packet size greater than 0');
      return;
    }
    const val = Number(newSizeValue);
    const existing = selectedProductForConfig.packet_sizes || [];
    const isDuplicate = existing.some(s => s.size === val && s.unit.toLowerCase() === newSizeUnit.toLowerCase());
    if (isDuplicate) {
      toast.error(`Packet size ${val} ${newSizeUnit} already exists for this product`);
      return;
    }

    const updatedList = addPacketSizeToProduct(selectedProductForConfig.id, {
      size: val,
      unit: newSizeUnit,
      label: `${val} ${newSizeUnit}`
    });

    setProducts(updatedList);
    const updatedCurrent = updatedList.find(p => p.id === selectedProductForConfig.id);
    setSelectedProductForConfig(updatedCurrent);
    setNewSizeValue('');
    toast.success(`Packet size ${val} ${newSizeUnit} added successfully`);
  };

  const packetConfigColumns = useMemo(() => [
    {
      id: 'product_name',
      header: 'PRODUCT NAME',
      accessor: 'name',
      minWidth: '240px',
      render: (row) => (
        <div className="flex items-center gap-3 py-1">
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 font-semibold flex items-center justify-center shrink-0 border border-amber-200">
            <Package className="w-5 h-5 text-amber-600" />
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-sm text-dark">{row.name}</span>
            <span className="text-xs text-gray-500">Configured: {(row.packet_sizes || []).length} sizes</span>
          </div>
        </div>
      )
    },
    {
      id: 'supplier',
      header: 'SUPPLIER',
      accessor: 'supplier',
      minWidth: '200px',
      render: (row) => (
        <span className="text-sm font-medium text-gray-700">{row.supplier}</span>
      )
    },
    {
      id: 'base_unit',
      header: 'BASE UNIT',
      accessor: 'base_unit',
      minWidth: '120px',
      render: (row) => (
        <span className="inline-block px-2.5 py-1 rounded-lg bg-gray-100 text-gray-700 text-xs font-semibold uppercase">
          {row.base_unit}
        </span>
      )
    },
    {
      id: 'configured_sizes',
      header: 'CONFIGURED SIZES',
      accessor: 'packet_sizes',
      minWidth: '260px',
      render: (row) => (
        <div className="flex flex-wrap gap-1.5 py-1">
          {(row.packet_sizes || []).map((s, idx) => (
            <span key={idx} className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-medium">
              {s.label || `${s.size} ${s.unit}`}
            </span>
          ))}
        </div>
      )
    },
    {
      id: 'action',
      header: 'ACTION',
      accessor: 'action',
      minWidth: '140px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleOpenPacketConfigModal(row)}
          className="px-3.5 py-1.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-dark text-xs font-medium cursor-pointer transition inline-flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5 text-green-600" />
          Manage Sizes
        </button>
      )
    }
  ], []);

  // =========================================================================
  // SECTION 3: CENTRAL HUB PACKING ALLOCATION (SUPER ADMIN)
  // =========================================================================
  const [selectedAllocation, setSelectedAllocation] = useState(null);
  const [isAllocationModalOpen, setIsAllocationModalOpen] = useState(false);
  const [allocationInputs, setAllocationInputs] = useState({});

  // New allocation creation modal
  const [isCreateAllocationModalOpen, setIsCreateAllocationModalOpen] = useState(false);
  const [newAllocHub, setNewAllocHub] = useState('Bengaluru Central Hub');
  const [newAllocProductId, setNewAllocProductId] = useState(products[0]?.id || 1);
  const [newAllocReceivedQty, setNewAllocReceivedQty] = useState('');

  const centralHubOptions = ['Bengaluru Central Hub', 'Delhi NCR Central Hub', 'Mumbai Metro Central Hub'];

  const handleOpenAllocationModal = (alloc) => {
    setSelectedAllocation(alloc);
    const inputs = {};
    (alloc.allocations || []).forEach(a => {
      inputs[a.size_id] = a.required_count || 0;
    });
    setAllocationInputs(inputs);
    setIsAllocationModalOpen(true);
  };

  const currentProductForSelectedAlloc = useMemo(() => {
    if (!selectedAllocation) return null;
    return products.find(p => p.id === selectedAllocation.product_id) || null;
  }, [selectedAllocation, products]);

  // Live calculation of allocated quantity for modal
  const allocationCalc = useMemo(() => {
    if (!selectedAllocation) return { totalQty: 0, totalPackets: 0, isValid: true, diff: 0 };
    const sizes = selectedAllocation.allocations || [];
    let totalQty = 0;
    let totalPackets = 0;

    sizes.forEach(s => {
      const count = Number(allocationInputs[s.size_id]) || 0;
      totalPackets += count;
      totalQty += count * (s.size_value || 1);
    });

    const received = Number(selectedAllocation.received_qty) || 0;
    const diff = received - totalQty;
    const isValid = totalQty <= received && totalQty > 0;

    return { totalQty, totalPackets, isValid, diff, isOverAllocated: totalQty > received };
  }, [selectedAllocation, allocationInputs]);

  const handleSaveAllocationCounts = () => {
    if (allocationCalc.isOverAllocated) {
      toast.error(`Allocated quantity (${allocationCalc.totalQty} ${selectedAllocation.base_unit}) cannot exceed received quantity (${selectedAllocation.received_qty} ${selectedAllocation.base_unit})`);
      return;
    }
    if (allocationCalc.totalPackets === 0) {
      toast.error('Please specify at least one required packet count');
      return;
    }

    const updatedAllocList = (selectedAllocation.allocations || []).map(a => {
      const newRequired = Number(allocationInputs[a.size_id]) || 0;
      return {
        ...a,
        required_count: newRequired,
        packed_count: Math.min(a.packed_count || 0, newRequired)
      };
    });

    const totalReq = updatedAllocList.reduce((sum, a) => sum + a.required_count, 0);
    const totalPacked = updatedAllocList.reduce((sum, a) => sum + (a.packed_count || 0), 0);

    let newStatus = selectedAllocation.packing_status || 'Pending';
    if (totalPacked >= totalReq && totalReq > 0) {
      newStatus = 'Completed';
    } else if (totalPacked > 0) {
      newStatus = 'In Progress';
    } else {
      newStatus = 'Pending';
    }

    const updated = allocations.map(item => {
      if (item.id === selectedAllocation.id) {
        return {
          ...item,
          allocations: updatedAllocList,
          packing_status: newStatus,
          updated_at: new Date().toISOString().split('T')[0]
        };
      }
      return item;
    });

    saveStoredPackingAllocations(updated);
    setAllocations(updated);
    setIsAllocationModalOpen(false);
    toast.success('Packing allocation saved successfully');
  };

  const handleCreateNewAllocation = () => {
    if (!newAllocReceivedQty || Number(newAllocReceivedQty) <= 0) {
      toast.error('Please enter a valid received quantity greater than 0');
      return;
    }
    const targetProduct = products.find(p => p.id === Number(newAllocProductId));
    if (!targetProduct) {
      toast.error('Please select a valid product');
      return;
    }

    const initialSizes = (targetProduct.packet_sizes || []).map(s => ({
      size_id: s.id,
      size_label: s.label || `${s.size} ${s.unit}`,
      size_value: s.size,
      required_count: 0,
      packed_count: 0
    }));

    const newAlloc = {
      id: `ALLOC-2026-${String(allocations.length + 1).padStart(3, '0')}`,
      central_hub: newAllocHub,
      hub_id: newAllocHub.includes('Bengaluru') ? 'CH-BLR-01' : newAllocHub.includes('Delhi') ? 'CH-DEL-01' : 'CH-BOM-01',
      product_id: targetProduct.id,
      product_name: targetProduct.name,
      supplier: targetProduct.supplier,
      received_qty: Number(newAllocReceivedQty),
      base_unit: targetProduct.base_unit,
      allocations: initialSizes,
      packing_status: 'Pending',
      created_at: new Date().toISOString().split('T')[0],
      updated_at: new Date().toISOString().split('T')[0]
    };

    const updated = [newAlloc, ...allocations];
    saveStoredPackingAllocations(updated);
    setAllocations(updated);
    setIsCreateAllocationModalOpen(false);
    setNewAllocReceivedQty('');
    toast.success('New packing allocation created. You can now define packet counts.');
  };

  const allocationColumns = useMemo(() => [
    {
      id: 'central_hub',
      header: 'CENTRAL HUB',
      accessor: 'central_hub',
      minWidth: '200px',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-gray-500 shrink-0" />
          <span className="font-medium text-sm text-dark">{row.central_hub}</span>
        </div>
      )
    },
    {
      id: 'product_name',
      header: 'PRODUCT NAME',
      accessor: 'product_name',
      minWidth: '220px',
      render: (row) => (
        <span className="font-medium text-sm text-dark">{row.product_name}</span>
      )
    },
    {
      id: 'supplier',
      header: 'SUPPLIER',
      accessor: 'supplier',
      minWidth: '180px',
      render: (row) => (
        <span className="text-sm text-gray-600">{row.supplier}</span>
      )
    },
    {
      id: 'received_qty',
      header: 'RECEIVED QUANTITY',
      accessor: 'received_qty',
      minWidth: '160px',
      render: (row) => (
        <span className="font-semibold text-sm text-dark">
          {row.received_qty} {row.base_unit}
        </span>
      )
    },
    {
      id: 'packet_size_count',
      header: 'PACKET SIZE COUNT',
      accessor: 'allocations',
      minWidth: '220px',
      render: (row) => {
        const activeSizes = (row.allocations || []).filter(a => a.required_count > 0);
        if (activeSizes.length === 0) {
          return <span className="text-xs text-amber-600 font-medium">Not defined yet</span>;
        }
        return (
          <div className="flex flex-wrap gap-1">
            {activeSizes.map((a, idx) => (
              <span key={idx} className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-xs font-medium">
                {a.size_label}: <strong className="text-dark">{a.required_count}</strong>
              </span>
            ))}
          </div>
        );
      }
    },
    {
      id: 'packing_status',
      header: 'PACKING STATUS',
      accessor: 'packing_status',
      minWidth: '130px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => {
        const status = row.packing_status || 'Pending';
        if (status === 'Completed') {
          return (
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              Completed
            </span>
          );
        }
        if (status === 'In Progress') {
          return (
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 inline-flex items-center gap-1">
              <Clock className="w-3 h-3 text-blue-600" />
              In Progress
            </span>
          );
        }
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-600" />
            Pending
          </span>
        );
      }
    },
    {
      id: 'action',
      header: 'ACTION',
      accessor: 'action',
      minWidth: '150px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleOpenAllocationModal(row)}
          className="px-3 py-1.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-dark text-xs font-medium cursor-pointer transition inline-flex items-center gap-1.5"
        >
          <Layers className="w-3.5 h-3.5 text-blue-600" />
          Define Count
        </button>
      )
    }
  ], []);

  // =========================================================================
  // SECTION 4: CENTRAL HUB PACKING STATUS (SUPER ADMIN - CONSOLIDATED READ-ONLY)
  // =========================================================================
  const [selectedStatusRecord, setSelectedStatusRecord] = useState(null);
  const [isStatusDetailModalOpen, setIsStatusDetailModalOpen] = useState(false);

  const handleOpenStatusDetailModal = (row) => {
    setSelectedStatusRecord(row);
    setIsStatusDetailModalOpen(true);
  };

  const statusColumns = useMemo(() => [
    {
      id: 'central_hub',
      header: 'CENTRAL HUB NAME',
      accessor: 'central_hub',
      minWidth: '200px',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-gray-500 shrink-0" />
          <span className="font-medium text-sm text-dark">{row.central_hub}</span>
        </div>
      )
    },
    {
      id: 'product_name',
      header: 'PRODUCT NAME',
      accessor: 'product_name',
      minWidth: '220px',
      render: (row) => (
        <span className="font-medium text-sm text-dark">{row.product_name}</span>
      )
    },
    {
      id: 'total_qty',
      header: 'TOTAL QUANTITY TO BE PACKED',
      accessor: 'allocations',
      minWidth: '200px',
      render: (row) => {
        const totalQty = (row.allocations || []).reduce((sum, a) => sum + ((a.required_count || 0) * (a.size_value || 1)), 0);
        return (
          <span className="font-semibold text-sm text-dark">
            {totalQty} {row.base_unit}
          </span>
        );
      }
    },
    {
      id: 'number_of_packets',
      header: 'NUMBER OF PACKETS',
      accessor: 'allocations',
      minWidth: '170px',
      render: (row) => {
        const totalReq = (row.allocations || []).reduce((sum, a) => sum + (a.required_count || 0), 0);
        const totalPacked = (row.allocations || []).reduce((sum, a) => sum + (a.packed_count || 0), 0);
        return (
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-dark">{totalReq} Packets</span>
            <span className="text-xs text-gray-500">Packed: {totalPacked} / {totalReq}</span>
          </div>
        );
      }
    },
    {
      id: 'packing_status',
      header: 'PACKING STATUS',
      accessor: 'packing_status',
      minWidth: '130px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => {
        const status = row.packing_status || 'Pending';
        if (status === 'Completed') {
          return (
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              Completed
            </span>
          );
        }
        if (status === 'In Progress') {
          return (
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 inline-flex items-center gap-1">
              <Clock className="w-3 h-3 text-blue-600" />
              In Progress
            </span>
          );
        }
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-600" />
            Pending
          </span>
        );
      }
    },
    {
      id: 'action',
      header: 'ACTION',
      accessor: 'action',
      minWidth: '130px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleOpenStatusDetailModal(row)}
          className="px-3 py-1.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-dark text-xs font-medium cursor-pointer transition inline-flex items-center gap-1.5"
        >
          <Eye className="w-3.5 h-3.5 text-gray-600" />
          View Details
        </button>
      )
    }
  ], []);

  // =========================================================================
  // PART B: CENTRAL HUB PORTAL (SECTION: RAW MATERIAL PACKING)
  // =========================================================================
  const [selectedHubAllocForPacking, setSelectedHubAllocForPacking] = useState(null);
  const [isUpdatePackingModalOpen, setIsUpdatePackingModalOpen] = useState(false);
  const [hubPackedCounts, setHubPackedCounts] = useState({});

  // Filter allocations for current Central Hub
  const [selectedHubFilter, setSelectedHubFilter] = useState(() => {
    return user?.hub_name || user?.central_hub || 'All';
  });

  const hubAllocations = useMemo(() => {
    if (selectedHubFilter === 'All') return allocations;
    return allocations.filter(a => a.central_hub.toLowerCase().includes(selectedHubFilter.toLowerCase()) || selectedHubFilter.toLowerCase().includes(a.central_hub.toLowerCase()));
  }, [allocations, selectedHubFilter]);

  const handleOpenUpdatePackingModal = (row) => {
    setSelectedHubAllocForPacking(row);
    const initialCounts = {};
    (row.allocations || []).forEach(a => {
      initialCounts[a.size_id] = a.packed_count || 0;
    });
    setHubPackedCounts(initialCounts);
    setIsUpdatePackingModalOpen(true);
  };

  // Live calculation for Central Hub packing progress
  const packingProgressCalc = useMemo(() => {
    if (!selectedHubAllocForPacking) return { totalRequired: 0, totalPacked: 0, remaining: 0, isAllCompleted: false };
    const sizes = selectedHubAllocForPacking.allocations || [];
    let totalRequired = 0;
    let totalPacked = 0;

    sizes.forEach(s => {
      totalRequired += Number(s.required_count) || 0;
      totalPacked += Number(hubPackedCounts[s.size_id]) || 0;
    });

    const remaining = Math.max(0, totalRequired - totalPacked);
    const isAllCompleted = totalPacked >= totalRequired && totalRequired > 0;

    return { totalRequired, totalPacked, remaining, isAllCompleted };
  }, [selectedHubAllocForPacking, hubPackedCounts]);

  const handleSavePackingProgress = () => {
    const updatedSizes = (selectedHubAllocForPacking.allocations || []).map(a => {
      const entered = Number(hubPackedCounts[a.size_id]) || 0;
      return {
        ...a,
        packed_count: Math.min(a.required_count, entered)
      };
    });

    const updated = updatePackingProgress(selectedHubAllocForPacking.id, updatedSizes);
    setAllocations(updated);
    setIsUpdatePackingModalOpen(false);

    if (packingProgressCalc.isAllCompleted) {
      toast.success('Packing completed successfully! Inventory count and status updated.');
    } else {
      toast.success('Packing progress saved. Record remains In Progress.');
    }
  };

  const centralHubPackingColumns = useMemo(() => [
    {
      id: 'product_name',
      header: 'PRODUCT NAME',
      accessor: 'product_name',
      minWidth: '220px',
      render: (row) => (
        <div className="flex items-center gap-2.5 py-1">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
            <Package className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="font-medium text-sm text-dark">{row.product_name}</span>
        </div>
      )
    },
    {
      id: 'supplier',
      header: 'SUPPLIER',
      accessor: 'supplier',
      minWidth: '180px',
      render: (row) => (
        <span className="text-sm text-gray-600">{row.supplier}</span>
      )
    },
    {
      id: 'packet_size_count',
      header: 'PACKET SIZE COUNT',
      accessor: 'allocations',
      minWidth: '260px',
      render: (row) => {
        const sizes = row.allocations || [];
        return (
          <div className="flex flex-wrap gap-1.5">
            {sizes.map((s, idx) => (
              <span key={idx} className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-xs font-medium">
                {s.size_label} ({s.required_count})
              </span>
            ))}
          </div>
        );
      }
    },
    {
      id: 'packing_status',
      header: 'PACKING STATUS',
      accessor: 'packing_status',
      minWidth: '130px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => {
        const status = row.packing_status || 'Pending';
        if (status === 'Completed') {
          return (
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              Completed
            </span>
          );
        }
        if (status === 'In Progress') {
          return (
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 inline-flex items-center gap-1">
              <Clock className="w-3 h-3 text-blue-600" />
              In Progress
            </span>
          );
        }
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-600" />
            Pending
          </span>
        );
      }
    },
    {
      id: 'action',
      header: 'ACTION',
      accessor: 'action',
      minWidth: '160px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => {
        const isCompleted = row.packing_status === 'Completed';
        return (
          <button
            type="button"
            onClick={() => handleOpenUpdatePackingModal(row)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-medium cursor-pointer transition inline-flex items-center gap-1.5 ${
              isCompleted
                ? 'border-gray-200 text-gray-700 hover:bg-gray-50'
                : 'border-emerald-300 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 font-semibold'
            }`}
          >
            {isCompleted ? (
              <>
                <Eye className="w-3.5 h-3.5 text-gray-500" />
                View Details
              </>
            ) : (
              <>
                <Package className="w-3.5 h-3.5 text-emerald-600" />
                Update Packing
              </>
            )}
          </button>
        );
      }
    }
  ], []);

  return (
    <div className="w-full h-full px-5 py-4 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
        <Title
          title="Raw Material Packing Management"
          des="End-to-end packing workflow: configure packet sizes, allocate central hub packing, and track actual packing progress."
        />

        {/* Perspective Switcher for easy testing & role alignment */}
        <div className="flex items-center gap-2 self-start sm:self-center">
          <div className="flex items-center p-1 bg-gray-200 rounded-xl text-xs font-medium">
            <button
              type="button"
              onClick={() => setPortalMode('super_admin')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                portalMode === 'super_admin' ? 'bg-white text-dark shadow-sm font-semibold' : 'text-gray-600 hover:text-dark'
              }`}
            >
              Super Admin Portal
            </button>
            <button
              type="button"
              onClick={() => setPortalMode('central_hub')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                portalMode === 'central_hub' ? 'bg-white text-emerald-700 shadow-sm font-semibold' : 'text-gray-600 hover:text-dark'
              }`}
            >
              Central Hub Portal
            </button>
          </div>

          {portalMode === 'super_admin' && superAdminTab === 'allocation' && (
            <HeaderButton
              title="New Allocation"
              icon={<PlusIcon width={16} height={16} />}
              className="bg-[#00C900] rounded-xl px-4 py-2"
              titleClass="text-white font-medium text-xs leading-5"
              hoverClass="hover:bg-green-600"
              onClick={() => setIsCreateAllocationModalOpen(true)}
            />
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SUPER ADMIN PORTAL VIEW (Part A: Sections 2, 3, 4)                       */}
      {/* ========================================================================= */}
      {portalMode === 'super_admin' && (
        <div className="flex flex-col gap-4">
          {/* Section Tabs Switcher */}
          <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
            <button
              type="button"
              onClick={() => setSuperAdminTab('packet_config')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                superAdminTab === 'packet_config'
                  ? 'bg-white text-dark shadow-sm border border-gray-200 font-semibold'
                  : 'text-gray-600 hover:text-dark hover:bg-white/50'
              }`}
            >
              Section 2: Packet Config
            </button>
            <button
              type="button"
              onClick={() => setSuperAdminTab('allocation')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                superAdminTab === 'allocation'
                  ? 'bg-white text-dark shadow-sm border border-gray-200 font-semibold'
                  : 'text-gray-600 hover:text-dark hover:bg-white/50'
              }`}
            >
              Section 3: Central Hub Packing Allocation
            </button>
            <button
              type="button"
              onClick={() => setSuperAdminTab('status')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                superAdminTab === 'status'
                  ? 'bg-white text-dark shadow-sm border border-gray-200 font-semibold'
                  : 'text-gray-600 hover:text-dark hover:bg-white/50'
              }`}
            >
              Section 4: Central Hub Packing Status (Consolidated)
            </button>
          </div>

          {/* Section 2: Packet Config Table */}
          {superAdminTab === 'packet_config' && (
            <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-dark">Predefined Packet Configurations</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    View configured packet sizes and add new packet sizes against existing products without creating duplicates.
                  </p>
                </div>
              </div>
              <DataTable
                title=""
                data={products}
                columns={packetConfigColumns}
                showPagination={false}
                emptyMessage="No raw material products found"
                maxHeight="520px"
              />
            </div>
          )}

          {/* Section 3: Central Hub Packing Allocation Table */}
          {superAdminTab === 'allocation' && (
            <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-dark">Central Hub Packing Allocations</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Define required packet counts for each predefined packet size based on received raw material quantity at each Central Hub.
                  </p>
                </div>
              </div>
              <DataTable
                title=""
                data={allocations}
                columns={allocationColumns}
                showPagination={false}
                emptyMessage="No packing allocations found"
                maxHeight="520px"
              />
            </div>
          )}

          {/* Section 4: Central Hub Packing Status Table (Read-Only Consolidated) */}
          {superAdminTab === 'status' && (
            <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-dark">Central Hub Packing Status (Consolidated View)</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Read-only view monitoring live packing progress across all Central Hubs. Updates are owned by Central Hub records.
                  </p>
                </div>
              </div>
              <DataTable
                title=""
                data={allocations}
                columns={statusColumns}
                showPagination={false}
                emptyMessage="No packing status records found"
                maxHeight="520px"
              />
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* CENTRAL HUB PORTAL VIEW (Part B: Section 6)                               */}
      {/* ========================================================================= */}
      {portalMode === 'central_hub' && (
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-dark">Raw Material Packing (Central Hub Allocation List)</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Record actual packed packet counts for assigned raw material allocations. System marks complete when required count is met.
                </p>
              </div>

              {/* Hub Selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 font-medium">Filter Hub:</span>
                <select
                  value={selectedHubFilter}
                  onChange={(e) => setSelectedHubFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-medium text-dark bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="All">All Central Hubs</option>
                  <option value="Bengaluru Central Hub">Bengaluru Central Hub</option>
                  <option value="Delhi NCR Central Hub">Delhi NCR Central Hub</option>
                  <option value="Mumbai Metro Central Hub">Mumbai Metro Central Hub</option>
                </select>
              </div>
            </div>

            <DataTable
              title=""
              data={hubAllocations}
              columns={centralHubPackingColumns}
              showPagination={false}
              emptyMessage="No packing allocations found for this Central Hub"
              maxHeight="520px"
            />
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: Section 2 - Manage Packet Sizes (Add New Packet Size)            */}
      {/* ========================================================================= */}
      <Dialog
        isOpen={isPacketConfigModalOpen}
        onClose={() => setIsPacketConfigModalOpen(false)}
        title={selectedProductForConfig ? `Manage Packet Sizes — ${selectedProductForConfig.name}` : 'Packet Sizes'}
        className="max-w-xl"
      >
        {selectedProductForConfig && (
          <div className="p-6 flex flex-col gap-5">
            {/* Product Summary */}
            <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 flex flex-wrap gap-4 text-xs">
              <div>
                <span className="text-gray-500">Supplier:</span>{' '}
                <strong className="text-dark font-medium">{selectedProductForConfig.supplier}</strong>
              </div>
              <div>
                <span className="text-gray-500">Base Unit:</span>{' '}
                <strong className="text-dark font-medium uppercase">{selectedProductForConfig.base_unit}</strong>
              </div>
            </div>

            {/* Configured Sizes List */}
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-2">Current Configured Packet Sizes</label>
              <div className="flex flex-wrap gap-2">
                {(selectedProductForConfig.packet_sizes || []).map((s, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-sm font-semibold flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    {s.label || `${s.size} ${s.unit}`}
                  </span>
                ))}
              </div>
            </div>

            {/* Add New Packet Size Option */}
            <div className="pt-4 border-t border-gray-200 flex flex-col gap-3">
              <label className="text-xs font-semibold text-gray-700 block">Add New Packet Size to this Product</label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={newSizeValue}
                  onChange={(e) => setNewSizeValue(e.target.value)}
                  placeholder="e.g. 10"
                  className="w-32 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
                <select
                  value={newSizeUnit}
                  onChange={(e) => setNewSizeUnit(e.target.value)}
                  className="w-28 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
                >
                  <option value={selectedProductForConfig.base_unit}>{selectedProductForConfig.base_unit}</option>
                  {selectedProductForConfig.base_unit === 'kg' && <option value="g">g</option>}
                  {selectedProductForConfig.base_unit === 'Litre' && <option value="ml">ml</option>}
                </select>
                <button
                  type="button"
                  onClick={handleAddPacketSize}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-medium transition cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Size
                </button>
              </div>
              <p className="text-[11px] text-gray-500">
                Adding a new size saves against this product without creating duplicate product entries.
              </p>
            </div>

            <div className="flex justify-end pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setIsPacketConfigModalOpen(false)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Dialog>

      {/* ========================================================================= */}
      {/* MODAL 2: Section 3 - Define Packet Count / Allocation (Super Admin)      */}
      {/* ========================================================================= */}
      <Dialog
        isOpen={isAllocationModalOpen}
        onClose={() => setIsAllocationModalOpen(false)}
        title={selectedAllocation ? `Define Packing Allocation — ${selectedAllocation.product_name}` : 'Define Allocation'}
        className="max-w-2xl"
      >
        {selectedAllocation && (
          <div className="p-6 flex flex-col gap-5">
            {/* Header info */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 bg-gray-50 rounded-xl border border-gray-200 text-xs">
              <div>
                <span className="text-gray-500 block">Central Hub</span>
                <strong className="text-dark font-medium">{selectedAllocation.central_hub}</strong>
              </div>
              <div>
                <span className="text-gray-500 block">Product & Supplier</span>
                <strong className="text-dark font-medium">{selectedAllocation.product_name}</strong>
                <span className="text-[11px] text-gray-400 block">{selectedAllocation.supplier}</span>
              </div>
              <div>
                <span className="text-gray-500 block">Received Quantity</span>
                <strong className="text-emerald-700 font-bold text-sm">
                  {selectedAllocation.received_qty} {selectedAllocation.base_unit}
                </strong>
              </div>
              <div>
                <span className="text-gray-500 block">Current Status</span>
                <span className="text-xs font-semibold text-blue-700">{selectedAllocation.packing_status}</span>
              </div>
            </div>

            {/* Packet sizes input list */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-gray-700">Predefined Packet Sizes & Required Count</label>
                <span className="text-xs text-gray-500">Specify packets to be packed for each size</span>
              </div>

              <div className="border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                <div className="grid grid-cols-12 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-600">
                  <div className="col-span-4">Packet Size</div>
                  <div className="col-span-4 text-center">Required Packets (Count)</div>
                  <div className="col-span-4 text-right">Allocated Quantity</div>
                </div>

                {(selectedAllocation.allocations || []).map((sizeItem) => {
                  const count = Number(allocationInputs[sizeItem.size_id]) || 0;
                  const lineTotal = count * (sizeItem.size_value || 1);
                  return (
                    <div key={sizeItem.size_id} className="grid grid-cols-12 px-4 py-2.5 items-center text-sm">
                      <div className="col-span-4 font-medium text-dark flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        {sizeItem.size_label}
                      </div>
                      <div className="col-span-4 flex justify-center">
                        <input
                          type="number"
                          min="0"
                          value={allocationInputs[sizeItem.size_id] ?? 0}
                          onChange={(e) => {
                            const val = Math.max(0, parseInt(e.target.value) || 0);
                            setAllocationInputs(prev => ({ ...prev, [sizeItem.size_id]: val }));
                          }}
                          className="w-24 px-3 py-1.5 border border-gray-200 rounded-lg text-center text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                      <div className="col-span-4 text-right font-medium text-gray-700">
                        {lineTotal} {selectedAllocation.base_unit}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Allocation Calculation Summary & Validation Alerts */}
            <div className="p-4 rounded-xl border flex flex-col gap-2 bg-gray-50 border-gray-200">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Total Packets to Pack:</span>
                <strong className="text-dark font-bold">{allocationCalc.totalPackets} Packets</strong>
              </div>
              <div className="flex items-center justify-between text-sm border-t border-gray-200 pt-2">
                <span className="text-gray-600">Calculated Total Allocated Quantity:</span>
                <strong className="text-dark font-bold text-base">
                  {allocationCalc.totalQty} / {selectedAllocation.received_qty} {selectedAllocation.base_unit}
                </strong>
              </div>

              {/* Validation alert if over-allocated */}
              {allocationCalc.isOverAllocated && (
                <div className="mt-1 p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>
                    Validation Error: Allocated quantity ({allocationCalc.totalQty} {selectedAllocation.base_unit}) exceeds received quantity ({selectedAllocation.received_qty} {selectedAllocation.base_unit}).
                  </span>
                </div>
              )}

              {/* Leftover quantity notice */}
              {!allocationCalc.isOverAllocated && allocationCalc.diff > 0 && (
                <div className="mt-1 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
                  <Clock className="w-4 h-4 shrink-0 text-amber-600" />
                  <span>
                    Leftover unallocated quantity: <strong>{allocationCalc.diff} {selectedAllocation.base_unit}</strong> remaining in loose stock.
                  </span>
                </div>
              )}

              {!allocationCalc.isOverAllocated && allocationCalc.diff === 0 && allocationCalc.totalQty > 0 && (
                <div className="mt-1 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>Exact 100% allocation matches received quantity.</span>
                </div>
              )}
            </div>

            {/* Modal actions */}
            <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setIsAllocationModalOpen(false)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveAllocationCounts}
                disabled={allocationCalc.isOverAllocated || allocationCalc.totalPackets === 0}
                className={`px-5 py-2 rounded-xl text-xs font-medium text-white transition flex items-center gap-1.5 cursor-pointer ${
                  allocationCalc.isOverAllocated || allocationCalc.totalPackets === 0
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                Save Allocation
              </button>
            </div>
          </div>
        )}
      </Dialog>

      {/* ========================================================================= */}
      {/* MODAL 3: Section 4 - View Details (Super Admin Consolidated Read-Only)   */}
      {/* ========================================================================= */}
      <Dialog
        isOpen={isStatusDetailModalOpen}
        onClose={() => setIsStatusDetailModalOpen(false)}
        title={selectedStatusRecord ? `Packing Status Details — ${selectedStatusRecord.product_name}` : 'Packing Details'}
        className="max-w-2xl"
      >
        {selectedStatusRecord && (() => {
          const sizes = selectedStatusRecord.allocations || [];
          const totalReq = sizes.reduce((sum, a) => sum + (a.required_count || 0), 0);
          const totalPacked = sizes.reduce((sum, a) => sum + (a.packed_count || 0), 0);
          const remaining = Math.max(0, totalReq - totalPacked);

          return (
            <div className="p-6 flex flex-col gap-5">
              {/* Read-Only Notice */}
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-blue-600" />
                <span>
                  Super Admin View: This is a read-only monitoring screen. Actual packed counts are recorded by Central Hub.
                </span>
              </div>

              {/* Record Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 bg-gray-50 rounded-xl border border-gray-200 text-xs">
                <div>
                  <span className="text-gray-500 block">Central Hub Name</span>
                  <strong className="text-dark font-medium">{selectedStatusRecord.central_hub}</strong>
                </div>
                <div>
                  <span className="text-gray-500 block">Product Name</span>
                  <strong className="text-dark font-medium">{selectedStatusRecord.product_name}</strong>
                  <span className="text-[11px] text-gray-400 block">{selectedStatusRecord.supplier}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Total Received Qty</span>
                  <strong className="text-dark font-medium">{selectedStatusRecord.received_qty} {selectedStatusRecord.base_unit}</strong>
                </div>
                <div>
                  <span className="text-gray-500 block">Overall Status</span>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    selectedStatusRecord.packing_status === 'Completed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : selectedStatusRecord.packing_status === 'In Progress'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {selectedStatusRecord.packing_status}
                  </span>
                </div>
              </div>

              {/* Progress Table */}
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-2">Configured Packet Sizes & Progress</label>
                <div className="border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                  <div className="grid grid-cols-12 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-600">
                    <div className="col-span-3">Packet Size</div>
                    <div className="col-span-3 text-center">Required Packets</div>
                    <div className="col-span-3 text-center">Actual Packed Count</div>
                    <div className="col-span-3 text-right">Remaining Packets</div>
                  </div>

                  {sizes.map((s) => {
                    const req = s.required_count || 0;
                    const packed = s.packed_count || 0;
                    const rem = Math.max(0, req - packed);
                    return (
                      <div key={s.size_id} className="grid grid-cols-12 px-4 py-2.5 items-center text-sm">
                        <div className="col-span-3 font-medium text-dark">{s.size_label}</div>
                        <div className="col-span-3 text-center font-semibold text-gray-700">{req}</div>
                        <div className="col-span-3 text-center font-bold text-emerald-600">{packed}</div>
                        <div className="col-span-3 text-right font-medium text-amber-600">{rem}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Progress Summary Box */}
              <div className="grid grid-cols-3 gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200 text-center">
                <div>
                  <span className="text-xs text-gray-500 block">Total Required Packets</span>
                  <strong className="text-lg text-dark">{totalReq}</strong>
                </div>
                <div>
                  <span className="text-xs text-gray-500 block">Total Packets Packed</span>
                  <strong className="text-lg text-emerald-600">{totalPacked}</strong>
                </div>
                <div>
                  <span className="text-xs text-gray-500 block">Remaining to Pack</span>
                  <strong className="text-lg text-amber-600">{remaining}</strong>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsStatusDetailModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          );
        })()}
      </Dialog>

      {/* ========================================================================= */}
      {/* MODAL 4: Part B - Update Packing (Central Hub Portal)                     */}
      {/* ========================================================================= */}
      <Dialog
        isOpen={isUpdatePackingModalOpen}
        onClose={() => setIsUpdatePackingModalOpen(false)}
        title={selectedHubAllocForPacking ? `Update Packing — ${selectedHubAllocForPacking.product_name}` : 'Update Packing'}
        className="max-w-2xl"
      >
        {selectedHubAllocForPacking && (() => {
          const isCompleted = selectedHubAllocForPacking.packing_status === 'Completed';

          return (
            <div className="p-6 flex flex-col gap-5">
              {/* Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 bg-gray-50 rounded-xl border border-gray-200 text-xs">
                <div>
                  <span className="text-gray-500 block">Product Name</span>
                  <strong className="text-dark font-medium">{selectedHubAllocForPacking.product_name}</strong>
                  <span className="text-[11px] text-gray-400 block">{selectedHubAllocForPacking.supplier}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Central Hub</span>
                  <strong className="text-dark font-medium">{selectedHubAllocForPacking.central_hub}</strong>
                </div>
                <div>
                  <span className="text-gray-500 block">Received Quantity</span>
                  <strong className="text-dark font-medium">{selectedHubAllocForPacking.received_qty} {selectedHubAllocForPacking.base_unit}</strong>
                </div>
                <div>
                  <span className="text-gray-500 block">Status</span>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    isCompleted ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {selectedHubAllocForPacking.packing_status}
                  </span>
                </div>
              </div>

              {isCompleted && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>This packing order is Completed. Completed records are locked and cannot be edited.</span>
                </div>
              )}

              {/* Editable Table */}
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-2">Available Packet Sizes & Actual Packed Count</label>
                <div className="border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                  <div className="grid grid-cols-12 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-600">
                    <div className="col-span-3">Packet Size</div>
                    <div className="col-span-3 text-center">Required</div>
                    <div className="col-span-3 text-center">Actual Packed Count</div>
                    <div className="col-span-3 text-right">Remaining</div>
                  </div>

                  {(selectedHubAllocForPacking.allocations || []).map((s) => {
                    const req = s.required_count || 0;
                    const currentPacked = hubPackedCounts[s.size_id] ?? (s.packed_count || 0);
                    const rem = Math.max(0, req - currentPacked);

                    return (
                      <div key={s.size_id} className="grid grid-cols-12 px-4 py-2.5 items-center text-sm">
                        <div className="col-span-3 font-medium text-dark">{s.size_label}</div>
                        <div className="col-span-3 text-center font-semibold text-gray-700">{req}</div>
                        <div className="col-span-3 flex justify-center">
                          {isCompleted ? (
                            <span className="font-bold text-emerald-700">{s.packed_count}</span>
                          ) : (
                            <input
                              type="number"
                              min="0"
                              max={req}
                              value={hubPackedCounts[s.size_id] ?? 0}
                              onChange={(e) => {
                                const val = Math.max(0, parseInt(e.target.value) || 0);
                                setHubPackedCounts(prev => ({
                                  ...prev,
                                  [s.size_id]: Math.min(req, val)
                                }));
                              }}
                              className="w-24 px-3 py-1.5 border border-gray-200 rounded-lg text-center text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
                            />
                          )}
                        </div>
                        <div className="col-span-3 text-right font-medium text-amber-600">{rem}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Progress Summary Footer */}
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 font-medium">Total Packets Packed:</span>
                  <strong className="text-dark font-bold text-base">
                    {packingProgressCalc.totalPacked} / {packingProgressCalc.totalRequired}
                  </strong>
                </div>

                {packingProgressCalc.remaining > 0 ? (
                  <p className="text-xs text-amber-700 font-medium">
                    {packingProgressCalc.remaining} packets remain to be packed. The record stays In Progress until every required packet is completed.
                  </p>
                ) : (
                  <p className="text-xs text-emerald-700 font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    All required packets packed! Saving will mark this allocation as Completed and update inventory.
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsUpdatePackingModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                >
                  {isCompleted ? 'Close' : 'Cancel'}
                </button>
                {!isCompleted && (
                  <button
                    type="button"
                    onClick={handleSavePackingProgress}
                    className="px-5 py-2 rounded-xl text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-700 transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Packing Progress
                  </button>
                )}
              </div>
            </div>
          );
        })()}
      </Dialog>

      {/* ========================================================================= */}
      {/* MODAL 5: Create New Allocation (Helper for Super Admin)                   */}
      {/* ========================================================================= */}
      <Dialog
        isOpen={isCreateAllocationModalOpen}
        onClose={() => setIsCreateAllocationModalOpen(false)}
        title="Create New Central Hub Allocation"
        className="max-w-md"
      >
        <div className="p-6 flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Central Hub</label>
            <select
              value={newAllocHub}
              onChange={(e) => setNewAllocHub(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
            >
              {centralHubOptions.map((h, idx) => (
                <option key={idx} value={h}>{h}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Raw Material Product</label>
            <select
              value={newAllocProductId}
              onChange={(e) => setNewAllocProductId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name} ({p.supplier})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Received Quantity (Total)</label>
            <input
              type="number"
              min="1"
              value={newAllocReceivedQty}
              onChange={(e) => setNewAllocReceivedQty(e.target.value)}
              placeholder="e.g. 100"
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setIsCreateAllocationModalOpen(false)}
              className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCreateNewAllocation}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-medium transition cursor-pointer"
            >
              Create Allocation
            </button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default LooseProducts;

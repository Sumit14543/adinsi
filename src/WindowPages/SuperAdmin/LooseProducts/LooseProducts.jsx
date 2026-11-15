import React, { useState, useMemo, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import CustomDropdown from '../../../components/DeshBoardComponents/common/CustomDropdown';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { PlusIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Eye, Clock, CheckCircle2, AlertCircle, Package, Plus, Layers, Building2, Check, ArrowRight, Save, X, Trash2, Edit3, Search } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../../hooks/useAuth';
import {
  getStoredRawMaterialProducts,
  saveStoredRawMaterialProducts,
  addPacketSizeToProduct,
  getStoredPackingAllocations,
  saveStoredPackingAllocations,
  updatePackingProgress,
  addRawMaterialProduct,
  updateRawMaterialProduct,
  deleteRawMaterialProduct,
  createPackingAllocation
} from './looseProductData';
import { getStoredRegionalSuppliers } from '../Suppliers/regionalSupplierData';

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

  // Central Hub options
  const centralHubOptions = ['Bengaluru Central Hub', 'Delhi NCR Central Hub', 'Mumbai Metro Central Hub'];

  // Suggestion list of suppliers
  const availableSuppliers = useMemo(() => {
    const list = new Set();
    products.forEach(p => { if (p.supplier) list.add(p.supplier); });
    try {
      const regSuppliers = getStoredRegionalSuppliers();
      regSuppliers.forEach(s => { if (s.supp_name) list.add(s.supp_name); });
    } catch (e) {}
    list.add('Malwa Agri Commodities Pvt Ltd');
    list.add('Latur Kisan Agro Producers');
    list.add('Bharat Agro Oil Mills');
    list.add('Himalayan Harvest Syndicate');
    list.add('Narmada Organic Farmer Producer Co.');
    return Array.from(list);
  }, [products]);

  // =========================================================================
  // SEARCH & FILTER STATE
  // =========================================================================
  const [searchQuery, setSearchQuery] = useState('');
  const [supplierFilter, setSupplierFilter] = useState('All Suppliers');
  const [unitFilter, setUnitFilter] = useState('All Units');
  const [hubFilter, setHubFilter] = useState('All Hubs');
  const [statusFilter, setStatusFilter] = useState('All Status');

  const supplierFilterOptions = useMemo(() => [
    { value: 'All Suppliers', label: 'All Suppliers' },
    ...Array.from(new Set([
      ...products.map(p => p.supplier),
      ...allocations.map(a => a.supplier)
    ].filter(Boolean))).map(s => ({ value: s, label: s }))
  ], [products, allocations]);

  const unitFilterOptions = useMemo(() => [
    { value: 'All Units', label: 'All Units' },
    { value: 'kg', label: 'kg' },
    { value: 'Litre', label: 'Litre' },
    { value: 'g', label: 'g' },
    { value: 'ml', label: 'ml' }
  ], []);

  const hubFilterOptions = useMemo(() => [
    { value: 'All Hubs', label: 'All Hubs' },
    { value: 'Bengaluru Central Hub', label: 'Bengaluru Central Hub' },
    { value: 'Delhi NCR Central Hub', label: 'Delhi NCR Central Hub' },
    { value: 'Mumbai Metro Central Hub', label: 'Mumbai Metro Central Hub' }
  ], []);

  const statusFilterOptions = useMemo(() => [
    { value: 'All Status', label: 'All Status' },
    { value: 'In Progress', label: 'In Progress' },
    { value: 'Completed', label: 'Completed' },
    { value: 'Pending', label: 'Pending' }
  ], []);

  // Filtered datasets based on search and selected dropdown filters
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const q = searchQuery.trim().toLowerCase();
      const sku = (p.sku || `RM-${(p.name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(p.id).padStart(3, '0')}`).toLowerCase();
      const matchesSearch = !q ||
        (p.name && p.name.toLowerCase().includes(q)) ||
        sku.includes(q) ||
        (p.supplier && p.supplier.toLowerCase().includes(q));

      const matchesUnit = unitFilter === 'All Units' || p.base_unit === unitFilter;

      return matchesSearch && matchesUnit;
    });
  }, [products, searchQuery, unitFilter]);

  const filteredAllocations = useMemo(() => {
    return allocations.filter((a) => {
      const q = searchQuery.trim().toLowerCase();
      const sku = (a.sku || `RM-${(a.product_name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(a.product_id || 1).padStart(3, '0')}`).toLowerCase();
      const matchesSearch = !q ||
        (a.product_name && a.product_name.toLowerCase().includes(q)) ||
        sku.includes(q) ||
        (a.central_hub && a.central_hub.toLowerCase().includes(q)) ||
        (a.supplier && a.supplier.toLowerCase().includes(q));

      const matchesStatus = statusFilter === 'All Status' || a.packing_status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [allocations, searchQuery, statusFilter]);

  const filteredStatusRecords = useMemo(() => {
    return allocations.filter((a) => {
      const q = searchQuery.trim().toLowerCase();
      const sku = (a.sku || `RM-${(a.product_name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(a.product_id || 1).padStart(3, '0')}`).toLowerCase();
      const matchesSearch = !q ||
        (a.product_name && a.product_name.toLowerCase().includes(q)) ||
        sku.includes(q) ||
        (a.central_hub && a.central_hub.toLowerCase().includes(q)) ||
        (a.supplier && a.supplier.toLowerCase().includes(q));

      const matchesStatus = statusFilter === 'All Status' || a.packing_status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [allocations, searchQuery, statusFilter]);

  // =========================================================================
  // ADD & EDIT RAW MATERIAL MODAL (SUPER ADMIN)
  // =========================================================================
  const [isAddRawMaterialModalOpen, setIsAddRawMaterialModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [rawMaterialName, setRawMaterialName] = useState('');
  const [rawMaterialSku, setRawMaterialSku] = useState('');
  const [rawMaterialSupplier, setRawMaterialSupplier] = useState('');
  const [isCustomSupplier, setIsCustomSupplier] = useState(false);
  const [rawMaterialBaseUnit, setRawMaterialBaseUnit] = useState('kg');
  const [rawMaterialPacketSizes, setRawMaterialPacketSizes] = useState([]);
  const [newDraftSizeValue, setNewDraftSizeValue] = useState('');
  const [newDraftSizeUnit, setNewDraftSizeUnit] = useState('kg');

  // Delete Raw Material Modal State
  const [productToDelete, setProductToDelete] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleOpenAddRawMaterialModal = () => {
    setEditingProduct(null);
    setRawMaterialName('');
    setRawMaterialSku('');
    setRawMaterialSupplier(availableSuppliers[0] || 'Malwa Agri Commodities Pvt Ltd');
    setIsCustomSupplier(false);
    setRawMaterialBaseUnit('kg');
    setRawMaterialPacketSizes([
      { id: `draft-${Date.now()}-1`, size: 1, unit: 'kg', label: '1 kg' },
      { id: `draft-${Date.now()}-2`, size: 5, unit: 'kg', label: '5 kg' }
    ]);
    setNewDraftSizeValue('');
    setNewDraftSizeUnit('kg');
    setIsAddRawMaterialModalOpen(true);
  };

  const handleOpenEditRawMaterial = (row) => {
    setEditingProduct(row);
    setRawMaterialName(row.name || '');
    setRawMaterialSku(row.sku || row.raw_material_sku || '');
    setRawMaterialSupplier(row.supplier || '');
    setIsCustomSupplier(!availableSuppliers.includes(row.supplier));
    setRawMaterialBaseUnit(row.base_unit || 'kg');
    setRawMaterialPacketSizes((row.packet_sizes || []).map((s, idx) => ({
      id: s.id || `edit-size-${idx}`,
      size: s.size,
      unit: s.unit || row.base_unit || 'kg',
      label: s.label || `${s.size} ${s.unit || row.base_unit || 'kg'}`
    })));
    setNewDraftSizeValue('');
    setNewDraftSizeUnit(row.base_unit || 'kg');
    setIsAddRawMaterialModalOpen(true);
  };

  const handleOpenDeleteRawMaterial = (row) => {
    setProductToDelete(row);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!productToDelete) return;
    const updated = deleteRawMaterialProduct(productToDelete.id);
    setProducts(updated);
    setIsDeleteModalOpen(false);
    toast.success(`Raw Material "${productToDelete.name}" deleted successfully!`);
    setProductToDelete(null);
  };

  const handleBaseUnitChange = (newUnit) => {
    setRawMaterialBaseUnit(newUnit);
    setNewDraftSizeUnit(newUnit);
    setRawMaterialPacketSizes(prev => prev.map(s => ({
      ...s,
      unit: newUnit,
      label: `${s.size} ${newUnit}`
    })));
  };

  const handleAddDraftSize = () => {
    if (!newDraftSizeValue || Number(newDraftSizeValue) <= 0) {
      toast.error('Please enter a valid packet size greater than 0');
      return;
    }
    const val = Number(newDraftSizeValue);
    const isDup = rawMaterialPacketSizes.some(
      s => s.size === val && s.unit.toLowerCase() === newDraftSizeUnit.toLowerCase()
    );
    if (isDup) {
      toast.error(`Packet size ${val} ${newDraftSizeUnit} already added`);
      return;
    }
    setRawMaterialPacketSizes(prev => [
      ...prev,
      {
        id: `draft-${Date.now()}`,
        size: val,
        unit: newDraftSizeUnit,
        label: `${val} ${newDraftSizeUnit}`
      }
    ]);
    setNewDraftSizeValue('');
  };

  const handleRemoveDraftSize = (sizeId) => {
    if (rawMaterialPacketSizes.length <= 1) {
      toast.error('At least one packet size is required');
      return;
    }
    setRawMaterialPacketSizes(prev => prev.filter(s => s.id !== sizeId));
  };

  const handleSaveRawMaterial = () => {
    if (!rawMaterialName.trim()) {
      toast.error('Please enter Raw Material Name');
      return;
    }
    if (!rawMaterialSupplier.trim()) {
      toast.error('Please select or specify a Supplier');
      return;
    }
    if (rawMaterialPacketSizes.length === 0) {
      toast.error('Please add at least one packet size');
      return;
    }

    if (editingProduct) {
      const updatedList = updateRawMaterialProduct(editingProduct.id, {
        name: rawMaterialName,
        sku: rawMaterialSku,
        supplier: rawMaterialSupplier,
        base_unit: rawMaterialBaseUnit,
        packet_sizes: rawMaterialPacketSizes
      });
      setProducts(updatedList);
      setIsAddRawMaterialModalOpen(false);
      setEditingProduct(null);
      toast.success(`Raw Material "${rawMaterialName.trim()}" updated successfully!`);
    } else {
      const { updatedList } = addRawMaterialProduct({
        name: rawMaterialName,
        sku: rawMaterialSku,
        supplier: rawMaterialSupplier,
        base_unit: rawMaterialBaseUnit,
        packet_sizes: rawMaterialPacketSizes
      });
      setProducts(updatedList);
      setIsAddRawMaterialModalOpen(false);
      toast.success(`Raw Material "${rawMaterialName.trim()}" added successfully!`);
    }
  };

  // =========================================================================
  // CREATE NEW ALLOCATION MODAL (SUPER ADMIN)
  // =========================================================================
  const [isCreateAllocationModalOpen, setIsCreateAllocationModalOpen] = useState(false);
  const [newAllocHub, setNewAllocHub] = useState('Bengaluru Central Hub');
  const [newAllocProductId, setNewAllocProductId] = useState(products[0]?.id || 1);
  const [newAllocReceivedQty, setNewAllocReceivedQty] = useState('');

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

    const { updatedList: updatedAllocations } = createPackingAllocation({
      central_hub: newAllocHub,
      product_id: targetProduct.id,
      product_name: targetProduct.name,
      sku: targetProduct.sku || '',
      supplier: targetProduct.supplier,
      received_qty: Number(newAllocReceivedQty),
      base_unit: targetProduct.base_unit,
      allocations: initialSizes
    });

    setAllocations(updatedAllocations);
    setIsCreateAllocationModalOpen(false);
    setNewAllocReceivedQty('');
    toast.success('New packing allocation created successfully!');
  };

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
      id: 'sku',
      header: 'SKU',
      accessor: 'sku',
      minWidth: '130px',
      render: (row) => (
        <span className="font-normal text-sm text-dark">
          {row.sku || row.raw_material_sku || `RM-${(row.name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(row.id).padStart(3, '0')}`}
        </span>
      )
    },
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
      id: 'action',
      header: 'ACTION',
      accessor: 'action',
      minWidth: '120px',
      headerClassName: 'text-center',
      cellClassName: 'text-center',
      render: (row) => (
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            className="p-2 text-dark rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
            onClick={() => handleOpenEditRawMaterial(row)}
            title="Edit"
          >
            <Edit3 size={15} />
          </button>
          <button
            type="button"
            className="p-2 text-red-500 rounded-xl border border-gray-200 hover:bg-red-50 transition-colors cursor-pointer"
            onClick={() => handleOpenDeleteRawMaterial(row)}
            title="Delete"
          >
            <Trash2 size={15} />
          </button>
        </div>
      )
    }
  ], []);

  // =========================================================================
  // SECTION 3: CENTRAL HUB PACKING ALLOCATION (SUPER ADMIN)
  // =========================================================================
  const [selectedAllocation, setSelectedAllocation] = useState(null);
  const [isAllocationModalOpen, setIsAllocationModalOpen] = useState(false);
  const [allocationInputs, setAllocationInputs] = useState({});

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
      id: 'sku',
      header: 'SKU',
      accessor: 'sku',
      minWidth: '130px',
      render: (row) => (
        <span className="font-normal text-sm text-dark">
          {row.sku || row.raw_material_sku || `RM-${(row.product_name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(row.product_id || 1).padStart(3, '0')}`}
        </span>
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
      id: 'sku',
      header: 'SKU',
      accessor: 'sku',
      minWidth: '130px',
      render: (row) => (
        <span className="font-normal text-sm text-dark">
          {row.sku || row.raw_material_sku || `RM-${(row.product_name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(row.product_id || 1).padStart(3, '0')}`}
        </span>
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
  const [packingComment, setPackingComment] = useState('');

  // Automatic allocations scoping for Central Hub
  const hubAllocations = useMemo(() => {
    const userHub = user?.hub_name || user?.central_hub;
    if (!userHub) return allocations;
    const cleanHub = String(userHub).toLowerCase().trim();
    const matched = allocations.filter(a => a.central_hub.toLowerCase().includes(cleanHub) || cleanHub.includes(a.central_hub.toLowerCase()));
    return matched.length > 0 ? matched : allocations;
  }, [allocations, user]);

  const filteredHubAllocations = useMemo(() => {
    return hubAllocations.filter((a) => {
      const q = searchQuery.trim().toLowerCase();
      const sku = (a.sku || `RM-${(a.product_name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(a.product_id || 1).padStart(3, '0')}`).toLowerCase();
      const matchesSearch = !q ||
        (a.product_name && a.product_name.toLowerCase().includes(q)) ||
        sku.includes(q) ||
        (a.supplier && a.supplier.toLowerCase().includes(q));

      const matchesStatus = statusFilter === 'All Status' || a.packing_status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [hubAllocations, searchQuery, statusFilter]);

  const handleOpenUpdatePackingModal = (row) => {
    setSelectedHubAllocForPacking(row);
    const initialCounts = {};
    (row.allocations || []).forEach(a => {
      initialCounts[a.size_id] = a.packed_count || 0;
    });
    setHubPackedCounts(initialCounts);
    setPackingComment(row.comment || '');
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
    if (!selectedHubAllocForPacking) return;
    const updatedSizes = (selectedHubAllocForPacking.allocations || []).map(a => {
      const entered = Number(hubPackedCounts[a.size_id]) || 0;
      return {
        ...a,
        packed_count: Math.min(a.required_count, entered)
      };
    });

    const updated = updatePackingProgress(selectedHubAllocForPacking.id, updatedSizes, {
      comment: packingComment
    });
    setAllocations(updated);
    setIsUpdatePackingModalOpen(false);

    if (packingProgressCalc.isAllCompleted) {
      toast.success('Packing completed successfully! Inventory count and status updated.');
    } else {
      toast.success('Packing progress saved. Record remains In Progress.');
    }
  };

  const handleMarkAsComplete = () => {
    if (!selectedHubAllocForPacking) return;

    // Use current entered counts, or if all are 0, use required_count
    const updatedSizes = (selectedHubAllocForPacking.allocations || []).map(a => {
      const entered = Number(hubPackedCounts[a.size_id]);
      const finalCount = !isNaN(entered) && entered > 0 ? entered : (a.required_count || 0);
      return {
        ...a,
        packed_count: finalCount
      };
    });

    const updated = updatePackingProgress(selectedHubAllocForPacking.id, updatedSizes, {
      forcedStatus: 'Completed',
      comment: packingComment
    });
    setAllocations(updated);
    setIsUpdatePackingModalOpen(false);
    toast.success('Packing marked as Completed successfully! Inventory updated.');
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
          <div className="flex flex-col">
            <span className="font-medium text-sm text-dark">{row.product_name}</span>
            <span className="text-xs font-mono text-gray-500">{row.sku || `RM-${(row.product_name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(row.product_id || 1).padStart(3, '0')}`}</span>
          </div>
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
        {!isCentralHubRole && (
          <div className="flex items-center gap-2.5">
            <HeaderButton
              title="Add Raw Material"
              icon={<PlusIcon width={16} height={16} />}
              className="bg-[#00A63E] border border-green-600 rounded-xl text-white hover:bg-green-700 shadow-xs cursor-pointer px-4 py-2"
              titleClass="text-white font-medium text-xs leading-5"
              onClick={handleOpenAddRawMaterialModal}
            />
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* SUPER ADMIN PORTAL VIEW (Sections 2, 3, 4)                               */}
      {/* ========================================================================= */}
      {!isCentralHubRole && (
        <div className="flex flex-col gap-4">
          {/* CRM Standard Pill Tabs Switcher */}
          <div className="inline-flex gap-2 bg-[#E1E2E080] p-1.5 rounded-2xl self-start">
            <button
              type="button"
              onClick={() => setSuperAdminTab('packet_config')}
              className={`px-4 py-2 rounded-xl text-sm font-inter transition-all duration-150 cursor-pointer ${
                superAdminTab === 'packet_config'
                  ? 'bg-white text-dark shadow-sm font-semibold'
                  : 'text-[#7E6F67] hover:text-dark font-medium'
              }`}
            >
              Packet Config
            </button>
            <button
              type="button"
              onClick={() => setSuperAdminTab('allocation')}
              className={`px-4 py-2 rounded-xl text-sm font-inter transition-all duration-150 cursor-pointer ${
                superAdminTab === 'allocation'
                  ? 'bg-white text-dark shadow-sm font-semibold'
                  : 'text-[#7E6F67] hover:text-dark font-medium'
              }`}
            >
              Packing Allocation
            </button>
            <button
              type="button"
              onClick={() => setSuperAdminTab('status')}
              className={`px-4 py-2 rounded-xl text-sm font-inter transition-all duration-150 cursor-pointer ${
                superAdminTab === 'status'
                  ? 'bg-white text-dark shadow-sm font-semibold'
                  : 'text-[#7E6F67] hover:text-dark font-medium'
              }`}
            >
              Packing Status
            </button>
          </div>

          {/* Search & Filters Bar */}
          <div className="bg-white border border-[#E9E9E9] rounded-2xl p-3 flex items-center gap-3 flex-wrap">
            <div className="flex-1 min-w-[200px] px-4 py-2 flex gap-3 items-center border rounded-xl border-[#E9E9E9] bg-white">
              <Search className="w-4 h-4 text-[#99A1AF] shrink-0" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full outline-none bg-transparent text-sm text-dark placeholder:text-[#99A1AF]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-gray-400 hover:text-gray-600 text-xs cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {superAdminTab === 'packet_config' && (
              <CustomDropdown
                value={unitFilter}
                onChange={(val) => setUnitFilter(val)}
                options={unitFilterOptions}
                placeholder="All Units"
                className="w-36"
                triggerClassName="py-2 px-3 text-sm rounded-xl border border-[#E9E9E9] bg-white text-left font-normal text-dark shadow-2xs"
              />
            )}

            {(superAdminTab === 'allocation' || superAdminTab === 'status') && (
              <CustomDropdown
                value={statusFilter}
                onChange={(val) => setStatusFilter(val)}
                options={statusFilterOptions}
                placeholder="All Status"
                className="w-40"
                triggerClassName="py-2 px-3 text-sm rounded-xl border border-[#E9E9E9] bg-white text-left font-normal text-dark shadow-2xs"
              />
            )}
          </div>

          {/* Section 2: Packet Config Table */}
          {superAdminTab === 'packet_config' && (
            <DataTable
              title=""
              data={filteredProducts}
              columns={packetConfigColumns}
              showPagination={false}
              emptyMessage={searchQuery || unitFilter !== 'All Units' ? "No raw material products matching search criteria" : "No raw material products found"}
              maxHeight="520px"
            />
          )}

          {/* Section 3: Central Hub Packing Allocation Table */}
          {superAdminTab === 'allocation' && (
            <DataTable
              title=""
              data={filteredAllocations}
              columns={allocationColumns}
              showPagination={false}
              emptyMessage={searchQuery || statusFilter !== 'All Status' ? "No packing allocations matching search criteria" : "No packing allocations found"}
              maxHeight="520px"
            />
          )}

          {/* Section 4: Central Hub Packing Status Table (Read-Only) */}
          {superAdminTab === 'status' && (
            <DataTable
              title=""
              data={filteredStatusRecords}
              columns={statusColumns}
              showPagination={false}
              emptyMessage={searchQuery || statusFilter !== 'All Status' ? "No packing status records matching search criteria" : "No packing status records found"}
              maxHeight="520px"
            />
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* CENTRAL HUB VIEW (Only shown when logged in as Central Hub)              */}
      {/* ========================================================================= */}
      {isCentralHubRole && (
        <div className="flex flex-col gap-4">
          {/* Search & Filters Bar */}
          <div className="bg-white border border-[#E9E9E9] rounded-2xl p-3 flex items-center gap-3 flex-wrap">
            <div className="flex-1 min-w-[200px] px-4 py-2 flex gap-3 items-center border rounded-xl border-[#E9E9E9] bg-white">
              <Search className="w-4 h-4 text-[#99A1AF] shrink-0" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full outline-none bg-transparent text-sm text-dark placeholder:text-[#99A1AF]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-gray-400 hover:text-gray-600 text-xs cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            <CustomDropdown
              value={statusFilter}
              onChange={(val) => setStatusFilter(val)}
              options={statusFilterOptions}
              placeholder="All Status"
              className="w-40"
              triggerClassName="py-2 px-3 text-sm rounded-xl border border-[#E9E9E9] bg-white text-left font-normal text-dark shadow-2xs"
            />
          </div>

          <DataTable
            title=""
            data={filteredHubAllocations}
            columns={centralHubPackingColumns}
            showPagination={false}
            emptyMessage={searchQuery || statusFilter !== 'All Status' ? "No packing allocations matching search criteria" : "No packing allocations found for this Central Hub"}
            maxHeight="520px"
          />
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
                <span className="text-gray-500">SKU:</span>{' '}
                <strong className="text-dark font-mono font-medium">{selectedProductForConfig.sku || `RM-${(selectedProductForConfig.name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(selectedProductForConfig.id).padStart(3, '0')}`}</strong>
              </div>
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
                <CustomDropdown
                  value={newSizeUnit}
                  onChange={(val) => setNewSizeUnit(val)}
                  options={[
                    { value: selectedProductForConfig.base_unit, label: selectedProductForConfig.base_unit },
                    ...(selectedProductForConfig.base_unit === 'kg' ? [{ value: 'g', label: 'g' }] : []),
                    ...(selectedProductForConfig.base_unit === 'Litre' ? [{ value: 'ml', label: 'ml' }] : [])
                  ]}
                  className="w-28 shrink-0"
                  triggerClassName="py-2 px-3 text-sm rounded-xl border border-gray-200 bg-white text-left shadow-2xs"
                />
                <button
                  type="button"
                  onClick={handleAddPacketSize}
                  className="px-5 py-2.5 bg-[#00A63E] hover:bg-green-700 text-white rounded-xl text-sm font-semibold transition cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Size
                </button>
              </div>
              <p className="text-xs text-gray-500">
                Adding a new size saves against this product without creating duplicate product entries.
              </p>
            </div>

            <div className="flex justify-end pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setIsPacketConfigModalOpen(false)}
                className="px-6 py-2.5 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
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
        size="xl"
        className="max-w-4xl"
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
                <span className="text-gray-500 block">Product & SKU</span>
                <strong className="text-dark font-medium">{selectedAllocation.product_name}</strong>
                <span className="text-[11px] font-mono text-gray-500 block">{selectedAllocation.sku || `RM-${(selectedAllocation.product_name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(selectedAllocation.product_id || 1).padStart(3, '0')}`}</span>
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
            <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setIsAllocationModalOpen(false)}
                className="px-5 py-2.5 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveAllocationCounts}
                disabled={allocationCalc.isOverAllocated || allocationCalc.totalPackets === 0}
                className={`px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition flex items-center gap-2 cursor-pointer shadow-sm ${
                  allocationCalc.isOverAllocated || allocationCalc.totalPackets === 0
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-[#00A63E] hover:bg-green-700'
                }`}
              >
                <Save className="w-4 h-4" />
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
        size="xl"
        className="max-w-4xl"
      >
        {selectedStatusRecord && (() => {
          const sizes = selectedStatusRecord.allocations || [];
          const totalReq = sizes.reduce((sum, a) => sum + (a.required_count || 0), 0);
          const totalPacked = sizes.reduce((sum, a) => sum + (a.packed_count || 0), 0);
          const remaining = Math.max(0, totalReq - totalPacked);

          return (
            <div className="p-6 flex flex-col gap-5">
              {/* Record Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 bg-gray-50 rounded-xl border border-gray-200 text-xs">
                <div>
                  <span className="text-gray-500 block">Central Hub Name</span>
                  <strong className="text-dark font-medium">{selectedStatusRecord.central_hub}</strong>
                </div>
                <div>
                  <span className="text-gray-500 block">Product & SKU</span>
                  <strong className="text-dark font-medium">{selectedStatusRecord.product_name}</strong>
                  <span className="text-[11px] font-mono text-gray-500 block">{selectedStatusRecord.sku || `RM-${(selectedStatusRecord.product_name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(selectedStatusRecord.product_id || 1).padStart(3, '0')}`}</span>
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

              {/* Remarks / Comment */}
              {selectedStatusRecord.comment && (
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs">
                  <span className="text-gray-500 font-semibold block mb-0.5">Central Hub Remarks / Comment:</span>
                  <p className="text-dark font-medium">{selectedStatusRecord.comment}</p>
                </div>
              )}

              <div className="flex justify-end pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsStatusDetailModalOpen(false)}
                  className="px-6 py-2.5 bg-[#00A63E] hover:bg-green-700 text-white rounded-xl text-sm font-semibold transition cursor-pointer shadow-sm"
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
        size="xl"
        className="max-w-4xl"
      >
        {selectedHubAllocForPacking && (() => {
          const isCompleted = selectedHubAllocForPacking.packing_status === 'Completed';

          return (
            <div className="p-6 flex flex-col gap-5">
              {/* Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 bg-gray-50 rounded-xl border border-gray-200 text-xs">
                <div>
                  <span className="text-gray-500 block">Product & SKU</span>
                  <strong className="text-dark font-medium">{selectedHubAllocForPacking.product_name}</strong>
                  <span className="text-[11px] font-mono text-gray-500 block">{selectedHubAllocForPacking.sku || `RM-${(selectedHubAllocForPacking.product_name || 'RAW').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-${String(selectedHubAllocForPacking.product_id || 1).padStart(3, '0')}`}</span>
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
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-gray-700">Available Packet Sizes & Actual Packed Count</label>
                  {!isCompleted && (
                    <button
                      type="button"
                      onClick={() => {
                        const fullCounts = {};
                        (selectedHubAllocForPacking.allocations || []).forEach(a => {
                          fullCounts[a.size_id] = a.required_count || 0;
                        });
                        setHubPackedCounts(fullCounts);
                      }}
                      className="text-xs text-[#00A63E] hover:underline font-semibold cursor-pointer"
                    >
                      Fill all required
                    </button>
                  )}
                </div>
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

              {/* Comments / Remarks */}
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                  Comments / Remarks
                </label>
                {!isCompleted ? (
                  <textarea
                    rows={2}
                    value={packingComment}
                    onChange={(e) => setPackingComment(e.target.value)}
                    placeholder="Enter any packing notes, wastage details, or remarks (optional)..."
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white resize-none"
                  />
                ) : (
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800">
                    {packingComment ? (
                      <p className="font-medium">{packingComment}</p>
                    ) : (
                      <span className="text-gray-400 italic">No comments recorded</span>
                    )}
                  </div>
                )}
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
              <div className="flex justify-end items-center gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsUpdatePackingModalOpen(false)}
                  className="px-5 py-2.5 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                >
                  {isCompleted ? 'Close' : 'Cancel'}
                </button>
                {!isCompleted && (
                  <>
                    <button
                      type="button"
                      onClick={handleSavePackingProgress}
                      className="px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-700 border border-gray-300 bg-white hover:bg-gray-50 transition flex items-center gap-2 cursor-pointer shadow-2xs"
                    >
                      <Save className="w-4 h-4 text-gray-500" />
                      Save Packing Progress
                    </button>
                    <button
                      type="button"
                      onClick={handleMarkAsComplete}
                      className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#00A63E] hover:bg-green-700 transition flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Mark as Complete
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })()}
      </Dialog>

      {/* ========================================================================= */}
      {/* MODAL 5: Add Raw Material (Super Admin)                                   */}
      {/* ========================================================================= */}
      <Dialog
        isOpen={isAddRawMaterialModalOpen}
        onClose={() => setIsAddRawMaterialModalOpen(false)}
        title={editingProduct ? 'Edit Raw Material Product' : 'Add New Raw Material Product'}
        className="max-w-xl"
      >
        <div className="p-6 flex flex-col gap-5">
          {/* Raw Material SKU Number */}
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">
              Raw Material SKU Number <span className="text-gray-400 font-normal">(optional, auto-generated if empty)</span>
            </label>
            <input
              type="text"
              value={rawMaterialSku}
              onChange={(e) => setRawMaterialSku(e.target.value)}
              placeholder="e.g. RM-WHT-001"
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
            />
          </div>

          {/* Raw Material Name */}
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">
              Raw Material Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={rawMaterialName}
              onChange={(e) => setRawMaterialName(e.target.value)}
              placeholder="e.g. Organic Wheat Grain (Loose) or Cold Pressed Oil"
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
            />
          </div>

          {/* Supplier */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-gray-700">
                Supplier <span className="text-red-500">*</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  setIsCustomSupplier(!isCustomSupplier);
                  setRawMaterialSupplier(isCustomSupplier ? (availableSuppliers[0] || '') : '');
                }}
                className="text-xs text-emerald-600 hover:text-emerald-700 font-medium cursor-pointer"
              >
                {isCustomSupplier ? 'Choose existing supplier' : '+ Enter custom supplier'}
              </button>
            </div>
            {isCustomSupplier ? (
              <input
                type="text"
                value={rawMaterialSupplier}
                onChange={(e) => setRawMaterialSupplier(e.target.value)}
                placeholder="Enter supplier / farm source name"
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
              />
            ) : (
              <CustomDropdown
                value={rawMaterialSupplier}
                onChange={(val) => setRawMaterialSupplier(val)}
                options={availableSuppliers.map(s => ({ value: s, label: s }))}
                placeholder="Select Supplier"
                className="w-full"
                triggerClassName="w-full py-2.5 px-3.5 text-sm rounded-xl border border-gray-300 bg-white shadow-2xs text-left"
              />
            )}
          </div>

          {/* Base Unit */}
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">
              Base Measurement Unit <span className="text-red-500">*</span>
            </label>
            <CustomDropdown
              value={rawMaterialBaseUnit}
              onChange={(val) => handleBaseUnitChange(val)}
              options={[
                { value: 'kg', label: 'Kilogram (kg)' },
                { value: 'Litre', label: 'Litre' },
                { value: 'g', label: 'Gram (g)' },
                { value: 'ml', label: 'Millilitre (ml)' },
                { value: 'Quintal', label: 'Quintal' },
                { value: 'Tonne', label: 'Tonne' },
                { value: 'pieces', label: 'Pieces (pcs)' }
              ]}
              placeholder="Select Base Unit"
              className="w-full"
              triggerClassName="w-full py-2.5 px-3.5 text-sm rounded-xl border border-gray-300 bg-white shadow-2xs text-left"
            />
          </div>

          {/* Predefined Packet Sizes */}
          <div className="pt-2 border-t border-gray-100 flex flex-col gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block">
                Configured Packet Sizes <span className="text-red-500">*</span>
              </label>
              <p className="text-xs text-gray-500 mt-0.5">
                Predefine the packet sizes into which this bulk raw material can be packed.
              </p>
            </div>

            {/* List of currently configured packet sizes */}
            <div className="flex flex-wrap gap-2 min-h-[38px] p-2 bg-gray-50 rounded-xl border border-gray-200">
              {rawMaterialPacketSizes.map((s) => (
                <span
                  key={s.id}
                  className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold flex items-center gap-1.5 shadow-2xs"
                >
                  <Package className="w-3.5 h-3.5 text-emerald-600" />
                  {s.label}
                  <button
                    type="button"
                    onClick={() => handleRemoveDraftSize(s.id)}
                    className="p-0.5 hover:bg-emerald-200 text-emerald-700 rounded-full cursor-pointer transition ml-1"
                    title="Remove size"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {rawMaterialPacketSizes.length === 0 && (
                <span className="text-xs text-gray-400 italic py-1">No packet sizes added yet</span>
              )}
            </div>

            {/* Add Size Input Row */}
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={newDraftSizeValue}
                onChange={(e) => setNewDraftSizeValue(e.target.value)}
                placeholder="e.g. 10"
                className="w-28 px-3 py-2 border border-gray-300 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
              />
              <CustomDropdown
                value={newDraftSizeUnit}
                onChange={(val) => setNewDraftSizeUnit(val)}
                options={[
                  { value: rawMaterialBaseUnit, label: rawMaterialBaseUnit },
                  ...(rawMaterialBaseUnit === 'kg' ? [{ value: 'g', label: 'g' }] : []),
                  ...(rawMaterialBaseUnit === 'Litre' ? [{ value: 'ml', label: 'ml' }] : [])
                ]}
                className="w-28 shrink-0"
                triggerClassName="py-2 px-3 text-xs rounded-xl border border-gray-300 bg-white shadow-2xs text-left"
              />
              <button
                type="button"
                onClick={handleAddDraftSize}
                className="px-3.5 py-2 bg-gray-800 hover:bg-black text-white rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Size
              </button>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setIsAddRawMaterialModalOpen(false)}
              className="px-5 py-2.5 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveRawMaterial}
              className="px-6 py-2.5 bg-[#00A63E] hover:bg-green-700 text-white rounded-xl text-sm font-semibold transition cursor-pointer shadow-sm flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              {editingProduct ? 'Update Raw Material' : 'Save Raw Material'}
            </button>
          </div>
        </div>
      </Dialog>

      {/* ========================================================================= */}
      {/* MODAL 6: Create New Allocation (Helper for Super Admin)                   */}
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
            <CustomDropdown
              value={newAllocHub}
              onChange={(val) => setNewAllocHub(val)}
              options={centralHubOptions.map(h => ({ value: h, label: h }))}
              placeholder="Select Central Hub"
              className="w-full"
              triggerClassName="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 bg-white text-left shadow-2xs"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Raw Material Product</label>
            <CustomDropdown
              value={newAllocProductId}
              onChange={(val) => setNewAllocProductId(val)}
              options={products.map(p => ({ value: p.id, label: `${p.name} (${p.supplier})` }))}
              placeholder="Select Raw Material"
              className="w-full"
              triggerClassName="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 bg-white text-left shadow-2xs"
            />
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
              className="px-5 py-2 bg-[#00A63E] hover:bg-green-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer shadow-sm"
            >
              Create Allocation
            </button>
          </div>
        </div>
      </Dialog>

      {/* ========================================================================= */}
      {/* MODAL 7: Delete Raw Material Confirmation (Super Admin)                   */}
      {/* ========================================================================= */}
      <Dialog
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setProductToDelete(null);
        }}
        title="Delete Raw Material Product"
        className="max-w-md"
      >
        <div className="p-6 flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Are you sure you want to delete this raw material?</p>
              <p className="text-xs text-gray-500 mt-1">
                <span className="font-medium text-gray-800">{productToDelete?.name}</span> ({productToDelete?.supplier}) will be permanently deleted from raw material configurations.
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={() => {
                setIsDeleteModalOpen(false);
                setProductToDelete(null);
              }}
              className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmDelete}
              className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer shadow-sm"
            >
              Delete
            </button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default LooseProducts;

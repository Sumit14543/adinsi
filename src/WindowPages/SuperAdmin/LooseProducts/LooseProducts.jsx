import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { SearchIcon, BoxIcon, PlusIcon } from '../../../assets/SvgIcons/SvgIcons';
import { CheckCircle2, Check, ChevronDown, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import {
  getStoredLooseProducts,
  saveStoredLooseProducts
} from './looseProductData';

const LooseProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState(() => getStoredLooseProducts());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedHub, setSelectedHub] = useState('All');
  const [isHubDropdownOpen, setIsHubDropdownOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Modals state
  const [isPackModalOpen, setIsPackModalOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);

  // Manual Pack Inputs
  const [packetSize, setPacketSize] = useState('');
  const [packetCount, setPacketCount] = useState('');

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.hub-filter-container')) {
        setIsHubDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Save to storage on update
  useEffect(() => {
    saveStoredLooseProducts(products);
  }, [products]);

  const centralHubs = useMemo(() => {
    return ['All', ...new Set(products.map(p => p.central_hub))];
  }, [products]);

  // Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.supplier_name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchHub = selectedHub === 'All' || p.central_hub === selectedHub;
      return matchSearch && matchHub;
    });
  }, [products, searchTerm, selectedHub]);

  // Reset to page 1 when search or hub changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedHub]);

  // Paginated Data
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredProducts.slice(start, start + rowsPerPage);
  }, [filteredProducts, currentPage, rowsPerPage]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / rowsPerPage));

  // Stats calculation matching existing pages (Products, Inventory, Suppliers)
  const stats = useMemo(() => {
    const totalLooseStockKg = products.reduce((sum, p) => sum + (Number(p.loose_stock) || 0), 0);
    const totalPacked = products.reduce((sum, p) => sum + (Number(p.total_packed_units) || 0), 0);
    const uniqueHubs = new Set(products.map(p => p.central_hub)).size;

    return [
      { title: 'Total Raw Materials', value: products.length, color: 'text-gray-900' },
      { title: 'Total Loose Stock', value: `${totalLooseStockKg.toLocaleString()} Units`, color: 'text-emerald-600' },
      { title: 'Total Packed Packets', value: `${totalPacked.toLocaleString()} Packets`, color: 'text-blue-600' },
      { title: 'Central Hubs', value: uniqueHubs, color: 'text-purple-600' },
    ];
  }, [products]);

  // Handle open Pack Modal
  const handleOpenPackModal = (product) => {
    setActiveProduct(product);
    setPacketSize('');
    setPacketCount('');
    setIsPackModalOpen(true);
  };

  // Calculations for manual packing
  const sizeVal = parseFloat(packetSize) || 0;
  const countVal = parseInt(packetCount, 10) || 0;
  const totalStockToDeduct = Number((sizeVal * countVal).toFixed(2));
  const remainingStock = activeProduct
    ? Number((activeProduct.loose_stock - totalStockToDeduct).toFixed(2))
    : 0;
  const isExceeding = activeProduct && totalStockToDeduct > activeProduct.loose_stock;
  const isValidToPack = sizeVal > 0 && countVal > 0 && !isExceeding;

  // Execute manual packing
  const handleConfirmPackStock = () => {
    if (!activeProduct) return;
    if (sizeVal <= 0) {
      toast.error('Please enter a valid pack weight / size.');
      return;
    }
    if (countVal <= 0) {
      toast.error('Please enter a valid number of packets.');
      return;
    }
    if (isExceeding) {
      toast.error(`Total consumed stock (${totalStockToDeduct} ${activeProduct.base_unit}) exceeds available loose stock (${activeProduct.loose_stock} ${activeProduct.base_unit}).`);
      return;
    }

    setProducts(prev =>
      prev.map(p => {
        if (p.id === activeProduct.id) {
          const newLoose = p.loose_stock - totalStockToDeduct;
          return {
            ...p,
            loose_stock: Math.max(0, Number(newLoose.toFixed(2))),
            total_packed_units: (p.total_packed_units || 0) + countVal,
            last_packed_date: new Date().toISOString().split('T')[0]
          };
        }
        return p;
      })
    );

    toast.success(
      `Successfully packed ${countVal} packets (${sizeVal} ${activeProduct.base_unit} each) for ${activeProduct.central_hub}!`
    );
    setIsPackModalOpen(false);
    setActiveProduct(null);
  };

  // Table columns matching existing enterprise tables (Products, Inventory, Suppliers)
  const columns = useMemo(() => [
    {
      header: 'RAW MATERIAL / PRODUCT',
      accessor: 'name',
      minWidth: '240px',
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-inter font-medium text-sm text-gray-900 leading-6 truncate">{row.name}</span>
          <span className="font-inter font-normal text-xs text-[#6A7282] leading-4">SKU: {row.sku}</span>
        </div>
      )
    },
    {
      header: 'SUPPLIER',
      accessor: 'supplier_name',
      minWidth: '180px',
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-inter font-normal text-sm text-gray-900">{row.supplier_name}</span>
          <span className="font-inter font-normal text-xs text-[#6A7282]">{row.supplier_city}</span>
        </div>
      )
    },
    {
      header: 'BASE UNIT',
      accessor: 'base_unit',
      minWidth: '110px',
      render: (row) => (
        <span className="font-inter font-normal text-sm text-gray-900">
          {row.base_unit}
        </span>
      )
    },
    {
      header: 'CENTRAL HUB LOOSE STOCK',
      accessor: 'loose_stock',
      minWidth: '200px',
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-inter font-medium text-sm text-gray-900">
            {row.loose_stock?.toLocaleString()} {row.base_unit}
          </span>
          <span className="font-inter font-normal text-xs text-[#6A7282]">{row.central_hub}</span>
        </div>
      )
    },
    {
      header: 'TOTAL PACKED',
      accessor: 'total_packed_units',
      minWidth: '140px',
      render: (row) => (
        <span className="font-inter font-medium text-sm text-gray-800">
          {row.total_packed_units ? `${row.total_packed_units.toLocaleString()} packets` : '0 packets'}
        </span>
      )
    },
    {
      header: 'ACTIONS',
      accessor: 'actions',
      minWidth: '140px',
      headerClassName: 'text-right pr-4',
      cellClassName: 'text-right pr-4',
      render: (row) => (
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={() => handleOpenPackModal(row)}
            className="text-gray-700 px-3.5 py-1.5 flex items-center gap-1.5 rounded-lg border border-bordrColor hover:bg-green-50 hover:text-green-700 hover:border-green-300 transition-colors cursor-pointer bg-white text-xs font-medium"
            title="Pack loose stock into custom packets"
          >
            <BoxIcon width={14} height={14} stroke="currentColor" />
            <span>Pack Stock</span>
          </button>
        </div>
      )
    }
  ], []);

  return (
    <div className="px-6 py-4 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100 flex flex-col font-inter">
      {/* Header matching Products / Units / Categories */}
      <div className="flex items-center justify-between">
        <Title
          title="Raw Material Packing"
          des="Manual pack conversion and stock tracking for Central Hub bulk inventory"
        />
        <HeaderButton
          icon={<PlusIcon width={16} height={16} stroke={'#fff'} />}
          title="Onboard Raw Material"
          onClick={() => navigate('/dashboard/add-product', { state: { isRawMaterial: true } })}
          className="bg-[#00A63E] rounded-lg text-white hover:bg-green-700 cursor-pointer shadow-xs"
        />
      </div>

      {/* Stats Cards matching Products / Inventory UI */}
      <div className="flex flex-wrap gap-3 mt-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="min-w-37.5 flex-1 bg-white px-6 py-4 rounded-2xl border border-bordrColor flex-col justify-between flex"
          >
            <h1 className="font-normal text-[#4A5565] text-sm leading-5">{item.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${item.color}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search & Filters Bar matching standard existing UI */}
      <div className="bg-white border border-bordrColor rounded-2xl mt-4 p-3 flex items-center gap-3 flex-wrap relative z-20">
        <div className="flex-1 min-w-50 px-4 py-2 flex gap-3 items-center border rounded-xl border-bordrColor">
          <SearchIcon width={16} height={16} stroke="#99A1AF" />
          <input
            type="text"
            placeholder="Search raw material by name, SKU, or supplier..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full outline-none bg-transparent text-sm"
          />
        </div>

        {/* Central Hub Dropdown matching standard UI */}
        <div className="relative hub-filter-container">
          <div
            onClick={() => setIsHubDropdownOpen(prev => !prev)}
            className="flex items-center border min-w-48 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white select-none transition-colors hover:bg-gray-50"
          >
            <span className="text-sm text-gray-700 font-medium truncate max-w-48">
              {selectedHub === 'All' ? 'All Central Hubs' : selectedHub}
            </span>
            <ChevronDown
              width={16}
              height={16}
              stroke="#6B7280"
              className={`transition-transform duration-200 ${isHubDropdownOpen ? 'rotate-180' : ''}`}
            />
          </div>
          {isHubDropdownOpen && (
            <div className="absolute right-0 min-w-56 w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-50 py-1 max-h-60 overflow-y-auto">
              {centralHubs.map((h, idx) => (
                <div
                  key={idx}
                  className={`px-4 py-2.5 hover:bg-gray-50 cursor-pointer text-sm flex items-center justify-between transition-colors ${
                    selectedHub === h ? 'text-[#00A63E] font-semibold bg-emerald-50/60' : 'text-gray-700'
                  }`}
                  onClick={() => {
                    setSelectedHub(h);
                    setIsHubDropdownOpen(false);
                  }}
                >
                  <span className="truncate">{h === 'All' ? 'All Central Hubs' : h}</span>
                  {selectedHub === h && <Check className="w-4 h-4 text-[#00A63E] shrink-0" />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Reset Filter Button */}
        {(selectedHub !== 'All' || searchTerm !== '') && (
          <button
            type="button"
            onClick={() => {
              setSelectedHub('All');
              setSearchTerm('');
            }}
            className="border px-4 py-2 flex items-center gap-2 rounded-xl border-red-300 text-red-600 cursor-pointer hover:bg-red-50 text-sm font-medium transition-colors"
          >
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Data Table with Standard Pagination matching other pages */}
      <div className="mt-4">
        <DataTable
          title="Raw Material Inventory"
          data={paginatedProducts}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredProducts.length}
          onPageChange={(page) => setCurrentPage(page)}
          emptyMessage="No raw material products found matching the criteria."
          rowsPerPage={rowsPerPage}
        />
      </div>

      {/* MODAL: Pack Loose Stock Manually */}
      {isPackModalOpen && activeProduct && (
        <Dialog
          isOpen={isPackModalOpen}
          onClose={() => setIsPackModalOpen(false)}
          title={`Pack Loose Stock • ${activeProduct.name}`}
          size="lg"
        >
          <div className="space-y-4 font-inter text-sm">
            {/* Header info */}
            <div className="grid grid-cols-3 gap-3 p-3.5 bg-gray-50 rounded-xl border border-gray-200">
              <div>
                <span className="text-xs text-gray-500 block">Central Hub</span>
                <span className="text-sm font-semibold text-gray-900 truncate block">{activeProduct.central_hub}</span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block">Available Loose Stock</span>
                <span className="text-sm font-bold text-[#00A63E]">
                  {activeProduct.loose_stock?.toLocaleString()} {activeProduct.base_unit}
                </span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block">Base Unit</span>
                <span className="text-sm font-semibold text-gray-900">{activeProduct.base_unit}</span>
              </div>
            </div>

            {/* Manual Pack Input Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase">
                  Packet Size / Net Weight ({activeProduct.base_unit}) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step="any"
                  min="0.01"
                  value={packetSize}
                  onChange={(e) => setPacketSize(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm font-medium focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
                  placeholder={`e.g. 1, 2, 5, 0.5 (${activeProduct.base_unit})`}
                />
                <span className="text-xs text-gray-400 mt-1 block">Weight or volume per single packet</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase">
                  Number of Packets to Pack <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step="1"
                  min="1"
                  value={packetCount}
                  onChange={(e) => setPacketCount(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-sm font-medium focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
                  placeholder="e.g. 10, 50, 100"
                />
                <span className="text-xs text-gray-400 mt-1 block">Quantity of packets to produce</span>
              </div>
            </div>

            {/* Live Calculation Preview Card */}
            {sizeVal > 0 && countVal > 0 && (
              <div
                className={`p-3.5 rounded-xl border transition-all ${
                  isExceeding
                    ? 'bg-red-50 border-red-200 text-red-900'
                    : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {isExceeding ? (
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-[#00A63E] shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 space-y-1">
                    <p className="font-semibold text-sm">
                      {isExceeding
                        ? 'Insufficient Loose Stock'
                        : `Pack Preview: ${countVal} packets of ${sizeVal} ${activeProduct.base_unit}`}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs pt-1">
                      <div>
                        <span className="text-gray-500 block">Total Stock Consumed:</span>
                        <span className={`font-bold ${isExceeding ? 'text-red-600' : 'text-gray-900'}`}>
                          {totalStockToDeduct} {activeProduct.base_unit}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 block">Remaining Loose Stock:</span>
                        <span className={`font-bold ${remainingStock < 0 ? 'text-red-600' : 'text-emerald-700'}`}>
                          {remainingStock} {activeProduct.base_unit}
                        </span>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <span className="text-gray-500 block">Output Packets:</span>
                        <span className="font-bold text-gray-900">
                          {countVal} units
                        </span>
                      </div>
                    </div>
                    {isExceeding && (
                      <p className="text-xs text-red-700 pt-1 font-medium">
                        Total consumed stock ({totalStockToDeduct} {activeProduct.base_unit}) exceeds available stock ({activeProduct.loose_stock} {activeProduct.base_unit}). Please reduce packet size or quantity.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="pt-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsPackModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 font-medium text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!isValidToPack}
                onClick={handleConfirmPackStock}
                className="px-5 py-2 rounded-xl bg-[#00A63E] hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-xs cursor-pointer flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Confirm & Pack Stock
              </button>
            </div>
          </div>
        </Dialog>
      )}
    </div>
  );
};

export default LooseProducts;

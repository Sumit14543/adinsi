import React, { useState, useMemo } from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { CubeIcon, PlusIcon } from '../../../../assets/SvgIcons/SvgIcons'
import DataTable from '../../../../components/DeshBoardComponents/DataTable'
import { useNavigate } from 'react-router-dom'
import { dummyProducts } from '../../../../lib/dummyData'
import { useAuth } from '../../../../hooks/useAuth'
import { Search, X, Check, ExternalLink, Plus } from 'lucide-react'
import { toast } from 'sonner'

const ProductsSupplied = ({
  supplierData,
  isCentralHubAdmin: propIsCentralHubAdmin,
  isRegionalSupplier: propIsRegionalSupplier
}) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  let storedUserType = '';
  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    storedUserType = u?.user_type || u?.role || '';
  } catch (e) {}

  const rawRole = String(user?.user_type || user?.role || storedUserType || localStorage.getItem('role') || localStorage.getItem('userRole') || '').trim().toUpperCase();
  const isSuperAdmin = ['SA', 'SUPER_ADMIN', 'ADMIN'].includes(rawRole);
  const isCentralHubAdmin = propIsCentralHubAdmin !== undefined
    ? propIsCentralHubAdmin
    : (!isSuperAdmin && (
        ['OPERATIONS_MANAGER', 'CENTRAL_HUB_ADMIN', 'CHA', 'CENTRAL_HUB_MANAGER', 'HUB_INVENTORY_MANAGER', 'HUB_MANAGER', 'CENTRAL_HUB', 'OM'].some(r => rawRole.includes(r)) ||
        Boolean(user?.hub_id || user?.hub_name)
      ));

  const isRegionalSupplier = propIsRegionalSupplier !== undefined
    ? propIsRegionalSupplier
    : Boolean(
        supplierData?.is_regional ||
        (supplierData?.supplier_scope && String(supplierData.supplier_scope).toUpperCase().includes('REGIONAL')) ||
        (supplierData?.id && String(supplierData.id).startsWith('REG-')) ||
        supplierData?.requested_by_admin ||
        supplierData?.requested_by_source
      );

  const isCentralSupplier = !isRegionalSupplier;

  // The Add Product button must ONLY be hidden for Central Hub Admin viewing a Central Supplier.
  // Everywhere else (Super Admin, Regional Suppliers, Store Admin), it remains visible and functional.
  const canAddProduct = !(isCentralHubAdmin && isCentralSupplier);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProductKeys, setSelectedProductKeys] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const suppId = String(supplierData?.id || '').toLowerCase();
  const suppSlug = String(supplierData?.supp_slug || '').toLowerCase();
  const suppName = String(supplierData?.supp_name || '').toLowerCase();

  // Find products associated with this supplier
  const products = useMemo(() => {
    if (!supplierData) return [];

    // 1. Check product_suppliers_map from localStorage
    let suppMap = {};
    try {
      suppMap = JSON.parse(localStorage.getItem('product_suppliers_map') || '{}');
    } catch {}

    // Check dummyProducts / sample products
    const allProducts = Array.isArray(dummyProducts) ? dummyProducts : [];

    const matched = allProducts.filter(p => {
      const pKey = (p.sku || p.product_sku || p.slug || p.name || '').toLowerCase();
      const rawMapped = suppMap[pKey];
      const mappedList = Array.isArray(rawMapped)
        ? rawMapped.map(s => String(s).toLowerCase().trim())
        : String(rawMapped || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);

      const directSuppId = String(p.supplier_id || p.supplier || p.supplier_slug || '').toLowerCase();
      const directSuppList = Array.isArray(p.supplier_ids || p.suppliers)
        ? (p.supplier_ids || p.suppliers).map(s => String(s).toLowerCase().trim())
        : directSuppId.split(',').map(s => s.trim()).filter(Boolean);

      return (
        mappedList.includes(suppId) ||
        mappedList.includes(suppSlug) ||
        mappedList.includes(suppName) ||
        directSuppList.includes(suppId) ||
        directSuppList.includes(suppSlug) ||
        directSuppList.includes(suppName)
      );
    }).map(p => ({
      key: (p.sku || p.product_sku || p.slug || p.name || '').toLowerCase(),
      product: p.name || 'Product',
      category: p.category_name || p.category || 'General',
      price: `₹${p.price || p.selling_price || 0}`,
      lastSupplied: p.lastUpdated || p.created_at || 'Recently'
    }));

    return matched;
  }, [supplierData, refreshKey, suppId, suppSlug, suppName]);

  const handleOpenModal = () => {
    // Pre-populate currently associated products
    const currentKeys = products.map(p => p.key);
    setSelectedProductKeys(currentKeys);
    setSearchTerm('');
    setIsModalOpen(true);
  };

  const handleNavigateToAddProduct = () => {
    setIsModalOpen(false);
    navigate('/dashboard/add-product', {
      state: {
        supplier: supplierData,
        supplier_id: supplierData?.id || supplierData?.supp_slug || '',
        supplier_name: supplierData?.supp_name || ''
      }
    });
  };

  const handleSaveAssociations = () => {
    try {
      const suppMap = JSON.parse(localStorage.getItem('product_suppliers_map') || '{}');
      const suppTarget = supplierData?.supp_slug || supplierData?.id || supplierData?.supp_name || 'RS';

      // For every dummy product, update association
      (dummyProducts || []).forEach(p => {
        const pKey = (p.sku || p.product_sku || p.slug || p.name || '').toLowerCase();
        let existing = suppMap[pKey] || [];
        if (!Array.isArray(existing)) {
          existing = String(existing).split(',').map(s => s.trim()).filter(Boolean);
        }

        if (selectedProductKeys.includes(pKey)) {
          if (!existing.includes(suppTarget)) {
            existing.push(suppTarget);
          }
          if (suppId && !existing.includes(suppId)) existing.push(suppId);
          if (suppSlug && !existing.includes(suppSlug)) existing.push(suppSlug);
          if (suppName && !existing.includes(suppName)) existing.push(suppName);
        } else {
          existing = existing.filter(s => s !== suppTarget && s !== suppId && s !== suppSlug && s !== suppName);
        }

        suppMap[pKey] = existing;
      });

      localStorage.setItem('product_suppliers_map', JSON.stringify(suppMap));
      setRefreshKey(prev => prev + 1);
      toast.success('Products associated successfully with supplier');
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      toast.error('Failed to save associations');
    }
  };

  const toggleProductSelection = (key) => {
    setSelectedProductKeys(prev => 
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  const availableProducts = useMemo(() => {
    const list = Array.isArray(dummyProducts) ? dummyProducts : [];
    if (!searchTerm.trim()) return list;
    const lower = searchTerm.toLowerCase();
    return list.filter(p => 
      String(p.name || '').toLowerCase().includes(lower) ||
      String(p.category || p.category_name || '').toLowerCase().includes(lower) ||
      String(p.sku || p.product_sku || '').toLowerCase().includes(lower)
    );
  }, [searchTerm]);

  const columns = [
    {
      header: 'PRODUCT',
      accessor: 'product',
      minWidth: '120px',
      headerClassName: "pl-8",
      cellClassName: "pl-8 font-medium text-gray-800"
    },
    {
      header: 'CATEGORY',
      accessor: 'category',
      minWidth: '120px',
      render: (row) => (
        <div className='bg-[#e5edf8] px-3 py-0.5 border border-bordrColor rounded-full inline-block text-xs text-[#1447E6] font-medium'>
          <p>{row.category}</p>
        </div>
      )
    },
    { header: 'PRICE', accessor: 'price', minWidth: '100px' },
    { header: 'LAST SUPPLIED', accessor: 'lastSupplied', minWidth: '120px' },
  ];

  return (
    <>
      <Card>
        <div className='flex items-center justify-between p-4 border-b border-gray-100'>
          <div className='flex items-center gap-2'>
            <CubeIcon width={20} height={20} stroke={'#000'} />
            <h1 className='font-normal text-[16px] text-dark leading-4'>Products Supplied ({products.length})</h1>
          </div>
          {canAddProduct && (
            <button
              type='button'
              onClick={handleOpenModal}
              className='flex items-center gap-1.5 px-3 py-1.5 bg-[#00A63E] hover:bg-green-700 text-white rounded-xl text-xs font-medium transition cursor-pointer shadow-sm'
            >
              <PlusIcon width={14} height={14} stroke={'#fff'} />
              Add Product
            </button>
          )}
        </div>

        <DataTable
          data={products}
          columns={columns}
          showPagination={false}
          maxHeight="300px"
          hideScrollBar={false}
          emptyMessage={
            canAddProduct
              ? "No products supplied yet. Click 'Add Product' to associate a product."
              : "No products supplied yet."
          }
        />
      </Card>

      {/* Associate / Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">Associate Products</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Select products supplied by <span className="font-medium text-gray-800">{supplierData?.supp_name || 'this supplier'}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Search & Create New Button */}
            <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-2.5 items-center justify-between bg-gray-50/50">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search catalog products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A63E] transition"
                />
              </div>

              <button
                type="button"
                onClick={handleNavigateToAddProduct}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#00A63E] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Create New Product
              </button>
            </div>

            {/* Products List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {availableProducts.length === 0 ? (
                <div className="py-12 text-center text-sm text-gray-500">
                  No products found matching "{searchTerm}"
                </div>
              ) : (
                availableProducts.map((p) => {
                  const pKey = (p.sku || p.product_sku || p.slug || p.name || '').toLowerCase();
                  const isChecked = selectedProductKeys.includes(pKey);

                  return (
                    <div
                      key={pKey || p.id}
                      onClick={() => toggleProductSelection(pKey)}
                      className={`flex items-center justify-between p-3 rounded-xl border transition cursor-pointer ${
                        isChecked
                          ? 'border-[#00A63E] bg-emerald-50/40'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center border transition ${
                            isChecked
                              ? 'bg-[#00A63E] border-[#00A63E] text-white'
                              : 'border-gray-300 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">{p.name}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[11px] text-gray-500">{p.sku || 'SKU-N/A'}</span>
                            <span className="text-gray-300">•</span>
                            <span className="text-[11px] text-gray-600 font-medium">₹{p.price || p.selling_price || 0}</span>
                          </div>
                        </div>
                      </div>

                      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium border border-blue-100 shrink-0">
                        {p.category || p.category_name || 'General'}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between p-4 border-t border-gray-100 bg-gray-50">
              <span className="text-xs text-gray-500 font-medium">
                {selectedProductKeys.length} product(s) selected
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-100 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveAssociations}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#00A63E] hover:bg-green-700 rounded-xl shadow-xs transition cursor-pointer"
                >
                  Save Associated Products
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ProductsSupplied

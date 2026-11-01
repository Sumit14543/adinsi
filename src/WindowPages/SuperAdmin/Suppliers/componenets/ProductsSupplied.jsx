import React, { useMemo } from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { CubeIcon, PlusIcon } from '../../../../assets/SvgIcons/SvgIcons'
import DataTable from '../../../../components/DeshBoardComponents/DataTable'
import { useNavigate } from 'react-router-dom'
import { dummyProducts } from '../../../../lib/dummyData'
import { useAuth } from '../../../../hooks/useAuth'

const ProductsSupplied = ({ supplierData }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const rawRole = String(user?.user_type || user?.role || '').trim().toUpperCase();
  const isSuperAdmin = ['SA', 'SUPER_ADMIN'].includes(rawRole);

  // Find products associated with this supplier
  const products = useMemo(() => {
    if (!supplierData) return [];
    
    const suppId = String(supplierData.id || '').toLowerCase();
    const suppSlug = String(supplierData.supp_slug || '').toLowerCase();
    const suppName = String(supplierData.supp_name || '').toLowerCase();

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
      product: p.name || 'Product',
      category: p.category_name || p.category || 'General',
      price: `₹${p.price || p.selling_price || 0}`,
      lastSupplied: p.lastUpdated || p.created_at || 'Recently'
    }));

    return matched;
  }, [supplierData]);

  const handleAddProduct = () => {
    navigate('/dashboard/add-product', {
      state: {
        supplier: supplierData,
        supplier_id: supplierData?.id || supplierData?.supp_slug || '',
        supplier_name: supplierData?.supp_name || ''
      }
    });
  };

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
    <Card>
      <div className='flex items-center justify-between p-4 border-b border-gray-100'>
        <div className='flex items-center gap-2'>
          <CubeIcon width={20} height={20} stroke={'#000'} />
          <h1 className='font-normal text-[16px] text-dark leading-4'>Products Supplied ({products.length})</h1>
        </div>
        {isSuperAdmin && (
          <button
            type='button'
            onClick={handleAddProduct}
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
        emptyMessage={isSuperAdmin ? "No products supplied yet. Click 'Add Product' to associate a product." : "No products supplied yet"}
      />
    </Card>
  )
}

export default ProductsSupplied

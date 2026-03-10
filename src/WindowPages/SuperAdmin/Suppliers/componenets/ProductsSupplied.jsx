import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { CubeIcon } from '../../../../assets/SvgIcons/SvgIcons'
import DataTable from '../../../../components/DeshBoardComponents/DataTable'

const ProductsSupplied = () => {
  // Sample data
 const products = [
    // Vegetables
    { product: 'Tomatoes', category: 'Vegetables', price: '₱30/kg', lastSupplied: '12 Feb 2026' },
    { product: 'Onions', category: 'Vegetables', price: '₱35/kg', lastSupplied: '12 Feb 2026' },
    { product: 'Potatoes', category: 'Vegetables', price: '₱25/kg', lastSupplied: '10 Feb 2026' },
    { product: 'Cauliflower', category: 'Vegetables', price: '₱40/kg', lastSupplied: '08 Feb 2026' },
    { product: 'Cabbage', category: 'Vegetables', price: '₱20/kg', lastSupplied: '08 Feb 2026' },
    { product: 'Carrots', category: 'Vegetables', price: '₱28/kg', lastSupplied: '07 Feb 2026' },
    { product: 'Bell Peppers', category: 'Vegetables', price: '₱45/kg', lastSupplied: '06 Feb 2026' },
    { product: 'Eggplant', category: 'Vegetables', price: '₱22/kg', lastSupplied: '05 Feb 2026' },
    { product: 'Broccoli', category: 'Vegetables', price: '₱38/kg', lastSupplied: '04 Feb 2026' },
    { product: 'Spinach', category: 'Vegetables', price: '₱15/bunch', lastSupplied: '03 Feb 2026' },
    
    // Fruits
    { product: 'Bananas', category: 'Fruits', price: '₱25/kg', lastSupplied: '12 Feb 2026' },
    { product: 'Apples', category: 'Fruits', price: '₱60/kg', lastSupplied: '11 Feb 2026' },
    { product: 'Oranges', category: 'Fruits', price: '₱55/kg', lastSupplied: '10 Feb 2026' },
    { product: 'Mangoes', category: 'Fruits', price: '₱80/kg', lastSupplied: '09 Feb 2026' },
    { product: 'Pineapple', category: 'Fruits', price: '₱45/pc', lastSupplied: '08 Feb 2026' },
    
    // Grains
    { product: 'Rice', category: 'Grains', price: '₱45/kg', lastSupplied: '07 Feb 2026' },
    { product: 'Corn', category: 'Grains', price: '₱35/kg', lastSupplied: '06 Feb 2026' },
    
    // Dairy
    { product: 'Fresh Milk', category: 'Dairy', price: '₱60/L', lastSupplied: '05 Feb 2026' },
    { product: 'Eggs', category: 'Dairy', price: '₱8/pc', lastSupplied: '04 Feb 2026' },
    
    // Meat
    { product: 'Chicken', category: 'Meat', price: '120/kg', lastSupplied: '03 Feb 2026' },
];

  const columns = [
    { header: 'PRODUCT', accessor: 'product', minWidth: '120px',
        headerClassName:"pl-8",
        cellClassName:"pl-8"
     },
    { header: 'CATEGORY', accessor: 'category', minWidth: '120px',
        render: (row) => (
            <div className='bg-[#e5edf8] px-3 border border-bordrColor rounded-full inline-block text-sm text-[#1447E6] '>
                <p>{row.category}</p>
            </div>
        )
     },
    { header: 'PRICE', accessor: 'price', minWidth: '100px' },
    { header: 'LAST SUPPLIED', accessor: 'lastSupplied', minWidth: '120px' },
    
  ];

  
  return (
    <Card>
      <div className='flex items-center gap-2 p-4'>
        <CubeIcon width={20} height={20} stroke={'#000'} />
        <h1 className='font-normal text-[16px] text-dark leading-4'>Products Supplied ({products.length})</h1>
      </div>

      <DataTable
        data={products}
        columns={columns}
        showPagination={false} // Since you only have 5 items
        maxHeight="300px"
        hideScrollBar={false}
      />
    </Card>
  )
}

export default ProductsSupplied
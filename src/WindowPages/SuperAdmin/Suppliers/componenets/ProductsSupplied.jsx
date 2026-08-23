import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { CubeIcon } from '../../../../assets/SvgIcons/SvgIcons'
import DataTable from '../../../../components/DeshBoardComponents/DataTable'

const ProductsSupplied = () => {
  const products = [];

  const columns = [
    {
      header: 'PRODUCT',
      accessor: 'product',
      minWidth: '120px',
      headerClassName: "pl-8",
      cellClassName: "pl-8"
    },
    {
      header: 'CATEGORY',
      accessor: 'category',
      minWidth: '120px',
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
        showPagination={false}
        maxHeight="300px"
        hideScrollBar={false}
        emptyMessage="No products supplied yet"
      />
    </Card>
  )
}

export default ProductsSupplied

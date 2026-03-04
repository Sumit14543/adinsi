import React, { useState } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Card from '../DeliveryPartners/components/Card'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { AlertIcon, CubeIcon, PlusIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'
import SelectProductModal from './components/SelectProductModal'
import { CgClose } from 'react-icons/cg'
import ConfirmRequest from './components/ConfirmRequest'

const CreateWriteOff = () => {
  const [products, setProducts] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false)
  const [productInputs, setProductInputs] = useState({})
  const [generalNotes, setGeneralNotes] = useState('')

  const handleAddProductClick = () => {
    setIsModalOpen(true)
  }

  const handleSelectProducts = (selectedProducts) => {
    // Add new products to existing list (avoid duplicates by ID)
    const newProducts = selectedProducts.filter(
      newProduct => !products.some(existingProduct => existingProduct.id === newProduct.id)
    )

    if (newProducts.length > 0) {
      setProducts([...products, ...newProducts])

      // Initialize input values for new products
      const newInputs = {}
      newProducts.forEach(product => {
        newInputs[product.id] = {
          quantity: '',
          reason: '',
          notes: ''
        }
      })
      setProductInputs(prev => ({ ...prev, ...newInputs }))

      toast.success(`${newProducts.length} product${newProducts.length > 1 ? 's' : ''} added to write-off`)
    } else {
      toast.info('Selected products are already in the list')
    }
  }

  const handleRemoveProduct = (productId) => {
    setProducts(products.filter(p => p.id !== productId))
    // Remove input data for this product
    const newInputs = { ...productInputs }
    delete newInputs[productId]
    setProductInputs(newInputs)
    toast.info('Product removed')
  }

  const handleQuantityChange = (productId, value) => {
    setProductInputs(prev => ({
      ...prev,
      [productId]: { ...prev[productId], quantity: value }
    }))
  }

  const handleReasonChange = (productId, value) => {
    setProductInputs(prev => ({
      ...prev,
      [productId]: { ...prev[productId], reason: value }
    }))
  }

  const handleNotesChange = (productId, value) => {
    setProductInputs(prev => ({
      ...prev,
      [productId]: { ...prev[productId], notes: value }
    }))
  }

  const calculateTotals = () => {
    const totalProducts = products.length

    // Calculate total quantity from input values (not from stock)
    const totalQuantity = Object.keys(productInputs).reduce((sum, productId) => {
      const quantity = parseInt(productInputs[productId]?.quantity) || 0
      return sum + quantity
    }, 0)

    // Calculate total value loss (price × quantity)
    const totalValueLoss = products.reduce((sum, product) => {
      const quantity = parseInt(productInputs[product.id]?.quantity) || 0
      return sum + (product.price * quantity)
    }, 0)

    return { totalProducts, totalQuantity, totalValueLoss }
  }

  const { totalProducts, totalQuantity, totalValueLoss } = calculateTotals()

  const handleSubmitClick = () => {
    if (products.length > 0) {
      // Check if all required fields are filled
      const allFieldsFilled = products.every(product =>
        productInputs[product.id]?.quantity &&
        productInputs[product.id]?.reason
      )

      if (allFieldsFilled) {
        // Open confirmation modal instead of submitting directly
        setIsConfirmModalOpen(true)
      } else {
        toast.error('Please fill all required fields for each product')
      }
    }
  }

  const handleConfirmSubmit = () => {
    // Here you would make your API call to submit the request
    toast.success('Write-Off Request Submitted Successfully')
    // Reset form after submission
    setProducts([])
    setProductInputs({})
    setGeneralNotes('')
  }

  return (
    <div className='w-full h-full px-5 py-3 gap-4 flex flex-col overflow-y-auto hide-scrollbar bg-gray-50'>
      {/* Header */}
      <div className='flex items-center justify-between px-4'>
        <div className='flex items-center gap-3'>
          <BackButton fallbackPath="/dashboard/stock-writeoff" />
          <Title
            title={'Create Write-Off Request'}
            des={`Record damaged, expired, or lost inventory items`}
            titleClassName={'text-[24px]'}
            desClassName={'font-normal text-[16px] text-[#7E6F67]'}
          />
        </div>
      </div>

      {/* Body */}
      <div className='grid grid-cols-[2fr_0.9fr] gap-4'>
        {/* Left Section */}
        <div>
          <Card>
            {/* Header */}
            <div className='flex items-center justify-between mb-4'>
              <Title
                title={'Products to Write-Off'}
                des={'Add products that need to be written off'}
                titleClassName={'text-[20px]'}
                desClassName={'text-[#4A5565] text-sm'}
              />
              <HeaderButton
                icon={<PlusIcon width={16} height={16} />}
                className={'bg-[#00A63E] rounded-lg text-white px-4 py-2'}
                title={'Add Product'}
                hoverClass='hover:bg-green-700'
                onClick={handleAddProductClick}
              />
            </div>

            {/* Products List / Empty State */}
            {products.length > 0 ? (
              <div className='space-y-3 max-h-150 overflow-y-auto pr-2'>
                {products.map((product) => {
                  const quantity = parseInt(productInputs[product.id]?.quantity) || 0
                  const valueImpact = product.price * quantity

                  return (
                    <div key={product.id} className='border-2 relative flex gap-3 border-[#E9ECF0] rounded-lg p-4 bg-white hover:bg-gray-50 transition-colors'>
                      <div className='w-12 h-12 rounded-xl flex justify-center items-center bg-[#FFE2E2]'>
                        <CubeIcon width={24} height={24} stroke={'#E7000B'} />
                      </div>

                      <div className='w-full'>
                        <h1 className='font-bold text-dark text-[18px] leading-7'>{product.name}</h1>

                        {/* Available Stock and Price Info */}
                        <div className='flex items-center gap-3 mt-1 mb-3'>
                          <p className="text-sm font-normal text-[#4A5565]">
                            Available: <span className="font-medium">{product.stock} {product.unit}</span>
                          </p>
                          <p className="text-sm font-normal text-[#4A5565]">
                            Price: <span className="font-medium">₹{product.price}/{product.unit}</span>
                          </p>
                        </div>

                        {/* Quantity and Reason in same line */}
                        <div className='flex items-center gap-3 mb-3'>
                          {/* Quantity Input - Required */}
                          <div className='flex-1'>
                            <label className='text-xs font-medium text-[#4A5565] block mb-1'>
                              Quantity <span className='text-red-500'>*</span>
                            </label>
                            <input
                              type='number'
                              min='1'
                              max={product.stock}
                              value={productInputs[product.id]?.quantity || ''}
                              onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                              placeholder='Enter quantity'
                              className='w-full p-2 border-2 border-transparent focus:border-[#E9ECF0] outline-none bg-[#F3F3F5] focus:bg-white rounded-lg text-sm'
                              required
                            />
                          </div>

                          {/* Reason Input - Required */}
                          <div className='flex-1'>
                            <label className='text-xs font-medium text-[#4A5565] block mb-1'>
                              Reason <span className='text-red-500'>*</span>
                            </label>
                            <select
                              value={productInputs[product.id]?.reason || ''}
                              onChange={(e) => handleReasonChange(product.id, e.target.value)}
                              className='w-full p-2 border-2 border-[#E9ECF0] rounded-lg text-sm focus:outline-none bg-white'
                              required
                            >
                              <option value=''>Select reason</option>
                              <option value='damaged'>Damaged</option>
                              <option value='expired'>Expired</option>
                              <option value='lost'>Lost</option>
                              <option value='stolen'>Stolen</option>
                              <option value='quality-issues'>Quality Issues</option>
                              <option value='other'>Other</option>
                            </select>
                          </div>
                        </div>

                        {/* Notes - Optional (next line) */}
                        <div className='w-full'>
                          <label className='text-xs font-medium text-[#4A5565] block mb-1'>
                            Notes <span className='text-gray-400'>(optional)</span>
                          </label>
                          <input
                            type='text'
                            placeholder='Add additional notes...'
                            value={productInputs[product.id]?.notes || ''}
                            onChange={(e) => handleNotesChange(product.id, e.target.value)}
                            className='w-full p-2 border-2 border-transparent bg-[#F3F3F5] focus:bg-white focus:border-[#E9ECF0] rounded-lg text-sm focus:outline-none'
                          />
                          <div className='border-t p-2 flex items-center justify-between w-full mt-5 border-bordrColor'>
                            <p className='font-normal text-sm text-[#4A5565]'>Value Impact</p>
                            <h1 className='font-bold text-[18px] text-[#E7000B] leading-7'>₹{valueImpact}</h1>
                          </div>
                        </div>
                      </div>

                      {/* Close Button */}
                      <div
                        onClick={() => handleRemoveProduct(product.id)}
                        className='w-8 h-8 absolute right-2 top-2 rounded-full bg-white hover:bg-gray-100 flex justify-center items-center cursor-pointer'
                      >
                        <CgClose className='w-4 h-4 text-[#4A5565]' />
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className='border-2 border-dashed gap-3 py-10 justify-between items-center flex flex-col border-[#E9ECF0] rounded-lg p-8 text-center'>
                <AlertIcon width={40} height={40} stroke={'#99A1AF'} />
                <h1 className='font-normal text-[16px] text-[#4A5565] leading-6'>No products added yet</h1>
                <HeaderButton
                  icon={<PlusIcon width={16} height={16} stroke={'#000'} />}
                  className={'bg-white mt-3 py-2 rounded-lg text-dark border-2 border-[#E9ECF0] font-medium'}
                  title={'Add Your First Product'}
                  titleClass={'text-dark'}
                  hoverClass='hover:bg-gray-50'
                  onClick={handleAddProductClick}
                />
              </div>
            )}
          </Card>
        </div>

        {/* Right Section */}
        <Card className='p-5'>
          <h1 className='font-bold text-[20px] text-dark leading-7'>Write-Off Summary</h1>

          <div className='mt-6 gap-4 flex flex-col'>
            <div className='flex justify-between border-b border-[#eaecf0] items-center pb-3'>
              <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Total Products</h1>
              <h1 className='font-bold text-dark text-[24px]'>{totalProducts}</h1>
            </div>

            <div className='flex justify-between border-b border-[#eaecf0] items-center pb-3'>
              <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Total Quantity</h1>
              <h1 className='font-bold text-dark text-[24px]'>{totalQuantity}</h1>
            </div>

            <div className='flex justify-between border-b border-[#eaecf0] items-center pb-3'>
              <h1 className='font-normal text-sm text-[#4A5565] leading-5'>Total Value Loss</h1>
              <h1 className='font-bold text-[#E7000B] text-[24px]'>₹{totalValueLoss}</h1>
            </div>
          </div>

          <h1 className='font-bold text-[16px] mt-5 text-dark leading-7'>General Notes</h1>
          <textarea
            placeholder='Add overall notes about this write-off...'
            value={generalNotes}
            onChange={(e) => setGeneralNotes(e.target.value)}
            className='border-2 w-full mt-2 p-3 text-sm focus:outline-none focus:border-[#00A63E] border-[#E9ECF0] rounded-lg resize-y min-h-25'
            rows={4}
          />

          <HeaderButton
            className={`bg-[#00A63E] mt-4 py-3 w-full rounded-lg text-white font-medium ${products.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            title={'Submit Write-Off Request'}
            hoverClass={products.length > 0 ? 'hover:bg-green-700' : ''}
            disabled={products.length === 0}
            onClick={handleSubmitClick}
          />

          <HeaderButton
            className={'bg-white mt-3 py-3 w-full rounded-lg text-dark border-2 border-[#E9ECF0] font-medium'}
            title={'Cancel'}
            titleClass={'text-dark'}
            hoverClass='hover:bg-gray-50'
            onClick={() => {
              setProducts([])
              setProductInputs({})
              setGeneralNotes('')
              toast.info('Cancelled')
            }}
          />
        </Card>
      </div>

      <SelectProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectProducts={handleSelectProducts}
      />
      
      <ConfirmRequest
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleConfirmSubmit}
        products={products}
        productInputs={productInputs}
        totalValueLoss={totalValueLoss}
        totalQuantity={totalQuantity}
        totalProducts={totalProducts}
        generalNotes={generalNotes}
      />
    </div>
  )
}

export default CreateWriteOff
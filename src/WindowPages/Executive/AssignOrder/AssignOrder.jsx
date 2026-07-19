import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import { BagIcon } from '../../../assets/SvgIcons/SvgIcons'
import { Search, Trash2, Plus, Minus } from 'lucide-react'


const dummyProducts = [
  { id: 1, name: 'Organic Green Tea', price: 249, image: '', stock: 50 },
  { id: 2, name: 'Cold Pressed Coconut Oil', price: 399, image: '', stock: 30 },
  { id: 3, name: 'Almond Honey Granola', price: 199, image: '', stock: 75 },
  { id: 4, name: 'Spiced Masala Chai', price: 179, image: '', stock: 40 },
  { id: 5, name: 'Quinoa Pasta', price: 299, image: '', stock: 25 },
  { id: 6, name: 'Dark Chocolate Bar 70%', price: 149, image: '', stock: 60 },
]

const AssignOrder = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const customer = location.state?.customer || null
  const fromRegister = location.state?.fromRegister || false

  const [customerName, setCustomerName] = useState(fromRegister ? '' : (customer?.name || ''))
  const [customerPhone, setCustomerPhone] = useState(customer?.phone || '')
  const [customerEmail, setCustomerEmail] = useState(fromRegister ? '' : (customer?.email || ''))
  const [customerAddress, setCustomerAddress] = useState(fromRegister ? '' : (customer?.address || ''))
  const [pincode, setPincode] = useState('')
  const [productSearch, setProductSearch] = useState('')
  const [cart, setCart] = useState([])
  const [paymentMethod, setPaymentMethod] = useState('cod')

  const DELIVERY_FEE = 40

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const total = subtotal + (subtotal > 0 ? DELIVERY_FEE : 0)

  const filteredProducts = dummyProducts.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase())
  )

  const handleAddToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    setProductSearch('')
  }

  const handleQuantityChange = (productId, delta) => {
    setCart(prev =>
      prev.map(item =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }

  const handleRemoveFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId))
  }

  const handlePlaceOrder = () => {
    if (cart.length === 0) return
    navigate('/dashboard/order-success', {
      state: {
        customer,
        subtotal,
        deliveryFee: DELIVERY_FEE,
        total,
        paymentMethod,
        fromRegister,
        tabOverride: fromRegister ? 'register-new-user' : undefined
      }
    })
    toast.success('Order placed successfully!')
  }

  return (
    <div className="p-6 w-full pb-16">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        {!fromRegister && <BackButton fallbackPath="/dashboard/customer-lookup" />}
        <div>
          <h1 className="font-inter font-semibold text-2xl text-[#24374C]">
            {fromRegister ? 'Register User Profile' : 'Create Assisted Order'}
          </h1>
          <p className="font-inter text-sm text-[#7F808D]">
            {fromRegister ? 'Register and Place order on behalf of customer' : 'Place order on behalf of customer'}
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column - Wider */}
        <div className="w-full lg:w-[70%] space-y-6">

          {/* Customer Information Card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <h2 className="font-inter font-semibold text-lg text-[#24374C] mb-4">
              {fromRegister ? 'Register User Profile' : 'Customer Information'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block font-inter text-xs text-[#7F808D] mb-1">Name</label>
                <input
                  type="text"
                  value={fromRegister ? customerName : (customer?.name || '')}
                  onChange={fromRegister ? (e) => setCustomerName(e.target.value) : undefined}
                  readOnly={!fromRegister}
                  placeholder={fromRegister ? 'Enter name' : ''}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 font-inter text-sm text-[#24374C] outline-none focus:border-[#3DA459] focus:ring-2 focus:ring-[#ACE1B9] transition"
                />
              </div>
              <div>
                <label className="block font-inter text-xs text-[#7F808D] mb-1">Phone Number</label>
                <input
                  type="text"
                  value={fromRegister ? customerPhone : (customer?.phone || '')}
                  onChange={fromRegister ? (e) => setCustomerPhone(e.target.value.replace(/\D/g, '').slice(0, 10)) : undefined}
                  readOnly={!fromRegister}
                  placeholder={fromRegister ? 'Enter phone number' : ''}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 font-inter text-sm text-[#24374C] outline-none focus:border-[#3DA459] focus:ring-2 focus:ring-[#ACE1B9] transition"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block font-inter text-xs text-[#7F808D] mb-1">Address</label>
              <input
                type="text"
                value={fromRegister ? customerAddress : (customer?.address || '')}
                onChange={fromRegister ? (e) => setCustomerAddress(e.target.value) : undefined}
                readOnly={!fromRegister}
                placeholder={fromRegister ? 'Enter address' : ''}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 font-inter text-sm text-[#24374C] outline-none focus:border-[#3DA459] focus:ring-2 focus:ring-[#ACE1B9] transition"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-inter text-xs text-[#7F808D] mb-1">Email</label>
                <input
                  type="text"
                  value={customerEmail}
                  onChange={fromRegister ? (e) => setCustomerEmail(e.target.value) : undefined}
                  readOnly={!fromRegister}
                  placeholder={fromRegister ? 'Enter email' : ''}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 font-inter text-sm text-[#24374C] outline-none focus:border-[#3DA459] focus:ring-2 focus:ring-[#ACE1B9] transition"
                />
              </div>
              <div>
                <label className="block font-inter text-xs text-[#7F808D] mb-1">Pincode</label>
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder={fromRegister ? 'Enter pincode' : 'Enter pincode'}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 font-inter text-sm text-[#24374C] outline-none focus:border-[#3DA459] focus:ring-2 focus:ring-[#ACE1B9] transition"
                />
              </div>
            </div>
          </div>

          {/* Add Products Card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <h2 className="font-inter font-semibold text-lg text-[#24374C] mb-4">
              Add Products
            </h2>
            <div className="relative mb-4">
              <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2.5 focus-within:border-[#3DA459] focus-within:ring-2 focus-within:ring-[#ACE1B9] transition">
                <Search size={16} className="text-[#99A1AF]" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search products by name..."
                  className="w-full outline-none bg-transparent font-inter text-sm text-[#24374C] placeholder-[#AEB0BB]"
                />
              </div>
            </div>

            {/* Product Cards Grid */}
            <div className="max-h-[336px] overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pr-1">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 border border-gray-200 rounded-xl p-3"
                >
                  <div className="w-16 h-16 rounded-lg bg-[#F3F4F6] flex-shrink-0 flex items-center justify-center text-xl">
                    🛍️
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-inter text-sm font-medium text-[#24374C] truncate">
                      {product.name}
                    </p>
                    <p className="font-inter text-sm text-[#3DA459] font-semibold mt-1">
                      ₹{product.price}
                    </p>
                    <p className="font-inter text-xs text-[#7F808D] mt-0.5">
                      Stock: {product.stock}
                    </p>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex items-center justify-center w-9 h-9 rounded-full bg-[#3DA459] text-white hover:bg-green-700 transition-colors flex-shrink-0"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Narrower */}
        <div className="w-full lg:w-[30%] space-y-6">

          {/* Cart Card - on top */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <h2 className="font-inter font-semibold text-lg text-[#24374C] mb-4">
              Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})
            </h2>
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8">
                <BagIcon width={38} height={38} stroke="#7F808D" />
                <p className="font-inter text-sm text-[#7F808D] text-center mt-3">
                  cart is empty
                </p>
              </div>
            ) : (
              <div className="max-h-[300px] overflow-y-auto space-y-3 pr-1">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 border border-gray-100 rounded-xl p-3"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#F3F4F6] flex-shrink-0 flex items-center justify-center text-lg">
                      🛍️
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-inter text-sm font-medium text-[#24374C] truncate">
                        {item.name}
                      </p>
                      <p className="font-inter text-sm text-[#3DA459] font-semibold mt-0.5">
                        ₹{item.price}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleQuantityChange(item.id, -1)}
                        disabled={item.quantity <= 1}
                        className="flex items-center justify-center w-6 h-6 rounded-full border border-gray-200 text-[#7F808D] hover:bg-gray-50 disabled:opacity-40 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-inter text-sm font-medium text-[#24374C] w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item.id, 1)}
                        className="flex items-center justify-center w-6 h-6 rounded-full border border-gray-200 text-[#7F808D] hover:bg-gray-50 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                      <button
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="flex items-center justify-center w-6 h-6 rounded-full text-red-500 hover:bg-red-50 transition-colors ml-1"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Payment Method Card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <h2 className="font-inter font-semibold text-lg text-[#24374C] mb-4">
              Payment Method
            </h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-4 h-4 accent-[#3DA459]"
                />
                <div>
                  <span className="font-inter text-sm text-[#24374C]">Cash on Delivery</span>
                  <p className="font-inter text-xs text-[#7F808D] mt-0.5">Pay when order is delivered</p>
                </div>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="wallet"
                  checked={paymentMethod === 'wallet'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-4 h-4 accent-[#3DA459]"
                />
                <div>
                  <span className="font-inter text-sm text-[#24374C]"> Wallet</span>
                  <p className="font-inter text-xs text-[#7F808D] mt-0.5">Pay via Wallet</p>
                </div>
              </label>
            </div>
          </div>

          {/* Order Summary Card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <h2 className="font-inter font-semibold text-lg text-[#24374C] mb-4">
              Order Summary
            </h2>
            <div className="space-y-3 font-inter text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#7F808D]">Subtotal</span>
                <span className="text-[#24374C] font-medium">₹{subtotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#7F808D]">Delivery Fee</span>
                <span className="text-[#24374C] font-medium">
                  {subtotal > 0 ? `₹${DELIVERY_FEE}` : '₹0'}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex items-center justify-between">
                <span className="text-[#24374C] font-semibold">Total</span>
                <span className="text-[#24374C] font-bold text-lg">₹{total}</span>
              </div>
            </div>
            <button
              onClick={handlePlaceOrder}
              disabled={cart.length === 0}
              className="mt-5 w-full bg-[#3DA459] hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-inter font-medium text-sm px-4 py-3 rounded-xl transition-colors"
            >
              Place Assign Order
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AssignOrder

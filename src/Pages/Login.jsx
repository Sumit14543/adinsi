import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth';
import { Eye, EyeOff, AlertCircle, ShoppingBagIcon, TruckIcon, Briefcase } from 'lucide-react'
import { toast } from 'sonner'

// Images (keeping your exact imports)
import loginImage from '../../src/assets/images/LoginScreenImage.png'
import logo from '../../src/assets/images/logo.png'
import adinci from '../../src/assets/images/Adinci.png'
import { InventryIcon, SuppliersIcon, UserIcon } from '../assets/SvgIcons/SvgIcons'
import { getApiError } from '../lib/error'

const Login = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false
  })

  const { login, error, clearError, user } = useAuth()
  const navigate = useNavigate()

  // Demo credentials
  const demoCredentials = [
    {
      role: 'super-admin',
      icon: <UserIcon width={20} height={20} stroke={'#3DA459'} />,
      username: 'superadmin@adinsi.com', password: 'askme123', label: 'Super Admin',
    },
    {
      role: 'operations-manager',
      icon: <Briefcase width={20} height={20} stroke={'#3DA459'} />,
      username: 'om@adinsi.com', password: 'askme123', label: 'Central Hub Admin',
    },
    {
      role: 'hub-inventory-manager',
      icon: <InventryIcon width={20} height={20} stroke={'#3DA459'} />,
      username: 'im@adinsi.com', password: 'askme@123', label: 'Hub Inventory Manager',
    },
    {
      role: 'store-manager',
      icon: <SuppliersIcon width={20} height={20} stroke={'#3DA459'} />,
      username: 'cs3@adinsi.com', password: 'askme@123', label: 'Store Manager',
    },
    {
      role: 'store-inventory-manager',
      icon: <ShoppingBagIcon width={20} height={20} stroke={'#3DA459'} />,
      username: 'storeinventory@adinsi.com', password: 'askme123', label: 'Store Inventory Manager',
    },
    {
      role: 'customer',
      icon: <TruckIcon width={20} height={20} stroke={'#3DA459'} />,
      username: 'customer@adinsi.com', password: 'askme123', label: 'Customer',
    },
  ]

  const [selectedRole, setSelectedRole] = useState(demoCredentials[0])

  const matchedCred = demoCredentials.find(
    c => c.username.toLowerCase() === (formData.username || '').trim().toLowerCase()
  )
  const currentRoleLabel = matchedCred?.label || selectedRole?.label || 'Super Admin'

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, navigate])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    if (name === 'username') {
      const match = demoCredentials.find(c => c.username.toLowerCase() === value.trim().toLowerCase())
      if (match) setSelectedRole(match)
    }
    if (error) clearError()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()
    setIsLoading(true)

    try {
      const result = await login(formData.username, formData.password)
      if (result.success) {
        toast.success('Login Successful')
      } else {
        toast.error(result.error || "Login failed")
      }
    } catch (err) {
      console.error('Login error:', err)
      toast.error(getApiError(err))
    } finally {
      setIsLoading(false)
    }
  }

  const fillDemoCredentials = (cred) => {
    setSelectedRole(cred)
    setFormData({
      username: cred.username,
      password: cred.password,
      rememberMe: false
    })
    clearError()
  }

  // Handle forgot password click
  const handleForgotPassword = () => {
    navigate('/reset-password')
  }

  return (
    <div className='grid grid-cols-[2.5fr_3fr] w-full h-screen'>
      {/* left div */}
      <div className='bg-linear-to-b from-[#F0FCF2] via-[#E8F8DF] to-[#ACE1B9]'>
        <div className='ml-17 mt-19'>
          {/* logo */}
          <div className='flex items-start gap-1'>
            <img
              src={logo}
              alt='Image'
              className='w-18 h-13 object-bottom'
            />
            <div>
              <img
                src={adinci}
                alt='Image'
                className='w-22 h-4 object-bottom mt-2'
              />
              <p className='font-inter font-normal text-[10px] leading-3.5 mt-1 text-[#7E6F67]'>Store Admin</p>
            </div>
          </div>

          <h1 className='font-inter font-semibold mt-3 text-[#24374C] text-[44px] leading-13'>
            Smart Inventory &<br />Store Management
          </h1>
          <p className='font-inter font-normal text-[#3A4757] mt-5 text-2xl leading-8'>
            Manage stock, suppliers and<br /> operations efficiently.
          </p>
        </div>
        <img
          src={loginImage}
          alt='Image'
          className='w-full h-115 object-bottom'
        />
      </div>

      {/* right div */}
      <div className='bg-white flex flex-col items-center justify-center'>
        <div className='w-full flex flex-col items-center'>
          <h1 className='font-inter font-semibold text-[44px] text-[#24374C] leading-11'>
            Welcome Back
          </h1>
          <p className='font-inter font-normal text-2xl text-[#7F808D] mt-4 leading-8'>
            Login as {currentRoleLabel}
          </p>

          {/* Error Message */}
          {error && (
            <div className='w-[70%] mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3'>
              <AlertCircle className='w-5 h-5 text-red-500 mt-0.5 shrink-0' />
              <div>
                <p className='text-red-800 font-medium'>Login Failed</p>
                <p className='text-red-600 text-sm mt-1'>{error}</p>
              </div>
            </div>
          )}

          <div className='border w-[70%] bg-white px-10 py-10 mt-10 rounded-2xl border-bordrColor shadow-lg'>
            <form onSubmit={handleSubmit}>
              <div className='flex flex-col relative'>
                <label className='font-inter font-medium text-[#2C2C2C] text-[20px]'>Email</label>
                <input
                  type="email"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder='Enter your email address'
                  className='bg-[#FAFAFA] border-0.75 block p-3 border rounded-lg border-[#E0E0E0] placeholder:text-[18px] font-inter font-normal placeholder:text-black/60 mt-2 focus:outline-none focus:ring-2 focus:ring-[#3DA459] focus:border-transparent'
                  required
                  disabled={isLoading}
                />
              </div>

              <div className='flex flex-col relative mt-4'>
                <label className='font-inter font-medium text-[#2C2C2C] text-[20px]'>Password</label>
                <div className='relative'>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder='Enter your password'
                    className='bg-[#FAFAFA] border-0.75 block w-full p-3 border rounded-lg border-[#E0E0E0] placeholder:text-[18px] font-inter font-normal placeholder:text-black/60 mt-2 focus:outline-none focus:ring-2 focus:ring-[#3DA459] focus:border-transparent pr-12'
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 bottom-3"
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-gray-400" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Forgot Password Link - Updated to use navigate function */}
              <p
                onClick={handleForgotPassword}
                className='cursor-pointer text-right mt-6 text-[18px] text-[#737773] font-inter font-medium leading-4 hover:text-[#3DA459] transition-colors'
              >
                Forgot Password?
              </p>

              <button
                type="submit"
                disabled={isLoading}
                className='bg-[#3DA459] w-full mt-10 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed'
              >
                <p className='font-inter font-medium text-[20px] text-white'>
                  {isLoading ? 'Logging in...' : 'Login'}
                </p>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Demo credentials buttons */}
      <div className='absolute flex gap-3 right-10 top-5'>
        {demoCredentials.map((cred, index) => {
          const isSelected = (formData.username && cred.username.toLowerCase() === formData.username.toLowerCase()) || (!formData.username && selectedRole?.username === cred.username);
          return (
            <div
              key={index}
              onClick={() => fillDemoCredentials(cred)}
              className={`w-10 h-10 rounded-full shadow-lg flex justify-center items-center cursor-pointer transition-all ${
                isSelected
                  ? 'bg-[#3DA459] text-white ring-2 ring-[#3DA459] ring-offset-2'
                  : 'bg-white hover:bg-gray-100'
              }`}
              title={`Use ${cred.label} account`}
            >
              {React.cloneElement(cred.icon, {
                stroke: isSelected ? '#FFFFFF' : '#3DA459'
              })}
            </div>
          );
        })}
      </div>
    </div>
  )
}

export default Login
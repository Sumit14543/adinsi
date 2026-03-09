import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, Lock, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'
import { BiLeftArrow, BiLeftArrowAlt } from 'react-icons/bi'

const ResetPassword = () => {
    const [step, setStep] = useState(1) // 1: Reset Password, 2: Verify OTP, 3: Create New Password
    const [email, setEmail] = useState('')
    const [otp, setOtp] = useState(['', '', '', '', '', ''])
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const navigate = useNavigate()

    // Handle email submission
    const handleSendOtp = (e) => {
        e.preventDefault()
        if (!email) {
            toast.error('Please enter your email address')
            return
        }
        setIsLoading(true)
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false)
            setStep(2)
            toast.success(`OTP sent to ${email}`)
        }, 1500)
    }

    // Handle OTP verification
    const handleVerifyOtp = (e) => {
        e.preventDefault()
        const otpValue = otp.join('')
        if (otpValue.length !== 6) {
            toast.error('Please enter complete 6-digit OTP')
            return
        }
        setIsLoading(true)
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false)
            setStep(3)
            toast.success('Email verified successfully')
        }, 1500)
    }

    // Handle password reset
    const handleResetPassword = (e) => {
        e.preventDefault()

        // Validation
        if (newPassword !== confirmPassword) {
            toast.error('Passwords do not match')
            return
        }

        if (newPassword.length < 8) {
            toast.error('Password must be at least 8 characters')
            return
        }

        if (!/[A-Z]/.test(newPassword)) {
            toast.error('Password must contain at least one uppercase letter')
            return
        }

        if (!/[0-9]/.test(newPassword)) {
            toast.error('Password must contain at least one number')
            return
        }

        setIsLoading(true)
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false)
            toast.success('Password reset successfully! Please login with your new password')
            navigate('/login')
        }, 1500)
    }

    // Handle OTP input change
    const handleOtpChange = (index, value) => {
        if (value.length > 1) return // Prevent multiple digits

        const newOtp = [...otp]
        newOtp[index] = value
        setOtp(newOtp)

        // Auto-focus next input
        if (value !== '' && index < 5) {
            const nextInput = document.getElementById(`otp-${index + 1}`)
            if (nextInput) nextInput.focus()
        }
    }

    // Handle OTP keydown (backspace)
    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
            const prevInput = document.getElementById(`otp-${index - 1}`)
            if (prevInput) prevInput.focus()
        }
    }

    // Handle resend OTP
    const handleResendOtp = () => {
        toast.success(`New OTP sent to ${email}`)
    }

    // Go back to login
    const handleBackToLogin = () => {
        navigate('/login')
    }

    // Go back to previous step
    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1)
        } else {
            navigate('/login')
        }
    }

    return (
        <div className='min-h-screen bg-linear-to-b from-[#F0FCF2] via-[#E8F8DF] to-[#ACE1B9] flex items-center justify-center p-4'>
            <div className='bg-white rounded-3xl shadow-2xl w-full max-w-xl p-8 md:p-10'>



                {/* Step 1: Reset Password */}
                {step === 1 && (
                    <>
                        <div className='text-center mb-8'>
                            <h1 className='font-inter font-semibold text-3xl text-[#24374C] mb-3'>
                                Reset Password
                            </h1>
                            <p className='font-inter text-[#3A4757] text-sm leading-relaxed'>
                                Enter your registered email address,<br />
                                We will send an OTP to verify your identity.
                            </p>
                        </div>

                        <form onSubmit={handleSendOtp}>
                            <div className='mb-6'>
                                <label className='font-inter font-medium text-[#2C2C2C] text-sm block mb-2'>
                                    Email
                                </label>
                                <div className='relative'>
                                    <Mail className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400' />
                                    <input
                                        type='email'
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder='Enter your email address'
                                        className='w-full pl-10 pr-4 py-3 border border-[#E0E0E0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3DA459] focus:border-transparent font-inter text-sm'
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            <button
                                type='submit'
                                disabled={isLoading}
                                className='w-full bg-[#3DA459] text-white py-3.5 rounded-xl font-inter font-medium text-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4'
                            >
                                {isLoading ? 'Sending...' : 'Send OTP'}
                            </button>
                        </form>
                    </>
                )}

                {/* Step 2: Verify OTP */}
                {step === 2 && (
                    <>
                        <div className='text-center mb-8'>
                            <h1 className='font-inter font-semibold text-3xl text-[#24374C] mb-3'>
                                Verify Your Email
                            </h1>
                            <p className='font-inter text-[#3A4757] text-sm'>
                                Enter the 6-digit code sent to<br />
                                <span className='font-medium text-[#24374C]'>{email}</span>
                            </p>
                        </div>

                        <form onSubmit={handleVerifyOtp}>
                            <div className='flex justify-between gap-2 mb-6'>
                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        id={`otp-${index}`}
                                        type='text'
                                        value={digit}
                                        onChange={(e) => handleOtpChange(index, e.target.value)}
                                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                        className='w-12 h-12 border border-[#E0E0E0] rounded-lg text-center text-xl font-semibold focus:outline-none focus:ring-2 focus:ring-[#3DA459] focus:border-transparent'
                                        maxLength={1}
                                        disabled={isLoading}
                                    />
                                ))}
                            </div>

                            <div className='text-center mb-6'>
                                <p className='font-inter text-sm text-[#3A4757]'>
                                    Didn't receive the code?{' '}
                                    <button
                                        type='button'
                                        onClick={handleResendOtp}
                                        className='text-[#3DA459] hover:text-green-700 font-medium'
                                    >
                                        Resend OTP
                                    </button>
                                </p>
                            </div>

                            <button
                                type='submit'
                                disabled={isLoading}
                                className='w-full bg-[#3DA459] text-white py-3.5 rounded-xl font-inter font-medium text-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                            >
                                {isLoading ? 'Verifying...' : 'Verify OTP'}
                            </button>
                        </form>
                    </>
                )}

                {/* Step 3: Create New Password */}
                {step === 3 && (
                    <>
                        <div className='text-center mb-8'>
                            <div className='flex justify-center mb-4'>
                                <CheckCircle className='w-12 h-12 text-[#3DA459]' />
                            </div>
                            <h1 className='font-inter font-semibold text-3xl text-[#24374C] mb-3'>
                                Create New Password
                            </h1>
                            <p className='font-inter text-[#3A4757] text-sm'>
                                Your identity has been verified.<br />
                                Please create new password for your account.
                            </p>
                        </div>

                        <form onSubmit={handleResetPassword}>
                            {/* New Password */}
                            <div className='mb-4'>
                                <label className='font-inter font-medium text-[#2C2C2C] text-sm block mb-2'>
                                    New Password
                                </label>
                                <div className='relative'>
                                    <Lock className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400' />
                                    <input
                                        type={showNewPassword ? 'text' : 'password'}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        placeholder='Enter new password'
                                        className='w-full pl-10 pr-12 py-3 border border-[#E0E0E0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3DA459] focus:border-transparent font-inter text-sm'
                                        disabled={isLoading}
                                    />
                                    <button
                                        type='button'
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                        className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
                                    >
                                        {showNewPassword ? 'Hide' : 'Show'}
                                    </button>
                                </div>
                            </div>

                            {/* Confirm Password */}
                            <div className='mb-6'>
                                <label className='font-inter font-medium text-[#2C2C2C] text-sm block mb-2'>
                                    Confirm Password
                                </label>
                                <div className='relative'>
                                    <Lock className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400' />
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder='Re-enter new password'
                                        className='w-full pl-10 pr-12 py-3 border border-[#E0E0E0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3DA459] focus:border-transparent font-inter text-sm'
                                        disabled={isLoading}
                                    />
                                    <button
                                        type='button'
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
                                    >
                                        {showConfirmPassword ? 'Hide' : 'Show'}
                                    </button>
                                </div>
                            </div>

                            {/* Password Requirements */}
                            <div className='bg-gray-50 rounded-xl p-4 mb-6'>
                                <p className='font-inter text-sm font-medium text-[#2C2C2C] mb-2'>
                                    Password must contain:
                                </p>
                                <ul className='space-y-1'>
                                    <li className='font-inter text-xs text-[#3A4757] flex items-center gap-2'>
                                        <span className={`w-1.5 h-1.5 rounded-full ${newPassword.length >= 8 ? 'bg-[#3DA459]' : 'bg-gray-300'}`}></span>
                                        At least 8 characters
                                    </li>
                                    <li className='font-inter text-xs text-[#3A4757] flex items-center gap-2'>
                                        <span className={`w-1.5 h-1.5 rounded-full ${/[A-Z]/.test(newPassword) ? 'bg-[#3DA459]' : 'bg-gray-300'}`}></span>
                                        One uppercase letter
                                    </li>
                                    <li className='font-inter text-xs text-[#3A4757] flex items-center gap-2'>
                                        <span className={`w-1.5 h-1.5 rounded-full ${/[0-9]/.test(newPassword) ? 'bg-[#3DA459]' : 'bg-gray-300'}`}></span>
                                        One number
                                    </li>
                                </ul>
                            </div>

                            <button
                                type='submit'
                                disabled={isLoading}
                                className='w-full bg-[#3DA459] text-white py-3.5 rounded-xl font-inter font-medium text-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                            >
                                {isLoading ? 'Resetting...' : 'Reset Password'}
                            </button>
                        </form>
                    </>
                )}

                {/* Back to Login Link (always visible) */}
                <div className='text-center flex  justify-center mt-6'>
                    <button
                        onClick={handleBackToLogin}
                        className='font-inter text-sm flex items-center justify-center   text-[#3A4757] hover:text-[#3DA459] transition-colors'
                    >
                        <BiLeftArrowAlt className='w-10 h-6' />
                        Back to Login
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ResetPassword
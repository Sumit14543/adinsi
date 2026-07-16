import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { PhoneIcon, ProtectionIcon3 } from '../../../assets/SvgIcons/SvgIcons'
import { User } from 'lucide-react'
import { useDashboard } from '../../../context/DeshBoardContext'

const RegisterNewUser = () => {
  const navigate = useNavigate()
  const { setSelectedTab } = useDashboard()
  const [step, setStep] = useState(1)
  const [mobile, setMobile] = useState('')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [timer, setTimer] = useState(10)
  const [canResend, setCanResend] = useState(false)
  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)]

  const digits = mobile.replace(/\D/g, '')
  const isValidMobile = digits.length === 10
  const isValidOtp = otp.every(d => d !== '')

  useEffect(() => {
    if (step === 2 && timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1)
      }, 1000)
      return () => clearInterval(interval)
    }
    if (timer === 0) {
      setCanResend(true)
    }
  }, [step, timer])

  const handleSendOtp = (e) => {
    e.preventDefault()
    if (!isValidMobile) return
    setStep(2)
    setTimer(10)
    setCanResend(false)
    setOtp(['', '', '', '', '', ''])
  }

  const handleResendOtp = () => {
    setTimer(10)
    setCanResend(false)
    setOtp(['', '', '', '', '', ''])
  }

  const handleOtpChange = (index, value) => {
    if (value && !/^\d$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    if (value && index < 5) {
      otpRefs[index + 1].current?.focus()
    }
  }

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs[index - 1].current?.focus()
    }
  }

  const handleVerifyAndRegister = (e) => {
    e.preventDefault()
    if (!isValidOtp) return
    const customer = {
      name: 'Priya Sharma',
      phone: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`,
      email: 'priya.sharma@gmail.com',
      address: '42, MG Road, Bengaluru',
    }
    setSelectedTab('register-new-user')
    navigate('/dashboard/assign-order', { state: { customer, tabOverride: 'register-new-user', fromRegister: true } })
  }

  return (
    <div className="p-6 h-full w-full pb-[100px] pt-10">
      <div className="flex items-center justify-center mx-auto w-12 h-12 rounded-full bg-[#DBEFE2]">
        {step === 1
          ? <PhoneIcon width={24} height={24} stroke={'#00A63E'} />
          : <ProtectionIcon3 width={24} height={24} stroke={'#00A63E'} />
        }
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-3 mt-6">
        <div className="text-center">
          <h1 className="font-inter font-semibold text-2xl text-[#24374C]">
            {step === 1 ? 'Register New User' : 'OTP Verification'}
          </h1>
          <p className="font-inter text-sm text-[#7F808D]">
            {step === 1
              ? 'Enter mobile number to register a new user'
              : `Enter the 6-digit OTP sent to +91 ${digits.slice(0, 5)} ${digits.slice(5)}`
            }
          </p>
        </div>
      </div>

      {step === 1 && (
        <form
          onSubmit={handleSendOtp}
          className="bg-white border border-gray-200 rounded-2xl p-5 mt-6 max-w-2xl mx-auto"
        >
          <h2 className="font-inter font-semibold text-lg text-[#24374C] mb-4">
            Enter Verification Code
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2.5 focus-within:border-[#3DA459] focus-within:ring-2 focus-within:ring-[#ACE1B9] transition">
              <PhoneIcon width={16} height={16} stroke="#99A1AF" />
              <input
                type="tel"
                inputMode="numeric"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="Enter 10-digit mobile number"
                className="w-full outline-none bg-transparent font-inter text-[#24374C] placeholder-[#AEB0BB]"
              />
            </div>
            <button
              type="submit"
              disabled={!isValidMobile}
              className={`flex items-center justify-center gap-2 bg-[#3DA459] hover:bg-green-700 text-white font-inter font-medium text-sm px-6 py-2.5 rounded-lg transition-all ${
                isValidMobile ? 'opacity-100' : 'opacity-50 cursor-not-allowed'
              }`}
            >
              Continue
            </button>
          </div>
          {!isValidMobile && (
            <p className="font-inter text-xs text-[#7F808D] mt-2">
              Enter all 10 digits to send OTP.
            </p>
          )}
        </form>
      )}

      {step === 2 && (
        <form
          onSubmit={handleVerifyAndRegister}
          className="bg-white border border-gray-200 rounded-2xl p-5 mt-6 max-w-2xl mx-auto"
        >
          <h2 className="font-inter font-semibold text-lg text-[#24374C] mb-4 text-center">
            Enter Verification Code
          </h2>

          <div className="flex items-center justify-center gap-3 mb-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={otpRefs[index]}
                type="tel"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(index, e)}
                className="w-12 h-12 text-center border border-gray-300 rounded-lg text-lg font-inter font-semibold text-[#24374C] outline-none focus:border-[#3DA459] focus:ring-2 focus:ring-[#ACE1B9] transition"
              />
            ))}
          </div>

          <div className="text-center mb-4">
            {canResend ? (
              <p className="font-inter text-sm text-[#7F808D]">
                Didn't receive code?{' '}
                <button
                  type="button"
                  onClick={handleResendOtp}
                  className="text-[#3DA459] font-medium hover:underline"
                >
                  Resend OTP
                </button>
              </p>
            ) : (
              <p className="font-inter text-sm text-[#7F808D]">
                Resend code in <span className="text-[#24374C] font-medium">{timer}s</span>
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isValidOtp}
            className={`w-full flex items-center justify-center gap-2 bg-[#3DA459] hover:bg-green-700 text-white font-inter font-medium text-sm px-6 py-2.5 rounded-lg transition-all ${
              isValidOtp ? 'opacity-100' : 'opacity-50 cursor-not-allowed'
            }`}
          >
            <User size={16} />
            Verify & Register
          </button>
        </form>
      )}
    </div>
  )
}

export default RegisterNewUser

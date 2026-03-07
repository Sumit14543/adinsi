import React, { useState, useEffect } from 'react'
import { CheckCircleIcon, CrossCeircleIcon, RightErrowIcon } from '../../assets/SvgIcons/SvgIcons'
import { ChevronDown } from 'lucide-react'



const StatusBadge = ({ initialStatus = 'Confirmed', onStatusChange }) => {
  const [isStatusOpen, setIsStatusOpen] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState(initialStatus)

  // Update selectedStatus when initialStatus prop changes
  useEffect(() => {
    setSelectedStatus(initialStatus)
  }, [initialStatus])

  const statusOptions = [
    { label: 'Pending', value: 'pending', color: 'text-yellow-500' },
    { label: 'Confirmed', value: 'confirmed', color: 'text-green-500' },
    { label: 'Processing', value: 'processing', color: 'text-blue-500' },
    { label: 'Shipped', value: 'shipped', color: 'text-purple-500' },
    { label: 'Delivered', value: 'delivered', color: 'text-green-600' },
  ]

  // Function to get progress percentage based on status
  const getProgressPercentage = () => {
    switch (selectedStatus) {
      case 'Pending':
        return 20
      case 'Confirmed':
        return 40
      case 'Processing':
        return 60
      case 'Shipped':
        return 80
      case 'Delivered':
        return 100
      default:
        return 0
    }
  }

  // Function to get progress bar color based on status
  const getProgressColor = () => {
    return 'bg-[#6789CE]'
  }

  // Function to determine if a status step is active (completed or current)
  const isStepActive = (step) => {
    const steps = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered']
    const currentIndex = steps.indexOf(selectedStatus)
    const stepIndex = steps.indexOf(step)
    return stepIndex <= currentIndex
  }

  // Function to determine if a step is completed (past steps)
  const isStepCompleted = (step) => {
    const steps = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered']
    const currentIndex = steps.indexOf(selectedStatus)
    const stepIndex = steps.indexOf(step)
    return stepIndex < currentIndex
  }

  // Function to get circle color based on step
  const getCircleColor = (step) => {
    if (!isStepActive(step)) return 'bg-[#F6F5F4]'
    return 'bg-[#6789CE]'
  }

  // Function to get text color inside circle
  const getTextColor = (step) => {
    return isStepActive(step) ? 'text-white' : 'text-gray-500'
  }

  const handleStatusSelect = (status) => {
    setSelectedStatus(status.label)
    setIsStatusOpen(false)
    // Call the parent callback if provided
    if (onStatusChange) {
      onStatusChange(status)
    }
    console.log('Status changed to:', status)
  }

  // Array of step numbers and names
  const stepNumbers = [1, 2, 3, 4, 5]
  const stepNames = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered']

  return (
    <div className='flex px-5 pt-5 pb-8 flex-col bg-light border border-bordrColor rounded-2xl w-full items-center text-sm font-medium text-green-500'>
      <div className='flex flex-row w-full justify-between'>
        <div className='flex flex-row gap-5 items-center relative'>
          <p className='font-inter font-medium text-[16px] text-dark leading-6'>Order Status</p>

          {/* Status Dropdown */}
          <div className="relative">
            {/* Clickable Status Badge */}
            <div
              className='flex flex-row items-center justify-between min-w-30 border border-bordrColor px-2 py-1 rounded-[10px] cursor-pointer hover:bg-gray-50 transition-colors'
              onClick={() => setIsStatusOpen(!isStatusOpen)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setIsStatusOpen(!isStatusOpen)
                }
              }}
            >
              <p className={`font-inter font-medium text-sm leading-5 ${
                selectedStatus === 'Cancelled' ? 'text-red-500' :
                selectedStatus === 'Pending' ? 'text-yellow-500' :
                selectedStatus === 'Delivered' ? 'text-green-600' : 'text-dark'
              }`}>
                {selectedStatus}
              </p>
              <ChevronDown
                className={`transform transition-transform duration-300 ease-in-out ${
                  isStatusOpen ? '-rotate-180' : 'rotate-0'
                }`}
                width={16}
                height={16}
                stroke={'gray'}
              />
            </div>

            {/* Dropdown Menu */}
            {isStatusOpen && (
              <div className="absolute top-full left-0 mt-1 w-full min-w-35 bg-white border border-bordrColor rounded-[10px] shadow-lg z-10">
                {statusOptions.map((option, index) => (
                  <div
                    key={index}
                    className={`
                      px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-inter
                      ${index === 0 ? 'rounded-t-[10px]' : ''}
                      ${index === statusOptions.length - 1 ? 'rounded-b-[10px]' : ''}
                      ${option.label === selectedStatus ? 'bg-gray-50' : ''}
                    `}
                    onClick={() => handleStatusSelect(option)}
                  >
                    <span className={`${option.color}`}>{option.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <button className='flex flex-row gap-2 items-center border border-red-200 rounded-lg px-3 py-1 hover:bg-red-50 transition-colors'>
          <CrossCeircleIcon />
          <p className='text-[#DC2626] text-[16px] font-medium font-inter leading-6'>Cancel Order</p>
        </button>
      </div>

      {/* Progress Bar Section with Circles */}
      <div className='w-full mt-13 px-10 relative'>
        {/* Progress Bar Container with Circles Overlay */}
        <div className='relative w-full'>
          {/* Progress Bar Background */}
          <div className='w-full h-[3px] bg-[#B84F0A29] rounded-full overflow-hidden'>
            <div
              className={`h-full ${getProgressColor()} transition-all duration-500 ease-in-out`}
              style={{ width: `${getProgressPercentage()}%` }}
            />
          </div>

          {/* Circles with Numbers/Check Icons Over Progress Bar */}
          <div className='absolute top-1/2 left-0 w-full flex justify-between transform -translate-y-1/2'>
            {stepNames.map((step, index) => (
              <div
                key={index}
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center
                  ${getCircleColor(step)}
                  transition-all duration-300 
                `}
              >
                {isStepCompleted(step) ? (
                  <CheckCircleIcon />
                ) : (
                  <span className={`text-[14px] font-medium text-[#7E6F67] font-inter leading-4 ${getTextColor(step)}`}>
                    {stepNumbers[index]}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Status Steps Indicator */}
        <div className='flex justify-between mt-8'>
          {stepNames.map((step, index) => (
            <div key={index} className='flex flex-col items-center'>
              <span className='text-[10px] font-inter text-dark font-medium text-[12px] leading-4'>
                {step}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default StatusBadge
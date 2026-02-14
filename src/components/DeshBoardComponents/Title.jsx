import React from 'react'

const Title = ({ orderId = '#ADINSI-002', date = '15 Jan 2024', time = '03:45 pm' }) => {
  return (
    <div className='font-inter font-bold text-2xl text-dark ml-5'>
      <h1>Order {orderId}</h1>
      <p className='font-inter font-normal text-[16px] text-[#7E6F67]'>
        {date}, {time}
      </p>
    </div>
  )
}

export default Title
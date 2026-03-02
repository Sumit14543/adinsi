import React from 'react'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import Card from '../DeliveryPartners/components/Card'
import GRNDetailsCard from './components/GRNDetailsCard'
// import Title from '../../../components/DeshBoardComponents/Title'

const CreateGRN = () => {
  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>


      {/* Hedaer  */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-4'>
          <BackButton fallbackPath='/dashboard/grn' />
          <div className='flex items-center gap-3'>
            <Title title={'Create Goods Receipt Note'}
              des={'Receive inventory from approved purchase orders'}
            />
          </div>
        </div>


      </div>


      {/* body  */}
      <div className=' grid grid-cols-[2fr_0.9fr] gap-3'>

        {/* left   */}
        <GRNDetailsCard />


        {/* Right  */}
        <div></div>

      </div>
    </div>
  )
}

export default CreateGRN
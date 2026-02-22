import React from 'react'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { CheckCircleIcon, CrossCircleIcon } from '../../../assets/SvgIcons/SvgIcons'

const DeliveryPartnerDetails = () => {
  return (
    <div className='p-6 '>

      {/* Header  */}
      <div className=' flex justify-between items-center'>
        <div className=' flex items-center gap-3'>
          <BackButton />
          <Title title={'Amit Patel'} />
         <p className='font-normal text-sm text-[#6A7282]'>Partner ID: 1</p>
        </div>
        <div className='inline-flex  gap-3'>
          <HeaderButton onClick={() => handleReject()} icon={<CrossCircleIcon />} title={'Reject'} titleClass={'text-[#E7000B]'} hoverClass={'hover:bg-gray-100'} className={'bg-[white] border border-[#FFC9C9] rounded-xl'} />

          <HeaderButton onClick={() => handleApproved()} icon={<CheckCircleIcon />} title={'Approve Partner'} hoverClass={'hover:bg-green'} className={'bg-[#00A63E] rounded-xl'} />

        </div>
      </div>
    </div>
  )
}

export default DeliveryPartnerDetails
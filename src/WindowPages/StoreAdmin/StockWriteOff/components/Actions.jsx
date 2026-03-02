import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton'
import { CheckCircleIcon, CrossCeircleIcon, PlusIcon } from '../../../../assets/SvgIcons/SvgIcons'
import { toast } from 'sonner'

const Actions = () => {
  return (
    <Card title={'Actions'} titleClass={'font-bold text-[20px] text-dark leading-7'}>
      <div className='gap-3 flex flex-col mt-3'>
        <HeaderButton
          icon={<CheckCircleIcon width={20} height={20} />}
          className={'bg-[#00A63E] rounded-lg text-white w-full py-3'}
          title={'Approve Write-Off'}
          hoverClass='hover:bg-green-700'
          onClick={()=>toast.success("Approved")}
        />
        <HeaderButton
          icon={<CrossCeircleIcon width={24} height={24} stroke={'#E7000B'} />}
          className={'bg-white rounded-lg border-2 border-[#FFA2A2] w-full py-3 '}
          title={'Reject Write-Off'}
          titleClass={'text-[#E7000B] font-bold text-[16px] leading-6'}
          hoverClass='hover:bg-red-50'
          onClick={()=>toast.error("Rejected")}
        />
        <div className='bg-[#FFF7ED] border-2 px-3 py-2 rounded-xl border-[#FFD6A8]'>
          <span className='text-sm text-[#9F2D00] leading-4 font-bold'>Note:<span className='font-normal'> Approving will immediately adjust inventory levels.</span></span>
        </div>
      </div>


    </Card>
  )
}

export default Actions
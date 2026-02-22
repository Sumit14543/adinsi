import React from 'react'
import BackButton from '../../../components/DeshBoardComponents/BackButton'
import Title from '../../../components/DeshBoardComponents/common/Title'
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton'
import { BlockIcon, CheckCircleIcon, CrossCircleIcon } from '../../../assets/SvgIcons/SvgIcons'
import { toast, Toaster } from 'sonner'
import DeliveryPartnerBadge from './components/DeliveryPartnerBadge'
import ActiveOrders from './components/ActiveOrders'
import SettlementHistory from './components/SettlementHistory'
import Card from './components/Card'
import Financial from './components/Financial'
import Status from './components/Status'
import ContactInformation from './components/ContactInformation'
import VehicleDetails from './components/PartnerVehicleDetails'
import PartnerVehicleDetails from './components/PartnerVehicleDetails'
import Documents from './components/Documents'

const DeliveryPartnerDetails = () => {

  const handleSuspend = () => {
    toast.success('Suspent')


  }
  
  return (
    <div className='p-6 '>
      {/* <Toaster richColors position="bottom-right" /> */}

      {/* Header  */}
      <div className=' flex justify-between items-center'>
        <div className=' flex items-center gap-3'>
          <BackButton />
          <Title title={'Amit Patel'} />
          <p className='font-normal text-sm text-[#6A7282]'>Partner ID: 1</p>
        </div>
        <div className='inline-flex  gap-3'>
          <HeaderButton onClick={() => handleSuspend()} icon={<BlockIcon />} title={'Suspend Partner'} titleClass={'text-[#E7000B]'} hoverClass={'hover:bg-gray-100'} className={'bg-[white] border border-[#FFC9C9] rounded-xl'} />


        </div>
      </div>


      <div className='grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-4 mt-4'> {/* Add gap */}
        {/* left body  */}
        <div className=' flex flex-col gap-4'>
          <DeliveryPartnerBadge/>
          <ActiveOrders/>
          <SettlementHistory/>

          {/* status bdge  */}
         

        </div>
        {/* right body  */}
        <div className='flex flex-col gap-4'>
          <Financial/>
          <Status/>
          <ContactInformation/>
          <PartnerVehicleDetails/>
          <Documents/>
        </div>
      </div>
    </div>
  )
}

export default DeliveryPartnerDetails
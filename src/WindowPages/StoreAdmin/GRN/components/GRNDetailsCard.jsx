import React from 'react'
import Card from '../../DeliveryPartners/components/Card'
import { DusterbeenIcon, KeyBoardIcon, PlusIcon, ScannerIcon } from '../../../../assets/SvgIcons/SvgIcons'
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton'
import { toast } from 'sonner'

const GRNDetailsCard = () => {
    return (
        <div>

            {/* Quick Scan Card  */}

            <Card className="border-2" >
                <div className='flex items-center gap-3'>
                    <ScannerIcon />
                    <h1>Quick Scan</h1>
                </div>
                <div className='mt-8 flex items-center gap-3'>
                    <HeaderButton
                        title={'Start Scan'}
                        icon={<ScannerIcon width={16} height={16} stroke={'#000'} />}
                        className={'bg-white rounded-xl border-bordrColor px-4 border-2'}
                        titleClass={'text-dark font-normal text-sm leading-5'}
                        hoverClass='hover:bg-gray-100'
                        onClick={() => toast.info("Start Scan")}
                    />
                    <HeaderButton
                        title={'Manual Entry'}
                        icon={<KeyBoardIcon width={16} height={16} stroke={'#000'} />}
                        className={'bg-white rounded-xl border-bordrColor px-4 border-2'}
                        titleClass={'text-dark font-normal text-sm leading-5'}
                        hoverClass='hover:bg-gray-100'
                        onClick={() => toast.info("Manual Entry")}
                    />

                </div>
            </Card>


            <Card title={'GRN Details'}>

            </Card>
        </div>
    )
}

export default GRNDetailsCard
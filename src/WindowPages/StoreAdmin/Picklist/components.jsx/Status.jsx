import React, { useState } from 'react'
import HeaderButton from '../../../../components/DeshBoardComponents/common/HeaderButton'
import { BackRoundIcon, CubeWithCheckIcon, DoubleCheckIcon, SelectBoxIcon, TagIcon, WeightIcon } from '../../../../assets/SvgIcons/SvgIcons'
import Card from '../../DeliveryPartners/components/Card';

const StatusScreen = ({ onClick }) => {
    const [status, setStatus] = useState('Verify Items');



    const getState = (state) => {
        switch (state) {
            case 'Verify Items':
                return (<div className='grid grid-cols-[2fr_1fr] gap-4'>
                    <Card>

                    </Card>
                    <Card>

                    </Card>

                </div>);
            case 'Verify Items':
                return (<div></div>);
            case 'Verify Items':
                return (<div></div>);
            case 'Verify Items':
                return (<div></div>);
            case 'Verify Items':
                return (<div></div>);
            default:
                return (<div className='grid grid-cols-[2fr_1fr]'>
                    <Card> <p>default</p>

                    </Card>
                    

                </div>);
        }
    }

    const statusLevel = [
        {
            label: "Verify Items",
            icon: <DoubleCheckIcon width={20} height={20} stroke={'#ffff'} />
        },
        {
            label: "Select Box",
            icon: <SelectBoxIcon width={20} height={20} stroke={'#ffff'} />
        },
        {
            label: "Weight & Notes",
            icon: <WeightIcon width={20} height={20} stroke={'#ffff'} />
        },
        {
            label: "Print Label",
            icon: <TagIcon width={20} height={20} stroke={'#ffff'} />
        },
        {
            label: "Seal & Done",
            icon: <CubeWithCheckIcon width={20} height={20} stroke={'#ffff'} />
        },

    ]
    return (
        <div className='mt-4 gap-5 flex flex-col'>


            {/* headewr  */}
            <div className='flex items-center gap-5 justify-between'>
                <div className='flex items-center gap-5'>
                    <HeaderButton
                        icon={<BackRoundIcon width={20} height={20} stroke={'#000'} />}
                        className='bg-white rounded-xl border-2 border-bordrColor  text-white transition-all'
                        title={'Back to Queue'}
                        titleClass={'text-dark font-medium'}
                        hoverClass='hover:bg-gray-100'
                        onClick={onClick}
                    />
                    <span className='font-inter font-bold text-[16px] text-dark'>ORD-2024-1241</span>
                    <span className='font-inter text-sm text-[#7E6F67] font-normal'>— Karthik Reddy</span>
                    <div className='bg-[#DC28281A] rounded-full px-4 py-1'>
                        <p className='text-[#DC2828] text-xs font-inter font-medium'>EXPRESS</p>
                    </div>
                </div>
                <div>
                    <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>Step 1 of 5</p>
                </div>
            </div>


            {/* state   */}

            <div className='bg-white border-2 border-bordrColor px-10 py-5 rounded-xl flex  justify-between '>

                {
                    statusLevel.map((item, index) => (
                        <div className=' flex items-center gap-3'>
                            <div className='bg-[#00A63E] inline-flex px-5 py-2 rounded-2xl flex-col items-center gap-1'>
                                {item.icon && item.icon}
                                <h1 className='font-inter font-medium text-xs text-white leading-4' >{item.label}</h1>
                            </div>
                            {
                                index < statusLevel.length - 1 && (
                                    <div className='border-t-2 w-27 border-bordrColor' />

                                )
                            }
                        </div>
                    ))
                }

            </div>


            {/* body  */}
            {
                getState(status)
            }


        </div>
    )
}

export default StatusScreen
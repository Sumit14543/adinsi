import React from 'react'
import { PhoneIcon, SendIcon } from '../../assets/SvgIcons/SvgIcons'

const ToggleSideBarButton = ({ toggleSideBar, isExpent }) => {
    return (
        <div 
            onClick={toggleSideBar} 
            className='bg-secondary rounded-full p-3 w-fit cursor-pointer hover:bg-secondary/80 transition-all duration-300'
        >
            <div className={`transform transition-transform duration-300 ${isExpent ? 'rotate-180' : 'rotate-0'}`}>
                {isExpent ? (
                    <SendIcon width={20} height={20} />
                ) : (
                    <PhoneIcon stroke={'#fff'} width={20} height={20} />
                )}
            </div>
        </div>
    )
}

export default ToggleSideBarButton
import React from 'react'
import { Logo, SmallLogo, StoreAdminLogo } from '../../assets/SvgIcons/SvgIcons'
import { useAuth } from '../../context/AuthContext';

export const LogoIcon = ()=>{
    return(
        <div>

        </div>
    )

}
const LogoSection = ({ isExpent ,icon}) => {
    return (
        <div className={`bg-light px-5 ${isExpent ? 'py-4':'py-0'} flex`} >
            {isExpent ? icon : <SmallLogo width={50} height={50} />}
        </div>
    )
}

export default LogoSection


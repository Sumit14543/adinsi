import React from 'react'

const Title = ({ title, des,titleClassName,desClassName}) => {
    return (
        <div>
            <h1 className={`font-inter font-bold text-dark text-3xl leading-9 ${titleClassName}`}>{title || 'Title'}
            </h1>
            {des && <p className={`font-inter font-normal text-[#6A7282] text-[16px] leading-6 ${desClassName}`}>{des || 'Real-time operational visibility'}</p>}
        </div>
    )
}

export default Title
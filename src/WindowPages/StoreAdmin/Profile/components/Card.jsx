import React from 'react'

const Card = ({children,title, color}) => {
    return (
        <div className='bg-white p-5 rounded-xl border-2 border-bordrColor'>
            <div className='flex items-center gap-5 mb-3'>
                <div className={`${color} py-3.5 px-0.75 rounded-full`}></div>
                <h1 className='text-xl font-bold font-inter text-dark'>{title || 'Card Title'} </h1>
               
            </div>
             {children}

        </div>
    )
}

export default Card
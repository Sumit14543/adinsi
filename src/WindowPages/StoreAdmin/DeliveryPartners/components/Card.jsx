import React from 'react'

const Card = ({
    title,
    className,
    titleClass,
    children
}) => {
  return (
    <div className={`bg-light w-full  border border-bordrColor  rounded-2xl px-6 py-6 ${className}`} >
        {title && <h1 className={`text-dark teaxt-[16px] leading-4 font-normal ${titleClass}`}>{ title || `Title`}</h1>}
        {children}
    </div>
  )
}

export default Card
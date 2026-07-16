import React from 'react'

const ExpendIcon = (props) => (
  <svg width="1em" height="1em" viewBox="0 0 32 32" {...props}>
    <path fill="currentColor" d="M7.5 5A2.5 2.5 0 0 0 5 7.5V16h7.23A3.77 3.77 0 0 1 16 19.77V27h8.5a2.5 2.5 0 0 0 2.5-2.5V19a1 1 0 1 1 2 0v5.5a4.5 4.5 0 0 1-4.5 4.5h-17A4.5 4.5 0 0 1 3 24.5v-17A4.5 4.5 0 0 1 7.5 3H13a1 1 0 1 1 0 2zM18 4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v9a1 1 0 1 1-2 0V6.414l-7.293 7.293a1 1 0 0 1-1.414-1.414L25.586 5H19a1 1 0 0 1-1-1" />
  </svg>
)

const MinimizeIcon = (props) => (
  <svg width="1em" height="1em" viewBox="0 0 20 20" {...props}>
    <path fill="currentColor" d="M3.75 11h4.5a.75.75 0 0 1 .743.648L9 11.75v4.5a.75.75 0 0 1-1.493.102L7.5 16.25v-2.69l-4.47 4.47a.75.75 0 0 1-1.133-.976l.073-.084l4.468-4.47H3.75a.75.75 0 0 1-.743-.648L3 11.75a.75.75 0 0 1 .648-.743zh4.5zm14.28-9.03a.75.75 0 0 1 .073.976l-.073.084L13.06 8h3.19a.75.75 0 0 1 .743.648L17 8.75a.75.75 0 0 1-.648.743l-.102.007h-5a.75.75 0 0 1-.743-.648L10.5 8.75v-5a.75.75 0 0 1 1.493-.102L12 3.75v3.188l4.97-4.968a.75.75 0 0 1 1.06 0" />
  </svg>
)

const ToggleSideBarButton = ({ toggleSideBar, isExpent }) => {
    return (
        <div 
            onClick={toggleSideBar} 
            className='bg-secondary rounded-full p-3 w-fit cursor-pointer hover:bg-secondary/80 transition-all duration-300'
        >
            <div className={`transform transition-transform duration-500 ease-in-out ${isExpent ? 'rotate-0' : 'rotate-180'}`}>
                {isExpent ? (
                    <MinimizeIcon width={20} height={20} className="text-white" />
                ) : (
                    <ExpendIcon width={20} height={20} className="text-white" />
                )}
            </div>
        </div>
    )
}

export default ToggleSideBarButton
import React from 'react'
import Header from '../components/DeshboardParts/Header'
import SideBar from '../components/DeshboardParts/SideBar'
import Window from '../components/DeshboardParts/Window'

const Deshboard = () => {
  return (
    <div className=' bg-gray-100 flex flex-row w-full h-screen self-center'>
      <SideBar />

      <div className='flex flex-col w-full h-full'>
        <Header />
        <Window />
      </div>
    </div>
  )
}

export default Deshboard
import React from 'react'
import WebNav from '../components/WebNav'
import { Outlet } from 'react-router-dom'
import Footer from '../components/footer'

const Userlayout = () => {
  return (
    <>
    <WebNav/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default Userlayout
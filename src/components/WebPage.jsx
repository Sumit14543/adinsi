import React from 'react'
import Home from '../Pages/Home'
import Contactus from './Contactus'
import WebNav from './WebNav'
import Footer from './Footer'

const WebPage = () => {
    return (
        <div >
            <WebNav />
            <div className=' '>
                <Home />
                <Contactus />
                <Footer />
            </div>
        </div>
    )
}

export default WebPage
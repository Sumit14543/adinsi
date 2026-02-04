import React from 'react'
import Home from './Home'
import Contactus from './Contactus'
import WebNav from './WebNav'
import Footer from './footer'

const WebPage = () => {
    return (
        <div>
            <WebNav />
            <Home />
            <Contactus />
            <Footer />
        </div>
    )
}

export default WebPage
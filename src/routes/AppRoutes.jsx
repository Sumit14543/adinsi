import React from 'react'
import { Routes, Route } from 'react-router-dom'
import WebPage from '../components/WebPage'
import Login from '../Pages/Login';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={<WebPage />} />
            <Route path='/login' element={<Login/>} />
        </Routes>
    )
}

export default AppRoutes
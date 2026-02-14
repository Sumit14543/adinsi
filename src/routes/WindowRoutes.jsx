import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Orders from '../WindowPages/orders/Orders'
import Deshboard from '../WindowPages/Deshboard/Deshboard'

const WindowRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Deshboard />} />
            <Route path="/orders" element={<Orders />} />
            

        </Routes>
    )
}

export default WindowRoutes
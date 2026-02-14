import React from 'react'

const Deshboard = () => {
    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Stats Cards */}
                <div className="bg-white p-6 rounded-xl shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-700">Total Orders</h3>
                    <p className="text-3xl font-bold text-primary mt-2">1,234</p>
                    <p className="text-sm text-green-500 mt-1">↑ 12% from last month</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-700">Total Revenue</h3>
                    <p className="text-3xl font-bold text-primary mt-2">$45,678</p>
                    <p className="text-sm text-green-500 mt-1">↑ 8% from last month</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-700">Active Users</h3>
                    <p className="text-3xl font-bold text-primary mt-2">567</p>
                    <p className="text-sm text-green-500 mt-1">↑ 5% from last week</p>
                </div>
            </div>
        </div>
    )
}

export default Deshboard
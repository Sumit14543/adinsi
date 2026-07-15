import React from 'react';
import { Outlet } from 'react-router-dom';
import SideBar from '../components/DeshboardParts/SideBar';
import Header from '../components/DeshboardParts/Header';
import { DashboardProvider } from '../context/DeshBoardContext';
import SuperAdminSideBar from '../components/SuperAdminComponents/SuperAdminSideBar';
import CustomerExecutiveSideBar from '../components/CustomerExecutiveSideBar/CustomerExecutiveSideBar';

const ExecutiveLayout = () => {
    return (
        <DashboardProvider>
            <div className='bg-gray-100 flex flex-row w-full h-screen self-center'>
                <CustomerExecutiveSideBar />
                <div className='flex flex-col w-full h-full'>
                    <Header />
                    <div className="flex-1 overflow-auto">
                        <Outlet /> {/* This renders the nested routes */}
                    </div>
                </div>
            </div>
        </DashboardProvider>
    );
};

export default ExecutiveLayout;
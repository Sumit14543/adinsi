import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/DeshboardParts/Header';
import { DashboardProvider } from '../context/DeshBoardContext';
import { useDashboard } from '../../hooks/useDashboard';
import InvanterySideBar from '../components/InvanteryComponents/InvanterySideBar';

const InventeryMangerLayout = () => {
    return (
        <DashboardProvider>
            <div className='bg-gray-100 flex flex-row w-full h-screen'>
                <InvanterySideBar />
                <div className='flex flex-col w-full h-full min-w-0'>
                    {/* <Header /> */}
                    <div className="flex-1 overflow-auto">
                        <Outlet />
                    </div>
                </div>
            </div>
        </DashboardProvider>
    );
};

export default InventeryMangerLayout;
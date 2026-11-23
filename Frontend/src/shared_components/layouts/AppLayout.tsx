import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './NavbarB'
import Sidebar from './Sidebar'

export default function AppLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    return (
        <>
            <Navbar toggleSidebar={toggleSidebar} ></Navbar>
            <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar}></Sidebar>
            <main id="main" className="md:ms-64 p-8 bg-slate-100 min-h-screen">
                <Outlet />
            </main>
        </>
    )
}
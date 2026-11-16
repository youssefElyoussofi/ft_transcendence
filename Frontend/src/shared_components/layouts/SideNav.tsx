import Sidebar from "./Sidebar"
import Navbar from "./NavbarB" 
import { useState } from "react";

interface props{
    children : React.ReactNode
}

export default function SideNav({children} : props)
{
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    return(
        <>
            <Navbar toggleSidebar={toggleSidebar} ></Navbar>
            
            <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar}></Sidebar>
            {
                children
            }
        </>
    )
}
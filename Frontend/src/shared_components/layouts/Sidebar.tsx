import { useState } from "react";

interface SidebarProps {
    isOpen: boolean;
    toggleSidebar: () => void;
}

export default function Sidebar({ isOpen, toggleSidebar }: SidebarProps) {
    const [activeItem, setAchtiveItem] = useState("Today")
    const topMenu = [
        {
            title: "Dashboard",
            icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
        },
        {
            title: "Find a center",
            icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        }
    ]
    const staffMenu = [
        {
            title: "Today",
            icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        },
        {
            title: "Slots",
            icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        },
        {
            title: "Blood stock",
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.5 21a4.5 4.5 0 004.5-4.5c0-3.5-4.5-8.5-4.5-8.5S10 13 10 16.5a4.5 4.5 0 004.5 4.5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 14.5c0-2 2-4.5 2-4.5s-2-2.5-2-2.5-3 3-3 5.5A3.5 3.5 0 008.5 18" />
                </svg>
            )
        },
        {
            title: "Analytics",
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 4v15a1 1 0 001 1h15" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 16v-3m4 3v-6m4 6v-2" />
                </svg>
            )
        }
    ]
    const Administration = [
        {
            title: "Users",
            icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
        },
        {
            title: "Centers",
            icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
        }
    ]
    return (

        <aside className={`flex flex-col justify-between z-10 bg-white w-64 h-screen border-r border-slate-200 fixed top-0 left-0 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
            <div className="px-3">
                <div className="flex items-center px-6 py-6 justify-between">
                    <div className="flex gap-2">
                        <div className="flex items-center justify-center rounded-lg sha bg-brand-500 w-8 h-8 text-white">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" /></svg>
                        </div>
                        <span className="font-bold text-lg text-slate-900">RedDeop</span>
                    </div>
                    <button
                        onClick={toggleSidebar}
                        className="md:hidden  flex items-center justify-center w-8 h-8 text-gray-400 bg-transparent rounded-md hover:bg-gray-700 hover:text-white transition-colors focus:outline-none"
                        aria-label="Close sidebar">
                        <span className="font-bold text-3xl ">X</span>
                    </button>
                </div>

                <nav className="">
                    {
                        topMenu.map((item) => (
                            <button key={item.title}
                                onClick={() => setAchtiveItem(item.title)} type="button"
                                className={`w-full flex items-center px-6 py-3 text-sm font-medium transition-colors text-slate-600 hover:bg-slate-50 hover:rounded-xl gap-1.5 ${activeItem === item.title ? "text-brand-700! bg-red-50/50 border-brand-500 rounded-xl" : ""}`}>
                                <span className={activeItem === item.title ? "text-brand-700" : "text-slate-500"}>
                                    {item.icon}
                                </span>{item.title}</button>
                        ))}
                </nav>
                <div className="px-7 pt-5">
                    <span className="text-sm font-bold text-slate-400 ">CENTER STAFF</span>
                </div>
                <nav>
                    {
                        staffMenu.map((item) => (
                            <button key={item.title} onClick={() => setAchtiveItem(item.title)} type="button"
                                className={`w-full flex items-center px-6 py-3 text-sm font-medium transition-colors text-slate-600 hover:bg-slate-50 hover:rounded-xl gap-1.5 ${activeItem === item.title ? "text-brand-700! bg-red-50/50 border-brand-500 rounded-xl" : ""}`}>
                                <span>{item.icon}</span>
                                {item.title}
                            </button>
                        ))
                    }
                </nav>
                <div className="px-7 pt-5">
                    <span className="text-sm font-bold text-slate-400 ">ADMINISTRATOR</span>
                </div>
                <nav>
                    {
                        Administration.map((item) => (
                            <button key={item.title} type="button" onClick={() => setAchtiveItem(item.title)}
                                className={`w-full flex items-center px-6 py-3 text-sm font-medium transition-colors text-slate-600 hover:bg-slate-50 hover:rounded-xl gap-1.5 ${activeItem === item.title ? "text-brand-700! bg-red-50/50 border-brand-500 rounded-xl" : ""}`}>
                                <span>{item.icon}</span>
                                {item.title}
                            </button>
                        ))
                    }
                </nav>
            </div>
            <div className=" flex items-center px-9 w-full h-20 border-t border-slate-200 gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-brand-600">
                    <span className="text-white font-bold">U</span>
                </div>
                <div className="flex flex-col">
                    <span className="font-bold text-[15px]">Username</span>
                    <span className="text-sm text-slate-500">Center Role</span>
                </div>
                <button className="p-1.5 text-slate-400 hover:text-slate-700 transition-colors rounded-lg border border-slate-200">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                </button>

            </div>
        </aside>
    )
} 
import Sidebar from "../../shared_components/layouts/Sidebar";
import Navbar from "../../shared_components/layouts/NavbarB";
import Card from "../../shared_components/base/Card";

export default function Badge() {

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar></Navbar>
            <Sidebar></Sidebar>
            <div className="md:ml-64 p-8">
                    <div className="flex flex-col">
                        <span className="text-3xl font-bold">My badges</span>
                        <span className="text-sm text-slate-500">Every donation counts. keep going!</span>
                    </div>
                    <Card className="px-4 py-6  mt-8 flex flex-col">
                        <div className="flex justify-between">
                        <div className="flex gap-3 items-center">
                            <div className="h-14 w-14 rounded-xl shadow-md bg-brand-500"></div>
                            <div className="flex flex-col">
                                <span className="text-sm text-slate-400 font-semibold">2 DONATIONS SO FAR</span>
                                <span className="font-bold text-3xl text-slate-800">2</span>

                            </div>
                        </div>
                        <div className="flex flex-col items-center mt-2">
                            <span className="font-semibold text-slate-800">Next badge: Regular Donor</span>
                            <span className="text-slate-400 text-sm">1 more donation(s) to unlock it</span>
                        </div>
                        </div>
                        <div className="relative bg-slate-200 w-full rounded-full h-4 mt-4">
                            <div className="absolute bg-brand-500 min-w-[50%] h-4 rounded-full"></div>
                        </div>
                    </Card>
                    <div className="grid grid-cols-4 gap-3 mt-4">
                        <Card className="flex items-center justify-center h-40">
                            Badge
                        </Card>
                        <Card className="flex items-center justify-center h-40">
                            Badge
                        </Card><Card className="flex items-center justify-center h-40">
                            Badge
                        </Card>

                    </div>             
            </div>
        </div>
    )
}

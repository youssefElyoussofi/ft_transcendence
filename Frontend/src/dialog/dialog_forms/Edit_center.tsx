import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";

export default function EditCenter() {
    return (
        <div className="bg-slate-100 min-h-screen pt-36 px-10 md:px-44 lg:px-64">
            <Card className="px-5 py-3 mx-auto flex flex-col gap-5">
                <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-slate-800">Edit</span>
                    <Button version="secondary" className="px-3! py-2!">
                        <span className="text-slate-800">X</span>
                    </Button>
                </div>
                <form action="" className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                        <label htmlFor="" className="text-sm font-bold text-slate-600">Center name</label>
                        <input type="text" placeholder="Center name..." className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-300" />
                    </div>
                    <div>
                        <label htmlFor="" className="text-sm font-bold text-slate-600">City</label>
                        <input type="text" placeholder="Your city" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none  focus:border-brand-300" />
                    </div>
                    <div>
                        <label htmlFor="" className="text-sm font-bold text-slate-600">Phone number</label>
                        <input type="number" placeholder="Your number" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none  focus:border-brand-300" />
                    </div>
                    <div className="md:col-span-2">
                        <label htmlFor="" className="text-sm font-bold text-slate-600">Adress</label>
                        <input type="text" placeholder="Physical adress" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-300" />
                    </div>
                    <div className="md:col-span-2">
                        <label htmlFor="" className="text-sm font-bold text-slate-600">Opening hours</label>
                        <input type="text" placeholder="Mon-Fri 08:00-16:00" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-300" />
                        <span className="text-slate-400 text-sm font-medium">e.g Mon-Fri 08:00-16:00, Sat 09:00-13:00</span>
                    </div>
                    
                    <div className="flex justify-end gap-3 md:col-span-2">
                        <Button version="secondary">Cancel</Button>
                        <Button version="primary">Save</Button>
                    </div>
                </form>
            </Card>
        </div>
    )
}
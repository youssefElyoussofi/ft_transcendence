import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";
import { useState } from "react";
import Dropdown from "../../shared_components/base/DropDwon";

export default function EditUser() {
    const [blood, setBlood] = useState("DB DATA")
    const [lang, setLang] = useState("DB DATA")
    const [role, setRole] = useState("DB DATA")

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
                    <div>
                        <label htmlFor="" className="text-sm font-bold text-slate-600">E-mail Adress</label>
                        <input type="email" placeholder="exemple@gmail.com" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-300" />
                    </div>
                    <div>
                        <label htmlFor="" className="text-sm font-bold text-slate-600">Full name</label>
                        <input type="email" placeholder="Your name" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none  focus:border-brand-300" />
                    </div>
                    <div>
                        <label htmlFor="" className="text-sm font-bold text-slate-600">Date of birth</label>
                        <input type="date" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none  focus:border-brand-300 text-slate-700" />
                    </div>
                    <div>
                        <label htmlFor="" className="text-sm font-bold text-slate-600">City</label>
                        <input type="text" placeholder="Your city" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none  focus:border-brand-300" />
                    </div>
                    <div>
                        <label htmlFor="" className="text-sm font-bold text-slate-600">Phone number</label>
                        <input type="number" placeholder="Your number" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none  focus:border-brand-300" />
                    </div>
                    <div>
                        <label htmlFor="" className="text-sm font-bold text-slate-600">Blood type</label>
                        <Dropdown options={["A+", "B+"]} value={blood} changement={(blood) => setBlood(blood)} className="w-full"></Dropdown>
                    </div>
                    <div>
                        <label htmlFor="" className="text-sm font-bold text-slate-600">Preffered language</label>
                        <Dropdown value={lang} changement={(newLang) => setLang(newLang)} options={["English", "Francais", "Arab"]} className="w-full"></Dropdown>
                    </div>
                    <div>
                        <label htmlFor="" className="text-sm font-bold text-slate-600">Role</label>
                        <Dropdown value={role} changement={(newRole) => setRole(newRole)} options={["Role1", "Role2", "Role3"]} className="w-full"></Dropdown>
                    </div>
                    <div>
                        <label htmlFor="" className="text-sm font-bold text-slate-600">Center</label>
                        <Dropdown value={role} changement={(newRole) => setRole(newRole)} options={["Center1", "Center2", "Center3"]} className="w-full"></Dropdown>
                        <span className="text-slate-400 text-sm font-medium">Choose the center this staff member works at</span>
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
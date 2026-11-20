import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";
import { useState } from "react";
import Dropdown from "../../shared_components/base/DropDwon";
import { Field, inputClass } from "../../shared_components/base/Firld";

export default function AddUser() {
    const LANG_OPTIONS = [
        { value: 'en', label: 'English' },
        { value: 'fr', label: 'Français' },
        { value: 'ar', label: 'Arab' }
    ]
    const BLOOD_OPTIONS = [
        { value: 'A_POS', label: 'A+' },
        { value: 'B_NEG', label: 'B-' },
    ]
    const ROLE_OPTIONS = [
        { value: 'sdmin', label: 'Admin' },
        { value: 'staff', label: 'Staff' },
    ]
    const CENTERS_OPTIONS = [
        { value: 'C_DB_NAME_1', label: 'db_name_1' },
        { value: 'C_DB_NAME_2', label: 'db_name_2' },
    ]
    const [blood, setBlood] = useState("A+")
    const [lang, setLang] = useState("English")
    const [role, setRole] = useState("Role1")
    const [currCenter, setCenter] = useState("Role1")


    return (
        <div className=" min-h-screen pt-36 px-10 md:px-20 lg:px-36">
            <Card className="px-5 py-3 mx-auto flex flex-col gap-5">
                <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-slate-800">Add</span>
                    <Button version="secondary" className="px-3! py-2!">
                        <span className="text-slate-800">X</span>
                    </Button>
                </div>
                <form onSubmit={e => e.preventDefault()} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Field id="email-user" label="E-mail Adress">
                            <input id="email-user" type="email" placeholder="exemple@gmail.com" className={inputClass}/>
                        </Field>
                    </div>

                    <div>
                        <Field id="full-name" label="Full name">
                            <input id="full-name" type="text" placeholder="Your name" className={inputClass}/>
                        </Field>
                    </div>

                    <div>
                        <Field id="date-of-birth" label="Date of birth">
                            <input id="date-of-birth" type="date" className={`${inputClass} text-slate-700`}/>
                        </Field>
                    </div>

                    <div>
                        <Field id="city" label="City">
                            <input id="city" type="text" placeholder="Your city" className={inputClass}/>
                        </Field>
                    </div>

                    <div>
                        <Field id="phone-number" label="Phone number">
                            <input id="phone-number" type="tel" placeholder="Your number" className={inputClass}/>
                        </Field>
                    </div>

                    <div>
                        <Field id="blood-type" label="Blood type">
                            <Dropdown options={BLOOD_OPTIONS} value={blood} changement={(blood) => setBlood(blood)} className="w-full"/>
                        </Field>
                    </div>

                    <div>
                        <Field id="preferred-language" label="Preffered language">
                            <Dropdown value={lang} changement={(newLang) => setLang(newLang)} options={LANG_OPTIONS} className="w-full"/>
                        </Field>
                    </div>

                    <div>
                        <Field id="role" label="Role">
                            <Dropdown value={role} changement={(newRole) => setRole(newRole)} options={ROLE_OPTIONS} className="w-full"/>
                        </Field>
                    </div>

                    <div>
                        <Field id="center" label="Center" hint="Choose the center this staff member works at">
                            <Dropdown value={currCenter} changement={(newCenter) => setCenter(newCenter)} options={CENTERS_OPTIONS} className="w-full"/>
                        </Field>
                    </div>

                    <div className="flex justify-end gap-3 md:col-span-2">
                        <Button type="button" version="secondary">Cancel</Button>
                        <Button type="submit" version="primary">Save</Button>
                    </div>
                </form>
            </Card>
        </div>
    )
}
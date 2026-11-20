import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";
import { Field, inputClass } from "../../shared_components/base/Firld";

export default function EditCenter() {
    return (
        <div className=" min-h-screen pt-36 px-10 md:px-20 lg:px-36">

            <Card className="px-5 py-3 mx-auto flex flex-col gap-5">
                <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-slate-800">Edit</span>
                    <Button version="secondary" className="px-3! py-2!">
                        <span className="text-slate-800">X</span>
                    </Button>
                </div>
                <form onSubmit={e => e.preventDefault()} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                        <Field id="center-name" label="Center name">
                            <input id="center-name" type="text" placeholder="Center name..." className={inputClass} />
                        </Field>
                    </div>

                    <div>
                        <Field id="center-city" label="City">
                            <input id="center-city" type="text" placeholder="Your city" className={inputClass} />
                        </Field>
                    </div>

                    <div>
                        <Field id="center-phone" label="Phone number">
                            <input id="center-phone" type="tel" autoComplete="tel" placeholder="Your number" className={inputClass} />
                        </Field>
                    </div>

                    <div className="md:col-span-2">
                        <Field id="center-address" label="Address">
                            <input id="center-address" type="text" placeholder="Physical address" className={inputClass} />
                        </Field>
                    </div>

                    <div className="md:col-span-2">
                        <Field id="center-hours" label="Opening hours" hint="e.g Mon-Fri 08:00-16:00, Sat 09:00-13:00">
                            <input id="center-hours" type="text" placeholder="Mon-Fri 08:00-16:00" className={inputClass} />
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
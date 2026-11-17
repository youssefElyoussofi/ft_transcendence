import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";

export default function CancelAppointmentDialog() {
    return (
            <div className="bg-slate-100 min-h-screen pt-36 px-10 md:px-44 lg:px-64">
                <Card className="px-5 py-3 mx-auto flex flex-col gap-5">
                    <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-slate-800">Cancel this appointment?</span>
                        <Button version="secondary">
                            <span className="text-slate-800">X</span>
                        </Button>
                    </div>
                    <span className="text-slate-600 ">
                        Your slot will be given back to another donor. You can book again afterwards.
                    </span>
                    <div className="flex justify-end gap-3">
                        <Button version="secondary">Back</Button>
                        <Button version="delete">Cancel</Button>
                    </div>
                </Card>
            </div>
    )
}
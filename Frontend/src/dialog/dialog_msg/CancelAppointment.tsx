import Button from "../../shared_components/base/Button";
import { Modal } from "../../shared_components/base/Modal";

interface CancelAppointmentDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm?: () => void;
}

export default function CancelAppointmentDialog({ isOpen, onClose, onConfirm }: CancelAppointmentDialogProps) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Cancel this appointment?">
            <div className="flex flex-col gap-5">
                <p className="text-slate-600">
                    Your slot will be given back to another donor. You can book again afterwards.
                </p>
                <div className="flex justify-end gap-3">
                    <Button type="button" version="secondary" onClick={onClose}>
                        Back
                    </Button>
                    <Button type="button" version="delete" onClick={onConfirm ?? onClose}>
                        Cancel
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
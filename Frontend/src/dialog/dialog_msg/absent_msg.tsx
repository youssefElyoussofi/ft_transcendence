import Button from "../../shared_components/base/Button";
import { Modal } from "../../shared_components/base/Modal";

interface MarkAsAbsentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  donorName?: string;
}

export default function MarkAsAbsentDialog({
  isOpen,
  onClose,
  onConfirm,
  donorName = "this donor",
}: MarkAsAbsentDialogProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Mark as absent?">
      <div className="flex flex-col gap-5">
        <p className="text-slate-600">
          This will mark {donorName} as absent for this appointment and free up the slot.
        </p>
        <div className="flex justify-end gap-3">
          <Button type="button" version="secondary" onClick={onClose}>
            Back
          </Button>
          <Button type="button" version="delete" onClick={onConfirm ?? onClose}>
            Mark as absent
          </Button>
        </div>
      </div>
    </Modal>
  );
}
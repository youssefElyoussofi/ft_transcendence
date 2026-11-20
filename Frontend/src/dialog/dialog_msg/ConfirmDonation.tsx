import Button from "../../shared_components/base/Button";
import { Modal } from "../../shared_components/base/Modal";

interface ConfirmDonationProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
}

export default function ConfirmDonation({
  isOpen,
  onClose,
  onConfirm,
}: ConfirmDonationProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm this donation?">
      <div className="flex flex-col gap-5">
        <p className="text-slate-600">
          This records the donation on Nadia Berrada's account and starts their 90-day waiting period.
        </p>
        <div className="flex justify-end gap-3">
          <Button type="button" version="secondary" onClick={onClose}>
            Back
          </Button>
          <Button type="button" version="primary" onClick={onConfirm ?? onClose}>
            Confirm donation
          </Button>
        </div>
      </div>
    </Modal>
  );
}
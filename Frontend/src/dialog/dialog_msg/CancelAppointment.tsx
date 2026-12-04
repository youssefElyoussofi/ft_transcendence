import Button from "../../shared_components/base/Button";
import { Modal } from "../../shared_components/base/Modal";
import { useTranslation } from "react-i18next";

interface CancelAppointmentDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm?: () => void;
}

export default function CancelAppointmentDialog({ isOpen, onClose, onConfirm }: CancelAppointmentDialogProps) {
    const { t } = useTranslation();
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={t('donor.cancelConfirmTitle')}>
            <div className="flex flex-col gap-5">
                <p className="text-slate-600">
                    {t('donor.cancelConfirmText')}
                </p>
                <div className="flex justify-end gap-3">
                    <Button type="button" version="secondary" onClick={onClose}>
                        {t('common.back')}
                    </Button>
                    <Button type="button" version="delete" onClick={onConfirm ?? onClose}>
                        {t('donor.cancelAppointment')}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
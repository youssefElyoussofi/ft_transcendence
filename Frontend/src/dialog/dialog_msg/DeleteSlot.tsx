import { useTranslation } from "react-i18next";
import Button from "../../shared_components/base/Button";
import { Modal } from "../../shared_components/base/Modal";
import Notice from "../../shared_components/base/Notice";

interface DeleteSlotDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    busy: boolean;
    error: string | null;
}

export default function DeleteSlotDialog({ isOpen, onClose, onConfirm, busy, error }: DeleteSlotDialogProps) {
    const { t } = useTranslation();

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={t('staff.deleteSlotConfirmTitle')}>
            <div className="flex flex-col gap-5">
                <p className="text-slate-600">
                    {t('staff.deleteSlotConfirmText')}
                </p>
                <Notice kind="error">{error}</Notice>
                <div className="flex justify-end gap-3">
                    <Button type="button" version="secondary" onClick={onClose}>
                        {t('common.cancel')}
                    </Button>
                    <Button type="button" version="delete" busy={busy} onClick={onConfirm}>
                        {t('common.delete')}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}

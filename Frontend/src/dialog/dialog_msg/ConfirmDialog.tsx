import { useTranslation } from "react-i18next"
import Button from "../../shared_components/base/Button"
import { Modal } from "../../shared_components/base/Modal"
import Notice from "../../shared_components/base/Notice"

interface ConfirmDialogProps {
    open: boolean
    title: string
    text: string
    confirmLabel: string
    busy: boolean
    error: string | null
    onClose: () => void
    onConfirm: () => void
}

export default function ConfirmDialog({ open, title, text, confirmLabel, busy, error, onClose, onConfirm, }: ConfirmDialogProps) {
    const { t } = useTranslation();
    return (
        <Modal isOpen={open} onClose={busy ? () => { } : onClose} title={title}>
            <div className="flex flex-col gap-4">
                <p className="text-sm text-slate-600">{text}</p>

                {error && <Notice kind="error">{error}</Notice>}

                <div className="flex justify-end gap-3 mt-2">
                    <Button type="button" version="secondary" disabled={busy} onClick={onClose}>
                        {t('common.back')}
                    </Button>
                    <Button type="button" version="delete" busy={busy} onClick={onConfirm}>
                        {confirmLabel}
                    </Button>
                </div>
            </div>
        </Modal>
    )
}
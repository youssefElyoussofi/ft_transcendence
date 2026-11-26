import { useTranslation } from "react-i18next";
import Button from "../../shared_components/base/Button";
import { Modal } from "../../shared_components/base/Modal";
import Notice from "../../shared_components/base/Notice";

interface ConfirmDonationProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  donorName: string;
  busy: boolean;
  error: string | null;
}

export default function ConfirmDonation({
  isOpen,
  onClose,
  onConfirm,
  donorName,
  busy,
  error
}: ConfirmDonationProps) {
  const { t } = useTranslation();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('staff.validateConfirmTitle')}>
      <div className="flex flex-col gap-5">
        <p className="text-slate-600">
          {t('staff.validateConfirmText', { name: donorName })}
        </p>
        <Notice kind="error">{error}</Notice>
        <div className="flex justify-end gap-3">
          <Button type="button" version="secondary" onClick={onClose}>
            {t('common.back')}
          </Button>
          <Button type="button" version="primary" busy={busy} onClick={onConfirm}>
            {t('staff.validate')}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

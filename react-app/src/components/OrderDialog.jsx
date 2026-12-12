import { useEffect, useId, useRef } from 'react';

import RequestForm from './RequestForm.jsx';

export default function OrderDialog({ open, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      className="order-dialog"
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={onClose}
    >
      <button
        className="order-dialog__close"
        type="button"
        onClick={onClose}
        aria-label="Закрыть окно"
      >
        <span aria-hidden="true">×</span>
      </button>

      <h2 className="order-dialog__title" id={titleId}>Оставить заявку</h2>

      <RequestForm idPrefix="dialog" />
    </dialog>
  );
}

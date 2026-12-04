import { useEffect, useRef } from "react";
import { useConfirmStore } from "@/store/useConfirmStore";
import { useTranslation } from "@/i18n/useTranslation";
import styles from "./ConfirmModal.module.css";

// Put this once in App. Pages open it with confirm() from useConfirmStore.
export default function ConfirmModal() {
  const { t } = useTranslation();
  const options = useConfirmStore((s) => s.options);
  const close = useConfirmStore((s) => s.close);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // <dialog> gives us for free: dark background, focus inside, Esc key.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (options && !dialog.open) dialog.showModal();
    if (!options && dialog.open) dialog.close();
  }, [options]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="confirm-title"
      aria-describedby="confirm-message"
      onCancel={(e) => {
        e.preventDefault(); // Esc key
        close(false);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close(false); // click outside the box
      }}
    >
      {options && (
        <div className={styles.box}>
          <h2 id="confirm-title" className={styles.title}>
            {options.title}
          </h2>
          <p id="confirm-message" className={styles.message}>
            {options.message}
          </p>
          <div className={styles.buttons}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={() => close(false)}
              autoFocus
            >
              {t.common.cancel}
            </button>
            <button
              type="button"
              className={options.danger ? styles.dangerButton : styles.confirmButton}
              onClick={() => close(true)}
            >
              {options.confirmText}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

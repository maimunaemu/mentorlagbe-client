"use client";

import { useEffect, useRef } from "react";

export function Modal({
  open,
  onClose,
  title,
  children,
  className = "",
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      className={`m-auto max-h-[min(90vh,48rem)] w-[min(92vw,40rem)] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-0 text-[var(--charcoal)] shadow-2xl backdrop:bg-[var(--brand-plum)]/50 ${className}`}
    >
      <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface-card)] px-5 py-4">
        <h2 id="modal-title" className="text-lg font-semibold">
          {title}
        </h2>
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className="grid size-9 place-items-center rounded-lg text-[var(--muted)] hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
        >
          ×
        </button>
      </div>
      <div className="p-5">{children}</div>
    </dialog>
  );
}

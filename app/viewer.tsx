"use client";

import { useEffect, useRef } from "react";

type Props = {
  label: string;
  open: boolean;
  onClose: () => void;
  onStep?: (direction: number) => void;
  children: React.ReactNode;
};

export default function Viewer({
  label,
  open,
  onClose,
  onStep,
  children,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") onStep?.(-1);
        if (e.key === "ArrowRight") onStep?.(1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {open && (
        <div className="viewer">
          <button className="close" onClick={onClose}>
            Close
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}

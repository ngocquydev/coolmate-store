"use client";

import {
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { PROFILE_MODAL_CONFIG } from "./constants/profile-modal";

export interface ProfileModalDialogProps {
  open: boolean;
  title: string;
  onClose: () => void;
  closeAriaLabel?: string;
  children: ReactNode;
}

/** Accessible modal dialog wrapper rendered on the native top layer. */
export function ProfileModalDialog({
  open,
  title,
  onClose,
  closeAriaLabel = PROFILE_MODAL_CONFIG.closeAriaLabel,
  children,
}: ProfileModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!inside) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={handleBackdropClick}
      {...({ closedby: "any" } as Record<string, unknown>)}
      className="m-auto w-[min(520px,92dvw)] rounded-2xl border-0 bg-white p-0 text-zinc-900 shadow-2xl backdrop:bg-black/55"
    >
      <div className="p-6 sm:p-7">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
          <h3 id={titleId} className="text-lg font-bold text-zinc-950">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeAriaLabel}
            className="cursor-pointer rounded-full p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-800"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="pt-5">{children}</div>
      </div>
    </dialog>
  );
}

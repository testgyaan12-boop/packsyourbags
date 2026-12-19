import { X } from "lucide-react";
import {
  useEffect,
  useRef,
  type KeyboardEventHandler,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "../../lib/utils";

type ModalSize = "sm" | "md" | "lg" | "xl";
type ModalVariant = "paper" | "dark";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  size?: ModalSize;
  variant?: ModalVariant;
  panelClassName?: string;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
  hideClose?: boolean;
};

const sizeClasses: Record<ModalSize, string> = {
  sm: "w-[calc(100vw-1.5rem)] max-w-[440px]",
  md: "w-[calc(100vw-1.5rem)] max-w-[580px]",
  lg: "w-[calc(100vw-1.5rem)] max-w-[740px]",
  xl: "w-[calc(100vw-1.25rem)] max-w-[1040px]",
};

export function Modal({
  open,
  onClose,
  labelledBy,
  children,
  size = "md",
  variant = "paper",
  panelClassName,
  onKeyDown,
  hideClose = false,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      return () => {
        document.body.style.overflow = previousOverflow;
        if (dialog.open) {
          dialog.close();
        }
      };
    }

    if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      dialogRef.current?.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={cn("modal-dialog", sizeClasses[size])}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={handleBackdropClick}
      onKeyDown={onKeyDown}
    >
      <div
        className={cn(
          "relative flex max-h-[calc(100dvh-1.5rem)] w-full flex-col overflow-hidden rounded-[28px] border-2 sm:max-h-[90dvh]",
          variant === "dark"
            ? "border-cream-50/15 bg-ocean-950 text-cream-50 shadow-[8px_8px_0_0_rgba(247,189,79,0.85)]"
            : "border-ocean-950 bg-cream-50 text-ocean-950 shadow-[8px_8px_0_0_rgba(7,37,44,0.92)]",
          panelClassName,
        )}
      >
        {hideClose ? null : (
          <button
            type="button"
            aria-label="Close dialog"
            onClick={() => dialogRef.current?.close()}
            className={cn(
              "absolute right-3 top-3 z-30 grid h-11 w-11 place-items-center rounded-full border-2 backdrop-blur transition duration-200 hover:rotate-6",
              variant === "dark"
                ? "border-cream-50/20 bg-ocean-900/90 text-cream-50 hover:bg-cream-50 hover:text-ocean-950"
                : "border-ocean-950/15 bg-cream-50/95 text-ocean-950 hover:border-ocean-950 hover:bg-mango-300",
            )}
          >
            <X className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
          </button>
        )}
        {children}
      </div>
    </dialog>
  );
}

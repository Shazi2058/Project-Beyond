import type { Toast as ToastModel } from "../types/modeltypes";

interface ToastProps {
  toast: ToastModel;
  onClose?: () => void;
}

export function Toast({ toast, onClose }: ToastProps) {
  return (
    <div
      className={`toast toast-${toast.kind}`}
      role="status"
      aria-live="polite"
    >
      <span>
        {toast.icon && <span aria-hidden="true">{toast.icon} </span>}
        {toast.title && <strong>{toast.title}</strong>}
        {toast.body && <span> {toast.body}</span>}
      </span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
        >
          ×
        </button>
      )}
    </div>
  );
}

interface ToastsProps {
  items?: ToastModel[];
  onDismiss?: (id: string) => void;
}

export function Toasts({ items = [], onDismiss }: ToastsProps) {
  return (
    <div className="toast-region" aria-live="polite">
      {items.map((item) => (
        <Toast
          key={item.id}
          toast={item}
          onClose={onDismiss ? () => onDismiss(item.id) : undefined}
        />
      ))}
    </div>
  );
}

export default Toasts;

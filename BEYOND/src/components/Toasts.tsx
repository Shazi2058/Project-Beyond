import React from "react";
import type { Toast as ToastModel } from "../model/types";

export interface ToastsProps {
  items: ToastModel[];
  onDismiss?: (id: string) => void;
}

export function Toasts({ items, onDismiss }: ToastsProps) {
  return (
    <div className="toast-region" aria-live="polite">
      {items.map((item) => (
        <div key={item.id} className={`toast toast-${item.kind}`} role="status">
          <span>
            {item.icon && <span aria-hidden="true">{item.icon} </span>}
            {item.title && <strong>{item.title}</strong>}
            {item.body && (
              <span>
                {item.title ? " — " : ""}
                {item.body}
              </span>
            )}
          </span>
          {onDismiss && (
            <button
              type="button"
              onClick={() => onDismiss(item.id)}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Toasts;

import React from "react";

export interface SaveButtonProps {
  saved?: boolean;
  onToggle: () => void;
  labelSaved?: string;
  labelUnsaved?: string;
}

export function SaveButton({
  saved = false,
  onToggle,
  labelSaved = "Saved",
  labelUnsaved = "Save",
}: SaveButtonProps) {
  return (
    <button
      type="button"
      className={`save-button ${saved ? "is-saved" : ""}`}
      onClick={onToggle}
      aria-pressed={saved}
    >
      <span aria-hidden="true">{saved ? "★" : "☆"}</span>
      {saved ? labelSaved : labelUnsaved}
    </button>
  );
}

export default SaveButton;

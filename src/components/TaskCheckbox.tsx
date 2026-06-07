"use client";

import { useEffect, useState } from "react";

type Props = {
  id: string;
  label: string;
  onChange?: () => void;
};

export function TaskCheckbox({ id, label, onChange }: Props) {
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setChecked(localStorage.getItem(id) === "true");
  }, [id]);

  const update = (next: boolean) => {
    setChecked(next);
    localStorage.setItem(id, String(next));
    window.dispatchEvent(new Event("progress-updated"));
    onChange?.();
  };

  return (
    <label className="checkbox-row">
      <input
        checked={checked}
        onChange={(event) => update(event.target.checked)}
        type="checkbox"
      />
      <span>{label}</span>
    </label>
  );
}

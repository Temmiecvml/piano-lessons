"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { curriculum } from "@/data";

const weekProgress = (weekId: number) => {
  const week = curriculum.find((item) => item.id === weekId);
  if (!week) return 0;
  const total = week.microTasks.length;
  const done = week.microTasks.filter(
    (_, index) => localStorage.getItem(`week-${weekId}-task-${index}`) === "true"
  ).length;
  return total === 0 ? 0 : Math.round((done / total) * 100);
};

export function ProgressDashboard() {
  const [progress, setProgress] = useState<number[]>([]);

  useEffect(() => {
    const refresh = () => setProgress(curriculum.map((week) => weekProgress(week.id)));
    refresh();
    window.addEventListener("progress-updated", refresh);
    return () => window.removeEventListener("progress-updated", refresh);
  }, []);

  const reset = () => {
    if (!confirm("Reset progress?")) return;
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith("week-") || key.startsWith("practice-") || key.startsWith("rubric-")) {
        localStorage.removeItem(key);
      }
    }
    window.dispatchEvent(new Event("progress-updated"));
    setProgress(curriculum.map(() => 0));
  };

  return (
    <section className="section stack">
      <div className="actions">
        <button className="secondary" onClick={reset} type="button">
          Reset progress
        </button>
      </div>
      <div className="grid">
        {curriculum.map((week, index) => (
          <Link className="card stack" href={`/week/${week.id}`} key={week.id}>
            <span className="pill">Week {week.id}</span>
            <h3>{week.title}</h3>
            <div className="progress-bar" aria-label={`Week ${week.id} progress`}>
              <div
                className="progress-fill"
                style={{ width: `${progress[index] ?? 0}%` }}
              />
            </div>
            <strong>{progress[index] ?? 0}% complete</strong>
          </Link>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { recordingRubric } from "@/data";

export function RubricScorer() {
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    const stored = localStorage.getItem("rubric-scores");
    if (stored) setScores(JSON.parse(stored));
  }, []);

  const update = (criterion: string, score: number) => {
    const next = { ...scores, [criterion]: score };
    setScores(next);
    localStorage.setItem("rubric-scores", JSON.stringify(next));
  };

  const total = recordingRubric.criteria.reduce(
    (sum, criterion) => sum + (scores[criterion] ?? 0),
    0
  );

  return (
    <section className="card stack">
      <h2>Weekly self-recording rubric</h2>
      <p>Score each criterion from 1 to 5.</p>
      {recordingRubric.criteria.map((criterion) => (
        <div className="field" key={criterion}>
          <label htmlFor={`rubric-${criterion}`}>{criterion}</label>
          <select
            id={`rubric-${criterion}`}
            onChange={(event) => update(criterion, Number(event.target.value))}
            value={scores[criterion] ?? 0}
          >
            <option value={0}>Not scored</option>
            {[1, 2, 3, 4, 5].map((score) => (
              <option key={score} value={score}>{score}</option>
            ))}
          </select>
        </div>
      ))}
      <strong>Total: {total} / 50</strong>
    </section>
  );
}

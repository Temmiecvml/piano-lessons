"use client";

import { useState } from "react";
import { leftHandPatterns } from "@/data";

export function LeftHandSelector() {
  const [selected, setSelected] = useState(leftHandPatterns[0].name);
  const pattern =
    leftHandPatterns.find((item) => item.name === selected) ?? leftHandPatterns[0];

  return (
    <div className="stack">
      <section className="card controls">
        <div className="field">
          <label htmlFor="pattern">Choose pattern</label>
          <select
            id="pattern"
            onChange={(event) => setSelected(event.target.value)}
            value={selected}
          >
            {leftHandPatterns.map((item) => (
              <option key={item.name}>{item.name}</option>
            ))}
          </select>
        </div>
      </section>
      <section className="card stack">
        <span className="pill">{pattern.chord}</span>
        <h2>{pattern.name}</h2>
        <p className="lead">{pattern.pattern}</p>
        <p><strong>Use:</strong> {pattern.use}</p>
        <p><strong>Matching target song examples:</strong> {pattern.targetSongExamples.join(", ")}</p>
        <p><strong>Common mistake to avoid:</strong> {pattern.commonMistake}</p>
      </section>
      <section className="grid">
        {leftHandPatterns.map((item) => (
          <article className="card stack" key={item.name}>
            <h3>{item.name}</h3>
            <p>{item.chord}: {item.pattern}</p>
            <p><strong>Use:</strong> {item.use}</p>
            <p><strong>Matching target song examples:</strong> {item.targetSongExamples.join(", ")}</p>
            <p><strong>Common mistake to avoid:</strong> {item.commonMistake}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

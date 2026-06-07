"use client";

import { useMemo, useState } from "react";
import { videoCategories, videos } from "@/data";
import { ExternalLink } from "./ExternalLink";

export function VideoLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const lower = query.toLowerCase();
    return videos.filter((video) => {
      const matchesCategory = category === "All" || video.category === category;
      const haystack = [
        video.title,
        video.category,
        video.learn,
        video.ignore,
        video.task,
        video.relatedTargetSongs?.join(" "),
        video.relatedWeeks?.join(" ")
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return matchesCategory && haystack.includes(lower);
    });
  }, [category, query]);

  return (
    <div className="stack">
      <section className="card controls">
        <div className="field">
          <label htmlFor="video-search">Search</label>
          <input
            id="video-search"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by topic, title, task"
            value={query}
          />
        </div>
        <div className="field">
          <label htmlFor="video-category">Category</label>
          <select
            id="video-category"
            onChange={(event) => setCategory(event.target.value)}
            value={category}
          >
            <option>All</option>
            {videoCategories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </section>
      <section className="grid">
        {filtered.map((video) => (
          <article className="card stack" key={video.url}>
            <span className="pill">{video.category}</span>
            <h3>{video.title}</h3>
            <p><strong>Learn:</strong> {video.learn}</p>
            <p><strong>Ignore:</strong> {video.ignore}</p>
            <p><strong>Task:</strong> {video.task}</p>
            {video.secondaryCategory ? (
              <p><strong>Secondary category:</strong> {video.secondaryCategory}</p>
            ) : null}
            {video.relatedWeeks?.length ? (
              <p><strong>Related week:</strong> {video.relatedWeeks.join(", ")}</p>
            ) : null}
            {video.relatedTargetSongs?.length ? (
              <p><strong>Related target song:</strong> {video.relatedTargetSongs.join(", ")}</p>
            ) : null}
            <ExternalLink className="button secondary" href={video.url}>
              Open video
            </ExternalLink>
          </article>
        ))}
      </section>
    </div>
  );
}

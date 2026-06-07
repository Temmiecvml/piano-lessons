import Link from "next/link";
import { ProgressDashboard } from "@/components/ProgressDashboard";
import {
  buildRequirements,
  deploymentInstruction,
  homeContent,
  migrationChecklist,
  targetSongs
} from "@/data";

export default function HomePage() {
  return (
    <div className="page">
      <section className="hero">
        <div className="stack">
          <span className="eyebrow">Song-centered 12-week curriculum</span>
          <h1>{homeContent.title}</h1>
          <p className="lead">{homeContent.heroSubtitle}</p>
          <div className="actions">
            <Link className="button" href="/week/1">{homeContent.ctas[0]}</Link>
            <Link className="button secondary" href="/target-songs">{homeContent.ctas[1]}</Link>
            <Link className="button secondary" href="/practice">{homeContent.ctas[2]}</Link>
            <Link className="button gold" href="/videos">{homeContent.ctas[3]}</Link>
          </div>
        </div>
        <aside className="card stack">
          <h2>7 Target Songs</h2>
          <ul className="list">
            {targetSongs.map((song) => (
              <li key={song.title}>
                {song.title}{song.artist ? ` — ${song.artist}` : ""}
              </li>
            ))}
          </ul>
        </aside>
      </section>
      <section className="grid">
        <article className="card">
          <h2>What You Are Building</h2>
          <ul className="list">
            {homeContent.whatYouAreBuilding.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
        <article className="card">
          <h2>Starting Point</h2>
          <ul className="list">
            {homeContent.startingPoint.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p>{homeContent.learningStrategy}</p>
        </article>
      </section>
      <ProgressDashboard />
      <section className="section grid">
        <article className="card">
          <h2>Migration checklist</h2>
          <ul className="list">
            {migrationChecklist.map((item) => (
              <li key={item.section}>{item.section}: {item.status}</li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h2>Build requirements</h2>
          <ul className="list">
            {buildRequirements.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
        <article className="card">
          <h2>Deployment instruction</h2>
          <ul className="list">
            {deploymentInstruction.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
      </section>
    </div>
  );
}

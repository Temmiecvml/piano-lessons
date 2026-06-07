import { ExternalLink } from "@/components/ExternalLink";
import { targetSongs } from "@/data";

export default function TargetSongsPage() {
  return (
    <div className="page stack">
      <section className="card stack">
        <h1>Target song roadmap</h1>
        <p className="lead">
          These 7 songs and pieces anchor the curriculum. Other songs are optional examples only.
        </p>
      </section>
      <section className="grid">
        {targetSongs.map((song) => (
          <article className="card stack" key={song.title}>
            <span className="pill">{song.type}</span>
            <h2>{song.title}{song.artist ? ` — ${song.artist}` : ""}</h2>
            <p><strong>Purpose:</strong> {song.purpose}</p>
            <p><strong>Skills trained:</strong> {song.skills.join(", ")}</p>
            <p><strong>Simplified starting point:</strong> {song.simplifiedStartingPoint}</p>
            <p><strong>Advanced goal:</strong> {song.advancedGoal}</p>
            <p><strong>Related curriculum weeks:</strong> {song.relatedWeeks.join(", ")}</p>
            <ExternalLink className="button secondary" href={song.youtube}>
              YouTube search link
            </ExternalLink>
          </article>
        ))}
      </section>
    </div>
  );
}

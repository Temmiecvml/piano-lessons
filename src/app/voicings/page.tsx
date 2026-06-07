import { voicings } from "@/data";

export default function VoicingsPage() {
  return (
    <div className="page stack">
      <section className="card stack">
        <h1>Voicing library</h1>
        <p className="lead">Cards for each voicing group from the prompt.</p>
      </section>
      <section className="grid">
        {voicings.map((group) => (
          <article className="card stack" key={group.group}>
            <h2>{group.group}</h2>
            {group.voicings.map((voicing) => (
              <p key={voicing.name}>
                <strong>{voicing.name}:</strong> {voicing.notes}
              </p>
            ))}
          </article>
        ))}
      </section>
    </div>
  );
}

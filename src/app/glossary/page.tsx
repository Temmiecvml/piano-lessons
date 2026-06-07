import { glossary } from "@/data";

export default function GlossaryPage() {
  return (
    <div className="page stack">
      <section className="card stack">
        <h1>Glossary of terms</h1>
      </section>
      <section className="glossary-grid">
        {glossary.map((term) => (
          <article className="card glossary-card" key={term}>
            <h3>{term}</h3>
          </article>
        ))}
      </section>
    </div>
  );
}

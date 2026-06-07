import { glossary } from "@/data";

export default function GlossaryPage() {
  return (
    <div className="page stack">
      <section className="card stack">
        <h1>Glossary of terms</h1>
      </section>
      <section className="grid">
        {glossary.map((term) => (
          <article className="card" key={term}>
            <h2>{term}</h2>
          </article>
        ))}
      </section>
    </div>
  );
}

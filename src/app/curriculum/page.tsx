import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { curriculum } from "@/data";

export default function CurriculumPage() {
  return (
    <div className="page stack">
      <section className="card stack">
        <h1>12-week curriculum overview</h1>
        <p className="lead">
          A structured, practical, micro-task-based training site.
        </p>
        <div className="actions">
          <PrintButton />
        </div>
      </section>
      <section className="curriculum-grid">
        {curriculum.map((week) => (
          <article className="card curriculum-card" key={week.id}>
            <span className="pill">Week {week.id}</span>
            <h3>{week.title}</h3>
            <p>{week.goal}</p>
            <Link className="button secondary" href={`/week/${week.id}`}>
              Open weekly module
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}

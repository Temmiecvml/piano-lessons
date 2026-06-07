import { startingPoint } from "@/data";

export default function StrategyPage() {
  return (
    <div className="page stack">
      <section className="card stack">
        <h1>{startingPoint.title}</h1>
        <p className="lead">{startingPoint.note}</p>
        <p>{startingPoint.strategy}</p>
      </section>
      <section className="grid">
        <article className="card">
          <h2>The learner already has</h2>
          <ul className="list">
            {startingPoint.learnerAlreadyHas.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
        <article className="card">
          <h2>Micro-skill engine</h2>
          <ul className="list">
            {startingPoint.skillEngine.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
      </section>
    </div>
  );
}

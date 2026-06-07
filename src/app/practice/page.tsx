import { PracticePlanner } from "@/components/PracticePlanner";

export default function PracticePage() {
  return (
    <div className="page stack">
      <section className="card stack">
        <h1>Daily practice planner and checklist</h1>
        <p className="lead">
          Select week number, available time, and focus to generate a suggested practice session.
        </p>
      </section>
      <PracticePlanner />
    </div>
  );
}

import { RubricScorer } from "@/components/RubricScorer";
import { recordingRubric } from "@/data";

export default function RecordingPage() {
  return (
    <div className="page stack">
      <section className="card stack">
        <h1>Weekly self-recording rubric</h1>
        <ul className="list">
          {recordingRubric.scoring.map((score) => <li key={score}>{score}</li>)}
        </ul>
      </section>
      <RubricScorer />
    </div>
  );
}

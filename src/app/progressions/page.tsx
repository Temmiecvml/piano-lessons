import { progressions } from "@/data";

export default function ProgressionsPage() {
  return (
    <div className="page stack">
      <section className="card stack">
        <h1>Progression lab</h1>
        <p className="lead">
          Select a progression and see Nashville number, chords in C/F/G/D, use, pop-ballad version, and one tasteful passing option.
        </p>
      </section>
      <section className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nashville number</th>
              <th>C</th>
              <th>F</th>
              <th>G</th>
              <th>D</th>
              <th>Use</th>
              <th>Pop version</th>
              <th>Passing option</th>
              <th>Related target songs/styles</th>
            </tr>
          </thead>
          <tbody>
            {progressions.map((progression) => (
              <tr key={progression.nashville}>
                <td>{progression.nashville}</td>
                <td>{progression.chords.C}</td>
                <td>{progression.chords.F}</td>
                <td>{progression.chords.G}</td>
                <td>{progression.chords.D}</td>
                <td>{progression.use}</td>
                <td>{progression.popVersion}</td>
                <td>{progression.passingOption}</td>
                <td>{progression.relatedTargetSongs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

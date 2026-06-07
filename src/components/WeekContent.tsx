import { ExternalLink } from "./ExternalLink";
import { TaskCheckbox } from "./TaskCheckbox";
import type { CurriculumWeek } from "@/data/types";

const List = ({ title, items }: { title: string; items?: string[] }) =>
  items?.length ? (
    <section className="card stack">
      <h3>{title}</h3>
      <ul className="list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  ) : null;

export function WeekContent({ week }: { week: CurriculumWeek }) {
  return (
    <div className="stack">
      <section className="card stack">
        <span className="pill">Week {week.id}</span>
        <h1>{week.title}</h1>
        <p className="lead">{week.goal}</p>
        {week.primarySongs?.length ? (
          <p><strong>Primary songs:</strong> {week.primarySongs.join(", ")}</p>
        ) : null}
        {week.whyItMatters ? (
          <>
            <h3>Why it matters</h3>
            <p>{week.whyItMatters}</p>
          </>
        ) : null}
      </section>
      <List title="Core progression" items={week.coreProgression} />
      <List title="Skills" items={week.skills} />
      <List title="Sheet music strategy" items={week.sheetMusicStrategy} />
      <List title="Patterns" items={week.patterns} />
      <section className="card stack">
        <h3>Micro tasks</h3>
        {week.microTasks.map((task, index) => (
          <TaskCheckbox
            id={`week-${week.id}-task-${index}`}
            key={task}
            label={task}
          />
        ))}
      </section>
      <List title="Daily practice" items={week.dailyPractice} />
      <List title="Pattern examples in C" items={week.patternExamples} />
      <List title="Example voicings" items={week.exampleVoicings} />
      <List title="Arrangement structure" items={week.arrangementStructure} />
      <List title="Example" items={week.example} />
      {week.rules ? (
        <section className="grid">
          <List title="Use passing chords" items={week.rules.use} />
          <List title="Avoid passing chords" items={week.rules.avoid} />
        </section>
      ) : null}
      <List title="Songs" items={week.songs} />
      <List title="Structure" items={week.structure} />
      <List title="Final deliverables" items={week.finalDeliverables} />
      {week.endingExample ? (
        <section className="card stack">
          <h3>Ending example in C</h3>
          <p>{week.endingExample}</p>
        </section>
      ) : null}
      {week.successTest ? (
        <section className="card stack">
          <h3>Success test</h3>
          <p>{week.successTest}</p>
        </section>
      ) : null}
      <List title="Common mistakes" items={week.commonMistakes} />
      {week.recommendedVideos?.length ? (
        <section className="card stack">
          <h3>Recommended videos</h3>
          <div className="grid">
            {week.recommendedVideos.map((video) => (
              <article className="stack" key={`${video.title}-${video.url}`}>
                <ExternalLink className="button secondary" href={video.url}>
                  {video.title}
                </ExternalLink>
                {video.learn ? <p><strong>Learn:</strong> {video.learn}</p> : null}
                {video.ignore ? <p><strong>Ignore:</strong> {video.ignore}</p> : null}
                {video.afterWatching ? (
                  <p><strong>After watching:</strong> {video.afterWatching}</p>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}
      {week.recommendedSearches?.length ? (
        <section className="card stack">
          <h3>Recommended videos/search</h3>
          {week.instruction ? <p>{week.instruction}</p> : null}
          <div className="actions">
            {week.recommendedSearches.map((search) => (
              <ExternalLink className="button secondary" href={search.url} key={search.url}>
                {search.title}
              </ExternalLink>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

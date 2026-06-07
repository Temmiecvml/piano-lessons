"use client";

import { useMemo, useState } from "react";
import { curriculum, defaultPracticeSession, practiceOptions } from "@/data";
import { TaskCheckbox } from "./TaskCheckbox";

export function PracticePlanner() {
  const [weekId, setWeekId] = useState(1);
  const [targetSong, setTargetSong] = useState("Easy on Me");
  const [time, setTime] = useState(45);
  const [focus, setFocus] = useState("accompaniment");

  const week = curriculum.find((item) => item.id === weekId) ?? curriculum[0];

  const generated = useMemo(() => {
    const tasks = week.microTasks.slice(0, time <= 20 ? 3 : time <= 30 ? 4 : 6);
    if (time === 20) {
      return [
        "5 min: touch control",
        `10 min: ${targetSong} ${focus}`,
        `5 min: ${tasks[0] ?? week.goal}`
      ];
    }
    if (time === 30) {
      return [
        "5 min: touch control",
        `10 min: ${targetSong} ${focus}`,
        `10 min: ${tasks[0] ?? week.goal}`,
        "5 min: free application / recording"
      ];
    }
    if (time === 45) {
      return [
        "5 min: touch control",
        "10 min: chord/voicing drill",
        `10 min: ${targetSong} ${focus}`,
        `15 min: ${tasks[0] ?? week.goal}`,
        "5 min: free application / recording"
      ];
    }
    return [
      "5 min: touch control",
      "10 min: chord/voicing drill",
      "10 min: left-hand pattern",
      `15 min: ${targetSong} ${focus}`,
      `15 min: ${tasks[0] ?? week.goal}`,
      "10 min: free application / recording"
    ];
  }, [focus, targetSong, time, week]);

  return (
    <div className="stack">
      <section className="card stack">
        <h2>Default session</h2>
        <ul className="list">
          {defaultPracticeSession.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="card controls">
        <div className="field">
          <label htmlFor="week">Week number</label>
          <select
            id="week"
            onChange={(event) => setWeekId(Number(event.target.value))}
            value={weekId}
          >
            {practiceOptions.weekNumbers.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="time">Available time</label>
          <select
            id="time"
            onChange={(event) => setTime(Number(event.target.value))}
            value={time}
          >
            {practiceOptions.availableTime.map((item) => (
              <option key={item} value={item}>{item} minutes</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="target-song">Target song</label>
          <select
            id="target-song"
            onChange={(event) => setTargetSong(event.target.value)}
            value={targetSong}
          >
            {practiceOptions.targetSongs.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="focus">Focus</label>
          <select
            id="focus"
            onChange={(event) => setFocus(event.target.value)}
            value={focus}
          >
            {practiceOptions.focus.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </section>
      <section className="card stack">
        <h2>Today’s Practice</h2>
        <p>
          Week {week.id}: {week.title}
        </p>
        {generated.map((item, index) => (
          <TaskCheckbox
            id={`practice-week-${week.id}-${targetSong}-${time}-${focus}-${index}`}
            key={item}
            label={item}
          />
        ))}
      </section>
      <section className="card stack">
        <h2>Week micro-task checklist</h2>
        {week.microTasks.map((task, index) => (
          <TaskCheckbox
            id={`week-${week.id}-task-${index}`}
            key={task}
            label={task}
          />
        ))}
      </section>
    </div>
  );
}

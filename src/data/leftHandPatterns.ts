import type { LeftHandPattern } from "./types";

export const leftHandPatterns: LeftHandPattern[] = [
  {
    name: "Root only",
    chord: "C chord",
    pattern: "C",
    use: "very sparse verse",
    targetSongExamples: ["Easy on Me", "All of Me"],
    commonMistake: "Playing too much under the vocal line."
  },
  {
    name: "Root + fifth",
    chord: "C chord",
    pattern: "C-G",
    use: "stable soft accompaniment",
    targetSongExamples: ["Easy on Me", "Let Her Go"],
    commonMistake: "Making the fifth too loud or heavy."
  },
  {
    name: "Root + fifth + octave",
    chord: "C chord",
    pattern: "C-G-C",
    use: "fuller chorus",
    targetSongExamples: ["Shallow", "Someone Like You"],
    commonMistake: "Using chorus weight in the verse."
  },
  {
    name: "Broken tenth",
    chord: "C chord",
    pattern: "C-G-E",
    use: "emotional ballad sound",
    targetSongExamples: ["All of Me", "Easy on Me"],
    commonMistake: "Stretching with tension instead of rolling comfortably."
  },
  {
    name: "Rolling ballad",
    chord: "C chord",
    pattern: "C-G-E-G",
    use: "Adele/worship style motion",
    targetSongExamples: ["Someone Like You", "Easy on Me"],
    commonMistake: "Letting the pattern rush."
  },
  {
    name: "River Flows-style arpeggio",
    chord: "Am chord",
    pattern: "A-E-A-C-E",
    use: "instrumental modern piano",
    targetSongExamples: ["River Flows in You"],
    commonMistake: "Speeding up before the hand shape is automatic."
  },
  {
    name: "Octave pulse",
    chord: "C chord",
    pattern: "low C-high C",
    use: "big chorus",
    targetSongExamples: ["Shallow", "All of Me"],
    commonMistake: "Pulsing too aggressively under singing."
  },
  {
    name: "Adele-style accompaniment",
    chord: "C chord",
    pattern: "C-G-C-E-G-E",
    use: "steady emotional pop ballad texture",
    targetSongExamples: ["Someone Like You", "Easy on Me"],
    commonMistake: "Uneven timing between the repeated notes."
  },
  {
    name: "Canon-style broken chord pattern",
    chord: "D chord",
    pattern: "D-A-D-F#-A-F#",
    use: "Canon in D broken chord movement",
    targetSongExamples: ["Canon in D"],
    commonMistake: "Ignoring the melody while the pattern repeats."
  }
];

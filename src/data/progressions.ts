import type { Progression } from "./types";

export const progressionLabFields = [
  "Nashville number",
  "chords in C",
  "chords in F",
  "chords in G",
  "chords in D",
  "simple version",
  "pop-ballad version",
  "worship/gospel version",
  "one tasteful passing option"
] as const;

export const progressions: Progression[] = [
  {
    nashville: "1-5-6-4",
    chords: { C: "C-G-Am-F", F: "F-C-Dm-Bb", G: "G-D-Em-C", D: "D-A-Bm-G" },
    use: "pop ballads, worship, emotional songs",
    popVersion: "Iadd9 - V/7 - vim7 - IVadd9",
    passingOption: "add 5/7 between 1 and 6",
    relatedTargetSongs: "Easy on Me, Someone Like You, Let Her Go-style pop ballads"
  },
  {
    nashville: "6-4-1-5",
    chords: { C: "Am-F-C-G", F: "Dm-Bb-F-C", G: "Em-C-G-D", D: "Bm-G-D-A" },
    use: "emotional minor-start progression",
    popVersion: "vim7 - IVadd9 - Iadd9 - Vsus",
    passingOption: "1/5 before 4 or 5sus before 5",
    relatedTargetSongs: "Easy on Me and emotional verse progressions"
  },
  {
    nashville: "1-4-5-1",
    chords: { C: "C-F-G-C", F: "F-Bb-C-F", G: "G-C-D-G", D: "D-G-A-D" },
    use: "praise, hymns, simple worship",
    popVersion: "Iadd9 - IVadd9 - Vsus - Iadd9",
    passingOption: "2m7-5 before returning to 1",
    relatedTargetSongs: "Canon in D-style resolution practice, simple song endings"
  },
  {
    nashville: "2-5-1",
    chords: { C: "Dm-G-C", F: "Gm-C-F", G: "Am-D-G", D: "Em-A-D" },
    use: "endings, transitions, jazz/gospel movement",
    popVersion: "iim7 - Vsus/V7 - Iadd9",
    passingOption: "make V a V7 or V13",
    relatedTargetSongs: "All of Me fills, Shallow phrase endings"
  },
  {
    nashville: "3-6-2-5-1",
    chords: {
      C: "Em-Am-Dm-G-C",
      F: "Am-Dm-Gm-C-F",
      G: "Bm-Em-Am-D-G",
      D: "F#m-Bm-Em-A-D"
    },
    use: "gospel/worship turnaround",
    popVersion: "iiim7 - VI7 - iim7 - Vsus - Iadd9",
    passingOption: "use dominant VI7 to pull into 2",
    relatedTargetSongs: "Optional tasteful fills for All of Me and Shallow"
  },
  {
    nashville: "1-7-6",
    chords: { C: "C-G/B-Am", F: "F-C/E-Dm", G: "G-D/F#-Em", D: "D-A/C#-Bm" },
    use: "emotional walkdown",
    popVersion: "I - V/7 - vim7",
    passingOption: "continue to 5 then 4",
    relatedTargetSongs: "Easy on Me, Someone Like You, All of Me bass motion"
  },
  {
    nashville: "1-7-6-5-4",
    chords: {
      C: "C-G/B-Am-G-F",
      F: "F-C/E-Dm-C-Bb",
      G: "G-D/F#-Em-D-C",
      D: "D-A/C#-Bm-A-G"
    },
    use: "emotional descent, worship transitions",
    popVersion: "Iadd9 - V/7 - vim7 - V - IVadd9",
    passingOption: "add 4/6 or 2 before 5",
    relatedTargetSongs: "Shallow build, Adele-style emotional descent"
  },
  {
    nashville: "4-5-3-6",
    chords: { C: "F-G-Em-Am", F: "Bb-C-Am-Dm", G: "C-D-Bm-Em", D: "G-A-F#m-Bm" },
    use: "worship/gospel emotional lift",
    popVersion: "IVadd9 - Vsus - iiim7 - vim7",
    passingOption: "3 dominant into 6",
    relatedTargetSongs: "Optional lift before chorus in Shallow or All of Me"
  },
  {
    nashville: "6-2-5-1",
    chords: { C: "Am-Dm-G-C", F: "Dm-Gm-C-F", G: "Em-Am-D-G", D: "Bm-Em-A-D" },
    use: "turnaround into resolution",
    popVersion: "vim7 - iim7 - Vsus - Iadd9",
    passingOption: "use 6 dominant if going strongly to 2",
    relatedTargetSongs: "Phrase endings and reharm practice for target songs"
  }
];

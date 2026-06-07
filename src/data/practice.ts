export const defaultPracticeSession = [
  "5 min: touch control",
  "10 min: chord/voicing drill",
  "10 min: left-hand pattern",
  "15 min: song or piece work",
  "10 min: free application / recording"
] as const;

export const practiceOptions = {
  weekNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  targetSongs: [
    "Easy on Me",
    "Let Her Go",
    "Shallow",
    "Someone Like You",
    "All of Me",
    "Canon in D",
    "River Flows in You"
  ],
  availableTime: [20, 30, 45, 60],
  focus: [
    "accompaniment",
    "singing",
    "voicings",
    "left hand",
    "melody-on-top",
    "instrumental piece",
    "recording"
  ]
} as const;

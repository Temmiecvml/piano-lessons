import type { VoicingGroup } from "./types";

export const voicings: VoicingGroup[] = [
  {
    group: "Major add9",
    voicings: [
      { name: "Cadd9", notes: "C-E-G-D or C-G-D-E" },
      { name: "Fadd9", notes: "F-A-C-G or F-C-G-A" },
      { name: "Gadd9", notes: "G-B-D-A or G-D-A-B" },
      { name: "Dadd9", notes: "D-F#-A-E or D-A-E-F#" }
    ]
  },
  {
    group: "sus2",
    voicings: [
      { name: "Csus2", notes: "C-D-G" },
      { name: "Fsus2", notes: "F-G-C" },
      { name: "Gsus2", notes: "G-A-D" },
      { name: "Dsus2", notes: "D-E-A" }
    ]
  },
  {
    group: "sus4",
    voicings: [
      { name: "Csus4", notes: "C-F-G" },
      { name: "Fsus4", notes: "F-Bb-C" },
      { name: "Gsus4", notes: "G-C-D" },
      { name: "Dsus4", notes: "D-G-A" }
    ]
  },
  {
    group: "minor7",
    voicings: [
      { name: "Am7", notes: "A-C-E-G" },
      { name: "Dm7", notes: "D-F-A-C" },
      { name: "Em7", notes: "E-G-B-D" },
      { name: "Bm7", notes: "B-D-F#-A" }
    ]
  },
  {
    group: "major7",
    voicings: [
      { name: "Cmaj7", notes: "C-E-G-B" },
      { name: "Fmaj7", notes: "F-A-C-E" },
      { name: "Gmaj7", notes: "G-B-D-F#" },
      { name: "Dmaj7", notes: "D-F#-A-C#" }
    ]
  },
  {
    group: "dominant7",
    voicings: [
      { name: "G7", notes: "G-B-D-F" },
      { name: "A7", notes: "A-C#-E-G" },
      { name: "D7", notes: "D-F#-A-C" },
      { name: "E7", notes: "E-G#-B-D" }
    ]
  },
  {
    group: "Slash chords",
    voicings: [
      { name: "G/B", notes: "B-G-D" },
      { name: "C/E", notes: "E-G-C" },
      { name: "D/F#", notes: "F#-A-D" },
      { name: "A/C#", notes: "C#-E-A" }
    ]
  },
  {
    group: "Worship spread voicings",
    voicings: [
      { name: "Cadd9 spread", notes: "LH C-G, RH D-E-G" },
      { name: "Fadd9 spread", notes: "LH F-C, RH G-A-C" },
      { name: "Am7 spread", notes: "LH A-E, RH G-C-E" },
      { name: "Gsus spread", notes: "LH G-D, RH C-D-G" }
    ]
  },
  {
    group: "ii-V-I voicings",
    voicings: [
      { name: "In C", notes: "Dm7: D-F-A-C, G7/Gsus: G-B-D-F or G-C-D-F, Cadd9/Cmaj7: C-E-G-D or C-E-G-B" },
      { name: "In F", notes: "Gm7: G-Bb-D-F, C7/Csus: C-E-G-Bb or C-F-G-Bb, Fadd9/Fmaj7: F-A-C-G or F-A-C-E" },
      { name: "In G", notes: "Am7: A-C-E-G, D7/Dsus: D-F#-A-C or D-G-A-C, Gadd9/Gmaj7: G-B-D-A or G-B-D-F#" },
      { name: "In D", notes: "Em7: E-G-B-D, A7/Asus: A-C#-E-G or A-D-E-G, Dadd9/Dmaj7: D-F#-A-E or D-F#-A-C#" }
    ]
  },
  {
    group: "iii-vi-ii-V-I voicings",
    voicings: [
      { name: "In C", notes: "Em7 - A7 - Dm7 - Gsus/G7 - Cadd9" },
      { name: "In F", notes: "Am7 - D7 - Gm7 - Csus/C7 - Fadd9" },
      { name: "In G", notes: "Bm7 - E7 - Am7 - Dsus/D7 - Gadd9" },
      { name: "In D", notes: "F#m7 - B7 - Em7 - Asus/A7 - Dadd9" }
    ]
  }
];

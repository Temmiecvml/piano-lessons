import type { CurriculumWeek } from "./types";

export const curriculum: CurriculumWeek[] = [
  {
    id: 1,
    title: "Touch, Dynamics, and Basic Pop Ballad Feel",
    goal: "Build soft touch, simple chord accompaniment, and verse vs chorus dynamics.",
    primarySongs: ["Easy on Me", "Someone Like You"],
    skills: [
      "soft touch",
      "simple chord accompaniment",
      "verse vs chorus dynamics",
      "avoiding harsh playing",
      "clean chord changes"
    ],
    coreProgression: [
      "I-V-vi-IV in C: C - G - Am - F",
      "I-V-vi-IV in G: G - D - Em - C",
      "I-V-vi-IV in F: F - C - Dm - Bb",
      "vi-IV-I-V in C: Am - F - C - G"
    ],
    microTasks: [
      "Play I-V-vi-IV softly in C, G, and F",
      "Play vi-IV-I-V softly",
      "Play block chords, then broken chords",
      "Record soft verse and bigger chorus versions",
      "Practise leaving space for voice",
      "Play each chord with 3 dynamic levels: pp, mp, f",
      "Record 30 seconds and check if the playing sounds too hard"
    ],
    successTest:
      "Play a calm pop-ballad verse and a bigger chorus without harsh attack.",
    commonMistakes: [
      "playing every chord with the same volume",
      "attacking the keys from too high",
      "no space between chords",
      "overusing passing chords too early"
    ],
    recommendedVideos: [
      {
        title: "Easy Piano Accompaniment Lesson 1 - ballads & pop songs",
        url: "https://www.youtube.com/watch?v=yUZJV4OhW-s",
        learn: "basic ballad accompaniment for singers",
        ignore: "anything too beginner if already known",
        afterWatching:
          "play C-G-Am-F using the demonstrated soft accompaniment idea",
        relatedWeeks: [1],
        relatedTargetSongs: ["Easy on Me", "Someone Like You"]
      },
      {
        title:
          "Piano for Singers - How to play a lyrical pop ballad accompaniment style",
        url: "https://www.youtube.com/watch?v=ISd6BFAfbWs",
        learn: "lyrical pop ballad feel for accompanying voice",
        afterWatching: "play Am-F-C-G as if supporting a singer",
        relatedWeeks: [1, 4],
        relatedTargetSongs: ["Easy on Me"]
      }
    ]
  },
  {
    id: 2,
    title: "Modern Chord Colors",
    goal: "Upgrade plain triads into emotional pop voicings for target songs.",
    primarySongs: ["Easy on Me", "All of Me"],
    skills: [
      "add9",
      "sus2/sus4",
      "minor7",
      "major7",
      "slash chords",
      "smoother inversions"
    ],
    coreProgression: ["C - G - Am - F becomes Cadd9 - G/B - Am7 - Fadd9"],
    microTasks: [
      "Convert plain triads to add9/minor7/sus versions",
      "Turn C-G-Am-F into Cadd9-G/B-Am7-Fadd9",
      "Practise the same idea in G, F, and D",
      "Apply emotional voicings to Easy on Me",
      "Apply slash chord movement to All of Me-style accompaniment",
      "Record before/after: plain triads vs emotional voicings"
    ],
    exampleVoicings: [
      "Cadd9: C E G D or C G D E",
      "G/B: B D G or B G D",
      "Am7: A C E G or A G C E",
      "Fadd9: F A C G or F C G A"
    ],
    successTest:
      "Take a boring triad progression and make it sound emotional without changing the song.",
    recommendedVideos: [
      {
        title: "Piano Chords: Suspended Chords sus4 & sus2",
        url: "https://www.youtube.com/watch?v=faqQBmbvg-Q",
        learn: "sus2 and sus4 chord sound",
        afterWatching: "create Csus2, Csus4, Gsus4, Fsus2",
        relatedWeeks: [2],
        relatedTargetSongs: ["Easy on Me", "All of Me"]
      },
      {
        title:
          "Sus, Add9, and 7th Chords Explained Quickly and Easily on Piano",
        url: "https://www.youtube.com/watch?v=aWvcfc70uOU",
        learn: "how add9 and 7ths change emotional colour",
        afterWatching: "convert C-G-Am-F into add9/minor7 voicings",
        relatedWeeks: [2],
        relatedTargetSongs: ["Easy on Me", "All of Me"]
      },
      {
        title: "Contemporary/Pop Piano playlist",
        url: "https://www.youtube.com/playlist?list=PLhzf8PAKXeAkgN6SPPJUzEigrK41ikeig",
        learn:
          "pop progressions, harmonizing melody, extensions and chord clusters",
        afterWatching: "choose one progression and add extensions",
        relatedWeeks: [2, 5],
        relatedTargetSongs: ["All of Me", "Shallow"]
      }
    ]
  },
  {
    id: 3,
    title: "Left-Hand Ballad Patterns",
    goal: "Train left hand patterns for light pop and Adele-style accompaniment.",
    primarySongs: ["Let Her Go", "Someone Like You"],
    skills: [
      "root only",
      "root + fifth",
      "octave bass",
      "broken tenths",
      "rolling ballad pattern",
      "steady pulse"
    ],
    microTasks: [
      "Play C-G-Am-F with root-only LH",
      "Play the same progression with root-fifth-octave",
      "Play Am-F-C-G with rolling ballad pattern",
      "Create verse and chorus LH patterns",
      "Record LH alone and check if it sounds musical"
    ],
    patternExamples: [
      "C root only: C",
      "C root-fifth: C-G",
      "C root-fifth-octave: C-G-C",
      "C broken tenth: C-G-E",
      "C rolling ballad: C-G-E-G",
      "Am rolling: A-E-C-E"
    ],
    recommendedVideos: [
      {
        title: "Learn a classic piano chord pattern for pop ballads",
        url: "https://www.youtube.com/watch?v=tVVBFqYdGAg",
        learn:
          "pop ballad 8ths, inversions, bass notes, sustain pedal, melody notes",
        afterWatching: "apply the pattern to C-G-Am-F",
        relatedWeeks: [3],
        relatedTargetSongs: ["Let Her Go", "Someone Like You"]
      },
      {
        title: "BEAUTIFUL Pop Piano Accompaniment in 3 STEPS",
        url: "https://www.youtube.com/watch?v=VybQ5XDue-E",
        learn: "simple steps for attractive pop accompaniment",
        afterWatching:
          "create a verse and chorus version of the same progression",
        relatedWeeks: [3],
        relatedTargetSongs: ["Let Her Go", "Someone Like You"]
      }
    ]
  },
  {
    id: 4,
    title: "Play-and-Sing Basics",
    goal: "Support the vocal melody without fighting it.",
    primarySongs: ["Easy on Me", "Let Her Go"],
    skills: [
      "singing while playing",
      "sparse accompaniment",
      "not fighting the vocal melody",
      "simple fills between vocal lines"
    ],
    microTasks: [
      "Play chords and hum melody",
      "Reduce right-hand density while singing",
      "Add a small fill only after a vocal phrase",
      "Record verse only",
      "Record verse + chorus"
    ],
    arrangementStructure: [
      "Intro: simple hook or chord pattern",
      "Verse: sparse, low energy",
      "Pre-chorus: slightly fuller",
      "Chorus: bigger, wider voicing",
      "Ending: slow suspended resolution"
    ],
    recommendedVideos: [
      {
        title:
          "Piano for Singers - How to play a lyrical pop ballad accompaniment style",
        url: "https://www.youtube.com/watch?v=ISd6BFAfbWs",
        learn: "play and sing lyrical ballad style",
        afterWatching:
          "play one verse of Easy on Me with sparse accompaniment",
        relatedWeeks: [4],
        relatedTargetSongs: ["Easy on Me", "Let Her Go"]
      },
      {
        title: "Easy on Me piano accompaniment tutorial",
        url: "https://www.youtube.com/results?search_query=Easy+on+Me+piano+accompaniment+tutorial",
        learn: "song-specific accompaniment ideas",
        afterWatching: "simplify the arrangement and sing over it",
        relatedWeeks: [4],
        relatedTargetSongs: ["Easy on Me"]
      },
      {
        title: "Let Her Go piano accompaniment tutorial",
        url: "https://www.youtube.com/results?search_query=Let+Her+Go+piano+accompaniment+tutorial",
        learn: "light pop accompaniment",
        afterWatching: "create a gentle verse pattern",
        relatedWeeks: [4, 11],
        relatedTargetSongs: ["Let Her Go"]
      }
    ]
  },
  {
    id: 5,
    title: "Melody-on-Top",
    goal: "Create simple piano-cover textures with melody as the highest note.",
    primarySongs: ["Shallow", "All of Me"],
    skills: [
      "finding melody notes",
      "putting melody note at top of RH chord",
      "harmonizing melody with chord tones",
      "creating a simple piano-cover texture"
    ],
    microTasks: [
      "Find a 4-note melody by ear/solfa",
      "Put each melody note on top of the chord",
      "Harmonize a chorus phrase from Shallow",
      "Harmonize a phrase from All of Me",
      "Record 30 seconds of melody-on-top playing"
    ],
    example: [
      "If chord is C and melody note is E:",
      "RH voicing: G-C-E",
      "If chord is C and melody note is G:",
      "RH voicing: C-E-G",
      "If chord is C and melody note is D:",
      "RH voicing: C-E-G-D or G-C-E-D"
    ],
    recommendedVideos: [
      {
        title: "How To Combine Piano Chords And Melody In Songs",
        url: "https://www.youtube.com/watch?v=L-B-07Ao-vY",
        learn: "combining melody and chords",
        afterWatching: "harmonize a 4-note melody over C-G-Am-F",
        relatedWeeks: [5],
        relatedTargetSongs: ["Shallow", "All of Me"]
      }
    ],
    successTest:
      "Play 30 seconds where the melody is clearly the highest note."
  },
  {
    id: 6,
    title: "Canon in D Foundation",
    goal: "Build instrumental control through repeated progression and broken chord movement.",
    primarySongs: ["Canon in D"],
    skills: [
      "repeated progression",
      "broken chord patterns",
      "right-hand melody",
      "left-hand steady movement",
      "classical/pop crossover touch"
    ],
    coreProgression: ["Canon progression: D - A - Bm - F#m - G - D - G - A"],
    microTasks: [
      "Learn the Canon progression in D",
      "Play LH root movement only",
      "Add broken chord pattern",
      "Learn first RH melody phrase slowly",
      "Combine 2 bars at a time",
      "Record first clean section"
    ],
    sheetMusicStrategy: [
      "use sheet music as a map",
      "use it for melody, rhythm, voicing, and exact intros",
      "do not make fast sight-reading the main bottleneck"
    ],
    recommendedSearches: [
      {
        title: "Canon in D piano tutorial easy hands separately",
        url: "https://www.youtube.com/results?search_query=Canon+in+D+piano+tutorial+easy+hands+separately",
        relatedWeeks: [6],
        relatedTargetSongs: ["Canon in D"]
      }
    ],
    successTest: "Record the first clean section with steady tempo."
  },
  {
    id: 7,
    title: "River Flows in You Foundation",
    goal: "Build expressive modern piano through arpeggios, melody balance, and slow practice.",
    primarySongs: ["River Flows in You"],
    skills: [
      "arpeggio-based accompaniment",
      "repeated left-hand shapes",
      "right-hand melody",
      "pedal awareness",
      "slow practice"
    ],
    microTasks: [
      "Learn first LH pattern hands alone",
      "Identify first section chord movement",
      "Practise RH melody alone",
      "Combine 2 bars at a time",
      "Record first 4–8 bars slowly"
    ],
    recommendedSearches: [
      {
        title: "River Flows In You piano tutorial slow hands separately",
        url: "https://www.youtube.com/results?search_query=River+Flows+In+You+piano+tutorial+slow+hands+separately",
        relatedWeeks: [7],
        relatedTargetSongs: ["River Flows in You"]
      },
      {
        title: "River Flows In You easy piano tutorial hands separate",
        url: "https://www.youtube.com/results?search_query=River+Flows+In+You+easy+piano+tutorial+hands+separate",
        relatedWeeks: [7],
        relatedTargetSongs: ["River Flows in You"]
      },
      {
        title: "River Flows In You left hand pattern tutorial",
        url: "https://www.youtube.com/results?search_query=River+Flows+In+You+left+hand+pattern+tutorial",
        relatedWeeks: [7],
        relatedTargetSongs: ["River Flows in You"]
      }
    ],
    successTest:
      "Play the first 4–8 bars slowly and musically, with clean left hand and soft right-hand melody."
  },
  {
    id: 8,
    title: "Shallow: Soft Verse to Big Chorus",
    goal: "Shape a clear dynamic build from sparse verse to powerful chorus.",
    primarySongs: ["Shallow"],
    skills: [
      "dynamic build",
      "sparse verse",
      "bigger chorus",
      "emotional pacing",
      "accompaniment arrangement"
    ],
    microTasks: [
      "Play verse with minimal LH/RH",
      "Play chorus with fuller chords/octaves",
      "Practise transition into chorus",
      "Add one tasteful fill",
      "Record verse-to-chorus build"
    ],
    recommendedVideos: [
      {
        title: "Shallow piano accompaniment tutorial",
        url: "https://www.youtube.com/results?search_query=Shallow+piano+accompaniment+tutorial",
        learn: "soft verse to big chorus build",
        afterWatching: "practise dynamic contrast",
        relatedWeeks: [8],
        relatedTargetSongs: ["Shallow"]
      }
    ]
  },
  {
    id: 9,
    title: "Someone Like You / Adele Ballad Texture",
    goal: "Develop repeated broken chord texture with emotional consistency.",
    primarySongs: ["Someone Like You"],
    skills: [
      "repeated broken chord pattern",
      "emotional consistency",
      "steady timing",
      "left-hand/right-hand coordination"
    ],
    microTasks: [
      "Learn the main accompaniment pattern slowly",
      "Practise with metronome",
      "Play verse pattern for 60 seconds",
      "Add chorus dynamic lift",
      "Record verse + chorus"
    ],
    recommendedSearches: [
      {
        title: "Someone Like You piano tutorial accompaniment",
        url: "https://www.youtube.com/results?search_query=Someone+Like+You+piano+tutorial+accompaniment",
        relatedWeeks: [9],
        relatedTargetSongs: ["Someone Like You"]
      }
    ]
  },
  {
    id: 10,
    title: "All of Me: Chord Voicings and Singing Space",
    goal: "Use modern pop voicings while leaving room for the voice.",
    primarySongs: ["All of Me"],
    skills: ["pop piano voicings", "slash chords", "vocal support", "fills between phrases"],
    microTasks: [
      "Learn basic chord chart",
      "Play sparse verse accompaniment",
      "Add add9/minor7 voicings",
      "Add simple bass movement",
      "Record singing/humming over the accompaniment"
    ],
    recommendedSearches: [
      {
        title: "All of Me piano accompaniment tutorial",
        url: "https://www.youtube.com/results?search_query=All+of+Me+piano+accompaniment+tutorial",
        relatedWeeks: [10],
        relatedTargetSongs: ["All of Me"]
      }
    ]
  },
  {
    id: 11,
    title: "Let Her Go: Light Pattern Feel on Piano",
    goal: "Translate a guitar-like pattern into light piano accompaniment.",
    primarySongs: ["Let Her Go"],
    skills: [
      "guitar-like pattern translated to piano",
      "light accompaniment",
      "rhythmic control",
      "soft vocal support"
    ],
    microTasks: [
      "Learn the core chord progression",
      "Create a light broken-chord piano pattern",
      "Practise intro/verse texture",
      "Add chorus fullness",
      "Record one verse and chorus"
    ],
    recommendedSearches: [
      {
        title: "Let Her Go piano accompaniment tutorial",
        url: "https://www.youtube.com/results?search_query=Let+Her+Go+piano+accompaniment+tutorial",
        relatedWeeks: [11],
        relatedTargetSongs: ["Let Her Go"]
      }
    ]
  },
  {
    id: 12,
    title: "Final Performance Week",
    goal: "Produce final performances across all 7 target songs.",
    primarySongs: [
      "Easy on Me",
      "Let Her Go",
      "Shallow",
      "Someone Like You",
      "All of Me",
      "Canon in D",
      "River Flows in You"
    ],
    finalDeliverables: [
      "Easy on Me or Someone Like You — play-and-sing/accompaniment version",
      "Shallow or All of Me — melody-on-top or accompaniment version",
      "Canon in D or River Flows in You — instrumental section",
      "Let Her Go — light pop accompaniment version"
    ],
    microTasks: [
      "Record all final deliverables",
      "Evaluate with rubric",
      "Identify weak point",
      "Redo one recording",
      "Create 4-week continuation plan"
    ],
    successTest:
      "By the end, the learner should have: 2 pop songs they can accompany; 1 song they can sing/hum while playing; 1 melody-on-top arrangement; 1 instrumental piano section; a repeatable practice method for future songs."
  }
];

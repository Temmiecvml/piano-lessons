import type { Resource } from "./types";

export const videoCategories = [
  "Target song tutorials",
  "Pop ballad accompaniment",
  "Piano for singers",
  "Modern chord colors",
  "Left-hand patterns",
  "Melody-on-top arranging",
  "Canon in D / instrumental pieces",
  "River Flows / modern piano pieces",
  "Passing chords and tasteful fills",
  "Gospel/worship flavor",
  "Existing rhythmic keyboard background"
] as const;

export const videos: Resource[] = [
  {
    title: "Easy on Me piano accompaniment tutorial",
    url: "https://www.youtube.com/results?search_query=Easy+on+Me+piano+accompaniment+tutorial",
    category: "Target song tutorials",
    learn: "Song-specific accompaniment ideas for Easy on Me.",
    ignore: "Do not copy every fill before the chord support is steady.",
    task: "Create a sparse verse and bigger chorus accompaniment.",
    relatedWeeks: [1, 2, 4, 12],
    relatedTargetSongs: ["Easy on Me"]
  },
  {
    title: "Let Her Go piano accompaniment tutorial",
    url: "https://www.youtube.com/results?search_query=Let+Her+Go+piano+accompaniment+tutorial",
    category: "Target song tutorials",
    learn: "Light broken-chord accompaniment for Let Her Go.",
    ignore: "Do not make the piano pattern too heavy.",
    task: "Translate the guitar-like feel into a gentle piano pattern.",
    relatedWeeks: [3, 4, 11, 12],
    relatedTargetSongs: ["Let Her Go"]
  },
  {
    title: "Shallow piano accompaniment tutorial",
    url: "https://www.youtube.com/results?search_query=Shallow+piano+accompaniment+tutorial",
    category: "Target song tutorials",
    learn: "Soft verse to big chorus build.",
    ignore: "Do not start the verse too loudly.",
    task: "Record a verse-to-chorus dynamic build.",
    relatedWeeks: [5, 8, 12],
    relatedTargetSongs: ["Shallow"]
  },
  {
    title: "Someone Like You piano tutorial accompaniment",
    url: "https://www.youtube.com/results?search_query=Someone+Like+You+piano+tutorial+accompaniment",
    category: "Target song tutorials",
    learn: "Repeated Adele-style ballad accompaniment pattern.",
    ignore: "Do not rush the pattern before timing is steady.",
    task: "Play the verse pattern for 60 seconds with a steady pulse.",
    relatedWeeks: [1, 3, 9, 12],
    relatedTargetSongs: ["Someone Like You"]
  },
  {
    title: "All of Me piano accompaniment tutorial",
    url: "https://www.youtube.com/results?search_query=All+of+Me+piano+accompaniment+tutorial",
    category: "Target song tutorials",
    learn: "Modern pop accompaniment and chord voicing approach.",
    ignore: "Do not crowd the vocal phrase.",
    task: "Record singing/humming over sparse accompaniment.",
    relatedWeeks: [2, 5, 10, 12],
    relatedTargetSongs: ["All of Me"]
  },
  {
    title: "Canon in D piano tutorial easy hands separately",
    url: "https://www.youtube.com/results?search_query=Canon+in+D+piano+tutorial+easy+hands+separately",
    category: "Canon in D / instrumental pieces",
    learn: "Hands-separate Canon in D arrangement practice.",
    ignore: "Do not make fast sight-reading the bottleneck.",
    task: "Learn the D-A-Bm-F#m-G-D-G-A progression and first section slowly.",
    relatedWeeks: [6, 12],
    relatedTargetSongs: ["Canon in D"]
  },
  {
    title: "River Flows In You piano tutorial slow hands separately",
    url: "https://www.youtube.com/results?search_query=River+Flows+In+You+piano+tutorial+slow+hands+separately",
    category: "River Flows / modern piano pieces",
    learn: "Slow hands-separate River Flows in You practice.",
    ignore: "Do not rush tempo before balance and pedal are clean.",
    task: "Record the first 4–8 bars slowly.",
    relatedWeeks: [7, 12],
    relatedTargetSongs: ["River Flows in You"]
  },
  {
    title: "Easy Piano Accompaniment Lesson 1 - ballads & pop songs",
    url: "https://www.youtube.com/watch?v=yUZJV4OhW-s",
    category: "Pop ballad accompaniment",
    learn: "Simple ballad/pop accompaniment.",
    ignore: "Skip basic chord naming if already known.",
    task: "Apply the pattern to C-G-Am-F.",
    relatedWeeks: [1],
    relatedTargetSongs: ["Easy on Me", "Someone Like You"]
  },
  {
    title: "Piano for Singers - How to play a lyrical pop ballad accompaniment style",
    url: "https://www.youtube.com/watch?v=ISd6BFAfbWs",
    category: "Piano for singers",
    learn: "Lyrical pop ballad accompaniment for singing.",
    ignore: "Do not overcomplicate with advanced fills.",
    task: "Play Am-F-C-G as if supporting a singer.",
    relatedWeeks: [1, 4],
    relatedTargetSongs: ["Easy on Me", "Let Her Go"]
  },
  {
    title: "Learn a classic piano chord pattern for pop ballads",
    url: "https://www.youtube.com/watch?v=tVVBFqYdGAg",
    category: "Left-hand patterns",
    learn: "Pop ballad 8ths, inversions, bass notes, sustain pedal.",
    ignore: "Do not copy mechanically without dynamics.",
    task: "Use the pattern for C-G-Am-F and Am-F-C-G.",
    relatedWeeks: [3],
    relatedTargetSongs: ["Let Her Go", "Someone Like You"]
  },
  {
    title: "BEAUTIFUL Pop Piano Accompaniment in 3 STEPS",
    url: "https://www.youtube.com/watch?v=VybQ5XDue-E",
    category: "Pop ballad accompaniment",
    learn: "Simple process for creating beautiful accompaniment.",
    ignore: "Do not add too many patterns at once.",
    task: "Create verse and chorus versions of one progression.",
    relatedWeeks: [3],
    relatedTargetSongs: ["Let Her Go", "Someone Like You"]
  },
  {
    title: "Contemporary/Pop Piano playlist",
    url: "https://www.youtube.com/playlist?list=PLhzf8PAKXeAkgN6SPPJUzEigrK41ikeig",
    category: "Modern chord colors",
    learn: "Pop progressions, melody harmonization, chord extensions, clusters.",
    ignore: "Do not binge; choose one lesson per week.",
    task: "Apply one extension to a known progression.",
    relatedWeeks: [2, 5],
    relatedTargetSongs: ["Easy on Me", "All of Me", "Shallow"]
  },
  {
    title: "Piano Chords: Suspended Chords sus4 & sus2",
    url: "https://www.youtube.com/watch?v=faqQBmbvg-Q",
    category: "Modern chord colors",
    learn: "sus2 and sus4 chord sound.",
    ignore: "Do not treat sus chords as random decoration.",
    task: "Create Csus2, Csus4, Gsus4, Fsus2.",
    relatedWeeks: [2],
    relatedTargetSongs: ["Easy on Me", "All of Me"]
  },
  {
    title: "Sus, Add9, and 7th Chords Explained Quickly and Easily on Piano",
    url: "https://www.youtube.com/watch?v=aWvcfc70uOU",
    category: "Modern chord colors",
    learn: "add9, sus, and 7th chord colours.",
    ignore: "Do not memorize without applying.",
    task: "Convert C-G-Am-F into Cadd9-G/B-Am7-Fadd9.",
    relatedWeeks: [2],
    relatedTargetSongs: ["Easy on Me", "All of Me"]
  },
  {
    title: "How To Combine Piano Chords And Melody In Songs",
    url: "https://www.youtube.com/watch?v=L-B-07Ao-vY",
    category: "Melody-on-top arranging",
    learn: "How to combine chords and melody.",
    ignore: "Do not aim for complex arrangements first.",
    task: "Harmonize a 4-note melody over C-G-Am-F.",
    relatedWeeks: [5],
    relatedTargetSongs: ["Shallow", "All of Me"]
  },
  {
    title: "3 Levels of Passing Chords for Gospel Piano Tutorial",
    url: "https://www.youtube.com/watch?v=yxLf7nLGBcM",
    category: "Passing chords and tasteful fills",
    secondaryCategory: "Gospel/worship flavor",
    learn: "Progressive gospel passing chord levels.",
    ignore: "Do not overuse passing chords under every lyric.",
    task: "Add one passing movement to a simple progression.",
    relatedWeeks: [8, 10],
    relatedTargetSongs: ["Shallow", "All of Me"]
  },
  {
    title: "Advanced CCM & Gospel Passing Chords",
    url: "https://www.youtube.com/watch?v=WLW4FF9CYW8",
    category: "Passing chords and tasteful fills",
    secondaryCategory: "Gospel/worship flavor",
    learn: "Modern worship/gospel passing language.",
    ignore: "Do not use advanced chords before the song breathes.",
    task: "Use one movement before a chorus.",
    relatedWeeks: [8, 10],
    relatedTargetSongs: ["Shallow", "All of Me"]
  },
  {
    title: "Play Gospel Chords Using Advanced Passing Chords",
    url: "https://www.youtube.com/watch?v=GdPj720ljCQ",
    category: "Passing chords and tasteful fills",
    secondaryCategory: "Gospel/worship flavor",
    learn: "Stronger gospel passing vocabulary.",
    ignore: "Do not make the song too busy.",
    task: "Simplify one advanced idea for pop ballad use.",
    relatedWeeks: [8, 10],
    relatedTargetSongs: ["Shallow", "All of Me"]
  },
  {
    title: "How to Quickly Play Piano by Ear + Nigerian Worship Chords",
    url: "https://www.youtube.com/watch?v=vdA1g5CH9mQ",
    category: "Gospel/worship flavor",
    secondaryCategory: "Existing rhythmic keyboard background",
    learn: "Nigerian worship chords and playing by ear.",
    ignore: "Do not copy every fill.",
    task: "Use one idea tastefully as optional flavor.",
    relatedWeeks: [2, 5],
    relatedTargetSongs: ["Easy on Me", "All of Me"]
  },
  {
    title: "Chris Ebute Piano Tutorials",
    url: "https://www.youtube.com/c/PianoTutorialswithChrisEbute",
    category: "Gospel/worship flavor",
    secondaryCategory: "Existing rhythmic keyboard background",
    learn: "Nigerian/gospel piano by ear, scales, passing chords, licks, runs.",
    ignore: "Do not binge lessons.",
    task: "Choose one lick and use it once tastefully.",
    relatedWeeks: [2, 8],
    relatedTargetSongs: ["Shallow", "All of Me"]
  },
  {
    title: "How to Play Dominant Passing Chords in Nigerian Gospel",
    url: "https://www.youtube.com/watch?v=lVyo0XBD2zE",
    category: "Passing chords and tasteful fills",
    secondaryCategory: "Gospel/worship flavor",
    learn: "Dominant passing chord sound in Nigerian gospel.",
    ignore: "Do not use dominant movement everywhere.",
    task: "Use one dominant passing chord into a chorus.",
    relatedWeeks: [8, 10],
    relatedTargetSongs: ["Shallow", "All of Me"]
  },
  {
    title: "How to Play Nigerian Gospel Praise Piano: Both Hands Vamping Tutorial",
    url: "https://www.youtube.com/watch?v=bZjlcsTNOSQ",
    category: "Existing rhythmic keyboard background",
    learn: "Both-hands vamping/combing and the rhythmic praise keyboard style.",
    ignore: "Do not copy the busyness into every pop ballad.",
    task: "Notice the rhythmic instinct, then soften the same progression as a ballad.",
    relatedWeeks: [1],
    relatedTargetSongs: ["Easy on Me"]
  },
  {
    title: "HOW TO VAMP AFRICAN PRAISE SONGS | PRAISE PIANO",
    url: "https://www.youtube.com/watch?v=EDtuJUMFYhY",
    category: "Existing rhythmic keyboard background",
    learn: "African praise vamp rhythm and hand coordination.",
    ignore: "Do not focus on speed first.",
    task: "Identify what makes the playing percussive.",
    relatedWeeks: [1],
    relatedTargetSongs: ["Easy on Me"]
  },
  {
    title: "Master African Gospel Keyboard Grooves",
    url: "https://www.youtube.com/playlist?list=PLhQGGMmLUGq3w5IYUNP3vQVIiDJTyynsF",
    category: "Existing rhythmic keyboard background",
    learn: "African gospel groove vocabulary.",
    ignore: "Avoid overusing grooves in ballads.",
    task: "Extract one groove and create a softer piano version.",
    relatedWeeks: [1],
    relatedTargetSongs: ["Easy on Me"]
  },
  {
    title: "Lessons on Nigerian Gospel praise songs - Piano Africa",
    url: "https://www.youtube.com/playlist?list=PLdESfbqarG0smJ8GLsCMOdiG55swwzlJe",
    category: "Existing rhythmic keyboard background",
    learn: "Nigerian gospel praise song vocabulary.",
    ignore: "Do not try to learn all 100+ videos.",
    task: "Choose one lesson and convert the progression to add9/sus voicings.",
    relatedWeeks: [2],
    relatedTargetSongs: ["Easy on Me", "All of Me"]
  }
];

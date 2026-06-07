import {
  buildRequirements,
  curriculum,
  deploymentInstruction,
  glossary,
  homeContent,
  leftHandPatterns,
  migrationChecklist,
  practiceOptions,
  progressions,
  recordingRubric,
  targetSongs,
  videoCategories,
  videos,
  voicings
} from "../src/data";

const assert = (condition: unknown, message: string) => {
  if (!condition) throw new Error(message);
};

const requiredRoutes = [
  "/",
  "/strategy",
  "/curriculum",
  "/week/[id]",
  "/practice",
  "/target-songs",
  "/videos",
  "/progressions",
  "/voicings",
  "/left-hand",
  "/recording",
  "/glossary"
];

const expectedTargetSongs: string[] = [
  "Easy on Me",
  "Let Her Go",
  "Shallow",
  "Someone Like You",
  "All of Me",
  "Canon in D",
  "River Flows in You"
];

const preservedUrls = [
  "https://www.youtube.com/watch?v=yUZJV4OhW-s",
  "https://www.youtube.com/watch?v=ISd6BFAfbWs",
  "https://www.youtube.com/watch?v=tVVBFqYdGAg",
  "https://www.youtube.com/watch?v=VybQ5XDue-E",
  "https://www.youtube.com/playlist?list=PLhzf8PAKXeAkgN6SPPJUzEigrK41ikeig",
  "https://www.youtube.com/watch?v=faqQBmbvg-Q",
  "https://www.youtube.com/watch?v=aWvcfc70uOU",
  "https://www.youtube.com/watch?v=L-B-07Ao-vY",
  "https://www.youtube.com/watch?v=yxLf7nLGBcM",
  "https://www.youtube.com/watch?v=WLW4FF9CYW8",
  "https://www.youtube.com/watch?v=GdPj720ljCQ",
  "https://www.youtube.com/watch?v=vdA1g5CH9mQ",
  "https://www.youtube.com/c/PianoTutorialswithChrisEbute",
  "https://www.youtube.com/watch?v=lVyo0XBD2zE",
  "https://www.youtube.com/watch?v=bZjlcsTNOSQ",
  "https://www.youtube.com/watch?v=EDtuJUMFYhY"
];

const targetSongSearches = [
  "https://www.youtube.com/results?search_query=Easy+on+Me+piano+accompaniment+tutorial",
  "https://www.youtube.com/results?search_query=Let+Her+Go+piano+accompaniment+tutorial",
  "https://www.youtube.com/results?search_query=Shallow+piano+accompaniment+tutorial",
  "https://www.youtube.com/results?search_query=Someone+Like+You+piano+tutorial+accompaniment",
  "https://www.youtube.com/results?search_query=All+of+Me+piano+accompaniment+tutorial",
  "https://www.youtube.com/results?search_query=Canon+in+D+piano+tutorial+easy+hands+separately",
  "https://www.youtube.com/results?search_query=River+Flows+In+You+piano+tutorial+slow+hands+separately"
];

const expectedProgressions = [
  "1-5-6-4",
  "6-4-1-5",
  "1-4-5-1",
  "2-5-1",
  "3-6-2-5-1",
  "1-7-6",
  "1-7-6-5-4",
  "4-5-3-6",
  "6-2-5-1"
];

assert(
  homeContent.title === "Pop Ballad Piano & Expressive Song Learning Plan",
  "App title must match the delta prompt."
);
assert(curriculum.length === 12, "Expected 12 curriculum weeks.");
assert(curriculum[5].title === "Canon in D Foundation", "Week 6 must be Canon in D.");
assert(
  curriculum[6].title === "River Flows in You Foundation",
  "Week 7 must be River Flows in You."
);
for (const song of expectedTargetSongs) {
  assert(targetSongs.some((item) => item.title === song), `Missing target song: ${song}`);
  assert(
    (practiceOptions.targetSongs as readonly string[]).includes(song),
    `Practice planner missing target song: ${song}`
  );
}
for (const week of curriculum) {
  assert(week.primarySongs?.length, `Week ${week.id} needs primary songs.`);
  assert(week.skills?.length || week.finalDeliverables?.length, `Week ${week.id} needs skills or final deliverables.`);
  assert(week.microTasks.length > 0, `Week ${week.id} is missing micro tasks.`);
}
for (const url of preservedUrls) {
  assert(videos.some((video) => video.url === url), `Missing preserved video URL: ${url}`);
}
for (const url of targetSongSearches) {
  assert(videos.some((video) => video.url === url), `Missing target-song search URL: ${url}`);
}
assert(
  videos.some((video) => video.category === "Existing rhythmic keyboard background"),
  "Old rhythmic keyboard resources must remain as secondary/background resources."
);
for (const category of videoCategories) {
  assert(videos.some((video) => video.category === category), `No video in category: ${category}`);
}
for (const name of expectedProgressions) {
  assert(progressions.some((item) => item.nashville === name), `Missing progression: ${name}`);
}
assert(
  progressions.every((item) => item.relatedTargetSongs),
  "Every progression needs target song/style mapping."
);
for (const group of [
  "Major add9",
  "sus2",
  "sus4",
  "minor7",
  "major7",
  "dominant7",
  "Slash chords",
  "Worship spread voicings",
  "ii-V-I voicings",
  "iii-vi-ii-V-I voicings"
]) {
  assert(voicings.some((item) => item.group === group), `Missing voicing group: ${group}`);
}
for (const pattern of [
  "Root only",
  "Root + fifth",
  "Root + fifth + octave",
  "Broken tenth",
  "Rolling ballad",
  "River Flows-style arpeggio",
  "Octave pulse",
  "Adele-style accompaniment",
  "Canon-style broken chord pattern"
]) {
  assert(leftHandPatterns.some((item) => item.name === pattern), `Missing left-hand pattern: ${pattern}`);
}
assert(recordingRubric.criteria.length === 10, "Expected 10 rubric criteria.");
assert(
  recordingRubric.criteria.includes("Passing chord/fill restraint"),
  "Recording rubric must include passing chord/fill restraint."
);
assert(glossary.length >= 22, "Glossary should preserve the useful terms.");
assert(practiceOptions.availableTime.join(",") === "20,30,45,60", "Practice time options changed.");
assert(migrationChecklist.some((item) => item.section === "Target Songs"), "Migration checklist missing Target Songs.");
assert(buildRequirements.includes("Use Tailwind CSS."), "Build requirements must include Tailwind CSS.");
assert(deploymentInstruction.includes("Deploy to Vercel preview."), "Deployment instructions must include Vercel preview.");
assert(requiredRoutes.length === 12, "Expected 12 preferred routes.");

console.log("Data validation passed.");

export type Resource = {
  title: string;
  url: string;
  category?: string;
  secondaryCategory?: string;
  learn?: string;
  ignore?: string;
  task?: string;
  afterWatching?: string;
  relatedWeeks?: number[];
  relatedTargetSongs?: string[];
};

export type CurriculumWeek = {
  id: number;
  title: string;
  goal: string;
  primarySongs?: string[];
  skills?: string[];
  whyItMatters?: string;
  sheetMusicStrategy?: string[];
  coreProgression?: string[];
  patterns?: string[];
  patternExamples?: string[];
  microTasks: string[];
  dailyPractice?: string[];
  successTest?: string;
  commonMistakes?: string[];
  exampleVoicings?: string[];
  arrangementStructure?: string[];
  example?: string[];
  rules?: {
    use: string[];
    avoid: string[];
  };
  songs?: string[];
  endingExample?: string;
  structure?: string[];
  finalDeliverables?: string[];
  recommendedVideos?: Resource[];
  recommendedSearches?: Resource[];
  instruction?: string;
};

export type Progression = {
  nashville: string;
  chords: Record<"C" | "F" | "G" | "D", string>;
  use: string;
  popVersion: string;
  passingOption: string;
  relatedTargetSongs: string;
};

export type VoicingGroup = {
  group: string;
  voicings: { name: string; notes: string }[];
};

export type LeftHandPattern = {
  name: string;
  chord: string;
  pattern: string;
  use: string;
  targetSongExamples: string[];
  commonMistake: string;
};

export type TargetSong = {
  title: string;
  artist?: string;
  type: "Pop accompaniment / play-and-sing songs" | "Instrumental piano pieces";
  purpose: string;
  skills: string[];
  simplifiedStartingPoint: string;
  advancedGoal: string;
  youtube: string;
  relatedWeeks: number[];
};

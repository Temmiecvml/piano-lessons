import { homeContent } from "./homeContent";

export const startingPoint = {
  title: "Starting point and learning strategy",
  note:
    "The old Nigerian/church-keyboard background is only a light starting point, not the app identity.",
  learnerAlreadyHas: homeContent.startingPoint,
  strategy: homeContent.learningStrategy,
  skillEngine: [
    "Touch and dynamics",
    "Modern chord colors",
    "Left-hand ballad patterns",
    "Melody-on-top arranging",
    "Passing chords and tasteful fills",
    "Sheet music strategy",
    "Ear and tonic-solfa integration",
    "Recording and feedback"
  ]
} as const;

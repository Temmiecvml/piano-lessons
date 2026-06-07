export const migrationChecklist = [
  { section: "Home", status: "migrated" },
  { section: "Strategy", status: "migrated" },
  { section: "Weeks 1-12", status: "migrated" },
  { section: "Progression Lab", status: "migrated" },
  { section: "Voicing Library", status: "migrated" },
  { section: "Left-Hand Library", status: "migrated" },
  { section: "Target Songs", status: "migrated" },
  { section: "Video Library", status: "migrated" },
  { section: "Daily Practice", status: "migrated" },
  { section: "Recording Rubric", status: "migrated" },
  { section: "Glossary", status: "migrated" },
  { section: "Build Requirements", status: "migrated" },
  { section: "Deployment Instruction", status: "migrated" }
] as const;

export const buildRequirements = [
  "Build the site as a modern single-page or multi-route web app.",
  "Use Next.js.",
  "Use TypeScript.",
  "Use Tailwind CSS.",
  "Use clean components.",
  "Make video links open in a new tab.",
  "Add filters and search for video library.",
  "Persist checklist completion and practice progress with localStorage.",
  "Add a progress dashboard showing percentage complete per week.",
  "Add a \"Reset progress\" button with confirmation.",
  "Add a \"Print curriculum\" option or print-friendly view.",
  "Make the design responsive for iPad and mobile.",
  "Use localStorage.",
  "Use no backend.",
  "Use no database."
] as const;

export const deploymentInstruction = [
  "Do not use Codex Sites.",
  "Deploy as a normal web app to Vercel.",
  "Update or create the Next.js app.",
  "Implement pages/components.",
  "Test responsive design.",
  "Run lint/build.",
  "Deploy to Vercel preview.",
  "Provide the Vercel preview URL.",
  "Do not promote to production or set up a custom domain unless approved."
] as const;

export type BreakdownLevel = "fine" | "medium" | "coarse";
export type InitiationSupport = "minimal" | "guided" | "high";
export type ExplanationStyle = "concise" | "detailed" | "example-heavy";
export type RecallFormat = "quiz" | "blurting" | "flashcard" | "mixed";
export type ReminderIntensity = "none" | "gentle" | "firm";
export type SoundType = "none" | "white_noise" | "pink_noise";

export interface LearnerSettings {
  displayName: string;
  sprintDurationMin: number;
  breakdownLevel: BreakdownLevel;
  initiationSupport: InitiationSupport;
  explanationStyle: ExplanationStyle;
  recallFormat: RecallFormat;
  reminderIntensity: ReminderIntensity;
  focusSoundsEnabled: boolean;
  preferredSoundType: SoundType;
  onboardingCompleted: boolean;
}

export type NodeStatus =
  | "locked"
  | "ready"
  | "in_progress"
  | "needs_review"
  | "mastered";

export interface SourceExcerpt {
  chunkId: string;
  page: string;
  section: string;
  excerpt: string;
}

export interface SprintStep {
  id: string;
  action: string;
  done: boolean;
}

export interface Sprint {
  id: string;
  nodeId: string;
  title: string;
  sprintKind: "standard" | "corrective" | "review";
  objective: string;
  whyItMatters: string;
  estimatedMin: number;
  completionCondition: string;
  steps: SprintStep[];
  sourceRefs: SourceExcerpt[];
  explanatoryContext: string;
  status: "pending" | "active" | "completed";
}

export interface RetrievalQuestion {
  id: string;
  prompt: string;
  hint: string;
  expectedKeywords: string[];
  rubricPoints: string[];
  sourceRef: SourceExcerpt;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  page: string;
}

export interface RoadmapNode {
  id: string;
  position: number;
  title: string;
  description: string;
  sourcePages: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  prerequisites: string[];
  status: NodeStatus;
  masteryScore: number;
  attemptCount: number;
}

export interface StudyMaterial {
  id: string;
  title: string;
  filename: string;
  fileType: "pdf" | "docx" | "pptx" | "txt" | "md";
  pageCount: number;
  chunkCount: number;
  uploadedAt: string;
  headings: string[];
}

export interface EvaluationResult {
  id: string;
  sprintId: string;
  nodeId: string;
  format: "quiz" | "blurting" | "flashcard";
  submittedText: string;
  understood: string[];
  missing: string[];
  incorrect: string[];
  citations: SourceExcerpt[];
  score: number;
  detectedGap: string | null;
  nextAction: string;
  adapted: boolean;
  adaptationMessage: string | null;
  createdAt: string;
}

export interface AdaptationEvent {
  id: string;
  timestamp: string;
  triggerType: "conceptual_gap" | "mastery_achieved" | "settings_adjusted";
  nodeTitle: string;
  beforeSummary: string;
  afterSummary: string;
  visibleReason: string;
}

export interface ScaffoldState {
  settings: LearnerSettings;
  activeMaterialId: string;
  materials: StudyMaterial[];
  nodes: RoadmapNode[];
  sprints: Sprint[];
  activeSprintId: string;
  latestEvaluation: EvaluationResult | null;
  adaptationHistory: AdaptationEvent[];
  completedSprintCount: number;
}

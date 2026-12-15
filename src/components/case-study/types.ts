// Content types for coded case study sections. The copy itself lives in src/data/projects.ts.

// A run of text inside a line; bold renders as <strong>.
export interface RichRun {
  text: string;
  bold?: boolean;
}

// One line of copy. Lines after the first are intentional breaks: each renders as <span class="block">,
// never <br>. A plain string is a line with no bold runs.
export type RichLine = string | RichRun[];

// One paragraph (<p>): one or more lines.
export type RichParagraph = RichLine[];

// A labelled block: small uppercase label, optional h3, then paragraphs.
export interface TextBlockContent {
  label: string;
  heading?: string;
  paragraphs: RichParagraph[];
}

// Icons drawn by PersonaIcons.tsx.
export type PersonaIconName = "coordinator" | "sales";

export interface PersonaContent {
  icon: PersonaIconName;
  // The role name is a bold run at the start ("Coordinator" runs the build ...).
  text: RichLine[];
}

// An h2 introducing a capability, then paragraphs (CapabilityIntro). Optional small label above the h2.
export interface CapabilityIntroContent {
  label?: string;
  heading: string;
  paragraphs: RichParagraph[];
}

// One row of a DecisionNote. kind sets the style: dropped is struck through in ink-muted, chose and
// edge are ink. The label (DROPPED, CHOSE, EDGE) is copy.
export interface DecisionRow {
  kind: "dropped" | "chose" | "edge";
  label: string;
  lines: RichLine[];
}

// A step card in a diagram: bold title, owner below.
export interface StepCard {
  title: string;
  owner: string;
  // Small mono tag under the owner ("System-read · AssemblyHub").
  tag?: string;
}

// The risk triage dependency chain (ChainDiagram).
export interface ChainDiagramContent {
  // Accessible name for the diagram's scroll region.
  label: string;
  // Placed steps, in order; the gate sits after the last one.
  steps: StepCard[];
  // Note above the connector between the first two steps.
  dependencyNote: RichLine[];
  // Note below the second step.
  ownerNote: RichLine[];
  // Time gate after the last placed step, with its decision below.
  gate: string;
  gateDecision: DecisionRow[];
  // The step lifted above its empty slot, after the gate.
  liftedStep: StepCard;
  // Placed steps after the lifted one, in order, each joined to the one before by a connector.
  laterSteps: StepCard[];
  addStep: string;
  unplaced: {
    label: string;
    steps: StepCard[];
    note: RichLine[];
  };
}

// Board block: decision on the left, board screenshot with an annotation and caption, AI screenshot.
export interface BoardBlockContent {
  decision: DecisionRow[];
  annotation: string;
  caption: string;
  boardAlt: string;
  aiAlt: string;
}

// The floor app flow (FloorFlow): five phone screens joined by arrows. Arrow labels name the tap that
// leads to the next screen. The screenshots themselves are imported by the page.
export type FloorScreen = "unclaimed" | "claimed" | "done" | "notReady" | "blocked";

export interface FloorFlowContent {
  alts: Record<FloorScreen, string>;
  captions: { claimed: string; done: string };
  // Notes under phones: a decision under the first and last, EDGE rows under the second.
  unclaimedDecision: DecisionRow[];
  claimedEdges: DecisionRow[];
  blockedDecision: DecisionRow[];
  arrows: { claim: string; markDone: string; notReady: string; reason: string };
  // Marks where the alternative path starts. Visible in the stacked layout, sr-only in the desktop flow.
  altPathLabel: string;
  takeaway: RichLine[];
}

// The AI panel (AiPanel): screenshot blocks stacked as one panel, each with a side note, either
// plain text or a DecisionNote. The screenshots themselves are imported by the page.
export type AiScreen = "assessed" | "next" | "chain" | "signage" | "evidence";

export interface AiPanelRow {
  screen: AiScreen;
  alt: string;
  note?: RichLine[];
  decision?: DecisionRow[];
}

// Decision block (DecisionBlock): a DecisionNote beside captioned screenshots of the outcomes it
// leads to, stacked. The screenshots themselves are imported by the page.
export type DecideScreen = "nudged" | "dismissed";

export interface DecisionCard {
  screen: DecideScreen;
  caption: string;
  alt: string;
}

export interface DecisionBlockContent {
  decision: DecisionRow[];
  cards: DecisionCard[];
}

// The closing section (OutcomesSection): what the tool is designed to change, a closing statement and
// a disclaimer. Intentional breaks in headings and the statement apply from xl only.
export type OutcomeIconName = "chase" | "deadtime" | "early";

export interface OutcomeItem {
  icon: OutcomeIconName;
  heading: RichLine[];
  text: string;
}

export interface OutcomesContent {
  // Rendered as the section's h2 (label style).
  label: string;
  items: OutcomeItem[];
  statement: RichLine[];
  disclaimer: string;
}

// One correction in the AI chain motion: what the AI drafted, and what it became.
export interface AiChainFix {
  draft: string;
  fixed: string;
}

// The "How I used AI" section (AiChainSection): label, h2 and intro, the chain motion (AiChainMotion),
// its caption, then two labelled lists. The motion's cards reuse the chain's own steps (ChainDiagramContent).
export interface AiChainContent {
  label: string;
  heading: string;
  intro: RichParagraph[];
  // Status chip: before the fixes, during them ("{n}" and "{total}" are filled in), after them.
  status: { draft: string; fixing: string; done: string };
  // Callout row labels, in sentence case (shown in capitals).
  draftLabel: string;
  fixedLabel: string;
  // The draft's mistakes on the cards: Paint's owner (fix 1), the drying step (fix 2), and the risk
  // flag before fix 4 and after it.
  draftPaintOwner: string;
  dryingStep: StepCard;
  flag: { draft: string; fixed: string };
  // In order: Paint's owner, the drying step, Racking's branch, the flag. The motion has exactly four.
  fixes: [AiChainFix, AiChainFix, AiChainFix, AiChainFix];
  // Accessible name of the chain's scroll region on small screens.
  chainLabel: string;
  caption: string;
  columns: { label: string; items: string[] }[];
}

// One row of the platform table (PlatformNotes): the number matches a marker in the annotated image.
export interface PlatformNoteRow {
  number: number;
  decision: string;
  ios: string;
  android: string;
  why: string;
}

// Platform notes (PlatformNotes): an annotated image, a table of platform decisions and a DecisionNote.
export interface PlatformNotesContent {
  imageAlt: string;
  // Accessible name of the table (an sr-only caption).
  tableCaption: string;
  // Column headings. The number column shows "#"; numberName is what screen readers read instead.
  columns: { number: string; numberName: string; decision: string; ios: string; android: string; why: string };
  rows: PlatformNoteRow[];
  decision: DecisionRow[];
}

export interface CaseStudyContent {
  // Project accent colours as HSL channels ("218 75.6% 46.7%"), set as --project-accent and
  // --project-accent-strong on the case study's page wrapper.
  accent: string;
  accentStrong: string;
  hero: RichLine[];
  statement: RichLine[];
  overview: {
    left: TextBlockContent[];
    right: TextBlockContent[];
  };
  // Dot row (DotsChain): slot count, 1-based raised slot, screen reader sentence.
  dots: {
    count: number;
    raisedSlot: number;
    description: string;
  };
  personas: {
    label: string;
    items: PersonaContent[];
  };
  question: string;
  chainIntro: CapabilityIntroContent;
  chain: ChainDiagramContent;
  boardIntro: CapabilityIntroContent;
  board: BoardBlockContent;
  floorIntro: CapabilityIntroContent;
  floor: FloorFlowContent;
  platformIntro: CapabilityIntroContent;
  platform: PlatformNotesContent;
  aiIntro: CapabilityIntroContent;
  aiPanel: AiPanelRow[];
  decideIntro: CapabilityIntroContent;
  decide: DecisionBlockContent;
  aiChain: AiChainContent;
  outcomes: OutcomesContent;
}

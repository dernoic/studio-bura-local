import cho7Main from "@/assets/projects/cho7-main.png?webp";
import mr90Main from "@/assets/projects/mr90-main.png?webp";
import jhPmuMain from "@/assets/projects/jh-pmu-main.jpg?webp";
import kansoMain from "@/assets/projects/kanso-main.jpg?webp";
import matchpointMain from "@/assets/projects/matchpoint-main.png?webp";
import Risk_Dash_main from "@/assets/projects/Risk_Dash_main.webp";
import NordicPaws_main from "@/assets/projects/NordicPaws_main.webp";
import childrensRoomMain from "@/assets/projects/childrens-room-main.png?webp";
import childrensRoom2Main from "@/assets/projects/childrens-room2-main.png?webp";
import StravaUI_main from "@/assets/projects/StravaUI_main.png?webp";
import yolks_main from "@/assets/projects/yolks_main.png";
import riskTriageThumb from "@/assets/projects/risk-triage-thumb.webp";
import ecommerceThumb from "@/assets/projects/ecommerce-thumb.webp";
import parentingThumb from "@/assets/projects/parenting-thumb.webp";
import type { CapabilityIntroContent, CaseStudyContent } from "@/components/case-study/types";

export type ProjectCollection = "digital" | "interior";

export const PROJECT_COLLECTIONS: Record<
  ProjectCollection,
  { slug: ProjectCollection; title: string }
> = {
  digital: { slug: "digital", title: "Digital Design" },
  interior: { slug: "interior", title: "Interior Design" },
};

export interface ProjectInfo {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  collection: ProjectCollection;
  project: string;
  image?: string;
  // 4:3 thumbnail (1280x960) for the Selected work cards on the home page. A grey placeholder shows until it is set.
  thumbnail?: string;
  thumbnailAlt?: string;
  // Link previews (scripts/generate-og-pages.mjs). Description: about 160 characters at most.
  // ogImage: 1200x630; until it is set the preview uses the thumbnail, then the main image.
  seoDescription?: string;
  ogImage?: string;
  info: ProjectInfo[];
  tagline?: string;
  gallery: string[];
  // Alt text for the full-width case study images that aren't coded sections yet, keyed by the
  // image file's name without its extension ("Yolks_01"). ProjectDetail.tsx reads it.
  imageAlts?: Record<string, string>;
  // Coded intro for the E-commerce case study's developer handoff images (CapabilityIntro).
  handoff?: CapabilityIntroContent;
  prototype?: {
    src: string;
    title: string;
    aspectRatio: string;
    align?: "center" | "right";
    frame?: "screen" | "none";
    cropX?: number;
    cropY?: number;
  };
  // Copy and accent colours for the coded case study sections (src/components/case-study).
  caseStudy?: CaseStudyContent;
}

export const projects: Project[] = [
  {
    id: "risk-triage-tool",
    title: "Retail build risk triage",
    subtitle: "Retail build risk triage",
    category: "B2B product design",
    collection: "digital",
    project: "Self-initiated concept",
    image: Risk_Dash_main,
    thumbnail: riskTriageThumb,
    thumbnailAlt: "Risk triage web app on a laptop flagging a paint step at risk, with the task view on a phone",
    seoDescription:
      "B2B concept for retail store builds: a web app that separates late steps from blocked ones and drafts an AI nudge, while the coordinator makes the call.",
    info: [
      { label: "Project", value: "Self-initiated concept" },
      { label: "Type", value: "Web app" },
    ],
    tagline: "Dependency mapping | Human-in-the-loop AI | Native mobile",
    gallery: [],
    caseStudy: {
      accent: "218 75.6% 46.7%", // #1D5FD1
      accentStrong: "218.9 56.9% 12.7%", // #0E1B33
      hero: ["Every step looks late.", "Know which one to chase."],
      statement: [
        "Mid-build, several things go wrong at once.",
        "Which one do you fix first, when every fix",
        "moves something else down the line?",
      ],
      overview: {
        left: [
          {
            label: "Role",
            paragraphs: [
              [
                [{ text: "Self-initiated concept.", bold: true }],
                "Product strategy, UX/UI and a coded prototype, built on a background in architecture and hands-on work",
                "coordinating store builds.",
              ],
            ],
          },
          {
            label: "Key decisions",
            paragraphs: [
              [
                [
                  {
                    text: "Rank problems by how much they hold up the steps after them and the launch, not by how late they are.",
                    bold: true,
                  },
                ],
              ],
              [
                [{ text: "The AI drafts the nudge;", bold: true }],
                [{ text: "the coordinator makes the call.", bold: true }],
              ],
            ],
          },
          {
            label: "Outcome",
            paragraphs: [
              [
                [
                  {
                    text: "A clickable coded prototype of the core flow. Designed so the coordinator stops walking the floor to find out what’s stuck.",
                    bold: true,
                  },
                ],
              ],
            ],
          },
        ],
        right: [
          {
            label: "The problem",
            heading: "The plan was never the problem.",
            paragraphs: [
              [
                "A store rebuild is planned down to the shift. Once it starts, several steps slip at once. The updates land in different chats and emails, and none of them says what it holds up. So the coordinator walks the floor to see what’s really done, and works out alone which slip to chase first. Existing tools track that status but don’t triage consequence.",
              ],
            ],
          },
          {
            label: "Approach",
            paragraphs: [
              [
                "The research was the job.",
                "I’ve run these builds, sequencing trades, chasing handoffs, absorbing the gaps myself.",
              ],
              [
                "Field-ops tools track compliance across many stores; construction schedulers assume everyone watches the plan. Neither weighs what one slipped step costs the steps after it.",
              ],
            ],
          },
        ],
      },
      dots: {
        count: 12,
        raisedSlot: 4,
        description: "One blocked step holds up every step after it.",
      },
      personas: {
        label: "Personas",
        items: [
          {
            icon: "coordinator",
            text: [
              [
                { text: "Coordinator", bold: true },
                { text: " runs the build and needs to know which problem to fix first when several land at once." },
              ],
            ],
          },
          {
            icon: "sales",
            text: [
              [
                { text: "Sales", bold: true },
                { text: " does the physical work and confirms each step, but rarely reads email or formal channels." },
              ],
            ],
          },
        ],
      },
      question:
        "How might we help a coordinator decide which problem to fix first, using signals the team already produces, without adding work for the people on the floor?",
      chainIntro: {
        heading: "First, map how a build actually chains",
        paragraphs: [
          [
            "Before any screen, I mapped the real dependency chain:",
            "what waits on what, what resolves itself, what needs a human.",
            "That map is what the tool reasons over and what the AI later reads for risk.",
          ],
        ],
      },
      chain: {
        label: "Dependency chain diagram",
        steps: [
          { title: "Clear-out", owner: "Facilities" },
          { title: "Wall", owner: "Carpentry" },
          { title: "Paint", owner: "Carpentry" },
        ],
        dependencyNote: ["Dependency, not a checklist item.", "One step can’t start until the one before it clears."],
        ownerNote: ["Owner is a position, not a person.", "Whoever’s on that shift picks it up."],
        gate: "+24h dry time",
        gateDecision: [
          { kind: "dropped", label: "DROPPED", lines: ["Drying as a step someone confirms"] },
          {
            kind: "chose",
            label: "CHOSE",
            lines: [
              "A time gate, not a task.",
              "Nobody works the dry time",
              "but nothing downstream starts until it clears.",
            ],
          },
        ],
        liftedStep: { title: "Racking", owner: "Sales / Floor" },
        laterSteps: [{ title: "Signage", owner: "Graphics" }],
        addStep: "+ Add step",
        unplaced: {
          label: "Unplaced",
          steps: [
            { title: "Electrical", owner: "Electrician" },
            { title: "Assembly", owner: "Assembly team", tag: "System-read · AssemblyHub" },
          ],
          note: [
            "Most steps need a one-tap confirm from the floor.",
            "This one’s status is read from an existing system instead.",
          ],
        },
      },
      boardIntro: {
        heading: "One build, one board",
        paragraphs: [
          ["Every step leads with its state, so the board answers “where are we” before anyone asks."],
          ["Below the chain, the AI flags the one step worth chasing.", "It gets its own section further down."],
        ],
      },
      board: {
        decision: [
          { kind: "dropped", label: "DROPPED", lines: ["A board of every build in the store"] },
          {
            kind: "chose",
            label: "CHOSE",
            lines: ["A coordinator runs one build at a time.", "Crews shared across builds are a manager’s call."],
          },
        ],
        annotation: "Where a system already knows (AssemblyHub), the board reads it.",
        caption:
          "Where no system can, it takes one tap from the floor. Paint is checked on site; racking is confirmed from the floor.",
        boardAlt:
          "Build board for one store rebuild: a dependency chain with Assembly done, Paint at risk before a 24-hour dry time, and Racking and Signage waiting, with a status card for each step.",
        aiAlt:
          "AI assessment card recommending a nudge on tomorrow’s paint, because a slip would cost the June 18 launch its only buffer day, with Details, Dismiss risk and Nudge actions.",
      },
      floorIntro: {
        // Non-breaking space: text-balance never splits "the floor"
        heading: "The confirmation the\u00A0floor will actually send",
        paragraphs: [
          ["The same loop from the other side of the glass:", "what the coordinator nudges lands here as one light task."],
          [
            "Confirming costs one tap, so people who never answer email still send the signal back: a tap when it’s done, a reason when it isn’t.",
          ],
        ],
      },
      floor: {
        alts: {
          unclaimed: "Floor app task: Racking, unclaimed, due today at 6:00 PM, with an “I’ll take this” button.",
          claimed: "The task claimed by you at 3:10 PM, with a “Mark done” button and a full-width “Not ready” button under it.",
          done: "The task marked done by Sales floor at 5:42 PM.",
          notReady:
            "A sheet asking “Why isn’t this ready?”: Paint isn’t finished, Racking not on site, Not enough people this shift, Something else.",
          blocked: "The task blocked, reason “Paint isn’t finished”, flagged by Sales floor at 4:15 PM.",
        },
        captions: {
          claimed: "One tap makes it yours, and the coordinator sees who has it.",
          done: "Closed and auditable; full trail from claim to done.",
        },
        unclaimedDecision: [
          { kind: "dropped", label: "DROPPED", lines: ["A manager assigns it to a name"] },
          {
            kind: "chose",
            label: "CHOSE",
            lines: ["The task hangs on the shift-position, not a name.", "Anyone on shift can take it."],
          },
        ],
        claimedEdges: [
          {
            kind: "edge",
            label: "EDGE",
            lines: [
              "Offline on the floor, the tap queues locally; the coordinator sees green only after sync.",
              "The UI never shows a state it can’t back up.",
            ],
          },
          {
            kind: "edge",
            label: "EDGE",
            lines: ["A claimed task can be handed to another position, with a trace of who passed it to whom."],
          },
        ],
        blockedDecision: [
          { kind: "dropped", label: "DROPPED", lines: ["A chat thread nobody actually reads"] },
          { kind: "chose", label: "CHOSE", lines: ["A structured reason with a clear next step."] },
        ],
        arrows: {
          claim: "Tap “I’ll take this”",
          markDone: "Tap “Mark done”",
          notReady: "Tap “Not ready”",
          reason: "Pick a reason",
        },
        altPathLabel: "If it isn’t ready",
        takeaway: ["Effort rises only where the signal is worth more:", "done is one tap, a problem is one extra screen."],
      },
      platformIntro: {
        label: "Platform notes",
        heading: "Built for the phone already in their pocket",
        paragraphs: [
          [
            "Floor teams don’t sit at a desk: there’s one shared computer per department, and everyone else is on the move. So the floor side is a native iOS and Android app on the phones people already carry. It uses a work sign-in, keeps work data apart from personal data, and stays quiet outside the shift. It asks for notification permission the first time someone takes a task, and only a nudge that can cost the launch comes through as time-sensitive.",
          ],
        ],
      },
      platform: {
        imageAlt:
          "Two floor app screens with five numbered notes: 1 the back link, 2 the Claimed status chip, 3 the task title, 4 the Mark done and Not ready buttons, 5 the “Why isn’t this ready?” bottom sheet.",
        tableCaption: "Platform decisions on iOS and Android, numbered like the notes in the image",
        columns: {
          number: "#",
          numberName: "Note",
          decision: "Decision",
          ios: "iOS",
          android: "Android",
          why: "Why on the floor",
        },
        // Non-breaking spaces keep each size ("44 × 44 pt", "53 pt") on one line.
        rows: [
          {
            number: 1,
            decision: "Back never confirms",
            ios: "Edge swipe back",
            android: "System back gesture",
            why: "Leaving a screen never marks a task done or not ready.",
          },
          {
            number: 2,
            decision: "Every tap confirms",
            ios: "Haptic feedback",
            android: "Haptic feedback",
            why: "Plus a visible state change. No sounds on a noisy floor.",
          },
          {
            number: 3,
            decision: "Text scales",
            ios: "Dynamic Type",
            android: "Font scale",
            why: "Step names wrap and never truncate. They’re read at arm’s length under bright lights.",
          },
          {
            number: 4,
            decision: "Targets for moving hands",
            ios: "44\u00A0×\u00A044\u00A0pt minimum",
            android: "48\u00A0×\u00A048\u00A0dp minimum",
            why: "Both actions are full width: Mark done 53\u00A0pt, Not ready 48\u00A0pt. People tap them walking, often with one hand full.",
          },
          {
            number: 5,
            decision: "Reasons in a bottom sheet",
            ios: "Sheet with grabber, swipe down to close",
            android: "Modal bottom sheet, back closes it",
            why: "Reachable with one hand; closing never loses the chosen reason.",
          },
        ],
        decision: [
          { kind: "dropped", label: "DROPPED", lines: ["“Not ready” as a small text link"] },
          {
            kind: "chose",
            label: "CHOSE",
            lines: ["A full-width secondary button.", "Reporting a block has to be as easy to hit as finishing a task."],
          },
        ],
      },
      aiIntro: {
        heading: "Late isn’t the same as at risk",
        paragraphs: [
          [
            "Several steps look late at once, so a coordinator either chases all of them or misses the one that matters. The AI reads the live chain and ranks the steps by what hangs on them, and puts the one that can still cost the launch on top.",
          ],
          ["It drafts the nudge; it never sends it."],
          ["The call stays the coordinator’s."],
        ],
      },
      aiPanel: [
        {
          screen: "assessed",
          alt: "AI assessment marking paint at risk: booked for Jun 14 but not confirmed, with a “Nudge Carpentry team” button.",
          note: ["The risky step isn’t late yet.", "Paint is booked, but nobody has confirmed it."],
        },
        {
          screen: "next",
          alt: "What happens next, projected by AI: if paint is done tomorrow the launch keeps its buffer; if it slips a day the buffer is gone.",
          decision: [
            { kind: "dropped", label: "DROPPED", lines: ["Rank by deadline"] },
            { kind: "chose", label: "CHOSE", lines: ["Rank by what the delay costs the launch.", "Both outcomes are spelled out."] },
          ],
        },
        {
          screen: "chain",
          alt: "Where paint sits in the chain: Assembly done, Paint at risk, a 24-hour dry time, then Racking, Signage and the locked Jun 18 launch, with the cost of a slip.",
          note: ["A checklist can’t show racking and signage frozen behind paint. The chain can."],
        },
        {
          screen: "signage",
          alt: "Why Signage isn’t flagged: its delivery is late, but it isn’t installed until Jun 16, so it blocks nothing before then.",
          note: ["Signage is late but blocks nothing before Jun 16, so it stays off the list."],
        },
        {
          screen: "evidence",
          alt: "Evidence list with a source for each line: paint not confirmed (on-site check), Assembly closed Jun 11 (AssemblyHub), 24-hour dry time (chain setup), launch Jun 18 (locked).",
          note: [
            "Every line names its source: read from a system, checked on site, or set in the plan.",
            "The AI’s own judgement is labelled as the AI’s.",
          ],
        },
      ],
      decideIntro: {
        heading: "The coordinator decides, either way",
        paragraphs: [
          ["Nudge it and the block shows who was asked and when."],
          ["Dismiss it and the recommendation leaves the panel, with an undo; the step stays at risk in the chain."],
          ["The AI’s assessment stays visible in both, so the decision and the reasoning never get separated."],
        ],
      },
      decide: {
        decision: [
          { kind: "dropped", label: "DROPPED", lines: ["Count on the coordinator to cover it"] },
          { kind: "chose", label: "CHOSE", lines: ["The nudge goes to the team that owns the step."] },
        ],
        cards: [
          {
            screen: "nudged",
            caption: "Nudged",
            alt: "The AI assessment after a nudge: paint still at risk, “Nudged · awaiting reply”, sent 09:14 to Carpentry team, morning shift, with a View message link.",
          },
          {
            screen: "dismissed",
            caption: "Dismissed",
            alt: "The AI assessment after dismissing the recommendation: “Recommendation dismissed” with Undo, paint still at risk in the chain, reason recorded: Check later.",
          },
        ],
      },
      aiChain: {
        label: "How I used AI",
        heading: "AI drafted fast. The chain had to stay real.",
        intro: [
          [
            "I used Claude for synthesis and structure, and Lovable for the coded prototype. Its first draft of the build chain looked logical. Four things in it don’t happen on a real build.",
          ],
        ],
        status: { draft: "AI draft", fixing: "Fix {n} of {total}", done: "Corrected" },
        draftLabel: "AI draft",
        fixedLabel: "Fixed",
        draftPaintOwner: "Assembly team",
        dryingStep: { title: "Paint drying", owner: "Confirm when done" },
        flag: { draft: "Flagged · due today", fixed: "At risk · holds 2 steps" },
        fixes: [
          { draft: "Paint owned by the Assembly team", fixed: "Paint is Carpentry. Assembly is a different crew." },
          { draft: "Paint drying as a step someone confirms", fixed: "A time gate, not a task. Nobody works the dry time." },
          { draft: "Racking branches straight off Paint", fixed: "Racking waits until the paint is dry." },
          { draft: "Signage flagged because it’s late", fixed: "Paint flagged: it holds up every step after it." },
        ],
        chainLabel: "The corrected build chain",
        caption: "Reconstructed from the AI’s early drafts of the chain.",
        columns: [
          {
            label: "Where it helped",
            items: [
              "Turned my own notes from real builds into draft personas and user journeys, which sped up mapping who sits where in the chain.",
              "Compared several build situations I described and surfaced the problem they all shared: nobody can tell which slip will cost the launch.",
              "Rebuilt the prototype minutes after each decision, so I could judge it on screen, not in my head.",
            ],
          },
          {
            label: "How I kept it on track",
            items: [
              "Wrote the brief and a project .md file before anything else, so every session came back to them, even when I drifted.",
              "Defined the terminology once and held the AI to it.",
              "Found the pain points myself before asking it, and walked it through real scenarios step by step, including details too obvious for me to mention.",
            ],
          },
        ],
      },
      // Line breaks in the headings and the statement apply from xl only; below that the text wraps.
      outcomes: {
        label: "What it’s designed to change",
        items: [
          {
            icon: "chase",
            heading: ["Chase the step that matters,", "not the one that’s late"],
            text: "Would be measured by how often the step the coordinator chases is the one that would have held up the launch.",
          },
          {
            icon: "deadtime",
            heading: ["Less dead time between", "ready and picked up"],
            text: "Would be measured by the time from a step clearing to someone claiming the next one.",
          },
          {
            icon: "early",
            heading: ["Risk shows up before the day it’s due"],
            // A non-breaking hyphen (U+2011) keeps “at-risk” on one line; Poppins has the glyph.
            text: "Would be measured by how many at\u2011risk steps are first spotted on the day they’re due.",
          },
        ],
        statement: ["When risk surfaces at 8am,", "the 4pm scramble stops being one person’s to carry."],
        disclaimer: "All data shown is illustrative.",
      },
    },
  },
  {
    id: "e-commerce-design-system",
    title: "E-commerce design system",
    subtitle: "E-commerce design system",
    category: "B2C product design",
    collection: "digital",
    project: "Nordic Paws · Concept redesign",
    image: NordicPaws_main,
    thumbnail: ecommerceThumb,
    thumbnailAlt: "Pet food online shop on a laptop with product recommendation cards, and a product page on a phone",
    seoDescription:
      "Design task concept: an e-commerce design system and responsive shop for a fictional pet food brand, for desktop and mobile.",
    info: [
      { label: "Project", value: "Nordic Paws · Concept redesign" },
      { label: "Type", value: "Responsive web" },
    ],
    tagline: "Design system | Responsive web | Developer handoff",
    gallery: [],
    handoff: {
      label: "Handoff",
      heading: "From design to developer handoff",
      paragraphs: [
        [
          "Every component ships with a handoff spec: anatomy, states, motion, tokens, responsive rules and accessibility. Preparing this one surfaced ten issues in the Figma source; seven are fixed or decided, the rest are next.",
        ],
      ],
    },
    imageAlts: {
      NordicPaws_1:
        "E-commerce design system intro: a concept redesign of a premium pet-food shop, focused on the product detail page. Role: research and strategy, UX/UI, design system, responsive design. Four buying insights, each turned into a design hypothesis: owners buy with emotion and justify with reason, premium pricing raises perceived risk, transparency lowers cognitive load, and Scandinavian audiences trust quiet confidence.",
      NordicPaws_2:
        "Visual direction (warm product photography, deep green palette, clean typography) and the component library: primary, secondary and tertiary buttons in every state, input fields with helper and error states, checkboxes and radio buttons, navigation icons, labels, ratings and availability badges.",
      NordicPaws_3:
        "Conversion features and the metric each is designed to move: subscribe and save for recurring revenue, buy-together bundles for average order value, size and flavour variants for fewer drop-offs, and trust cues such as customer reviews against cart abandonment. A concept project, so these are hypotheses, not live data.",
      NordicPaws_handoff_anatomy:
        "Handoff spec, anatomy: the purchase options card with eight numbered parts: radio, option title, tooltip, price, benefits, delivery frequency, next delivery and the one-time purchase option, each with a short spec.",
      NordicPaws_handoff_states_motion:
        "Handoff spec, states and motion: one-time purchase selected on page load, subscribe expands the card, hover and keyboard focus, saved choices when switching back, an out-of-stock state still to design, and motion timings: card height 300 ms, border and radio 150 ms, details fade 100 ms, and an instant swap for reduced motion.",
      NordicPaws_4:
        "Responsive product page for Salmon Delight on desktop and mobile. The page is designed mobile-first and reflows rather than shrinks: the product story collapses into accordions and the path to Buy now stays clear on any screen.",
    },
    prototype: {
      src: "https://embed.figma.com/proto/J9icfPMBsmmUjowFwNm00y/NP_TT_Dora_Ernoic?page-id=24842%3A12164&node-id=28748-10457&starting-point-node-id=28748%3A10457&embed-host=share&hide-ui=1&hotspot-hints=false&scaling=fit-width&content-scaling=fixed&footer=false&device-frame=false",
      title: "Nordic Paws – interactive prototype",
      aspectRatio: "1440 / 900",
      align: "right",
      frame: "screen",
    },
  },
  {
    id: "yolks",
    title: "Parenting activity guidance",
    subtitle: "Parenting activity guidance",
    category: "AI product design",
    collection: "digital",
    project: "Yolks · Concept",
    image: yolks_main,
    thumbnail: parentingThumb,
    thumbnailAlt: "Parenting app dashboard on a laptop showing today’s focus, a suggested activity and zone buttons",
    seoDescription:
      "Yolks, an AI-assisted concept web app that suggests activities for parents based on how their child feels: active, calm or overwhelmed. Grounded in neurodesign.",
    info: [
      { label: "Project", value: "Yolks · Concept" },
      { label: "Type", value: "Web app" },
    ],
    tagline: "Neurodesign | Child development | Activity guidance",
    gallery: [],
    imageAlts: {
      Yolks_01:
        "YOLKS intro: a concept web app that helps parents find play that fits their child and learn what works over time. It doesn’t diagnose, label or replace professionals. Below, the dashboard on a laptop and the problem: parenting apps became one more thing to feel guilty about, and YOLKS sits in the gap between generic advice and a parent’s real context.",
      Yolks_02:
        "Research with 46 parents (questionnaire in 2023, 10 conversations in 2025), children mostly aged 4 to 10. Four findings: energy doesn’t keep a schedule, what works is known but not kept, generic ideas are everywhere, and play fills the space that’s left. Reviews of five kids-activity apps grouped into four complaints: recommendations don’t match the real child, activities feel like chores, too much content creates pressure, and there isn’t enough control or context. A Venn diagram shows where the interviews and the reviews overlap.",
      Yolks_03:
        "What the research changed: no chatbot in the MVP; the effort went into remembering what worked and explaining every insight. The approach: fewer, smarter suggestions in a small loop of onboarding, one suggestion for today, the activity, a quick reflection and gentle patterns over time. Onboarding summary screen on a laptop: “You’re all set.”",
      Yolks_04:
        "Key decision: personalisation starts before the first suggestion. Five short onboarding steps in everyday language, each skippable: what would help most right now, which activities the child naturally seeks out, the child’s age, what play looks like at home (time, space, materials), and an optional last step.",
      Yolks_05:
        "Key decision: one clear suggestion, not a library. The dashboard shows today’s focus and one suggested activity, with zone buttons for Active, Calm and Overwhelmed. Key decision: the product stays honest when it has no data, showing a calm “not ready yet” state instead of invented insights.",
      Yolks_06:
        "Key decision: feedback that observes, never grades. After an activity a two-tap “How did that one land?” sheet asks if it worked, and everything is optional. Key decision: every insight explains itself. Pattern cards answer “Why am I seeing this?” in plain language and say they are not fixed rules about the child.",
      Yolks_07:
        "The logic behind the loop: the child’s zone drives today’s focus and the suggested activity, while patterns are a separate long-term layer. Validation plan: a usability test with five parents. A proposed measurement framework, not results: activation, engagement, value and trust guardrails; YOLKS should not optimise for screen time. What I’d do differently: keep raw responses, ask more about the moment of choosing, and test with five parents.",
    },
  },
  {
    id: "matchpoint",
    title: "Tennis partner matching",
    subtitle: "Tennis partner matching",
    category: "Mobile product design",
    collection: "digital",
    project: "MatchPoint · Concept",
    image: matchpointMain,
    seoDescription:
      "MatchPoint, a mobile app concept for finding tennis partners at your level, booking courts and staying motivated through light gamification.",
    info: [
      { label: "Project", value: "MatchPoint · Concept" },
      { label: "Type", value: "Mobile app" },
    ],
    tagline: "Tennis matching | Court booking | Gamification",
    gallery: [],
  },
  {
    id: "stravaui",
    title: "Strava in-run coaching",
    subtitle: "Strava in-run coaching",
    category: "Feature design",
    collection: "digital",
    project: "Run Flow · Concept · Not affiliated with Strava",
    image: StravaUI_main,
    seoDescription:
      "In-run coaching feature concept for Strava, shaped by behavioural insight and interaction design. An independent concept, not affiliated with Strava.",
    info: [
      { label: "Project", value: "Run Flow · Concept · Not affiliated with Strava" },
      { label: "Type", value: "Mobile app" },
    ],
    tagline: "UX concept | Interaction design | Behavioural insight",
    gallery: [],
  },
  {
    id: "jh-pmu-academy",
    title: "JH PMU Academy",
    subtitle: "Conceptual and detailed interior design of a beauty salon and academy",
    category: "Interior design",
    collection: "interior",
    project: "2026",
    image: jhPmuMain,
    seoDescription:
      "Beauty salon and PMU academy in one space: seven zones linked by subtle signage, a glass wall around the studio, natural light and warm backlighting.",
    info: [
      { label: "Project", value: "2026" },
      { label: "Type", value: "Commercial project / beauty salon" },
    ],
    gallery: [],
  },
  {
    id: "kanso",
    title: "Kanso",
    subtitle: "Conceptual interior design of a residential space",
    category: "Interior design",
    collection: "interior",
    project: "2025",
    image: kansoMain,
    seoDescription:
      "Apartment interior concept: an open-plan living room, kitchen and dining area with a peninsula, warm wood and soft neutrals, and a walk-in shower bathroom.",
    info: [
      { label: "Project", value: "2025" },
      { label: "Type", value: "Private apartment" },
    ],
    tagline: "Kanso - simplicity - the Japanese principle of leaving out the unnecessary",
    gallery: [],
  },
  {
    id: "cho7",
    title: "CH07",
    subtitle: "Conceptual interior design of a residential space",
    category: "Interior design",
    collection: "interior",
    project: "2025",
    image: cho7Main,
    seoDescription:
      "Residential interior concept: an open-plan kitchen and living area with an island, more natural light and warm, earthy tones, around Wegner’s CH07 Shell Chair.",
    info: [
      { label: "Project", value: "2025" },
      { label: "Type", value: "Private apartment" },
    ],
    tagline: "CHO7 - Shell Chair - 1963 - Hans J. Wegner",
    gallery: [],
  },
  {
    id: "mr90",
    title: "MR90",
    subtitle: "Conceptual interior design of a residential space",
    category: "Interior design",
    collection: "interior",
    project: "2025",
    image: mr90Main,
    seoDescription:
      "Master bedroom suite concept: sleeping area, bathroom and walk-in closet in warm tones and dark wood, opening onto the forest, with the Barcelona Chair.",
    info: [
      { label: "Project", value: "2025" },
      { label: "Type", value: "Private housing" },
    ],
    tagline: "MR90 - armchair Barcelona - 1929 - Mies van der Rohe",
    gallery: [],
  },
  {
    id: "childrens-room",
    title: "Children’s room",
    subtitle: "Interior design",
    category: "Interior design",
    collection: "interior",
    project: "2025",
    image: childrensRoomMain,
    seoDescription:
      "A sensory-oriented children’s room that grows with the child: clear active and calm zones, a sensory wall and movement equipment, based on neurodesign.",
    info: [
      { label: "Project", value: "2025" },
      { label: "Type", value: "Private housing" },
    ],
    tagline: "Sensory-oriented children’s environment",
    gallery: [], 
  },
  {
    id: "childrens-room-2",
    title: "Children’s room",
    subtitle: "Interior design",
    category: "Interior design",
    collection: "interior",
    project: "2025",
    image: childrensRoom2Main,
    seoDescription:
      "A children’s room in a house surrounded by nature: natural light, a large glass wall, natural materials and a climbing wall, guided by neurodesign.",
    info: [
      { label: "Project", value: "2025" },
      { label: "Type", value: "Private housing" },
    ],
    tagline: "Nature-inspired neurodesign space",
    gallery: [],
  },
];

export const isProjectCollection = (
  value: string | undefined,
): value is ProjectCollection => {
  return value === "digital" || value === "interior";
};

export const getProjectsByCollection = (
  collection: ProjectCollection,
): Project[] => {
  return projects.filter((project) => project.collection === collection);
};

export const getProjectById = (id: string): Project | undefined => {
  return projects.find((project) => project.id === id);
};

export const getProjectPath = (project: Project): string => {
  return `/projects/${project.collection}/${project.id}`;
};

import { useParams, useSearchParams, Link, Navigate } from "react-router-dom";
import type { CSSProperties } from "react";
import { ArrowLeft } from "lucide-react";
import {
  PROJECT_COLLECTIONS,
  getProjectById,
  getProjectPath,
  isProjectCollection,
} from "@/data/projects";
import FigmaPrototypeDevice from "@/components/FigmaPrototypeDevice";
import FigmaEmbed from "@/components/FigmaEmbed";
import RiskHeroAnimation from "@/components/RiskHeroAnimation";
import HeroSection from "@/components/case-study/HeroSection";
import StatementSection from "@/components/case-study/StatementSection";
import OverviewSection from "@/components/case-study/OverviewSection";
import DotsChain from "@/components/case-study/DotsChain";
import PersonasSection from "@/components/case-study/PersonasSection";
import CapabilityIntro from "@/components/case-study/CapabilityIntro";
import ChainDiagram from "@/components/case-study/ChainDiagram";
import BoardBlock from "@/components/case-study/BoardBlock";
import FloorFlow from "@/components/case-study/FloorFlow";
import PlatformNotes from "@/components/case-study/PlatformNotes";
import AiPanel from "@/components/case-study/AiPanel";
import DecisionBlock from "@/components/case-study/DecisionBlock";
import AiChainSection from "@/components/case-study/AiChainSection";
import OutcomesSection from "@/components/case-study/OutcomesSection";
import ForkliftAnimation from "@/components/ForkliftAnimation";
import SubscribeSaveDemo from "@/components/SubscribeSaveDemo";
import ScreenRecording from "@/components/ScreenRecording";
import { HOME_TITLE, pageTitle, useDocumentTitle } from "@/hooks/use-document-title";
// CHO7 project assets
import cho7Floorplan from "@/assets/projects/cho7-floorplan.png?webp";
import cho7Moodboard from "@/assets/projects/cho7-moodboard.png?webp";
import cho7Render1 from "@/assets/projects/cho7-render-1.png?webp";
import cho7Render2 from "@/assets/projects/cho7-render-2.png?webp";
import cho7Render3 from "@/assets/projects/cho7-render-3.jpg?webp";
import cho7Kitchen1 from "@/assets/projects/cho7-kitchen-1.jpg?webp";
import cho7Kitchen2 from "@/assets/projects/cho7-kitchen-2.jpg?webp";
import cho7Light1 from "@/assets/projects/cho7-light-1.png?webp";
import cho7Light2 from "@/assets/projects/cho7-light-2.png?webp";
import cho7Light3 from "@/assets/projects/cho7-light-3.png?webp";
import cho7Video from "@/assets/projects/cho7-video.mp4";
// MR90 project assets
import mr90Floorplan from "@/assets/projects/mr90-floorplan.png?webp";
import mr90Moodboard from "@/assets/projects/mr90-moodboard.png?webp";
import mr90Render1 from "@/assets/projects/mr90-render-1.jpg?webp";
import mr90Render2 from "@/assets/projects/mr90-render-2.jpg?webp";
import mr90Headboard1 from "@/assets/projects/mr90-headboard-1.jpg?webp";
import mr90Headboard2 from "@/assets/projects/mr90-headboard-2.jpg?webp";
import mr90Light1 from "@/assets/projects/mr90-light-1.jpg?webp";
import mr90Light2 from "@/assets/projects/mr90-light-2.jpg?webp";
import mr90Bathroom1 from "@/assets/projects/mr90-bathroom-1.jpg?webp";
import mr90Bathroom2 from "@/assets/projects/mr90-bathroom-2.jpg?webp";
import mr90Video from "@/assets/projects/mr90-video.mp4";

import jhPmuFloorplan from "@/assets/projects/jh-pmu-floorplan.png?webp";
import jhPmuMoodboard from "@/assets/projects/jh-pmu-moodboard.png?webp";
import jhPmuRender1 from "@/assets/projects/jh-pmu-render-1.jpg?webp";
import jhPmuRender2 from "@/assets/projects/jh-pmu-render-2.jpg?webp";
import jhPmuReception1 from "@/assets/projects/jh-pmu-reception-1.jpg?webp";
import jhPmuReception2 from "@/assets/projects/jh-pmu-reception-2.jpg?webp";
import jhPmuAcademy1 from "@/assets/projects/jh-pmu-academy-1.jpg?webp";
import jhPmuAcademy2 from "@/assets/projects/jh-pmu-academy-2.jpg?webp";
import jhPmuStudio1 from "@/assets/projects/jh-pmu-studio-1.jpg?webp";
import jhPmuStudio2 from "@/assets/projects/jh-pmu-studio-2.jpg?webp";
import jhPmuDetails1 from "@/assets/projects/jh-pmu-details-1.jpg?webp";
import jhPmuDetails2 from "@/assets/projects/jh-pmu-details-2.jpg?webp";
import jhPmuLight1 from "@/assets/projects/jh-pmu-light-1.jpg?webp";
import jhPmuLight2 from "@/assets/projects/jh-pmu-light-2.jpg?webp";
import jhPmuLight3 from "@/assets/projects/jh-pmu-light-3.jpg?webp";

import kansoFloorplan from "@/assets/projects/kanso-floorplan.png?webp";
import kansoMoodboard from "@/assets/projects/kanso-moodboard.webp";
import kansoAxo1 from "@/assets/projects/kanso-axo-1.webp";
import kansoAxo2 from "@/assets/projects/kanso-axo-2.webp";
import kansoKitchen1 from "@/assets/projects/kanso-kitchen-1.jpg?webp";
import kansoKitchen2 from "@/assets/projects/kanso-kitchen-2.jpg?webp";
import kansoLiving1 from "@/assets/projects/kanso-living-1.jpg?webp";
import kansoLiving2 from "@/assets/projects/kanso-living-2.jpg?webp";
import kansoLiving3 from "@/assets/projects/kanso-living-3.jpg?webp";
import kansoEvening from "@/assets/projects/kanso-evening.jpg?webp";
import kansoBathroom1 from "@/assets/projects/kanso-bathroom-1.jpg?webp";
import kansoBathroom2 from "@/assets/projects/kanso-bathroom-2.jpg?webp";
// MatchPoint project assets
import MP1 from "@/assets/projects/MP_1.webp";
import MP2 from "@/assets/projects/MP_2.webp";
import MP3 from "@/assets/projects/MP_3.webp";
import MP4 from "@/assets/projects/MP_4.webp";
import MP5 from "@/assets/projects/MP_5.webp";
import MP6 from "@/assets/projects/MP_6.webp";
import MP7 from "@/assets/projects/MP_7.webp";
// StravaUI project assets
import StravaUI_01 from "@/assets/projects/StravaUI_01.webp";
import StravaUI_02 from "@/assets/projects/StravaUI_02.webp";
import StravaUI_03 from "@/assets/projects/StravaUI_03.webp";
import StravaUI_04 from "@/assets/projects/StravaUI_04.webp";
import StravaUI_05 from "@/assets/projects/StravaUI_05.webp";
import StravaUI_06 from "@/assets/projects/StravaUI_06.webp";
// Retail store risk triage tool assets
import Risk_Dash_board from "@/assets/projects/Risk_Dash_board.webp";
import Risk_Dash_ai_assessment from "@/assets/projects/Risk_Dash_ai_assessment.webp";
import Risk_Floor_unclaimed from "@/assets/projects/Risk_Floor_unclaimed.webp";
import Risk_Floor_claimed from "@/assets/projects/Risk_Floor_claimed.webp";
import Risk_Floor_done from "@/assets/projects/Risk_Floor_done.webp";
import Risk_Floor_not_ready from "@/assets/projects/Risk_Floor_not_ready.webp";
import Risk_Floor_blocked from "@/assets/projects/Risk_Floor_blocked.webp";
import Risk_Floor_platform_notes from "@/assets/projects/Risk_Floor_platform_notes.webp";
import Risk_AI_assessed from "@/assets/projects/Risk_AI_assessed.webp";
import Risk_Decide_nudged from "@/assets/projects/Risk_Decide_nudged.webp";
import Risk_Decide_dismissed from "@/assets/projects/Risk_Decide_dismissed.webp";
import Risk_AI_next from "@/assets/projects/Risk_AI_next.webp";
import Risk_AI_chain from "@/assets/projects/Risk_AI_chain.webp";
import Risk_AI_signage from "@/assets/projects/Risk_AI_signage.webp";
import Risk_AI_evidence from "@/assets/projects/Risk_AI_evidence.webp";
import nudgeFlow from "@/assets/projects/nudge-flow.mp4";
// E-commerce design system assets
import NordicPaws_1 from "@/assets/projects/NordicPaws_1.webp";
import NordicPaws_2 from "@/assets/projects/NordicPaws_2.webp";
import NordicPaws_3 from "@/assets/projects/NordicPaws_3.webp";
import NordicPaws_4 from "@/assets/projects/NordicPaws_4.webp";
import NordicPaws_handoff_anatomy from "@/assets/projects/NordicPaws_handoff_anatomy.webp";
import NordicPaws_handoff_states_motion from "@/assets/projects/NordicPaws_handoff_states_motion.webp";
// Children's room project assets
import childrensRoomMain from "@/assets/projects/childrens-room-main.png?webp";
import childrensRoomZones from "@/assets/projects/childrens-room-zones.jpg?webp";
import childrensRoomNeuro1 from "@/assets/projects/childrens-room-neuro1.png?webp";
import childrensRoomNeuro2 from "@/assets/projects/childrens-room-neuro2.png?webp";
import childrensRoomHouse1 from "@/assets/projects/childrens-room-house1.png?webp";
import childrensRoomHouse2 from "@/assets/projects/childrens-room-house2.png?webp";
import childrensRoomActive from "@/assets/projects/childrens-room-active.png?webp";
import childrensRoomCalm from "@/assets/projects/childrens-room-calm.png?webp";
import childrensRoomLight1 from "@/assets/projects/childrens-room-light1.png?webp";
import childrensRoomLight2 from "@/assets/projects/childrens-room-light2.png?webp";
// Children's room 2 project assets
import childrensRoom2Main from "@/assets/projects/childrens-room2-main.png?webp";
import childrensRoom2Nature from "@/assets/projects/childrens-room2-nature.png?webp";
import childrensRoom2Climbing from "@/assets/projects/childrens-room2-climbing.png?webp";
import childrensRoom2Wall from "@/assets/projects/childrens-room2-wall.png?webp";
import childrensRoom2Storage from "@/assets/projects/childrens-room2-storage.png?webp";
// Yolks project assets
import { Eyes } from "@/components/Eyes";
import yolks_01 from "@/assets/projects/Yolks_01.webp?webp";
import yolks_02 from "@/assets/projects/Yolks_02.webp?webp";
import yolks_03 from "@/assets/projects/Yolks_03.webp?webp";
import yolks_04 from "@/assets/projects/Yolks_04.webp?webp";
import yolks_05 from "@/assets/projects/Yolks_05.webp?webp";
import yolks_06 from "@/assets/projects/Yolks_06.webp?webp";
import yolks_07 from "@/assets/projects/Yolks_07.webp?webp";




// Dev only (?overlay=1): Figma exports drawn over the coded case study sections at 50%, to check them.
// One entry per project id; each name is passed to a section's `overlay` prop. The files are in
// design-ref/ (gitignored) and are served by the dev server by path. Nothing here is imported, so
// production builds never include them; import.meta.env.DEV is false there.
const DEV_OVERLAYS: Record<string, Record<string, string>> | undefined = import.meta.env.DEV
  ? {
      "risk-triage-tool": {
        hero: "/design-ref/design/risk-triage/risk_triage_hero.png",
        overview: "/design-ref/design/risk-triage/risk_triage_overview.png",
        dash2: "/design-ref/design/risk-triage/risk_triage_dash2.png",
        dash3: "/design-ref/design/risk-triage/risk_triage_dash3.png",
        dash4a: "/design-ref/design/risk-triage/risk_triage_dash4a.png",
        dash4b: "/design-ref/design/risk-triage/risk_triage_dash4b.png",
        dash5: "/design-ref/design/risk-triage/risk_triage_dash5.png",
      },
    }
  : undefined;

const ProjectDetail = () => {
  const { collection, projectId } = useParams<{ collection: string; projectId: string }>();
  const project = projectId ? getProjectById(projectId) : undefined;
  const [searchParams] = useSearchParams();
  const overlays =
    import.meta.env.DEV && searchParams.get("overlay") === "1" && projectId ? DEV_OVERLAYS?.[projectId] : undefined;
  useDocumentTitle(project ? pageTitle(project.title) : HOME_TITLE);

  if (!project || !isProjectCollection(collection)) {
    return (
      <div className="pt-32 pb-16 container mx-auto px-4 sm:px-6 text-center">
        <h1 className="text-4xl font-light mb-8">Project Not Found</h1>
        <Link
          to="/projects"
          className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
        >
          <ArrowLeft size={20} />
          Back to Projects
        </Link>
      </div>
    );
  }

  if (project.collection !== collection) {
    return <Navigate to={getProjectPath(project)} replace />;
  }

  const collectionTitle = PROJECT_COLLECTIONS[project.collection].title;

  return (
    <>
      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Back Link */}
          <Link
            to={`/projects/${project.collection}`}
            className="inline-flex items-center gap-2 mb-12 sm:mb-16 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={20} />
            Back to {collectionTitle}
          </Link>

          {/* Project Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light mb-6 tracking-tight text-foreground">
            {project.subtitle}
          </h1>

          {/* Project Info */}
            <div className="space-y-1 text-sm sm:text-base text-muted-foreground">
              {project.info.map((item, index) => (
                <p key={index}>
                  {item.label}: {item.value}
                </p>
              ))}
            </div>

          {/* Tagline */}
          {project.tagline && (
            <p className="mt-8 text-sm opacity-70 text-muted-foreground">
              {project.tagline}
            </p>
          )}
        </div>
      </section>

      {/* Single Image - 5:4 aspect ratio (hidden for MatchPoint, Risk dashboard and StravUI) */}
      {project.image && project.id !== "matchpoint" && project.id !== "risk-triage-tool" && project.id !== "e-commerce-design-system" && project.id !== "stravaui" && project.id !== "yolks" && (
        <section className="pb-0">
          <div className="max-w-container mx-auto px-4 sm:px-6">
            <div className="aspect-[5/4] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      )}

      {/* Risk dashboard Content */}
      {project.id === "risk-triage-tool" && project.caseStudy && (
        <section
          style={
            {
              "--project-accent": project.caseStudy.accent,
              "--project-accent-strong": project.caseStudy.accentStrong,
            } as CSSProperties
          }
        >
          <div className="max-w-container mx-auto px-4 sm:px-6">
            {/* Coded sections. One section gap everywhere: 128px from md (gap-32), 64px below (gap-16),
                also below the last coded section. Above the hero, from md: the same 128px (pt-32).
                Below md: pt-1.5, because the header already ends in 48px of padding (pb-12); with it the
                visible gap from the "Type" line to the hero text is 64px. */}
            <div className="flex flex-col gap-16 pt-1.5 pb-16 md:gap-32 md:pt-32 md:pb-32">
              <HeroSection lines={project.caseStudy.hero} overlay={overlays?.hero} />
              {/* The animation has empty space above and below its artwork: 120 of its 2000 viewBox units,
                  i.e. 6% of its width. The negative margin (percent margins follow the width) takes that
                  back out, so the visible gap to the hero and the statement is the section gap. */}
              <div className="-my-[6%]">
                <RiskHeroAnimation />
              </div>
              <StatementSection lines={project.caseStudy.statement} overlay={overlays?.overview} />
              <OverviewSection left={project.caseStudy.overview.left} right={project.caseStudy.overview.right} />
              <DotsChain
                count={project.caseStudy.dots.count}
                raisedSlot={project.caseStudy.dots.raisedSlot}
                description={project.caseStudy.dots.description}
              />
              <PersonasSection
                label={project.caseStudy.personas.label}
                personas={project.caseStudy.personas.items}
                question={project.caseStudy.question}
              />
              <CapabilityIntro intro={project.caseStudy.chainIntro} overlay={overlays?.dash2} />
              <ChainDiagram chain={project.caseStudy.chain} />
              <CapabilityIntro intro={project.caseStudy.boardIntro} />
              <BoardBlock
                decision={project.caseStudy.board.decision}
                board={{ src: Risk_Dash_board, alt: project.caseStudy.board.boardAlt, width: 1600, height: 666 }}
                annotation={project.caseStudy.board.annotation}
                // The AssemblyHub chip on the board's first card sits 57% of the way down the image
                annotationAt="57%"
                caption={project.caseStudy.board.caption}
                ai={{ src: Risk_Dash_ai_assessment, alt: project.caseStudy.board.aiAlt, width: 1600, height: 254 }}
              />
            </div>
            <ForkliftAnimation />
            {/* Second stack of coded sections, after the forklift. The section gap above it
                (pt-16 md:pt-32), between its sections and below the last one (pb-16 md:pb-32), so the
                screen recording that follows starts one section gap down; the recording block has no
                top margin of its own. */}
            <div className="flex flex-col gap-16 py-16 md:gap-32 md:py-32">
              <CapabilityIntro intro={project.caseStudy.floorIntro} overlay={overlays?.dash3} />
              <FloorFlow
                flow={project.caseStudy.floor}
                images={{
                  unclaimed: { src: Risk_Floor_unclaimed, width: 512, height: 558 },
                  claimed: { src: Risk_Floor_claimed, width: 512, height: 673 },
                  done: { src: Risk_Floor_done, width: 512, height: 465 },
                  notReady: { src: Risk_Floor_not_ready, width: 512, height: 1050 },
                  blocked: { src: Risk_Floor_blocked, width: 512, height: 583 },
                }}
              />
              <CapabilityIntro intro={project.caseStudy.platformIntro} />
              <PlatformNotes
                content={project.caseStudy.platform}
                image={{ src: Risk_Floor_platform_notes, width: 2000, height: 1684 }}
              />
              <CapabilityIntro intro={project.caseStudy.aiIntro} overlay={overlays?.dash4a} />
              <AiPanel
                rows={project.caseStudy.aiPanel}
                images={{
                  assessed: { src: Risk_AI_assessed, width: 1558, height: 395 },
                  next: { src: Risk_AI_next, width: 1558, height: 277 },
                  // The note beside "chain" points at the chain timeline, 25% of the way down the screenshot
                  chain: { src: Risk_AI_chain, width: 1558, height: 562, noteAt: "25%" },
                  signage: { src: Risk_AI_signage, width: 1558, height: 150 },
                  evidence: { src: Risk_AI_evidence, width: 1558, height: 341 },
                }}
              />
              {/* The dash4b export starts 56px above the intro's heading block. */}
              <CapabilityIntro intro={project.caseStudy.decideIntro} overlay={overlays?.dash4b} overlayOffset="-56px" />
              <DecisionBlock
                block={project.caseStudy.decide}
                images={{
                  nudged: { src: Risk_Decide_nudged, width: 1560, height: 516 },
                  dismissed: { src: Risk_Decide_dismissed, width: 1558, height: 452 },
                }}
              />
            </div>
            {/* Screen recording of the prototype, with a link to try it: one block.
                No margin of its own: the section gap above comes from the stack above (its bottom padding),
                and the one below from the closing section's top padding. */}
            <div>
              {/* Width (the max-w value; mx-auto keeps it centred): 60% of the image column from 768px up,
                  i.e. 1200 of the 2000-wide design. Below that, the full column minus a 16px gutter each side. */}
              <ScreenRecording
                src={nudgeFlow}
                label="Screen recording of the prototype: the coordinator opens the AI-drafted nudge, edits the message, sends it, then opens the details view."
                className="mx-auto max-w-[calc(100%-32px)] md:max-w-[60%]"
              />
              {/* The page's link to the prototype. A plain text link: no border or background, small text
                  (text-sm), underlined on hover, with a focus ring for keyboard users.
                  The tap area stays 44px tall. 32px under the video frame. */}
              <div className="mt-8 flex justify-center">
                <Link
                  to="/projects/digital/risk-triage-tool/prototype"
                  className="inline-flex min-h-[44px] items-center gap-2 px-2 text-sm text-foreground underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  Try the prototype →
                </Link>
              </div>
            </div>
            {/* Last stack: "How I used AI" and the closing section, one section gap under the recording block
                (which has no margin of its own) and one between them.
                No padding below: the page's shared blank space sets the gap to the footer. */}
            <div className="flex flex-col gap-16 pt-16 md:gap-32 md:pt-32">
              <AiChainSection content={project.caseStudy.aiChain} chain={project.caseStudy.chain} />
              <OutcomesSection outcomes={project.caseStudy.outcomes} overlay={overlays?.dash5} />
            </div>
          </div>
        </section>
      )}

      {/* E-commerce design system Content */}
      {project.id === "e-commerce-design-system" && (
        <section className="-mt-8 sm:-mt-12">
          <div className="max-w-container mx-auto px-4 sm:px-6">
            <img src={NordicPaws_1} alt={project.imageAlts?.NordicPaws_1 ?? ""} className="w-full h-auto" />
            <img src={NordicPaws_2} alt={project.imageAlts?.NordicPaws_2 ?? ""} className="w-full h-auto" />
            {/* Conversion section image. The Subscribe & save card in it is covered by the working demo,
                placed in % of the image (2000 x 3259) so it stays on the static card at every width:
                the card sits at x 898-1469, y 568 in the image; the demo's 740-wide frame is scaled so its
                659-wide card matches (572 / 659), which puts the frame's corner at 863, 474 and makes it 642 wide. */}
            <div className="relative">
              <img src={NordicPaws_3} alt={project.imageAlts?.NordicPaws_3 ?? ""} className="w-full h-auto" />
              {/* White patch over the static card (x 892-1475, y 562-868: its box plus 6px), so rounding
                  at small widths can't let a hairline of it show past the demo's edge */}
              <div
                aria-hidden
                className="absolute bg-white"
                style={{ left: "44.6%", top: "17.245%", width: "29.15%", height: "9.39%" }}
              />
              <SubscribeSaveDemo
                caption="Motion spec designed in Jitter, implemented in code with AI."
                className="absolute"
                style={{ left: "43.164%", top: "14.552%", width: "32.116%" }}
              />
            </div>
            {/* Developer handoff: a coded intro over two spec images. The page's other sections are images
                with their heading baked in, 9.25% in from the edge (185 of 2000) and 4% down (80 of 2000);
                the intro takes the same percentages (percent padding follows the width), so it lines up with
                them at every width. The images stack flush, like the others; their own white margins space them.
                Text size follows the images too: their headings are 40px and body text 24px at 2000px wide, so the
                h2 is 2% and the body 1.2% of the column (cqw of the wrapper, which is exactly the images' width),
                with floors of 22px and 15px for small screens. Line heights 1.2 and 1.5. The label stays as it is. */}
            {project.handoff && (
              <div className="[container-type:inline-size]">
                <CapabilityIntro
                  intro={project.handoff}
                  className="pl-[9.25%] pt-[4%]"
                  headingClassName="text-[length:max(22px,2cqw)] leading-[1.2]"
                  bodyClassName="text-[length:max(15px,1.2cqw)] leading-normal"
                />
              </div>
            )}
            <img
              src={NordicPaws_handoff_anatomy}
              alt={project.imageAlts?.NordicPaws_handoff_anatomy ?? ""}
              width={2000}
              height={1757}
              loading="lazy"
              className="w-full h-auto"
            />
            <img
              src={NordicPaws_handoff_states_motion}
              alt={project.imageAlts?.NordicPaws_handoff_states_motion ?? ""}
              width={2000}
              height={1852}
              loading="lazy"
              className="w-full h-auto"
            />
            <img src={NordicPaws_4} alt={project.imageAlts?.NordicPaws_4 ?? ""} className="w-full h-auto" />
            {project.prototype && (
              <FigmaEmbed
                src={project.prototype.src}
                title={project.prototype.title}
                aspectRatio={project.prototype.aspectRatio}
                align={project.prototype.align}
                frame={project.prototype.frame}
                cropX={project.prototype.cropX}
                cropY={project.prototype.cropY}
              />
            )}
          </div>
        </section>
      )}

      {/* About Project Section - only for CHO7 */}
      {project.id === "cho7" && (
        <section className="py-16 sm:py-24">
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            {/* About Project Title */}
            <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-8 sm:mb-12">
              About project
            </h2>

            {/* First Paragraph */}
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mb-6 sm:mb-8">
              The clients had a clear vision: a kitchen island for occasional meals, more natural light, an open and fluid layout, and a kitchen without upper cabinetry. They also wished for a cozy evening atmosphere, with neutral, warm tones and earthy colors that create a sense of calm and intimacy.
            </p>

            {/* Second Paragraph */}
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              To meet their needs, the partition wall was removed to create a unified open-plan kitchen and living area. The entrance was repositioned to allow a more natural circulation flow, resulting in improved spatial logic, better light distribution, and a brighter atmosphere.
            </p>
          </div>

          {/* Floor Plan Image */}
          <div className="mt-16 sm:mt-24 max-w-container mx-auto px-4 sm:px-6">
            <img
              src={cho7Floorplan}
              alt="Floor plan before and after"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Moodboard Title */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Moodboard
          </h2>

          {/* Moodboard Image */}
          <div className="max-w-container mx-auto px-4 sm:px-6">
            <img
              src={cho7Moodboard}
              alt="Project moodboard"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Values & Concept Title */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Values & Concept
          </h2>

          {/* Values & Concept Text */}
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mb-6 sm:mb-8">
              The concept balances aesthetics, functionality, and environmental consciousness, focusing on how the space supports everyday life.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              In the living area, a deep green centerpiece anchors the space, complemented by wood and anthracite elements for depth and contrast. Subtle details, like the Arigato wall lamps by local brand Grupa Studio, add rhythm and intimacy to evening routines while reinforcing the project's commitment to sustainability and local production. The timeless CH07 Shell Chair by Hans J. Wegner introduces an iconic design reference, elevating the interior with a piece that embodies both heritage and sculptural elegance.
            </p>
          </div>

          {/* Render Images */}
          <div className="mt-16 sm:mt-24 max-w-container mx-auto px-4 sm:px-6 space-y-8 sm:space-y-12">
            <img
              src={cho7Render1}
              alt="Living room render"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={cho7Render2}
              alt="Living room angle render"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={cho7Render3}
              alt="Kitchen and living area render"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Kitchen Text */}
          <div className="mt-16 sm:mt-24 max-w-[800px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The kitchen island invites casual meals and conversation, while the open layout and absence of upper cabinetry maximize natural light and fluidity.
            </p>
          </div>

          {/* Kitchen Images Side by Side */}
          <div className="mt-12 sm:mt-16 max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <img
              src={cho7Kitchen1}
              alt="Kitchen detail render"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={cho7Kitchen2}
              alt="Kitchen hood render"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Light Title */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Light
          </h2>

          {/* Light Images - Three in a row */}
          <div className="max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <img
              src={cho7Light1}
              alt="Evening lighting render"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={cho7Light2}
              alt="Night lighting render"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={cho7Light3}
              alt="Daylight render"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Closing Text */}
          <div className="mt-16 sm:mt-24 max-w-[800px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The result is a home that feels warm, fluid, and personal - a design that gently enhances daily rituals.
            </p>
          </div>

          {/* Video */}
          <div className="mt-16 sm:mt-24 max-w-container mx-auto px-4 sm:px-6">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-auto"
            >
              <source src={cho7Video} type="video/mp4" />
            </video>
          </div>
        </section>
      )}

      {/* MR90 Project Content */}
      {project.id === "mr90" && (
        <section className="py-16 sm:py-24">
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            {/* About Project Title */}
            <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-8 sm:mb-12">
              About project
            </h2>

            {/* About Text */}
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The master bedroom is designed as a private retreat divided into three connected zones: the sleeping area, master bathroom, and walk-in closet. The concept emphasizes warm tones and the use of dark wood, which extends across the custom-made headboard that also functions as discreet storage.
            </p>
          </div>

          {/* Floor Plan Image */}
          <div className="mt-16 sm:mt-24 max-w-[1400px] mx-auto px-4 sm:px-6">
            <img
              src={mr90Floorplan}
              alt="Floor plan"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Moodboard Title */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Moodboard
          </h2>

          {/* Moodboard Image */}
          <div className="max-w-container mx-auto px-4 sm:px-6">
            <img
              src={mr90Moodboard}
              alt="Project moodboard"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Values & Concept Title */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Values & Concept
          </h2>

          {/* Values & Concept Text */}
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mb-6 sm:mb-8">
              The concept is guided by a sense of calm, balance, and intimacy, emphasizing how materiality and light shape the atmosphere of rest. A large glazed wall opens the room toward the surrounding forest, allowing natural light to flow in and blurring the boundary between interior and nature.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The timeless Barcelona Chair by Ludwig Mies van der Rohe introduces an iconic design reference, enhancing the interior with a piece that embodies modernist elegance and craftsmanship.
            </p>
          </div>

          {/* Render Images */}
          <div className="mt-16 sm:mt-24 max-w-container mx-auto px-4 sm:px-6 space-y-8 sm:space-y-12">
            <img
              src={mr90Render1}
              alt="Bedroom render with forest view"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={mr90Render2}
              alt="Bedroom render interior"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Headboard Text */}
          <div className="mt-16 sm:mt-24 max-w-[800px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              Crafted in dark wood, the custom-made headboard serves as both a visual and functional piece of the bedroom. Extending across the entire wall, it integrates upper storage compartments and discreet cabinets positioned at both ends beside the nightstands.
            </p>
          </div>

          {/* Headboard Images Side by Side */}
          <div className="mt-12 sm:mt-16 max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <img
              src={mr90Headboard1}
              alt="Headboard detail"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={mr90Headboard2}
              alt="Headboard storage detail"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Light Title */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Light
          </h2>

          {/* Light Text */}
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mb-6 sm:mb-8">
              The String Light by Michael Anastassiades functions not only as illumination but also as an integral design element, visually accentuating the wall behind the bed.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              At the end of the hallway, a full-height mirror extends across the wall, creating an illusion of greater depth and offering intriguing reflections when viewed from the bedroom.
            </p>
          </div>

          {/* Light Images Side by Side */}
          <div className="mt-12 sm:mt-16 max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <img
              src={mr90Light1}
              alt="Hallway daylight view"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={mr90Light2}
              alt="Hallway evening view"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Bathroom Title */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Bathroom
          </h2>

          {/* Bathroom Text */}
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mb-6 sm:mb-8">
              The master bathroom combines warm ceramic tones with dark wood elements, visually linking it to the adjoining bedroom.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              A bathtub replaces the shower, emphasizing the idea of relaxation and retreat — a hallmark of master bathrooms designed as personal wellness spaces rather than purely functional ones.
            </p>
          </div>

          {/* Bathroom Images Side by Side */}
          <div className="mt-12 sm:mt-16 max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <img
              src={mr90Bathroom1}
              alt="Bathroom bathtub detail"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={mr90Bathroom2}
              alt="Bathroom vanity view"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Closing Text */}
          <div className="mt-16 sm:mt-24 max-w-[800px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              Every element - from the custom woodwork to the play of light and reflections, contributes to an atmosphere that feels calm, timeless, and deeply personal. The result is a home that gently supports everyday life.
            </p>
          </div>

          {/* Video */}
          <div className="mt-16 sm:mt-24 max-w-container mx-auto px-4 sm:px-6">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-auto"
            >
              <source src={mr90Video} type="video/mp4" />
            </video>
          </div>
        </section>

      )}

      {/* JH PMU Academy Project Content (same structure as MR90) */}
      {project.id === "jh-pmu-academy" && (
        <section className="py-16 sm:py-24">
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-8 sm:mb-12">
              About project
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mb-6 sm:mb-8">
              The client needed an existing space organised around two activities that belong together: permanent makeup (PMU), the main service, and an academy that takes place in the same room, so students can see the practical side of the work. The brief also called for plenty of mirrors and a spot for photographing finished work, with the photo equipment left out as part of the interior rather than packed away.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              Nails, a secondary service that needs little room, is kept apart from the PMU studio. A reception desk and a comfortable waiting area welcome clients. The space is divided into seven zones connected by subtle signage, and a glass wall and door separate the main studio and academy from the rest of the salon: a physical barrier that still keeps the salon open, visually connected and full of natural light.
            </p>
          </div>

          {/* Floor Plan Image */}
          <div className="mt-16 sm:mt-24 max-w-container mx-auto px-4 sm:px-6">
            <img
              src={jhPmuFloorplan}
              alt="Floor plan with seven zones: academy, PMU studio, storage, reception and waiting area, entrance, nails and facial treatments"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Moodboard */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Moodboard
          </h2>
          <div className="max-w-container mx-auto px-4 sm:px-6">
            <img
              src={jhPmuMoodboard}
              alt="Project moodboard"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Values & Concept */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Values & Concept
          </h2>
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mb-6 sm:mb-8">
              The concept is a modern style shaped by warm and cool tones, natural materials and a sense of clean, open space. Contrasting details and a close visual link to the brand, its logo and its vision, carry the message of the studio: a professional approach, expert education, aesthetics as the core of the craft, and care for every detail.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The atmosphere is calm, airy and fresh. The focus is on each person's natural beauty, and the space lets clients feel just as natural and at ease. Concrete, olive trees, white textiles, black metal details, arched mirrors, warm backlighting and glass make up the material palette.
            </p>
          </div>

          {/* Render Images */}
          <div className="mt-16 sm:mt-24 max-w-container mx-auto px-4 sm:px-6 space-y-8 sm:space-y-12">
            <img
              src={jhPmuRender1}
              alt="Reception and waiting area with a curved sofa, the nails desk and backlit posters on a concrete wall"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={jhPmuRender2}
              alt="Wider view of the reception, with the nails zone and the glass wall of the academy on the left"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Reception & Nails */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Reception & Nails
          </h2>
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The reception desk sits next to a soft, curved sofa where clients can rest and wait. The nails zone is small by nature, so instead of being closed off and isolated, it stays part of the open space.
            </p>
          </div>
          <div className="mt-12 sm:mt-16 max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <img
              src={jhPmuReception1}
              alt="Waiting area with a curved sofa and stone side tables beside the nails desk"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={jhPmuReception2}
              alt="Nails desk under backlit posters, with the NAILS sign on the wall beside it"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Academy */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Academy
          </h2>
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              In the academy, a large table and a wall-mounted TV offer everything needed for the theoretical part of the training.
            </p>
          </div>
          <div className="mt-12 sm:mt-16 max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <img
              src={jhPmuAcademy1}
              alt="Academy table in front of a dark wall with the illuminated JH PMU Academy logo"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={jhPmuAcademy2}
              alt="Academy table with a wall-mounted TV, an olive tree and backlit arched mirrors behind"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* PMU Studio */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            PMU Studio
          </h2>
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The PMU studio is where the work with clients happens and where the practical part of the training is shown.
            </p>
          </div>
          <div className="mt-12 sm:mt-16 max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <img
              src={jhPmuStudio1}
              alt="PMU treatment chair by the window, behind a sheer white curtain"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={jhPmuStudio2}
              alt="Backlit arched mirrors and a photo umbrella that stays out as part of the interior"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Details */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Details
          </h2>
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The details come through contrasting elements and subtle signage, which also acts as a thread that ties the space to the brand.
            </p>
          </div>
          <div className="mt-12 sm:mt-16 max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <img
              src={jhPmuDetails1}
              alt="NAILS sign on a white wall next to the nails desk"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={jhPmuDetails2}
              alt="ACADEMY PMU lettering on the glass wall between the reception and the academy"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Light */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Light
          </h2>
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mb-6 sm:mb-8">
              The salon relies on a generous amount of light in two layers. The primary lighting has to provide plenty of light for working with clients and students.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The secondary lighting is warm and ambient. Placed behind the posters and mirrors, it highlights them and adds a second, softer layer of light to the space.
            </p>
          </div>
          <div className="mt-12 sm:mt-16 max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <img
              src={jhPmuLight1}
              alt="Warm backlighting behind the posters in the waiting area"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={jhPmuLight2}
              alt="Daylight through sheer curtains in the PMU studio"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={jhPmuLight3}
              alt="View across the salon towards the window, with ceiling lights and daylight"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Closing Text */}
          <div className="mt-16 sm:mt-24 max-w-[800px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              Developed in close collaboration with the client, the result is a functional space that reflects the brand's values, highlights natural beauty and supports a professional approach.
            </p>
          </div>
        </section>
      )}

      {/* Kanso Project Content (shorter version of the MR90 structure) */}
      {project.id === "kanso" && (
        <section className="py-16 sm:py-24">
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-8 sm:mb-12">
              About project
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mb-6 sm:mb-8">
              The design covers an open-plan space that brings together the living room, kitchen and dining area, 25.5 m² in total, along with a 5.05 m² bathroom.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The space faces west and south, which makes the most of the daylight and the large glazed surfaces.
            </p>
          </div>

          {/* Floor Plan Image */}
          <div className="mt-16 sm:mt-24 max-w-container mx-auto px-4 sm:px-6">
            <img
              src={kansoFloorplan}
              alt="Floor plan of the apartment with the open living room, kitchen and dining area, and the bathroom"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Moodboard */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Moodboard
          </h2>
          <div className="max-w-container mx-auto px-4 sm:px-6">
            <img
              src={kansoMoodboard}
              alt="Project moodboard"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* 3D model */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            3D model
          </h2>
          <div className="max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-center">
            <img
              src={kansoAxo1}
              alt="Cutaway 3D view of the apartment from the living room side"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={kansoAxo2}
              alt="Cutaway 3D view of the apartment from the kitchen side"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Kitchen & Dining */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Kitchen & Dining
          </h2>
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              Tall storage units hold the built-in oven, microwave and fridge, while the lower units take the dishwasher, waste bins, drawers and shelves. A peninsula at worktop height with four counter stools doubles as the dining table, lit by track lighting above.
            </p>
          </div>
          <div className="mt-12 sm:mt-16 max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <img
              src={kansoKitchen1}
              alt="Kitchen with tall white units, light oak cabinets and the peninsula with counter stools"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={kansoKitchen2}
              alt="Dining end of the peninsula by the window, set for four"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Living Room */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Living Room
          </h2>
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The living room is furnished with a corner sofa, a low TV bench, a coffee table and a rug on oak parquet, with ceiling, wall and table lamps layering the light.
            </p>
          </div>
          <div className="mt-12 sm:mt-16 max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <img
              src={kansoLiving1}
              alt="Living room with a corner sofa, round coffee table and framed art"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={kansoLiving2}
              alt="Living room corner with a black three-arm ceiling lamp and a wall lamp"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={kansoLiving3}
              alt="Low oak TV bench under a wall-mounted TV"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
          <div className="mt-8 sm:mt-12 max-w-container mx-auto px-4 sm:px-6">
            <img
              src={kansoEvening}
              alt="Living room in the evening, lit by the table and wall lamps"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Bathroom */}
          <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mt-16 sm:mt-24 mb-8 sm:mb-12 text-center">
            Bathroom
          </h2>
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The bathroom has a walk-in shower with a glass screen, a washbasin with a vanity unit, a WC with a concealed cistern and a built-in cabinet for the washing machine, finished in ceramic floor and wall tiles.
            </p>
          </div>
          <div className="mt-12 sm:mt-16 max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <img
              src={kansoBathroom1}
              alt="Bathroom with an oak vanity, oval mirror and black towel radiator"
              className="w-full h-auto"
              loading="lazy"
            />
            <img
              src={kansoBathroom2}
              alt="View into the walk-in shower past the vanity"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
        </section>
      )}

      {/* MatchPoint Project Content */}
      {project.id === "matchpoint" && (
  <section className="-mt-8 sm:-mt-12">
    <div className="max-w-container mx-auto px-4 sm:px-6">
      <img src={MP1} className="w-full h-auto" />
      <img src={MP2} className="w-full h-auto" />
      <img src={MP3} className="w-full h-auto" />
      <img src={MP4} className="w-full h-auto" />
      <img src={MP5} className="w-full h-auto" />
      <img src={MP6} className="w-full h-auto" />
      <div className="w-full bg-[#191919] py-16 sm:py-20 flex justify-center">
        <FigmaPrototypeDevice
          embedSrc="https://embed.figma.com/proto/ZavejYTUWAdyafT2j8iHkk/MP-wireframes?node-id=199-2106&p=f&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=54%3A522&embed-host=share"
          figmaUrl="https://www.figma.com/proto/ZavejYTUWAdyafT2j8iHkk/MP-wireframes"
          title="MatchPoint Figma prototype"
        />
      </div>
      <img src={MP7} className="w-full h-auto" />
    </div>
  </section>
)}

      {/* Children's Room About Project Section */}
      {project.id === "childrens-room" && (
        <section className="py-16 sm:py-24">
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-8 sm:mb-12">
              About project
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mb-6 sm:mb-8">
              This children's room was designed as a sensory-oriented environment that grows with the child through play, movement, and imagination.
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The project explores how spatial flow, sensory stimulation, and clear zoning can support a child's neurological, emotional, and motor development.
            </p>
          </div>
        </section>
      )}

      {/* Children's Room Zones Image & Text */}
      {project.id === "childrens-room" && (
        <section className="py-2 sm:py-4">
          <div className="max-w-container mx-auto px-4 sm:px-6">
            <img
              src={childrensRoomZones}
              alt="Children's room zones diagram"
              className="w-full h-auto mb-4 sm:mb-6"
            />

            <div className="max-w-container mx-auto text-center">
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mb-6 sm:mb-8">
                The room is organized into distinct yet interconnected zones — a sensory wall, sensory activity equipment area, toy storage, sitting area, and sleeping area. This structure enables flexible use of space and intuitive movement, allowing the environment to adapt to the child's changing needs over time.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                Through carefully designed sensory activities and predictable movement patterns, the room becomes more than a functional interior — it becomes a supportive framework for learning, exploration, and emotional regulation.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Children's Room Values & Concept Section */}
      {project.id === "childrens-room" && (
        <section className="py-16 sm:py-24">
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-8 sm:mb-12">
              Values & Concept
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The project is rooted in neurodesign principles, recognizing the connection between spatial design and the nervous system. Predictable circulation, clear zoning, and balanced sensory input help create a sense of safety, support self-regulation, and encourage sensory integration.
            </p>
          </div>

          <div className="max-w-container mx-auto px-4 sm:px-6 mt-16 sm:mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <img
                src={childrensRoomNeuro1}
                alt="Children's room sensory design"
                className="w-full h-auto"
              />
              <img
                src={childrensRoomNeuro2}
                alt="Children's room pegboard wall"
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="max-w-container mx-auto px-4 sm:px-6 text-center mt-16 sm:mt-24">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The space is divided into active zones (play and movement) and calm zones (sitting and sleeping), connected through a clear and intuitive flow from the entrance toward the glass wall and terrace. This circulation supports natural transitions between activity and rest, helping the child move through the space with ease and confidence.
            </p>
          </div>

          {/* House images */}
          <div className="max-w-container mx-auto px-4 sm:px-6 mt-16 sm:mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <img
                src={childrensRoomHouse1}
                alt="Children's room storage house"
                className="w-full h-auto"
              />
              <img
                src={childrensRoomHouse2}
                alt="Children's room play house"
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="max-w-container mx-auto px-4 sm:px-6 text-center mt-16 sm:mt-24">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              Climbing elements, a swing, gymnastic rings, and soft balance forms create a dynamic sensory landscape. These elements encourage exploration through movement, touch, and balance, supporting both gross and fine motor development.
            </p>
          </div>

          {/* Active and calm zone images */}
          <div className="max-w-container mx-auto px-4 sm:px-6 mt-16 sm:mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <img
                src={childrensRoomActive}
                alt="Children's room active zone"
                className="w-full h-auto"
              />
              <img
                src={childrensRoomCalm}
                alt="Children's room calm zone"
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="max-w-container mx-auto px-4 sm:px-6 text-center mt-16 sm:mt-24">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The sensory wall features a perforated system that allows elements to be rearranged, added, or removed. This enables the sensory activity area to expand or contract over time, ensuring the room evolves alongside the child.
            </p>
          </div>

          {/* Light images */}
          <div className="max-w-container mx-auto px-4 sm:px-6 mt-16 sm:mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <img
                src={childrensRoomLight1}
                alt="Children's room night lighting"
                className="w-full h-auto"
              />
              <img
                src={childrensRoomLight2}
                alt="Children's room sleep zone lighting"
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="max-w-container mx-auto px-4 sm:px-6 text-center mt-16 sm:mt-24">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              Soft, warm lighting supports nervous system regulation and gently prepares the body for rest and sleep.
            </p>
          </div>
        </section>
      )}

      {/* Children's Room 2 - About Project */}
      {project.id === "childrens-room-2" && (
        <section className="py-16 sm:py-24">
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-8 sm:mb-12">
              About project
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              This children's room is part of a house surrounded by nature, where the landscape becomes an integral element of the interior experience. Natural light takes a leading role in the design, shaping the atmosphere and supporting sensory balance.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mt-6">
              A large glass wall opens the room toward the outdoors, offering views of treetops, sky, and the changing play of light and shadow. These visual connections activate the visual system, reduce sensory overload, and have a calming effect on the nervous system.
            </p>
          </div>

          {/* Nature view image */}
          <div className="max-w-container mx-auto px-4 sm:px-6 mt-16 sm:mt-24">
            <img
              src={childrensRoom2Nature}
              alt="Children's room with nature view and climbing wall"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
        </section>
      )}

      {/* Children's Room 2 - Values & Concept */}
      {project.id === "childrens-room-2" && (
        <section className="py-16 sm:py-24">
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-8 sm:mb-12">
              Values & Concept
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The surrounding natural environment directly influenced the choice of materials, colors, and spatial atmosphere. Soft tones, natural textures, and warm materials were selected to reflect the outdoor context and create a sense of calm and continuity between inside and outside.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mt-6">
              Designed through neurodesign principles, the space supports the child's nervous system by combining natural light, clear spatial organization, and balanced sensory input. The room encourages exploration and movement, while also offering moments of rest and regulation.
            </p>
          </div>

          {/* Climbing wall image */}
          <div className="max-w-container mx-auto px-4 sm:px-6 mt-16 sm:mt-24">
            <img
              src={childrensRoom2Climbing}
              alt="Children's room interior with climbing wall and wooden elements"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Multifunctional wall text */}
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center mt-16 sm:mt-24">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              The central element is a multifunctional wall that allows flexible integration of sensory and movement elements. A large lounging net, built-in storage, and a system with an integrated climbing wall create opportunities for play, rest, and physical activity within a single, adaptable structure.
            </p>
          </div>

          {/* Wall with shelves image */}
          <div className="max-w-container mx-auto px-4 sm:px-6 mt-16 sm:mt-24">
            <img
              src={childrensRoom2Wall}
              alt="Pegboard wall with modular shelving and toys"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Storage image */}
          <div className="max-w-container mx-auto px-4 sm:px-6 mt-16 sm:mt-24">
            <img
              src={childrensRoom2Storage}
              alt="Storage cabinets and pegboard organization system"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Final text */}
          <div className="max-w-container mx-auto px-4 sm:px-6 text-center mt-16 sm:mt-24">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              By integrating natural light, nature-inspired materials, and neurodesign principles, this children's room becomes a dynamic yet calming environment that supports healthy development, independence, and emotional balance.
            </p>
          </div>
        </section>
      )}

      {/* Strava feature Content */}
      {project.id === "stravaui" && (
  <section className="-mt-8 sm:-mt-12">
    <div className="max-w-container mx-auto px-4 sm:px-6">
      <img src={StravaUI_01} className="w-full h-auto" />
      <img src={StravaUI_02} className="w-full h-auto" />
      <img src={StravaUI_03} className="w-full h-auto" />
      <img src={StravaUI_04} className="w-full h-auto" />
      <img src={StravaUI_05} className="w-full h-auto" />
      <img src={StravaUI_06} className="w-full h-auto" />
    </div>
  </section>
)}

{/* Yolks Content */}
      {project.id === "yolks" && (
  <section className="-mt-8 sm:-mt-12">
    <div className="max-w-container mx-auto px-4 sm:px-6">
      {/* Eyes Component with Container */}
            <div className="w-full max-w-[2000px] bg-[#E0E0E0] py-16 flex justify-center">
              <Eyes />
            </div>
      <img src={yolks_01} alt={project.imageAlts?.Yolks_01 ?? ""} className="w-full h-auto" />
      <img src={yolks_02} alt={project.imageAlts?.Yolks_02 ?? ""} className="w-full h-auto" />
      <img src={yolks_03} alt={project.imageAlts?.Yolks_03 ?? ""} className="w-full h-auto" />
      <img src={yolks_04} alt={project.imageAlts?.Yolks_04 ?? ""} className="w-full h-auto" />
      <img src={yolks_05} alt={project.imageAlts?.Yolks_05 ?? ""} className="w-full h-auto" />
      <img src={yolks_06} alt={project.imageAlts?.Yolks_06 ?? ""} className="w-full h-auto" />
      <img src={yolks_07} alt={project.imageAlts?.Yolks_07 ?? ""} className="w-full h-auto" />
    </div>
  </section>
)}

      {/* Blank space */}
      <div className="py-24 sm:py-32" />
    </>
  );
};

export default ProjectDetail;

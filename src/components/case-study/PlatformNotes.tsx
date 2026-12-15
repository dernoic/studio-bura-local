import { cn } from "@/lib/utils";
import SectionGrid from "./SectionGrid";
import CaseImage from "./CaseImage";
import DecisionNote from "./DecisionNote";
import type { PlatformNotesContent } from "./types";

interface ImageFile {
  src: string;
  width: number;
  height: number;
}

// Platform notes: an annotated image (cols 1-12), a table of platform decisions whose numbers match the
// image's markers, then a DecisionNote (cols 1-6 from md). Blocks 64px apart (gap-y-16).
//
// The table is a real <table> at every width, with explicit roles: its parts get display flex/grid,
// which can drop native table semantics in some browsers, and the roles keep them.
// - From xl: the rows are subgrids of the page grid, so cells sit on page columns: # col 1,
//   Decision cols 2-3, iOS 4-5, Android 6-7, Why on the floor 8-12 (the page's right column).
//   Header row in label style, ink-muted; thin surface-muted dividers between rows, 24px row padding.
// - Below xl: each row is a stacked block: number and decision on top, then iOS, Android and
//   Why on the floor as labelled lines, indented to the decision text (32px circle + 12px = pl-11).
//   The header row is sr-only there and the visible line labels are aria-hidden, so screen readers
//   get the same column headers at every width.
// The number circles copy the image's markers: project accent, white bold number, 32px (the markers'
// size with the image at 1352px).
const PlatformNotes = ({ content, image }: { content: PlatformNotesContent; image: ImageFile }) => {
  const { columns } = content;
  // A cell below the decision on small screens, on its page columns from xl.
  const detail = "basis-full pl-11 text-body-sm text-ink xl:pl-0 xl:pt-1";
  const lineLabel = (text: string) => (
    <span aria-hidden="true" className="mb-1 block text-label text-ink-muted xl:hidden">
      {text}
    </span>
  );
  const heading = "p-0 text-left text-label font-normal text-ink-muted";
  return (
    <SectionGrid data-section="platform-notes" className="gap-y-16">
      <CaseImage {...image} alt={content.imageAlt} className="col-span-12" />

      <table role="table" className="col-span-12 block xl:grid xl:grid-cols-subgrid">
        <caption className="sr-only">{content.tableCaption}</caption>
        <thead role="rowgroup" className="sr-only xl:not-sr-only xl:col-span-12 xl:grid xl:grid-cols-subgrid">
          <tr role="row" className="xl:col-span-12 xl:grid xl:grid-cols-subgrid xl:pb-3">
            <th role="columnheader" scope="col" className={cn(heading, "xl:col-start-1")}>
              <span aria-hidden="true">{columns.number}</span>
              <span className="sr-only">{columns.numberName}</span>
            </th>
            <th role="columnheader" scope="col" className={cn(heading, "xl:col-span-2 xl:col-start-2")}>
              {columns.decision}
            </th>
            <th role="columnheader" scope="col" className={cn(heading, "xl:col-span-2 xl:col-start-4")}>
              {columns.ios}
            </th>
            <th role="columnheader" scope="col" className={cn(heading, "xl:col-span-2 xl:col-start-6")}>
              {columns.android}
            </th>
            <th role="columnheader" scope="col" className={cn(heading, "xl:col-span-5 xl:col-start-8")}>
              {columns.why}
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="block xl:col-span-12 xl:grid xl:grid-cols-subgrid">
          {content.rows.map((row) => (
            <tr
              key={row.number}
              role="row"
              className="flex flex-wrap items-start gap-3 border-t border-surface-muted py-6 last:border-b xl:col-span-12 xl:grid xl:grid-cols-subgrid xl:gap-x-5 xl:gap-y-0"
            >
              <td role="cell" className="p-0 xl:col-start-1">
                <span className="flex size-8 items-center justify-center rounded-full bg-project-accent text-annotation font-bold text-surface">
                  {row.number}
                </span>
              </td>
              {/* pt-1 centres the first 24px line on the 32px circle */}
              <th
                role="rowheader"
                scope="row"
                className="min-w-0 flex-1 p-0 pt-1 text-left text-body-sm font-bold text-ink xl:col-span-2 xl:col-start-2"
              >
                {row.decision}
              </th>
              <td role="cell" className={cn(detail, "xl:col-span-2 xl:col-start-4")}>
                {lineLabel(columns.ios)}
                {row.ios}
              </td>
              <td role="cell" className={cn(detail, "xl:col-span-2 xl:col-start-6")}>
                {lineLabel(columns.android)}
                {row.android}
              </td>
              <td role="cell" className={cn(detail, "text-pretty xl:col-span-5 xl:col-start-8")}>
                {lineLabel(columns.why)}
                {row.why}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <DecisionNote rows={content.decision} className="col-span-12 md:col-span-6" />
    </SectionGrid>
  );
};

export default PlatformNotes;

import { ProjectIds } from "../constants";
import type { ProjectId } from "../constants";

const ProjectSurfaceStyles = {
  [ProjectIds.DISCIPLINE_HUB]:
    "bg-project-discipline text-project-discipline-foreground",
  [ProjectIds.SPEC_STARTER]: "bg-project-spec text-project-spec-foreground",
} as const satisfies Record<ProjectId, string>;

// Tailwind compositions for projects. Design values live in theme/tokens.
const ProjectStyles = {
  tabs: [
    "flex gap-1.5 border-b border-b-window-border mt-5.75 overflow-x-auto [&_button]:flex-project-tabs [&_button]:pt-2.75",
    "[&_button]:px-3.5 [&_button]:pb-3.25 [&_button]:text-tab-muted [&_button]:bg-none [&_button]:border-0",
    "[&_button]:border-b-2 [&_button]:border-b-transparent [&_button]:text-type-xs [&_button_span]:font-normal",
    "[&_button_span]:text-type-caption [&_button_span]:leading-natural [&_button_span]:font-mono",
    "[&_button_span]:opacity-60 [&_button.active]:text-tab-active [&_button.active]:border-b-accent",
    "narrow:[&_button]:pl-1.75 narrow:[&_button]:pr-1.75",
  ].join(" "),
  card: [
    "mt-5 min-h-62.5 p-6.25 rounded-surface",
    "[&_h3]:wrap-anywhere",
    "[&_h3]:font-semibold [&_h3]:text-type-card [&_h3]:leading-natural [&_h3]:font-display [&_h3]:tracking-window-content",
    "[&_h3]:mt-4.5 [&_h3]:mx-0 [&_h3]:mb-2.5 [&_p]:max-w-project-copy [&_p]:mb-2.5 [&_p]:text-type-sm",
    "[&_p]:leading-project-card [&_.project-detail]:text-type-label [&_.project-detail]:opacity-80 mobile:p-5",
    "mobile:[&_h3]:text-type-card-mobile",
  ].join(" "),
  type: [
    "flex justify-between font-normal text-type-caption leading-natural font-mono uppercase tracking-eyebrow",
  ].join(" "),
  links: [
    "flex flex-wrap gap-4 mt-5.5 [&_a]:text-inherit [&_a]:inline-flex [&_a]:items-center [&_a]:gap-1 [&_a]:text-type-xs",
    "[&_a]:font-bold [&_a]:underline [&_a]:underline-offset-4",
  ].join(" "),
  workspace: [
    "relative z-content pt-24 px-desktop-gutter pb-42.5 border-t border-t-glass-surface bg-projects-desktop scroll-mt-12",
    "mobile:pt-18 mobile:px-5.75 mobile:pb-32.5",
  ].join(" "),
  heading: [
    "max-w-projects-heading mb-8 [&_h2]:mt-3.25 [&_h2]:mx-0 [&_h2]:mb-2.5 [&_h2]:font-semibold",
    "[&_h2]:text-type-projects-heading [&_h2]:leading-heading [&_h2]:font-display [&_h2]:tracking-window-content",
    "[&_h2_span]:text-accent [&_p]:text-navigation-muted [&_p]:text-type-sm",
  ].join(" "),
  grid: [
    "grid grid-cols-projects gap-4.5 mobile:grid-cols-projects-mobile",
  ].join(" "),
  summaryCard: [
    "min-w-0 p-7.5 border border-project-border rounded-window bg-project-surface [&_h3]:mt-5.25 [&_h3]:mx-0",
    "[&_h3]:mb-2.5 [&_h3]:wrap-anywhere [&_h3]:font-semibold [&_h3]:text-type-project-heading [&_h3]:leading-natural",
    "[&_h3]:font-display [&_h3]:tracking-portfolio-index-card [&_p]:max-w-project-summary [&_p]:text-project-text",
    "[&_p]:text-type-small [&_p]:leading-body [&_p_+_p]:text-project-muted [&_p_+_p]:text-type-xs mobile:p-5.75",
  ].join(" "),
  number: [
    "text-accent font-normal text-type-caption leading-natural font-mono uppercase tracking-portfolio-index-number",
  ].join(" "),
  actions: [
    "flex flex-wrap gap-y-3 gap-x-4.5 mt-6.25 [&_a]:inline-flex [&_a]:items-center [&_a]:gap-1.25 [&_a]:p-0",
    "[&_a]:border-0 [&_a]:bg-none [&_a]:text-accent [&_a]:text-type-xs [&_a]:font-bold [&_a]:underline",
    "[&_a]:underline-offset-4 [&_button]:inline-flex [&_button]:items-center [&_button]:gap-1.25 [&_button]:p-0",
    "[&_button]:border-0 [&_button]:bg-none [&_button]:text-accent [&_button]:text-type-xs [&_button]:font-bold",
    "[&_button]:underline [&_button]:underline-offset-4 [&_a:hover]:text-accent-hover [&_button:hover]:text-accent-hover",
  ].join(" "),
} as const;
export { ProjectStyles, ProjectSurfaceStyles };

// Tailwind compositions for content. Design values live in theme/tokens.
const ContentStyles = {
  root: [
    "overflow-auto p-8 leading-content [&_h2]:font-semibold [&_h2]:text-type-window [&_h2]:leading-heading",
    "[&_h2]:font-display [&_h2]:tracking-window-content [&_h2]:my-3.25 [&_h2]:mx-0 [&>p]:max-w-content-copy",
    "[&>p]:text-body-muted [&>p]:text-type-small mobile:p-6 mobile:[&_h2]:text-type-window-mobile",
  ].join(" "),
  eyebrow: [
    "text-accent font-normal text-type-label leading-natural font-mono tracking-eyebrow uppercase",
  ].join(" "),
  lede: ["max-w-content-copy text-body-muted text-type-small"].join(" "),
  tags: [
    "flex flex-wrap gap-1.5 mt-4.5 [&_span]:border [&_span]:border-current [&_span]:rounded-pill [&_span]:py-1.25",
    "[&_span]:px-2.25 [&_span]:font-normal [&_span]:text-type-caption [&_span]:leading-natural [&_span]:font-mono",
    "[&_span]:opacity-80 [&.muted]:text-accent",
  ].join(" "),
  aboutHeading: [
    "flex items-center gap-6.5 my-5.5 mx-0 [&_img]:flex-project-tabs [&_img]:rounded-avatar [&_img]:bg-avatar",
    "[&_h2]:mt-0 [&_h2]:mx-0 [&_h2]:mb-2 [&_p]:m-0 [&_p]:text-body-muted [&_p]:text-type-small mobile:gap-3.5",
    "mobile:[&_img]:w-23.75 mobile:[&_img]:h-23.75 mobile:[&_h2]:text-type-about-mobile",
  ].join(" "),
  careerList: [
    "mt-6.25 [&_article]:py-3.75 [&_article]:px-0 [&_article]:border-t [&_article]:border-t-career-border",
    "[&_article>div]:flex [&_article>div]:justify-between [&_article>div]:text-type-xs [&_strong]:text-accent",
    "[&_span]:text-career-muted [&_span]:font-mono [&_h3]:text-type-body [&_h3]:my-1.25 [&_h3]:mx-0 [&_p]:m-0",
    "[&_p]:text-body-muted [&_p]:text-type-xs",
  ].join(" "),
  contact: [
    "[&.contact-content_h2]:text-type-contact mobile:[&.contact-content_h2]:text-type-window-mobile [&_h2]:mt-8.75",
    "[&>p]:mb-7.5",
  ].join(" "),
  contactLink: [
    "flex items-center gap-2.5 max-w-contact mt-2.5 p-4 border border-contact-border rounded-contact-link",
    "text-contact-text no-underline text-type-sm [&_svg:last-child]:ml-auto [&.primary]:bg-accent",
    "[&.primary]:text-contact-action-text [&.primary]:border-accent [&.primary]:font-bold",
  ].join(" "),
} as const;
export { ContentStyles };

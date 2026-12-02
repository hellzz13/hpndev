// Tailwind compositions for hero. Design values live in theme/tokens.
const HeroStyles = {
  root: [
    "max-w-hero [&_h1]:font-semibold [&_h1]:text-type-hero [&_h1]:leading-hero [&_h1]:font-display [&_h1]:tracking-hero",
    "[&_h1]:my-6.5 [&_h1]:mx-0 [&_p]:max-w-hero-copy [&_p]:text-hero-muted [&_p]:leading-body-relaxed",
    "[&_p]:text-type-base compact:[&_h1]:text-type-hero-compact mobile:[&_h1]:text-type-hero-mobile",
    "mobile:[&_p]:max-w-hero-copy-mobile mobile:[&_p]:text-type-sm narrow:[&_h1]:text-type-hero-narrow",
  ].join(" "),
  primaryAction: [
    "inline-flex items-center gap-8 mt-3.75 pt-3.25 pr-4 pb-3.25 pl-4.75 border-0 rounded-action bg-accent",
    "text-accent-foreground text-type-small font-bold transition-hero-action [&:hover]:-translate-y-0.75",
    "[&:hover]:shadow-elevation-hero-action",
  ].join(" "),
  secondaryAction: [
    "inline-block ml-5 text-accent text-type-xs underline-offset-4 mobile:block mobile:mt-4.5 mobile:mx-0 mobile:mb-0",
  ].join(" "),
} as const;
export { HeroStyles };

// Tailwind compositions for desktop. Design values live in theme/tokens.
const DesktopStyles = {
  root: [
    "relative min-h-0 overflow-hidden text-foreground bg-desktop bg-wallpaper [&::before]:content-['']",
    "[&::before]:absolute [&::before]:inset-0 [&::before]:opacity-35 [&::before]:pointer-events-none",
    "[&::before]:bg-desktop-grid mobile:overflow-hidden h-dvh [&[data-space=projects]_.desktop-footer]:hidden",
    "[&_em]:text-accent [&_em]:not-italic",
  ].join(" "),
  main: [
    "relative z-content flex justify-between min-h-workspace pt-desktop-top px-desktop-gutter pb-37.5 mobile:block",
    "mobile:min-h-workspace-mobile mobile:pt-18.75 mobile:px-5.75 mobile:pb-36.25",
  ].join(" "),
  footer: [
    "absolute z-content left-desktop-gutter right-desktop-gutter bottom-7 flex justify-between text-footer font-normal",
    "text-type-caption leading-natural font-mono mobile:hidden",
  ].join(" "),
  track: [
    "flex w-workspace-track h-workspace transition-space-track [&.show-projects]:-translate-x-1/2",
    "[&_>_.desktop-main]:flex-space-track [&_>_.desktop-main]:w-1/2 [&_>_.desktop-main]:h-workspace",
    "[&_>_.desktop-main]:min-h-0 [&_>_.desktop-main]:overflow-y-auto [&_>_.portfolio-index]:flex-space-track",
    "[&_>_.portfolio-index]:w-1/2 [&_>_.portfolio-index]:h-workspace [&_>_.portfolio-index]:min-h-0",
    "[&_>_.portfolio-index]:overflow-y-auto [&_>_.portfolio-index]:border-t-0 [&_>_.portfolio-index]:bg-projects-desktop",
    "[&_>_.portfolio-index]:bg-projects-wallpaper mobile:h-workspace-mobile mobile:[&_>_.desktop-main]:h-workspace-mobile",
    "mobile:[&_>_.portfolio-index]:h-workspace-mobile",
  ].join(" "),
} as const;
export { DesktopStyles };

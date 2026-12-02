// Tailwind compositions for systemBar. Design values live in theme/tokens.
const SystemBarStyles = {
  root: "relative z-chrome flex justify-between items-center h-system-bar py-0 px-9.5 bg-menubar border-b border-b-menubar-border backdrop-blur-menubar text-type-xs mobile:h-system-bar-mobile mobile:py-0 mobile:px-4",
  group: "flex items-center gap-5",
  standardGroup: "mobile:gap-2.25",
  compactGroup: "mobile:gap-1",
  clock: "font-mono mobile:hidden",
  separator: ["h-3.75 w-0.25 bg-separator mobile:hidden"].join(" "),
  availability: [
    "compact:hidden",
    "text-accent text-type-label mobile:hidden",
  ].join(" "),
  section: ["mobile:hidden"].join(" "),
  workspaceSwitcher: [
    "absolute left-1/2 flex gap-0.75 p-0.75 -translate-x-1/2 border border-glass-border rounded-surface",
    "bg-navigation [&_button]:py-1.5 [&_button]:px-3 [&_button]:border-0 [&_button]:rounded-control",
    "[&_button]:bg-transparent [&_button]:text-navigation-muted [&_button]:font-semibold [&_button]:text-type-label",
    "[&_button]:leading-natural [&_button]:font-sans [&_button]:cursor-pointer [&_button_span]:mr-1",
    "[&_button_span]:text-navigation-index [&_button_span]:font-normal [&_button_span]:text-type-caption",
    "[&_button_span]:leading-natural [&_button_span]:font-mono [&_button[aria-pressed=true]]:bg-accent",
    "[&_button[aria-pressed=true]]:text-navigation-active [&_button[aria-pressed=true]_span]:text-navigation-active-index",
    "[&_button:focus-visible]:outline [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-accent",
    "[&_button:focus-visible]:outline-offset-2 mobile:left-workspace-switcher-mobile mobile:right-auto mobile:-translate-x-1/2",
    "mobile:[&_button]:py-1.5 mobile:[&_button]:px-2.25",
  ].join(" "),
} as const;
export { SystemBarStyles };

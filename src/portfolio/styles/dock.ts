const DockStyles = {
  root: "fixed z-overlay bottom-6 left-1/2 -translate-x-1/2 flex gap-1.25 p-2 border border-glass-border rounded-dock bg-dock shadow-elevation-dock backdrop-blur-dock mobile:bottom-2 narrow:gap-0.5 narrow:p-1",
  button: [
    "grid place-items-center w-10.5 h-10.5 border-0 rounded-dock-button bg-glass-surface text-dock-icon transition-dock hover:-translate-y-1.25 hover:bg-glass-highlight [&_svg]:w-5 [&_svg]:h-5 mobile:w-10.25 mobile:h-10.25",
    "[&[data-state=open]::after]:content-[''] [&[data-state=open]::after]:absolute [&[data-state=open]::after]:-bottom-1.5 [&[data-state=open]::after]:w-0.75 [&[data-state=open]::after]:h-0.75 [&[data-state=open]::after]:rounded-full [&[data-state=open]::after]:bg-accent",
    "[&[data-state=minimized]::after]:content-[''] [&[data-state=minimized]::after]:absolute [&[data-state=minimized]::after]:-bottom-1.5 [&[data-state=minimized]::after]:h-0.75 [&[data-state=minimized]::after]:w-2 [&[data-state=minimized]::after]:rounded-full [&[data-state=minimized]::after]:bg-accent",
    "data-[state=minimized]:ring-1 data-[state=minimized]:ring-inset data-[state=minimized]:ring-accent/50",
  ].join(" "),
} as const;
export { DockStyles };

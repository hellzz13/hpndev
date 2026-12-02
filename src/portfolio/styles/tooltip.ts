// Shared tooltip treatment; hosts keep their own layout and interaction styles.
const TooltipStyles = {
  trigger: [
    "relative before:content-[attr(data-tooltip)] before:absolute before:bottom-tooltip before:left-1/2 before:-translate-x-1/2 before:translate-y-1",
    "before:w-max before:max-w-tooltip before:py-1.5 before:px-2.25 before:border before:border-tooltip-border before:rounded-tooltip before:bg-tooltip before:shadow-elevation-tooltip",
    "before:text-foreground before:font-normal before:text-type-label before:leading-natural before:font-sans before:text-shadow-none before:opacity-0 before:invisible before:pointer-events-none before:transition-tooltip",
    "focus-visible:before:opacity-100 focus-visible:before:visible focus-visible:before:translate-y-0 can-hover:hover:before:opacity-100 can-hover:hover:before:visible can-hover:hover:before:translate-y-0",
  ].join(" "),
} as const;
export { TooltipStyles };

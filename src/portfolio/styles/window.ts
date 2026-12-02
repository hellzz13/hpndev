import type { AppId } from "../constants";

const ContentWindowGeometry = {
  position: "desktop:top-content-top desktop:left-content-left",
  width: "desktop:w-content-window",
  height: "desktop:h-content-window",
} as const;
const WindowGeometryStyles = {
  terminal: {
    position:
      "desktop:top-terminal-top desktop:left-terminal-left desktop:compact:left-terminal-left-compact",
    width: "desktop:w-terminal desktop:compact:w-terminal-compact",
    height: "desktop:h-terminal",
  },
  projects: {
    position: "desktop:top-projects-top desktop:left-projects-left",
    width: "desktop:w-projects-window",
    height: "desktop:h-projects-window",
  },
  about: ContentWindowGeometry,
  career: ContentWindowGeometry,
  contact: ContentWindowGeometry,
  snake: { ...ContentWindowGeometry, width: "desktop:w-snake-window" },
} as const satisfies Record<
  AppId,
  { position: string; width: string; height: string }
>;
const WindowStyles = {
  layer:
    "absolute z-raised top-system-bar right-0 bottom-0 left-0 pointer-events-none mobile:fixed mobile:top-system-bar-mobile mobile:right-0 mobile:bottom-0 mobile:left-0",
  frame:
    "absolute flex flex-col pointer-events-auto overflow-hidden border rounded-window shadow-elevation-window mobile:left-window-gutter mobile:w-window-mobile",
  surface: "border-window-border bg-window",
  terminalSurface: "border-terminal-border bg-terminal",
  maximized:
    "desktop:top-window-gutter desktop:left-window-gutter desktop:w-maximized-window desktop:h-maximized-window",
  defaultLimit: "desktop:max-h-window-limit",
  translated: "desktop:[transform:var(--window-transform)]",
  resizedWidth: "desktop:w-[var(--window-width)]",
  resizedHeight: "desktop:h-[var(--window-height)]",
  mobileTerminal: "mobile:bottom-17 mobile:h-terminal-mobile",
  mobileContent: "mobile:top-window-gutter mobile:h-window-mobile",
  header:
    "flex-window-bar flex items-center justify-between py-0 px-3.25 border-b touch-none select-none mobile:touch-auto",
  headerSurface: "border-b-window-bar-border bg-window-bar",
  terminalHeaderSurface: "border-terminal-border bg-terminal-bar",
  maximizedHeader: "cursor-default",
  draggableHeader:
    "cursor-default desktop:cursor-grab desktop:active:cursor-grabbing",
  title: "font-normal text-type-caption leading-natural font-mono",
  titleColor: "text-window-title",
  terminalTitleColor: "text-terminal-title",
  headerSpacer: "w-14.5",
  controls: "group/window-controls w-14.5 flex items-center gap-1.75",
  control:
    "group/window-control grid place-items-center w-2.75 h-2.75 border-0 rounded-full p-0",
  controlIcon:
    "w-2 h-2 text-window-control-symbol opacity-0 group-hover/window-controls:opacity-100 group-focus-visible/window-control:opacity-100",
  closeControl: "bg-control-close",
  minimizeControl: "bg-control-minimize",
  maximizeControl: "bg-control-status mobile:hidden",
} as const;
export { WindowStyles, WindowGeometryStyles };

import { WindowMetrics, WindowReservedHeight } from "./windowMetrics.mjs";

const LayoutSpacing = {
  "desktop-top": "clamp(75px, 11vh, 125px)",
  "desktop-gutter": "6.3vw",
  "recovery-gutter": "clamp(28px,7vw,100px)",
};
const WindowPositions = {
  tooltip: "calc(100% + 10px)",
  "terminal-top": "25vh",
  "terminal-left": "45vw",
  "projects-top": "10vh",
  "projects-left": "24vw",
  "content-top": "13vh",
  "content-left": "30vw",
  "terminal-left-compact": "40vw",
};
const Width = {
  "maximized-window": `calc(100% - ${WindowMetrics.gutter * 2}px)`,
  terminal: "min(530px, 45vw)",
  "projects-window": "min(690px, 68vw)",
  "content-window": "min(560px, 60vw)",
  "snake-window": "min(440px, 70vw)",
  "window-mobile": `calc(100vw - ${WindowMetrics.gutter * 2}px)`,
  "terminal-compact": "54vw",
  "workspace-track": "200%",
};
const Height = {
  terminal: "315px",
  "system-bar": `${WindowMetrics.desktopBarHeight}px`,
  "system-bar-mobile": `${WindowMetrics.mobileBarHeight}px`,
  "maximized-window": `calc(100dvh - ${WindowReservedHeight}px)`,
  workspace: `calc(100dvh - ${WindowMetrics.desktopBarHeight}px)`,
  "projects-window": "min(650px, calc(100vh - 160px))",
  "content-window": "min(620px, calc(100vh - 160px))",
  "workspace-mobile": `calc(100dvh - ${WindowMetrics.mobileBarHeight}px)`,
  "window-mobile": "calc(100dvh - 92px)",
  "terminal-mobile": "min(440px,calc(100dvh - 92px))",
};
const LayoutTokens = {
  width: Width,
  height: Height,
  maxWidth: {
    notification: "calc(100vw - 32px)",
    "overview-mini": "50%",
    "snake-board": "320px",
    "snake-board-expanded": "max(160px, calc(100dvh - 280px))",
    tooltip: "140px",
    hero: "600px",
    "projects-heading": "760px",
    "hero-copy": "390px",
    "content-copy": "470px",
    "project-copy": "550px",
    contact: "370px",
    "project-summary": "570px",
    "hero-copy-mobile": "330px",
    recovery: "820px",
    "recovery-copy": "560px",
  },
  maxHeight: {
    "window-limit": "calc(100vh - 165px)",
  },
  minWidth: {
    "snake-board-min": "min(240px, 100%)",
    terminal: Width.terminal,
    "projects-window": Width["projects-window"],
    "content-window": Width["content-window"],
    "snake-window": Width["snake-window"],
    "viewport-54vw": Width["terminal-compact"],
    "window-mobile": Width["window-mobile"],
    "space-track-width": Width["workspace-track"],
  },
  minHeight: {
    workspace: Height.workspace,
    "projects-window": Height["projects-window"],
    "content-window": Height["content-window"],
    "workspace-mobile": Height["workspace-mobile"],
    "window-mobile": Height["window-mobile"],
    "terminal-mobile": Height["terminal-mobile"],
  },
  flexBasis: { "snake-board": "240px" },
  flex: {
    "window-bar": "0 0 39px",
    "terminal-body": "1",
    "project-tabs": "0 0 auto",
    "space-track": "0 0 50%",
  },
  gridTemplateColumns: {
    "desktop-apps": "repeat(2, 88px)",
    "desktop-apps-mobile": "repeat(4,1fr)",
    "desktop-apps-unlocked": "repeat(5,1fr)",
    projects: "repeat(2, minmax(0, 1fr))",
    "projects-mobile": "1fr",
  },
  inset: {
    "system-bar": `${WindowMetrics.desktopBarHeight}px`,
    "system-bar-mobile": `${WindowMetrics.mobileBarHeight}px`,
    "window-gutter": `${WindowMetrics.gutter}px`,
    ...WindowPositions,
    ...{ "workspace-switcher-mobile": "calc(50% - 8px)" },
  },
  screens: {
    desktop: { raw: "(min-width: 761px)" },
    compact: {
      raw: "(max-width: 1000px)",
    },
    mobile: {
      raw: "(max-width: 760px)",
    },
    narrow: {
      raw: "(max-width: 390px)",
    },
    "can-hover": {
      raw: "(hover: hover)",
    },
  },
};
export { LayoutTokens, LayoutSpacing };

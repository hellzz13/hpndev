import type { AppId } from "../constants";
const LauncherIconStyles = {
  terminal: "bg-terminal-bar text-terminal-prompt",
  snake: "bg-terminal-bar text-terminal-prompt",
  projects: "bg-icon-projects text-icon-projects-foreground",
  about: "bg-icon-about text-icon-about-foreground",
  career: "bg-icon-career text-icon-career-foreground",
  contact: "bg-icon-contact text-icon-contact-foreground",
} as const satisfies Record<AppId, string>;
const LauncherStyles = {
  list: "grid grid-cols-desktop-apps content-start gap-y-6 gap-x-5 pt-5 mobile:grid-cols-desktop-apps-mobile mobile:data-[snake-unlocked=true]:grid-cols-desktop-apps-unlocked mobile:gap-2 mobile:pt-13.5 narrow:gap-0.5",
  button:
    "group/launcher flex items-center flex-col gap-2 border-0 bg-none text-icon-label text-type-label text-shadow-icons mobile:text-type-tiny",
  icon: "grid place-items-center w-14.5 h-14.5 rounded-desktop-icon border border-glass-highlight shadow-elevation-desktop-icon transition-desktop-icon [&_svg]:w-6.25 [&_svg]:h-6.25 group-hover/launcher:-translate-y-1 mobile:w-13 mobile:h-13 mobile:rounded-desktop-icon-mobile narrow:w-11.5 narrow:h-11.5",
} as const;
export { LauncherStyles, LauncherIconStyles };

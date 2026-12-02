import {
  FiCode,
  FiPlay,
  FiFolder,
  FiMail,
  FiTerminal,
  FiUser,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { SiNodedotjs, SiReact, SiSupabase, SiTypescript } from "react-icons/si";

const StackIcons = {
  React: SiReact,
  TypeScript: SiTypescript,
  Supabase: SiSupabase,
  "Node.js": SiNodedotjs,
  CLI: FiTerminal,
} as const satisfies Record<string, IconType>;

type StackName = keyof typeof StackIcons;

const ProjectIds = {
  DISCIPLINE_HUB: "discipline-hub",
  SPEC_STARTER: "project-spec-starter",
} as const;
type ProjectId = (typeof ProjectIds)[keyof typeof ProjectIds];

const Apps = {
  TERMINAL: "terminal",
  PROJECTS: "projects",
  ABOUT: "about",
  CAREER: "career",
  CONTACT: "contact",
  SNAKE: "snake",
} as const;

type AppId = (typeof Apps)[keyof typeof Apps];

const Spaces = {
  HOME: "home",
  PROJECTS: "projects",
} as const;

type SpaceId = (typeof Spaces)[keyof typeof Spaces];

const AppInfo = {
  terminal: { label: "Terminal", Icon: FiTerminal },
  projects: { label: "Projetos", Icon: FiFolder },
  about: { label: "Sobre", Icon: FiUser },
  career: { label: "Experiência", Icon: FiCode },
  contact: { label: "Contato", Icon: FiMail },
  snake: { label: "Snake", Icon: FiPlay },
} as const satisfies Record<AppId, { label: string; Icon: IconType }>;
const AppIds = Object.values(Apps);
const WorkspaceShortcut = {
  previousKey: "ArrowLeft",
  nextKey: "ArrowRight",
  previousAria: "Alt+Shift+ArrowLeft",
  nextAria: "Alt+Shift+ArrowRight",
  label: "Alt + Shift + ← / →",
} as const;

const SearchShortcutLabel = "⌘K / Ctrl+K";

const DesktopBreakpoint = "(max-width: 760px)";
export {
  ProjectIds,
  Apps,
  AppIds,
  AppInfo,
  Spaces,
  DesktopBreakpoint,
  StackIcons,
  WorkspaceShortcut,
  SearchShortcutLabel,
};
export type { AppId, SpaceId, StackName, ProjectId };

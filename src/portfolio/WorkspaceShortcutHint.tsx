import { ControlStyles } from "./styles/controls";
import { WorkspaceShortcut } from "./constants";
import { useLanguage } from "./useLanguage";

const ShortcutKeycapStyle = `${ControlStyles.keycap} inline-flex min-w-6 items-center justify-center leading-none text-foreground`;

function WorkspaceShortcutHint() {
  const { t } = useLanguage();
  return (
    <span className="inline-flex flex-col items-start gap-2">
      <span
        role="group"
        aria-label={`${t.workspaceShortcut}: ${WorkspaceShortcut.label}. ${t.shortcutScope}`}
        className="inline-flex flex-wrap items-center gap-3 rounded-surface border border-glass-border bg-glass-surface px-3 py-2.5"
      >
        <span
          aria-hidden="true"
          className="font-mono text-type-caption text-body-muted"
        >
          {t.workspaceShortcut}
        </span>
        <span aria-hidden="true" className="inline-flex items-center gap-1.5">
          <kbd className={ShortcutKeycapStyle}>Alt / ⌥</kbd>
          <kbd className={ShortcutKeycapStyle}>Shift</kbd>
          <span className="text-body-muted">+</span>
          <kbd className={ShortcutKeycapStyle}>←</kbd>
          <span className="text-body-muted">/</span>
          <kbd className={ShortcutKeycapStyle}>→</kbd>
        </span>
      </span>
      <span
        className="font-mono text-type-caption text-body-muted"
        title={t.workspaceGestureInfo}
      >
        {t.workspaceSwitcherHint}
      </span>
    </span>
  );
}

export { WorkspaceShortcutHint };

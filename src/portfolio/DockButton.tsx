import type { ButtonHTMLAttributes } from "react";
import { DockStyles } from "./styles/dock";
import { TooltipStyles } from "./styles/tooltip";

const DockStates = {
  OPEN: "open",
  MINIMIZED: "minimized",
  CLOSED: "closed",
} as const;
type DockState = (typeof DockStates)[keyof typeof DockStates];
type DockButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tooltip: string;
  state?: DockState;
};
function DockButton({
  tooltip,
  state,
  className = "",
  children,
  ...props
}: DockButtonProps) {
  return (
    <button
      {...props}
      type="button"
      data-tooltip={tooltip}
      data-state={state}
      className={`${DockStyles.button} ${TooltipStyles.trigger} ${className}`}
    >
      {children}
    </button>
  );
}
export { DockButton, DockStates };

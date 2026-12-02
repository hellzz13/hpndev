const TerminalStyles = {
  body: "flex-terminal-body overflow-auto bg-terminal py-5.5 px-6 text-terminal-text font-normal text-type-xs leading-terminal-body font-mono cursor-text",
  intro: "mb-3.5 text-terminal-prompt tracking-terminal-intro",
  version: "text-terminal-muted",
  line: "mb-2.75",
  output: "mt-0.5 mx-0 mb-0 text-terminal-output whitespace-pre-wrap",
  prompt: "text-terminal-prompt",
  form: "flex items-center gap-1.75 whitespace-nowrap",
  input:
    "min-w-7.5 flex-terminal-body border-0 outline-reset focus:outline-reset bg-transparent text-terminal-input caret-terminal-prompt font-inherit p-0",
} as const;
export { TerminalStyles };

const MotionTokens = {
  keyframes: {
    "notification-in": {
      from: { opacity: "0", transform: "translateX(24px)" },
      to: { opacity: "1", transform: "translateX(0)" },
    },
    "boot-symbol": {
      from: { transform: "rotate(0deg)" },
      to: { transform: "rotate(1440deg)" },
    },
    "boot-reveal": {
      "0%, 86%": { opacity: "1" },
      "100%": { opacity: "0" },
    },
  },
  animation: {
    "notification-in": "notification-in 240ms ease-out both",
    "boot-symbol": "boot-symbol 1900ms cubic-bezier(.65, 0, 1, .55) 440ms both",
    "boot-reveal": "boot-reveal 2700ms ease-out both",
  },
};
const Transitions = {
  "hero-action": "transform .2s, box-shadow .2s",
  "desktop-icon": "transform .2s",
  dock: "transform .2s, background .2s",
  tooltip: "opacity .15s, transform .15s, visibility .15s",
  "space-track": "transform .48s cubic-bezier(.2,.75,.2,1)",
};
export { MotionTokens, Transitions };

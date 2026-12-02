import { createTextShadows } from "./tokens/surfaces.mjs";
import { Transitions } from "./tokens/motion.mjs";
function createThemeUtilities(colors) {
  return {
    ...Object.fromEntries(
      Object.entries(createTextShadows(colors)).map(([name, value]) => [
        `.text-shadow-${name}`,
        { textShadow: value },
      ]),
    ),
    ...Object.fromEntries(
      Object.entries(Transitions).map(([name, value]) => [
        `.transition-${name}`,
        { transition: value },
      ]),
    ),
    ".wrap-anywhere": { overflowWrap: "anywhere" },
    ".font-inherit": { font: "inherit" },
    ".outline-reset": { outline: "none", outlineOffset: "0px" },
  };
}
export { createThemeUtilities };

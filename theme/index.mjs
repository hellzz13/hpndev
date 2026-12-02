import GreenPalette from "./palettes/green.json" with { type: "json" };
import PurplePalette from "./palettes/purple.json" with { type: "json" };
import { PaletteIds } from "./constants.mjs";
import {
  Spacing,
  Opacity,
  Layers,
  OutlineWidth,
  OutlineOffset,
} from "./tokens/primitives.mjs";
import { LayoutTokens, LayoutSpacing } from "./tokens/layout.mjs";
import { MotionTokens } from "./tokens/motion.mjs";
import { TypographyTokens } from "./tokens/typography.mjs";
import { createSurfaceTokens } from "./tokens/surfaces.mjs";

const Palettes = {
  [PaletteIds.GREEN]: GreenPalette,
  [PaletteIds.PURPLE]: PurplePalette,
};
function createTheme(palette) {
  const hasPalette = Object.hasOwn(Palettes, palette);
  if (!hasPalette)
    throw new Error(`Unknown palette: ${palette}. Use green or purple.`);
  const colors = Palettes[palette];
  return {
    colors,
    spacing: { ...Spacing, ...LayoutSpacing },
    opacity: Opacity,
    zIndex: Layers,
    outlineWidth: OutlineWidth,
    outlineOffset: OutlineOffset,
    ...LayoutTokens,
    ...TypographyTokens,
    ...MotionTokens,
    ...createSurfaceTokens(colors),
  };
}
export { createTheme };

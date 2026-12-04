import { RadiusScale } from "./primitives.mjs";

function createSurfaceTokens(colors) {
  return {
    backgroundImage: {
      wallpaper: `radial-gradient(circle at 95% 95%, ${colors["desktop-glow"]}, transparent 43%)`,
      "desktop-grid": `radial-gradient(${colors["desktop-dot"]} .65px, transparent .65px)`,
      "icon-projects": `linear-gradient(145deg,${colors["icon-projects-start"]},${colors["icon-projects-end"]})`,
      "icon-about": `linear-gradient(145deg,${colors["icon-about-start"]},${colors["icon-about-end"]})`,
      "icon-career": `linear-gradient(145deg,${colors["icon-career-start"]},${colors["icon-career-end"]})`,
      "icon-contact": `linear-gradient(145deg,${colors["icon-contact-start"]},${colors["icon-contact-end"]})`,
      "projects-wallpaper": `radial-gradient(circle at 80% 20%, ${colors["projects-glow"]}, transparent 50%)`,
    },
    boxShadow: {
      "elevation-hero-action": `0 12px 28px ${colors["accent-shadow"]}`,
      "elevation-desktop-icon": `0 12px 20px ${colors["shadow-soft"]}, inset 0 1px ${colors["glass-highlight"]}`,
      "elevation-window": `0 32px 65px ${colors["shadow-deep"]}, 0 2px 8px ${colors["shadow-medium"]}`,
      "elevation-dock": `0 12px 32px ${colors["shadow-medium"]}`,
      "elevation-tooltip": `0 6px 18px ${colors["tooltip-shadow"]}`,
    },
    backgroundSize: {
      "desktop-grid": "22px 22px",
    },
    backdropBlur: {
      menubar: "18px",
      dock: RadiusScale[20],
    },
    borderRadius: {
      action: RadiusScale[8],
      "desktop-icon": RadiusScale[16],
      window: RadiusScale[13],
      surface: RadiusScale[9],
      pill: RadiusScale[20],
      avatar: RadiusScale[26],
      "contact-link": RadiusScale[7],
      dock: RadiusScale[17],
      "dock-button": RadiusScale[11],
      tooltip: RadiusScale[6],
      control: RadiusScale[6],
      "desktop-icon-mobile": RadiusScale[14],
    },
  };
}
function createTextShadows(colors) {
  return { icons: `0 2px 6px ${colors.shadow}`, none: "none" };
}
export { createSurfaceTokens, createTextShadows };

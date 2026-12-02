// Shared by the CSS theme and pointer geometry. Values preserve the approved layout.
const WindowMetrics = {
  gutter: 12,
  desktopBarHeight: 48,
  mobileBarHeight: 44,
  dockHeight: 60,
  dockBottom: 24,
};
const WindowDockOffset = WindowMetrics.dockHeight + WindowMetrics.dockBottom;
const WindowReservedHeight =
  WindowMetrics.desktopBarHeight + WindowMetrics.gutter * 2 + WindowDockOffset;
export { WindowMetrics, WindowDockOffset, WindowReservedHeight };

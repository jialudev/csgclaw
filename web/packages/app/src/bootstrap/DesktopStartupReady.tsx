import { useEffect } from "react";
import { getDesktopBridge } from "csgclaw-ui/internal/shared/platform/desktopBridge.ts";

export function DesktopStartupReady() {
  useEffect(() => {
    const bridge = getDesktopBridge();
    if (!bridge?.notifyRendererReady) return;

    // Allow a resolved route to paint before the desktop releases disk-heavy startup work.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        void bridge.notifyRendererReady?.().catch(() => undefined);
      });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return null;
}

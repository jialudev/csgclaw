import { getDesktopBridge } from "csgclaw-ui/internal/shared/platform/desktopBridge.ts";

export type PlatformRuntime = "browser" | "desktop";

export function platformRuntime(): PlatformRuntime {
  return getDesktopBridge() ? "desktop" : "browser";
}

export function isDesktopRuntime(): boolean {
  return platformRuntime() === "desktop";
}

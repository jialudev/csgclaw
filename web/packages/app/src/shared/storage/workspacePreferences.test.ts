import { detectInitialLocale } from "csgclaw-ui/internal/shared/i18n/index.ts";
import {
  readCollapsedWorkspaceGroups,
  readSidebarCollapsed,
  writeWorkspacePreference,
} from "csgclaw-ui/internal/shared/storage/workspacePreferences.ts";
import { SIDEBAR_COLLAPSED_STORAGE_KEY } from "csgclaw-ui/internal/shared/storage/keys.ts";

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
});

test("restricted storage preserves usable application defaults and in-memory preference updates", () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("Restricted storage");
  });
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("Restricted storage");
  });
  expect(readSidebarCollapsed()).toBe(false);
  expect(readCollapsedWorkspaceGroups()).toEqual({ "direct-messages": false, rooms: true, threads: true });
  expect(detectInitialLocale()).toBe(navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
  expect(() => writeWorkspacePreference(SIDEBAR_COLLAPSED_STORAGE_KEY, "true")).not.toThrow();
});

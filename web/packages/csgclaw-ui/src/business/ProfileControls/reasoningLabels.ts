import { normalizeReasoningEffort } from "../../models/reasoning.js";
import type { TranslateFn } from "../../models/conversations.js";

export const reasoningOptionMessageKeys = {
  auto: "profileReasoningAuto",
  none: "profileReasoningDisabled",
  minimal: "profileReasoningMinimal",
  low: "profileReasoningLow",
  medium: "profileReasoningMedium",
  high: "profileReasoningHigh",
  xhigh: "profileReasoningXHigh",
  max: "profileReasoningMax",
} as const;

export function reasoningEffortLabel(t: TranslateFn, value: unknown): string {
  const normalized = normalizeReasoningEffort(value);
  const key = reasoningOptionMessageKeys[normalized as keyof typeof reasoningOptionMessageKeys];
  return t(key ?? "profileReasoningAuto");
}

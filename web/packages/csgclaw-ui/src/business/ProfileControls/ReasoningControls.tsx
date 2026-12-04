import profileControlsStyles from "./ProfileControls.module.css";
import { Field, Select } from "csgclaw-ui";
import { normalizeReasoningEffort, reasoningSteps } from "../../models/reasoning.js";
import type { TranslateFn } from "../../models/conversations.js";
import { reasoningEffortLabel } from "./reasoningLabels.js";

export type ReasoningControlsProps = {
  onChange: (value: string) => void;
  t: TranslateFn;
  value: string;
  supportedEfforts?: readonly string[];
};

export function ReasoningControls({ onChange, t, value, supportedEfforts }: ReasoningControlsProps) {
  return (
    <Field label={t("profileReasoning")} className={profileControlsStyles["reasoning-controls-field"]}>
      <Select
        value={normalizeReasoningEffort(value)}
        onValueChange={onChange}
        triggerProps={{ "aria-label": t("profileReasoningEffort") }}
        options={["auto", ...reasoningSteps(supportedEfforts)].map((option) => ({
          value: option,
          label: reasoningEffortLabel(t, option),
        }))}
      />
    </Field>
  );
}

import { createTranslator } from "csgclaw-ui/internal/shared/i18n/index.ts";
import { labMessageKeys } from "csgclaw-ui/internal/shared/i18n/uiLab.ts";
import type { LocaleCode } from "csgclaw-ui/internal/models/conversations.ts";

export function createLabText(locale: LocaleCode) {
  const t = createTranslator(locale);
  return (source: string) => {
    const key = labMessageKeys[source];
    return key ? t(`uiLab.${key}`) : source;
  };
}

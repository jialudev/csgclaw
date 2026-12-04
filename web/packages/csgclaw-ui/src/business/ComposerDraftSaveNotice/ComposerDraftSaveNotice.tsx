import { Button } from "csgclaw-ui";
import { ErrorNotice } from "../ErrorNotice/index.js";
import type { TranslateFn } from "../../models/conversations.js";
import styles from "./ComposerDraftSaveNotice.module.css";

export function ComposerDraftSaveNotice({
  onDismiss,
  onRetry,
  t,
}: {
  onDismiss?: () => void;
  onRetry?: () => void;
  t: TranslateFn;
}) {
  if (!onRetry || !onDismiss) return null;
  return (
    <ErrorNotice
      className={styles.notice}
      dismissLabel={t("close")}
      onDismiss={onDismiss}
      action={
        <Button size="sm" variant="secondaryGray" onClick={onRetry}>
          {t("composerDraftRetrySave")}
        </Button>
      }
    >
      <span>{t("composerDraftSaveFailed")}</span>
    </ErrorNotice>
  );
}

import { Plus } from "lucide-react";
import {
  InlineError,
  Button,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "csgclaw-ui";
import { SkillDetailFiles } from "../../SkillDetailFiles/index.js";
import type { SkillSummary } from "../../../models/skillhub.js";
import { skillLibraryVersion, skillVersionLabel } from "../../../models/skillLibrary.js";
import type { TranslateFn } from "../../../models/conversations.js";
import styles from "./SkillMarketPreview.module.css";

export function SkillMarketPreview({
  skill,
  t,
  busy,
  actionLabel,
  update,
  installDisabled,
  error,
  onClose,
  onAfterClose,
  onInstall,
  portalContainer,
}: {
  skill: SkillSummary;
  t: TranslateFn;
  busy: boolean;
  actionLabel: string;
  update: boolean;
  installDisabled: boolean;
  error?: string;
  onClose: () => void;
  onAfterClose: () => void;
  onInstall: () => void;
  portalContainer?: HTMLElement | null;
}) {
  return (
    <DialogRoot
      open
      onOpenChange={(open) => {
        if (!open && !busy) onClose();
      }}
    >
      <DialogContent
        className={styles.dialog}
        portalContainer={portalContainer}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          onAfterClose();
        }}
      >
        <DialogHeader>
          <div>
            <div className={styles.titleRow}>
              <DialogTitle>{skill.name}</DialogTitle>
              <span className={styles.origin}>{t("profileSkillMarket")}</span>
              <span className={styles.origin}>
                {skillVersionLabel(skillLibraryVersion(skill)) || t("iaSkillsUnversioned")}
              </span>
            </div>
            <DialogDescription>{skill.description || skill.name}</DialogDescription>
          </div>
          <DialogCloseButton label={t("close")} disabled={busy} size="sm" variant="tertiaryGray" />
        </DialogHeader>
        <DialogBody className={styles.body}>
          {error ? (
            <InlineError as="p" role="alert">
              {error}
            </InlineError>
          ) : null}
          <SkillDetailFiles
            key={JSON.stringify([skill.remotePath, skill.remoteRef, skill.name])}
            skill={skill}
            market
            t={t}
          />
        </DialogBody>
        <DialogFooter className={styles.footer}>
          <Button
            size="sm"
            variant={update ? "secondaryGray" : "primary"}
            loading={busy}
            disabled={busy || installDisabled}
            onClick={onInstall}
          >
            <Plus size={15} aria-hidden="true" />
            {actionLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </DialogRoot>
  );
}

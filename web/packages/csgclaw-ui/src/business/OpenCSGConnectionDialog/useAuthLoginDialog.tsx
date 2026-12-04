import { useState } from "react";
import { OpenCSGConnectionDialog } from "./OpenCSGConnectionDialog.js";
import type { BusinessWorkspace } from "../BusinessWorkspace/index.js";
import type { TranslateFn } from "../../models/conversations.js";
import { authEnvironmentDraftFromStatus, defaultAuthEnvironmentDraft } from "../../models/authEnvironment.js";
import type { AuthEnvironmentDraft } from "../../models/authEnvironment.js";
import {
  readStoredAuthEnvironmentDraft,
  writeStoredAuthEnvironmentDraft,
} from "../../shared/storage/authEnvironment.js";

export function useAuthLoginDialog({
  sidebar,
  t,
  closeOnConnect = true,
  enabled = true,
  onCancel,
  onCloseAutoFocus,
  feedbackURL,
}: {
  sidebar: BusinessWorkspace["sidebarProps"];
  t: TranslateFn;
  closeOnConnect?: boolean;
  enabled?: boolean;
  onCancel?: () => void;
  onCloseAutoFocus?: (event: Event) => void;
  feedbackURL?: string;
}) {
  const [connectionOpen, setConnectionOpen] = useState(false);
  const [connectionDraft, setConnectionDraft] = useState<AuthEnvironmentDraft>(defaultAuthEnvironmentDraft);

  const currentDraft = (): AuthEnvironmentDraft => {
    const stored = sidebar?.authEnvironment ?? readStoredAuthEnvironmentDraft();
    return sidebar ? authEnvironmentDraftFromStatus(sidebar.authStatus, stored) : stored;
  };

  function openLoginDialog(draft?: AuthEnvironmentDraft) {
    setConnectionDraft(draft ?? currentDraft());
    setConnectionOpen(true);
  }

  function handleLogin(environment: AuthEnvironmentDraft) {
    writeStoredAuthEnvironmentDraft(environment);
    sidebar?.onAuthEnvironmentChange?.(environment);
    if (closeOnConnect) setConnectionOpen(false);
    void sidebar?.onLogin?.(environment);
  }

  const loginDialog = sidebar ? (
    <OpenCSGConnectionDialog
      busy={Boolean(sidebar.authBusy)}
      environment={connectionDraft}
      error={closeOnConnect ? undefined : sidebar.authError}
      locale={sidebar.locale ?? "en"}
      open={enabled && connectionOpen}
      t={t}
      feedbackURL={feedbackURL}
      onConnect={handleLogin}
      onCloseAutoFocus={onCloseAutoFocus}
      onOpenChange={(open) => {
        setConnectionOpen(open);
        if (!open) onCancel?.();
      }}
    />
  ) : null;

  return { loginDialog, openLoginDialog };
}

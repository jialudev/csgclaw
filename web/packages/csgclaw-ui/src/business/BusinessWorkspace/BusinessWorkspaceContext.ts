import { createContext, useContext, type RefObject } from "react";
import type { ModelProviderCheckResult, ModelProviderPayload } from "../../api/modelProviders.js";
import type { TaskEntryController } from "../../hooks/workspace/useTaskEntry.js";
import type { AuthStatus } from "../../models/auth.js";
import type { LocaleCode, TranslateFn } from "../../models/conversations.js";
import type { ModelProvider, ModelProviderCatalog } from "../../models/modelProviders.js";
import type { WorkspacePane } from "../../models/routing.js";
import type { AuthEnvironmentDraft } from "../../models/authEnvironment.js";
import type { UpgradeStatus } from "../../models/upgradeStatus.js";

export const FeedbackTriggerContext = createContext<RefObject<HTMLElement | null> | null>(null);

export type BusinessWorkspace = {
  ready: boolean;
  activePane: WorkspacePane;
  modelProviders: ModelProviderCatalog | null;
  refreshWorkspaceModelProviders: () => Promise<unknown>;
  checkWorkspaceModelProvider: (
    providerID: string,
    payload: ModelProviderPayload,
  ) => Promise<{ check: ModelProviderCheckResult; savedProvider?: ModelProvider }>;
  t: TranslateFn;
  taskEntry?: Pick<TaskEntryController, "busyID" | "isWorking" | "patch">;
  sidebarProps?: {
    locale?: LocaleCode;
    authStatus?: AuthStatus;
    appVersion?: string;
    authBusy?: boolean;
    authExpired?: boolean;
    authStatusLoading?: boolean;
    authError?: string;
    authEnvironment?: AuthEnvironmentDraft;
    upgradeStatus?: UpgradeStatus | null;
    onAuthEnvironmentChange?: (environment: AuthEnvironmentDraft) => void;
    authPending?: boolean;
    onCreateModelProvider?: (options?: {
      preset?: string;
      focusFallback?: HTMLElement | null;
      onConnected?: (provider: ModelProvider) => void;
    }) => void | Promise<void>;
    onSelectModelProvider?: (provider: ModelProvider, options?: { requireAuthentication?: boolean }) => boolean | void;
    onSelectComputer?: () => void;
    onRequireOpenCSGAuthentication?: () => boolean;
    onLogin?: (environment?: AuthEnvironmentDraft) => void | Promise<void>;
  };
  hubViewProps?: {
    hub?: { requestSkillUpdates: (names: string[]) => Promise<boolean> };
  };
};

export const BusinessWorkspaceContext = createContext<BusinessWorkspace | null>(null);

export function useOptionalWorkspaceControllerContext() {
  return useContext(BusinessWorkspaceContext);
}

export function useWorkspaceControllerContext() {
  const workspace = useOptionalWorkspaceControllerContext();
  if (!workspace) throw new Error("This view requires a BusinessWorkspaceProvider.");
  return workspace;
}

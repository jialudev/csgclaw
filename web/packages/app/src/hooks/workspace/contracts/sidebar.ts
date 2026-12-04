import type { TaskEntryController } from "csgclaw-ui/internal/hooks/workspace/useTaskEntry.ts";
import type { AgentLike } from "csgclaw-ui/internal/models/agents.ts";
import type { CreateTeamPayload } from "csgclaw-ui/internal/api/tasks.ts";
import type {
  IMConversation,
  IMMessage,
  IMUser,
  LocaleCode,
  ThreadView,
  TranslateFn,
  UsersById,
} from "csgclaw-ui/internal/models/conversations.ts";
import type { AuthStatus } from "csgclaw-ui/internal/models/auth.ts";
import type { AuthEnvironmentDraft } from "csgclaw-ui/internal/models/authEnvironment.ts";
import type { HubTemplate } from "csgclaw-ui/internal/models/hubWorkspace.ts";
import type { MCPServer } from "csgclaw-ui/internal/models/mcp.ts";
import type { RemoteKnowledgeBase } from "csgclaw-ui/internal/models/knowledgeBases.ts";
import type { ModelProvider, ModelProviderCatalog } from "csgclaw-ui/internal/models/modelProviders.ts";
import type { SkillSummary } from "csgclaw-ui/internal/models/skillhub.ts";
import type { CollapsedWorkspaceGroups, WorkspacePane, WorkspaceTab } from "csgclaw-ui/internal/models/routing.ts";
import type { WorkspaceTask, WorkspaceTeam } from "csgclaw-ui/internal/models/tasks.ts";
import type { UpgradeChannel, UpgradePhase, UpgradeStatus } from "csgclaw-ui/internal/models/upgradeStatus.ts";
import type { ThemeMode } from "csgclaw-ui/internal/shared/theme/theme.ts";
import type { WorkspaceHubController } from "@/hooks/workspace/useWorkspaceHubController";
import type { TurnNotificationMode } from "@/models/turnNotifications";
import type { SystemNotificationPermission } from "../useAgentTurnNotifications";

export type WorkspaceSidebarProps = {
  turnNotificationMode?: TurnNotificationMode;
  turnNotificationSound?: boolean;
  onTurnNotificationSoundChange?: (enabled: boolean) => void;
  turnNotificationPermission?: SystemNotificationPermission;
  onRequestTurnNotificationPermission?: () => Promise<SystemNotificationPermission>;
  onTurnNotificationModeChange?: (mode: TurnNotificationMode) => Promise<void>;
  taskEntry?: TaskEntryController;
  activePane: WorkspacePane;
  onSelectApps?: () => void;
  activeThreadRootID: string;
  agentItems: AgentLike[];
  agentsError: string;
  appVersion: string;
  channels: IMConversation[];
  collapsedWorkspaceGroups: CollapsedWorkspaceGroups;
  currentUserID: string;
  currentWorkspaceLabel: string;
  authBusy: boolean;
  authStatusLoading?: boolean;
  authLoggingOut: boolean;
  authEnvironment: AuthEnvironmentDraft;
  authError: string;
  authPending: boolean;
  authStatus: AuthStatus;
  authExpired?: boolean;
  directMessages: IMConversation[];
  showUpgradeControls: boolean;
  hub: WorkspaceHubController["hub"];
  isSidebarCollapsed: boolean;
  locale: LocaleCode;
  modelProviders?: ModelProviderCatalog | null;
  modelProvidersLoaded?: boolean;
  notificationAgentItems: AgentLike[];
  onCollapseSidebar: () => void;
  onAuthEnvironmentChange: (environment: AuthEnvironmentDraft) => void;
  onCreateAgent: () => void | Promise<void>;
  onCreateCustomAgent: () => void | Promise<void>;
  onCreateModelProvider?: (
    options?: import("../useModelProviderCreation").ModelProviderCreationOptions,
  ) => void | Promise<void>;
  onCreateTeam: (payload: CreateTeamPayload) => Promise<void>;
  onOpenCreateTeam: () => void | Promise<void>;
  onOpenCreateTask: () => void | Promise<void>;
  onOpenCreateScheduledTask?: () => void | Promise<void>;
  onCreateNotificationParticipant: () => void | Promise<void>;
  onCreateRoom: () => void;
  onExpandSidebar: () => void;
  onSkillUploadOpenChange?: (open: boolean) => void;
  onOpenUpgrade: () => void;
  onRefreshUpgradeStatus: () => Promise<UpgradeStatus | null>;
  onUpgradeChannelChange: (channel: UpgradeChannel) => Promise<boolean>;
  onOpenConfigSettings: () => void;
  onOpenSettings: () => void;
  onLogin: (environment?: AuthEnvironmentDraft) => void | Promise<void>;
  onRequireOpenCSGAuthentication?: () => boolean;
  onLogout: () => Promise<boolean>;
  onPreviewUser: (user: IMUser | null | undefined, anchor: HTMLElement | null | undefined) => void;
  onSelectAgent: (item: AgentLike | null | undefined) => void;
  onSelectComputer: () => void;
  onSelectConversation: (id: string) => void;
  onSelectSearchMatch?: (id: string, message: IMMessage) => void;
  onSelectHuman: (user: IMUser | null | undefined) => void;
  onSelectHub: () => void;
  onSelectKnowledgeBase?: (item: RemoteKnowledgeBase | null | undefined) => void;
  onSelectMCPServer?: (item: MCPServer | null | undefined) => void;
  onSelectHubSkill: (item: SkillSummary | null | undefined) => void;
  onSelectHubTemplate: (item: HubTemplate | null | undefined) => void;
  onSelectModelProvider?: (
    item: ModelProvider | null | undefined,
    options?: { requireAuthentication?: boolean },
  ) => boolean | void;
  onSelectNotificationSection: () => void;
  onSelectTeam: (item: WorkspaceTeam | null | undefined) => void;
  onSelectTeamSection: () => void;
  onSelectTaskBoardView?: (view: "tasks" | "scheduled") => void;
  onSelectTask: (taskID?: string) => void;
  onSelectThread: (conversationID: string, message: IMMessage | null | undefined) => void | Promise<void>;
  onViewTaskDetails: (taskID?: string) => void;
  onThemeChange: (theme: ThemeMode) => void;
  onToggleWorkspaceGroup: (id: string) => void;
  onWorkspaceTabChange: (tab: WorkspaceTab) => void;
  onLocaleChange: (locale: LocaleCode) => void;
  taskCount: number;
  scheduledTaskCount?: number;
  activeTaskBoardView?: "tasks" | "scheduled";
  taskItems: WorkspaceTask[];
  planningTaskID?: string;
  startingTaskID?: string;
  teams: WorkspaceTeam[];
  roomCount: number;
  runningAgentCount: number;
  showHubNewBadge: boolean;
  skillUploadOpen?: boolean;
  t: TranslateFn;
  theme: ThemeMode;
  threadCount: number;
  threadGroups: { conversation: IMConversation; threads: ThreadView[] }[];
  upgradeBusy: boolean;
  upgradeChannelBusy: boolean;
  upgradeChannelError: string;
  upgradeChannelLocked: boolean;
  upgradeError: string;
  upgradePhase: UpgradePhase;
  upgradeStatus: UpgradeStatus | null;
  suppressUpgradeIssue?: boolean;
  teamActionBusy: boolean;
  teamActionError: string;
  usersById: UsersById;
  workerAgentItems: AgentLike[];
  workspaceTab: WorkspaceTab;
};

import { PanelEmptyState } from "csgclaw-ui/business/PanelEmptyState";
import { EntityPane } from "csgclaw-ui/business/EntityDetail";
import { useWorkspaceControllerContext } from "@/hooks/workspace";
import { WorkspacePaneTypes } from "csgclaw-ui/internal/models/routing.ts";
import { ConversationView } from "csgclaw-ui/business/ConversationWorkspace";
import { useAgentViewBindings } from "@/hooks/workspace/useAgentViewBindings";
import { AgentView } from "csgclaw-ui/business/AgentDetails";

export function AgentPage() {
  const controller = useWorkspaceControllerContext();
  const agentViewProps = useAgentViewBindings();

  if (!controller.ready) {
    return null;
  }

  if (!agentViewProps?.item) {
    if (controller.activePane.type === WorkspacePaneTypes.notifications) {
      return (
        <EntityPane className={"agent-detail-pane notification-participant-detail-pane"}>
          <PanelEmptyState title={controller.t("noNotificationBots")} />
        </EntityPane>
      );
    }
    return <ConversationView {...controller.conversationViewProps} />;
  }

  return <AgentView {...agentViewProps} />;
}

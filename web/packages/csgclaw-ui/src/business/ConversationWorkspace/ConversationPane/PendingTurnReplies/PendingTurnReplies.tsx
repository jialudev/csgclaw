import avatarLayoutStyles from "../../../AgentAvatar/AvatarLayout.module.css";
import messageLayoutStyles from "../../../ConversationPane/MessageLayout.module.css";
import { AgentAvatarContent } from "../../../AgentAvatar/index.js";
import { OutputTokenRate } from "../../../ConversationPane/OutputTokenRate/index.js";
import { WorkingTurnStatus } from "../../../ConversationPane/WorkingTurnStatus/index.js";
import type { ConversationWorkingParticipant, VoidOrPromise } from "../../../ConversationPane/index.js";
import { resolveMessageAgent } from "../../../ConversationPane/MessageTimeline/index.js";
import { resolveAgentAvatarFallback, type AgentLike } from "../../../../models/agents.js";
import { resolveUserByLocalIdentity, type TranslateFn, type UsersById } from "../../../../models/conversations.js";
import { avatarFallbackText } from "../../../../shared/avatar.js";
import styles from "./PendingTurnReplies.module.css";

// A work lease can arrive before its transcript message. Keep that interval
// in the message timeline, then let the matching progress message replace it.
export function PendingTurnReplies({
  participants,
  stoppableInComposer,
  agents,
  usersById,
  t,
  onAction,
  onStop,
}: {
  participants: readonly ConversationWorkingParticipant[];
  stoppableInComposer?: ConversationWorkingParticipant;
  agents: AgentLike[];
  usersById: UsersById;
  t: TranslateFn;
  onAction?: (participant?: ConversationWorkingParticipant) => void;
  onStop?: (participant: ConversationWorkingParticipant) => VoidOrPromise;
}) {
  return participants.map((participant) => {
    const user = resolveUserByLocalIdentity(participant.id, usersById) ?? {
      id: participant.id,
      name: participant.name,
    };
    const agent = resolveMessageAgent(agents, user, participant.id);
    const avatar = user?.avatar || agent?.avatar;
    const fallback = agent
      ? resolveAgentAvatarFallback(agent, usersById)
      : avatarFallbackText(avatar, participant.name, participant.id);
    return (
      <div
        className={`message-row ${messageLayoutStyles["message-row"]}`}
        data-work-lease-id={participant.leaseID || participant.id}
        key={participant.leaseID || participant.id}
      >
        <span className={`avatar ${avatarLayoutStyles["avatar"]} ${styles.avatar}`} aria-hidden="true">
          <AgentAvatarContent avatar={avatar} fallback={fallback} />
          <span className="message-avatar-status online" />
        </span>
        <div className={`message-card ${messageLayoutStyles["message-card"]}`}>
          <div className={`message-meta ${messageLayoutStyles["message-meta"]}`}>
            <span className={`message-author ${messageLayoutStyles["message-author"]}`}>{participant.name}</span>
            <OutputTokenRate
              rate={participant.outputTokensPerSecond}
              expiresAt={participant.outputRateExpiresAt}
              t={t}
            />
          </div>
          <div className={styles.status} role="status" aria-live="polite">
            <WorkingTurnStatus
              participant={participant}
              showName={false}
              hideContextUsage
              t={t}
              onAction={onAction}
              onStop={participant === stoppableInComposer ? undefined : onStop}
            />
          </div>
        </div>
      </div>
    );
  });
}

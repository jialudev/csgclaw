import avatarLayoutStyles from "../../AgentAvatar/AvatarLayout.module.css";
import messageLayoutStyles from "../../ConversationPane/MessageLayout.module.css";
import {
  formatConversationPreview,
  formatSidebarTime,
  isDirectConversation,
  resolveConversationUser,
} from "../../../models/conversations.js";
import { MessagePreviewText } from "../../MessageContent/index.js";
import { AgentAvatarContent } from "../../AgentAvatar/index.js";
import { avatarFallbackText } from "../../../shared/avatar.js";
import { RoomAvatar, resolveRoomAvatarMembers } from "../../RoomAvatar/index.js";
import { IconButton, Tooltip } from "csgclaw-ui";
import { TrashIcon } from "../../Icons/index.js";
import type { IMConversation, LocaleCode, TranslateFn, UsersById } from "../../../models/conversations.js";
import { conversationPendingQuestionCount } from "../../../models/agentActivity.js";
import { classNames } from "../../../shared/lib/classNames.js";
import styles from "./ConversationSection.module.css";

export function ConversationSection({
  title,
  items,
  activeConversationId,
  currentUserID,
  usersById,
  locale,
  t,
  onSelect,
  onDelete,
}: {
  activeConversationId: string;
  currentUserID: string;
  items: IMConversation[];
  locale: LocaleCode;
  onDelete: (id: string) => void | Promise<void>;
  onSelect: (id: string) => void;
  t: TranslateFn;
  title: string;
  usersById: UsersById;
}) {
  if (!items.length) {
    return null;
  }

  return (
    <section className="conversation-section" aria-label={title}>
      {items.map((conversation) => {
        const lastMessage = conversation.messages[conversation.messages.length - 1];
        const displayUser = isDirectConversation(conversation)
          ? resolveConversationUser(conversation, currentUserID, usersById)
          : null;
        const roomAvatarMembers = resolveRoomAvatarMembers(conversation, usersById, currentUserID);
        const questionCount = conversationPendingQuestionCount(conversation);
        return (
          <div
            key={conversation.id}
            className={classNames(
              `conversation-item ${styles["conversation-item"]}`,
              styles.item,
              conversation.id === activeConversationId && "active",
            )}
          >
            <button
              className={`conversation-item-main ${styles["conversation-item-main"]}`}
              onClick={() => onSelect(conversation.id)}
            >
              {displayUser ? (
                <div className={`avatar ${avatarLayoutStyles["avatar"]}`} aria-hidden="true">
                  <AgentAvatarContent
                    avatar={displayUser.avatar}
                    fallback={avatarFallbackText(displayUser.avatar, displayUser.name, displayUser.id)}
                  />
                </div>
              ) : (
                <RoomAvatar members={roomAvatarMembers} count={conversation.members.length} size={48} />
              )}
              <div className={`conversation-main ${styles["conversation-main"]}`}>
                <div className={`conversation-head ${styles["conversation-head"]}`}>
                  <div className={`conversation-name ${styles["conversation-name"]} truncate`}>
                    {displayUser?.display_name || conversation.title}
                  </div>
                  {questionCount > 0 ? (
                    <span
                      className={`pending-question-badge ${styles["pending-question-badge"]}`}
                      aria-label={t("questionPendingCount", { count: questionCount })}
                    >
                      ? {questionCount}
                    </span>
                  ) : null}
                  <div className="section-label text-[11px] uppercase text-[var(--muted)]">
                    {formatSidebarTime(lastMessage?.created_at, locale, t)}
                  </div>
                </div>
                <div className={`conversation-preview ${messageLayoutStyles["conversation-preview"]} truncate`}>
                  <MessagePreviewText
                    content={formatConversationPreview(lastMessage, conversation, currentUserID, usersById, locale, t)}
                  />
                </div>
              </div>
            </button>
            <Tooltip content={`${t("deleteRoom")} ${conversation.title}`}>
              <IconButton
                variant="outlineDanger"
                size="sm"
                className={classNames(
                  styles.deleteButton,
                  `conversation-delete-button ${styles["conversation-delete-button"]}`,
                )}
                label={`${t("deleteRoom")} ${conversation.title}`}
                icon={<TrashIcon />}
                markClassName={`conversation-delete-icon ${styles["conversation-delete-icon"]}`}
                onClick={(event) => {
                  event.stopPropagation();
                  onDelete(conversation.id);
                }}
              />
            </Tooltip>
          </div>
        );
      })}
    </section>
  );
}

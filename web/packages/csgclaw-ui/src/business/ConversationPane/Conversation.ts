import { ConversationComposer } from "./ConversationComposer.js";
import { ConversationAgentLogsDialog, ConversationRoomDangerConfirmDialog } from "./ConversationDialogs.js";
import { ConversationHeader } from "./ConversationHeader.js";
import { ConversationMessageList } from "./ConversationMessageList.js";
import { ConversationThreadPanel } from "./ConversationThreadPanel.js";
import { MentionPicker } from "./MentionPicker.js";
import { MessageTimeDivider, MessageTimestamp } from "./MessageTime.js";
import { SlashPicker } from "./SlashPicker.js";

export const Conversation = {
  AgentLogsDialog: ConversationAgentLogsDialog,
  Composer: ConversationComposer,
  Header: ConversationHeader,
  MentionPicker,
  MessageList: ConversationMessageList,
  MessageTimeDivider,
  MessageTimestamp,
  RoomDangerConfirmDialog: ConversationRoomDangerConfirmDialog,
  SlashPicker,
  ThreadPanel: ConversationThreadPanel,
} as const;

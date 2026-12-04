import type { ComposerFileReference } from "../../models/fileReferences.js";
import type { IMMessage } from "../../models/conversations.js";

export type ChatFileAgent = { id: string; name: string };
export type ChatFileScope = {
  roomID: string;
  workspaceDir?: string;
  automaticWorkspace?: boolean;
  direct?: boolean;
  sharedWorkspace?: boolean;
  userID: string;
  agents: ChatFileAgent[];
  defaultAgentID: string;
  retainedMessages?: IMMessage[];
  messages?: IMMessage[];
};
export type ReferenceFile = (reference: ComposerFileReference) => void;

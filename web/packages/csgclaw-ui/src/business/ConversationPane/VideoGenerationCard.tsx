import type { DocumentPreviewRequest } from "../DocumentPreviewPanel/index.js";
import type { IMMessage, TranslateFn } from "../../models/conversations.js";
import { MessageAttachments } from "./ConversationAttachments.js";
import { VideoGenerationStatus } from "./VideoGenerationStatus.js";

export function VideoGenerationCard({
  message,
  onPreviewAttachment,
  t,
}: {
  message: IMMessage;
  onPreviewAttachment?: (request: DocumentPreviewRequest) => void;
  t: TranslateFn;
}) {
  return (
    <VideoGenerationStatus
      message={message}
      t={t}
      result={
        message.attachments?.length ? (
          <MessageAttachments
            generation
            attachments={message.attachments}
            t={t}
            onPreviewAttachment={onPreviewAttachment}
          />
        ) : null
      }
    />
  );
}

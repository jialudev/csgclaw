import { PanelEmptyState } from "../../PanelEmptyState/index.js";
import type { ConversationPaneProps } from "../../ConversationPane/index.js";
import { ConversationPane } from "../ConversationPane/index.js";

type ConversationViewProps = Partial<Omit<ConversationPaneProps, "conversation" | "t">> & {
  conversation?: ConversationPaneProps["conversation"] | null;
  t?: ConversationPaneProps["t"];
};

export function ConversationView({ conversation, t, ...props }: ConversationViewProps) {
  const translate = t ?? ((key: string) => key);
  if (!conversation) {
    return <PanelEmptyState title={translate("emptyConversation")} mark={">"} />;
  }

  return (
    <ConversationPane
      {...(props as Omit<ConversationPaneProps, "conversation" | "t">)}
      conversation={conversation}
      t={translate}
    />
  );
}

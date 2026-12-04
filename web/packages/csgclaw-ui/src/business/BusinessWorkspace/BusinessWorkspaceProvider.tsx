import { useRef, type ReactNode } from "react";
import {
  BusinessWorkspaceContext,
  FeedbackTriggerContext,
  type BusinessWorkspace,
} from "./BusinessWorkspaceContext.js";

export function BusinessWorkspaceProvider({
  workspace,
  children,
}: {
  workspace: BusinessWorkspace;
  children: ReactNode;
}) {
  const feedbackTrigger = useRef<HTMLElement | null>(null);
  return (
    <BusinessWorkspaceContext.Provider value={workspace}>
      <FeedbackTriggerContext.Provider value={feedbackTrigger}>{children}</FeedbackTriggerContext.Provider>
    </BusinessWorkspaceContext.Provider>
  );
}

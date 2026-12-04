import type { AgentDetailPaneProps } from "../AgentDetails/index.js";

export type AgentDetailSidePanelProps = AgentDetailPaneProps & {
  hasUnsavedDescription?: boolean;
  onClose: (
    restoreFocus?: boolean,
    options?: { skipUnsavedCheck?: boolean },
  ) => boolean | void | Promise<boolean | void>;
};

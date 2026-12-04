import { useEffect, useState } from "react";
import { Button } from "csgclaw-ui";
import type { AttachmentPreviewItem } from "../../models/attachments.js";
import type { TranslateFn } from "../../models/conversations.js";
import { createUUID } from "../../shared/lib/uuid.js";
import { getDesktopBridge } from "../../shared/platform/desktopBridge.js";
import { formatPreviewText } from "../DocumentPreviewPanel/index.js";
import { BrowserTab } from "./BrowserTab.js";
import styles from "./ChatSidePanel.module.css";

export function HTMLBrowserTab({
  item,
  sourceKey,
  active,
  onPopup,
  t,
}: {
  item: AttachmentPreviewItem;
  sourceKey: string;
  active: boolean;
  onPopup: (url: string) => void;
  t: TranslateFn;
}) {
  const [url, setURL] = useState("");
  const [sourceURL, setSourceURL] = useState("");
  const [html, setHTML] = useState<string>();
  const [error, setError] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const bridge = getDesktopBridge();
    const id = createUUID();
    let disposed = false;
    setURL("");
    setHTML(undefined);
    setError(false);
    async function load() {
      const file =
        item.file ??
        (await fetch(item.previewURL || item.downloadURL || "", {
          credentials: "same-origin",
          signal: controller.signal,
        }).then((response) => {
          if (!response.ok) throw new Error(`HTML preview failed with status ${response.status}`);
          return response.blob();
        }));
      if (!file) throw new Error("HTML preview content is unavailable.");
      const text = formatPreviewText(await file.arrayBuffer(), item.mediaType, { contentType: file.type });
      if (disposed) return;
      const next = bridge
        ? (await bridge.browserCommand({ id, action: "previewHTML", html: text, sourceKey }))?.url
        : new URL("html-preview.html", document.baseURI).href;
      if (disposed) {
        if (bridge) await bridge.browserCommand({ id, action: "releaseHTML" });
        return;
      }
      if (!next) throw new Error("HTML preview URL is unavailable.");
      if (!bridge) setHTML(text);
      setSourceURL(next);
      setURL(next);
    }
    void load().catch(() => {
      if (!disposed) setError(true);
    });
    return () => {
      disposed = true;
      controller.abort();
      if (bridge) void bridge.browserCommand({ id, action: "releaseHTML" }).catch(() => {});
    };
  }, [item, revision, sourceKey]);

  return url ? (
    <BrowserTab
      key={revision}
      url={url}
      html={url === sourceURL ? html : undefined}
      active={active}
      onNavigate={setURL}
      onPopup={onPopup}
      onOpenAddress={onPopup}
      onReload={url === sourceURL ? () => setRevision((value) => value + 1) : undefined}
      t={t}
    />
  ) : (
    <div className={styles["chat-side-status"]} role={error ? "alert" : "status"}>
      {t(error ? "attachmentPreviewFailed" : "attachmentPreviewLoading")}
      {error ? <Button onClick={() => setRevision((value) => value + 1)}>{t("retry")}</Button> : null}
    </div>
  );
}

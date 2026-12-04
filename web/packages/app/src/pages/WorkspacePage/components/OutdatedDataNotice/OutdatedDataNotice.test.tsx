import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { workspaceQueryKeys } from "csgclaw-ui/internal/hooks/workspace/workspaceQueries.ts";
import { createTranslator } from "csgclaw-ui/internal/shared/i18n/index.ts";
import { OutdatedDataNotice } from "./OutdatedDataNotice";

const dismissMock = vi.fn().mockResolvedValue(undefined);

vi.mock("csgclaw-ui/internal/api/app.ts", async (importOriginal) => {
  const actual = await importOriginal<typeof import("csgclaw-ui/internal/api/app.ts")>();
  return {
    ...actual,
    dismissOutdatedDataNotice: () => dismissMock(),
  };
});

describe("OutdatedDataNotice", () => {
  it("shows the outdated backup path and dismisses via API", () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    queryClient.setQueryData(workspaceQueryKeys.bootstrapConfig(), {
      outdated_data_notice: {
        backup_path: "/Users/test/.csgclaw_outdated",
        detected_at: "2026-12-04T11:30:00Z",
        reason: "legacy file models.json",
      },
    });
    const t = createTranslator("zh");

    render(
      <QueryClientProvider client={queryClient}>
        <OutdatedDataNotice closeLabel="关闭" t={t} />
      </QueryClientProvider>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent("/Users/test/.csgclaw_outdated");
    expect(screen.getByRole("alert")).toHaveTextContent("旧版数据已自动备份并重置");

    fireEvent.click(screen.getByRole("button", { name: "关闭" }));

    expect(dismissMock).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("alert")).toBeNull();
  });
});

import { useCallback, useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchSkillUpdates } from "../../api/skills.js";
import { workspaceQueryKeys } from "./workspaceQueries.js";
import type { AuthStatus } from "../../models/auth.js";
import type { SkillUpdateMode } from "../../models/skillUpdates.js";

export const skillUpdatesQueryKey = ["workspace", "skill-updates"] as const;

export function useSkillUpdatesQuery() {
  const status = useQueryClient().getQueryData<AuthStatus>(workspaceQueryKeys.authStatus());
  return useQuery({
    queryKey: [
      ...skillUpdatesQueryKey,
      status?.opencsg_base_url ?? "",
      status?.user_id ?? "",
      status?.logged_in_at ?? "",
    ],
    queryFn: fetchSkillUpdates,
    staleTime: 5 * 60_000,
    refetchInterval: 5 * 60_000,
    retry: false,
  });
}

export function useSkillUpdatePrompt() {
  const [skillUpdateNames, setNames] = useState<string[]>([]);
  const [skillUpdateMode, setMode] = useState<SkillUpdateMode>("update");
  const pending = useRef<((updated: boolean) => void) | null>(null);
  const requestSkillUpdates = useCallback((names: string[], mode: SkillUpdateMode = "update") => {
    if (pending.current || names.length === 0) return Promise.resolve(false);
    return new Promise<boolean>((resolve) => {
      pending.current = resolve;
      setNames([...new Set(names)].sort());
      setMode(mode);
    });
  }, []);
  const finishSkillUpdates = useCallback((updated: boolean) => {
    pending.current?.(updated);
    pending.current = null;
    setNames([]);
  }, []);
  useEffect(
    () => () => {
      pending.current?.(false);
    },
    [],
  );
  return { skillUpdateNames, skillUpdateMode, requestSkillUpdates, finishSkillUpdates };
}

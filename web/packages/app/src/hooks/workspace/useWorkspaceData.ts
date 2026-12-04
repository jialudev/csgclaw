import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { fetchAgents, fetchManagerProfile } from "csgclaw-ui/internal/api/agents.ts";
import type { FetchAgentsOptions } from "csgclaw-ui/internal/api/agents.ts";
import type { FetchVersionOptions } from "csgclaw-ui/internal/api/app.ts";
import {
  fetchWorkspaceAppVersion,
  fetchWorkspaceBootstrapConfig,
  workspaceBootstrapQueryOptions,
  fetchWorkspaceUpgradeStatus,
  useWorkspaceAgentsQuery,
  useWorkspaceAppVersionQuery,
  useWorkspaceBootstrapConfigQuery,
  useWorkspaceBootstrapQuery,
  useWorkspaceHubTemplatesQuery,
  useWorkspaceManagerProfileQuery,
  useWorkspaceUpgradeStatusQuery,
  workspaceQueryKeys,
} from "csgclaw-ui/internal/hooks/workspace/workspaceQueries.ts";
import { fetchHubTemplates } from "csgclaw-ui/internal/api/hub.ts";
import type { AgentLike, AgentProfileLike } from "csgclaw-ui/internal/models/agents.ts";
import type { IMData } from "csgclaw-ui/internal/models/conversations.ts";
import type { HubTemplate } from "csgclaw-ui/internal/models/hubWorkspace.ts";
import type { UpgradeStatus } from "csgclaw-ui/internal/models/upgradeStatus.ts";
import type { WorkspaceQueryData } from "./types";
import { useWorkspaceUiStore } from "./workspaceUiStore";
import { useWorkspaceModelProviderCatalog } from "./useWorkspaceModelProviderCatalog";

export function useWorkspaceData() {
  const queryClient = useQueryClient();
  const bootstrapQuery = useWorkspaceBootstrapQuery();
  const bootstrapConfigQuery = useWorkspaceBootstrapConfigQuery();
  const managerProfileQuery = useWorkspaceManagerProfileQuery();
  const agentsQuery = useWorkspaceAgentsQuery();
  const { modelProvidersQuery, refreshWorkspaceModelProviders, checkWorkspaceModelProvider } =
    useWorkspaceModelProviderCatalog();
  const storedHubResourceType = useWorkspaceUiStore((state) => state.selectedHubResourceType);
  const hubTemplatesQuery = useWorkspaceHubTemplatesQuery({
    enabled: storedHubResourceType === "template",
  });
  const appVersionQuery = useWorkspaceAppVersionQuery();
  const upgradeStatusQuery = useWorkspaceUpgradeStatusQuery();

  const setBootstrapData = useCallback(
    (value: WorkspaceQueryData<IMData | null>) => {
      queryClient.setQueryData<IMData | null>(workspaceQueryKeys.bootstrap(), (current) =>
        typeof value === "function" ? value(current ?? null) : value,
      );
    },
    [queryClient],
  );

  const setManagerProfileData = useCallback(
    (value: WorkspaceQueryData<AgentProfileLike | null>) => {
      queryClient.setQueryData<AgentProfileLike | null>(workspaceQueryKeys.managerProfile(), (current) =>
        typeof value === "function" ? value(current ?? null) : value,
      );
    },
    [queryClient],
  );

  const setAgentsData = useCallback(
    (value: WorkspaceQueryData<AgentLike[]>) => {
      queryClient.setQueryData<AgentLike[]>(workspaceQueryKeys.agents(), (current) =>
        typeof value === "function" ? value(current ?? []) : value,
      );
    },
    [queryClient],
  );

  const setHubTemplatesData = useCallback(
    (value: WorkspaceQueryData<HubTemplate[]>) => {
      queryClient.setQueryData<HubTemplate[]>(workspaceQueryKeys.hubTemplates(), (current) =>
        typeof value === "function" ? value(current ?? []) : value,
      );
      void queryClient.invalidateQueries({ queryKey: [...workspaceQueryKeys.hubTemplates(), "official-and-owned"] });
    },
    [queryClient],
  );

  const setAppVersionData = useCallback(
    (value: WorkspaceQueryData<string>) => {
      queryClient.setQueryData<string>(workspaceQueryKeys.appVersion(), (current) =>
        typeof value === "function" ? value(current ?? "dev") : value,
      );
    },
    [queryClient],
  );

  const setUpgradeStatusData = useCallback(
    (value: WorkspaceQueryData<UpgradeStatus | null>) => {
      queryClient.setQueryData<UpgradeStatus | null>(workspaceQueryKeys.upgradeStatus(), (current) =>
        typeof value === "function" ? value(current ?? null) : value,
      );
    },
    [queryClient],
  );

  const refreshWorkspaceBootstrap = useCallback(async () => {
    try {
      return await queryClient.fetchQuery({ ...workspaceBootstrapQueryOptions(), staleTime: 0 });
    } catch (_) {
      return null;
    }
  }, [queryClient]);

  const refreshWorkspaceBootstrapConfig = useCallback(async () => {
    try {
      const normalized = await fetchWorkspaceBootstrapConfig();
      queryClient.setQueryData(workspaceQueryKeys.bootstrapConfig(), normalized);
      return normalized;
    } catch (_) {
      return null;
    }
  }, [queryClient]);

  const refreshWorkspaceUpgradeStatus = useCallback(async () => {
    try {
      const payload = await fetchWorkspaceUpgradeStatus();
      setUpgradeStatusData(payload);
      return payload;
    } catch (_) {
      return null;
    }
  }, [setUpgradeStatusData]);

  const refreshWorkspaceAppVersion = useCallback(
    async (options: FetchVersionOptions = {}) => {
      const version = await fetchWorkspaceAppVersion(options);
      setAppVersionData(version);
      return version;
    },
    [setAppVersionData],
  );

  const refreshWorkspaceManagerProfile = useCallback(async () => {
    try {
      const profile = await fetchManagerProfile();
      setManagerProfileData(profile);
      return profile;
    } catch (_) {
      return null;
    }
  }, [setManagerProfileData]);

  const refreshWorkspaceAgents = useCallback(
    async (options: FetchAgentsOptions = {}) => {
      const agents = await fetchAgents(options);
      setAgentsData(agents);
      return agents;
    },
    [setAgentsData],
  );

  const refreshWorkspaceHubTemplates = useCallback(async () => {
    const payload = await fetchHubTemplates();
    const templates = Array.isArray(payload) ? payload : [];
    setHubTemplatesData(templates);
    return templates;
  }, [setHubTemplatesData]);

  return {
    queryClient,
    bootstrapQuery,
    bootstrapConfigQuery,
    managerProfileQuery,
    agentsQuery,
    modelProvidersQuery,
    hubTemplatesQuery,
    appVersionQuery,
    upgradeStatusQuery,
    data: bootstrapQuery.data ?? null,
    bootstrapConfig: bootstrapConfigQuery.data ?? null,
    managerProfile: managerProfileQuery.data ?? null,
    agents: agentsQuery.data ?? [],
    agentsLoaded: agentsQuery.isFetched,
    modelProviders: modelProvidersQuery.data ?? null,
    modelProvidersLoaded: modelProvidersQuery.isFetched,
    hubTemplates: hubTemplatesQuery.data ?? [],
    hubLoaded: hubTemplatesQuery.isFetched,
    // Keep an unresolved version distinct from an actual development build.
    appVersion: appVersionQuery.data ?? "",
    upgradeStatus: upgradeStatusQuery.data ?? null,
    setBootstrapData,
    setManagerProfileData,
    setAgentsData,
    setHubTemplatesData,
    setAppVersionData,
    setUpgradeStatusData,
    refreshWorkspaceBootstrap,
    refreshWorkspaceBootstrapConfig,
    refreshWorkspaceUpgradeStatus,
    refreshWorkspaceAppVersion,
    refreshWorkspaceManagerProfile,
    refreshWorkspaceAgents,
    refreshWorkspaceModelProviders,
    checkWorkspaceModelProvider,
    refreshWorkspaceHubTemplates,
  };
}

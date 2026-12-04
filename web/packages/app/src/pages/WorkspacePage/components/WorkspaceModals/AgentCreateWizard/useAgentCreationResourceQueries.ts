import { useQuery } from "@tanstack/react-query";
import { fetchAppResources } from "csgclaw-ui/internal/api/apps.ts";
import {
  useWorkspaceKnowledgeBasesQuery,
  useWorkspaceMCPServersQuery,
  useWorkspaceSkillsQuery,
} from "csgclaw-ui/internal/hooks/workspace/workspaceQueries.ts";

export function useAgentCreationResourceQueries(authenticated: boolean) {
  const skills = useWorkspaceSkillsQuery();
  const mcp = useWorkspaceMCPServersQuery();
  const apps = useQuery({
    queryKey: ["agent-creation", "apps"],
    queryFn: ({ signal }) => fetchAppResources(signal),
  });
  const knowledge = useWorkspaceKnowledgeBasesQuery("", { enabled: authenticated });
  return { skills, mcp, apps, knowledge };
}

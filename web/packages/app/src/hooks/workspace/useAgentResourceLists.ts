import { fetchAgentSkillBatch, fetchAgentMCPBatch } from "csgclaw-ui/internal/api/agentResources.ts";
import { useInfiniteAgentResources } from "csgclaw-ui/internal/hooks/workspace/useInfiniteAgentResources.ts";
import { workspaceQueryKeys } from "csgclaw-ui/internal/hooks/workspace/workspaceQueries.ts";

export function useAgentResourceLists(agentID: string) {
  const skills = useInfiniteAgentResources(
    [...workspaceQueryKeys.agentSkills(agentID), "cursor", "profile"],
    (cursor, signal) => fetchAgentSkillBatch(agentID, cursor, {}, signal),
    Boolean(agentID),
  );
  const mcp = useInfiniteAgentResources(
    [...workspaceQueryKeys.agentMCPServers(agentID), "cursor", "profile", "mcp"],
    (cursor, signal) => fetchAgentMCPBatch(agentID, cursor, signal, "mcp"),
    Boolean(agentID),
  );
  const knowledge = useInfiniteAgentResources(
    [...workspaceQueryKeys.agentMCPServers(agentID), "cursor", "profile", "knowledge"],
    (cursor, signal) => fetchAgentMCPBatch(agentID, cursor, signal, "knowledge"),
    Boolean(agentID),
  );
  return { skills, mcp, knowledge };
}

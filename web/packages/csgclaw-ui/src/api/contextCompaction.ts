import { post } from "./client.js";
import type { CompactionOperation } from "../models/contextCompaction.js";

export function compactRoomContext(
  roomID: string,
  agentIDs: string[],
  requestID: string,
  batch = false,
): Promise<CompactionOperation> {
  return post(`api/v1/rooms/${encodeURIComponent(roomID)}/context:compact`, {
    agent_ids: agentIDs,
    request_id: requestID,
    batch,
  });
}

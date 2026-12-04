import { patch } from "csgclaw-ui/internal/api/client.ts";
import type { IMUser } from "csgclaw-ui/internal/models/conversations.ts";

export type ParticipantResponse = {
  channel_user_ref?: string | null;
  id?: string | null;
  name?: string | null;
  type?: string | null;
};

export function patchCsgclawUserRequest(
  userID: string,
  payload: { avatar?: string; description?: string; locale?: string },
): Promise<IMUser> {
  return patch<IMUser>(`api/v1/channels/csgclaw/users/${encodeURIComponent(userID)}`, payload);
}

import { get, put } from "csgclaw-ui/internal/api/client.ts";
import type { RelayCatalogTarget } from "csgclaw-ui/internal/api/relay.ts";

export type CloudFavorite = RelayCatalogTarget & { added: boolean };

export async function fetchCloudFavorites(): Promise<CloudFavorite[]> {
  return (await get<{ items: CloudFavorite[] }>("api/v1/relay/favorites")).items;
}

export async function updateCloudFavorite(favorite: CloudFavorite & { legacy?: boolean }): Promise<CloudFavorite[]> {
  return (await put<{ items: CloudFavorite[] }>("api/v1/relay/favorites", favorite)).items;
}

import type { CreateProfileInput, ProfileResponse } from "@/types/profile";
import { fetchJson } from "./http";

export async function createProfile(
  payload: CreateProfileInput,
): Promise<ProfileResponse> {
  return fetchJson<ProfileResponse>("/api/profiles", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getProfile(id: string): Promise<ProfileResponse> {
  return fetchJson<ProfileResponse>(`/api/profiles/${encodeURIComponent(id)}`);
}

import type { CreateProfileInput } from "@/types/profile";
import { fetchJson } from "./http";

/** API レスポンスの data の型（ProfileResponse 型とは微妙に異なる） */
export interface ProfileData {
  id: string;
  nickname: string;
  preferences: {
    typography: {
      fontFamily: string;
      fontSize: number;
      fontWeight: number;
      lineHeight: number;
    };
    colors: {
      foreground: string;
      background: string;
    };
  };
  createdAt: string;
  updatedAt: string;
}

export async function createProfile(
  payload: CreateProfileInput,
): Promise<ProfileData> {
  return fetchJson<ProfileData>("/api/profiles", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getProfile(id: string): Promise<ProfileData> {
  return fetchJson<ProfileData>(`/api/profiles/${encodeURIComponent(id)}`);
}

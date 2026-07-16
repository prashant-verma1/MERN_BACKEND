import type { SyncResponse } from "./types";
import { apiPost } from "@/lib/api";

export function syncUser() {
    return apiPost<SyncResponse>("/auth/sync");
}

export function getMe() {
    return apiPost<SyncResponse>("/auth/me");
}
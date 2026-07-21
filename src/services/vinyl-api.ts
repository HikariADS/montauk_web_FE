import { env } from "@/config/env"; import { vinyls } from "@/shared/constants/mock-data"; import type { Vinyl } from "@/shared/types/content"; import { apiClient } from "./api-client";
export async function getVinyl(): Promise<Vinyl[]> { return env.apiUrl ? apiClient<Vinyl[]>("/api/v1/vinyl") : vinyls; }

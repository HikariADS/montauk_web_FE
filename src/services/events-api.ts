import { env } from "@/config/env"; import { events } from "@/shared/constants/mock-data"; import type { EventItem } from "@/shared/types/content"; import { apiClient } from "./api-client";
export async function getEvents(): Promise<EventItem[]> { return env.apiUrl ? apiClient<EventItem[]>("/api/v1/events") : events; }

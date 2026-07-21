import { drinks } from "@/shared/constants/mock-data";
import type { Drink } from "@/shared/types/content";
import { env } from "@/config/env";
import { apiClient } from "./api-client";
export async function getDrinks(): Promise<Drink[]> { return env.apiUrl ? apiClient<Drink[]>("/api/v1/drinks") : drinks; }
export async function getFeaturedDrinks(): Promise<Drink[]> { return env.apiUrl ? apiClient<Drink[]>("/api/v1/drinks/featured") : drinks.slice(0, 3); }

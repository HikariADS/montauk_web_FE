import { env } from "@/config/env"; import { gallery } from "@/shared/constants/mock-data"; import type { GalleryItem } from "@/shared/types/content"; import { apiClient } from "./api-client";
export async function getGallery(): Promise<GalleryItem[]> { return env.apiUrl ? apiClient<GalleryItem[]>("/api/v1/gallery") : gallery; }

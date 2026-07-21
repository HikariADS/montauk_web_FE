import { env } from "@/config/env"; import { apiClient } from "./api-client";
export type ReservationPayload = { name: string; phone: string; email?: string; date: string; time: string; guests: number; note?: string };
export async function createReservation(payload: ReservationPayload) { if (!env.apiUrl) { await new Promise((resolve) => setTimeout(resolve, 700)); return { id: "mock-reservation" }; } return apiClient<{ id: string }>("/api/v1/reservations", { method: "POST", body: JSON.stringify(payload) }); }

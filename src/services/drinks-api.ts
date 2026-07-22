import { drinks } from "@/shared/constants/mock-data";
import type { Drink } from "@/shared/types/content";
import { env } from "@/config/env";
import { apiClient, type PagedResult } from "./api-client";
type ApiDrink={id:string;name:string;price:number;ingredients:string[];flavorNotes:string[];isSignature:boolean;isAvailable:boolean};
const map=(x:ApiDrink):Drink=>({id:x.id,name:x.name,category:x.isSignature?"Signature":"Coffee",price:x.price,ingredients:x.ingredients.join(", "),notes:x.flavorNotes.join(", "),available:x.isAvailable,tone:"amber"});
export async function getDrinks(): Promise<Drink[]> { return env.apiUrl ? (await apiClient<PagedResult<ApiDrink>>("/api/v1/drinks?pageSize=100")).items.map(map) : drinks; }
export async function getFeaturedDrinks(): Promise<Drink[]> { return env.apiUrl ? (await apiClient<PagedResult<ApiDrink>>("/api/v1/drinks/featured")).items.map(map) : drinks.slice(0, 3); }

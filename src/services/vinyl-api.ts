import { env } from "@/config/env"; import { vinyls } from "@/shared/constants/mock-data"; import type { Vinyl } from "@/shared/types/content"; import { apiClient, type PagedResult } from "./api-client";
type ApiVinyl={id:string;title:string;releaseYear:number|null};
export async function getVinyl(): Promise<Vinyl[]> { if(!env.apiUrl)return vinyls;const x=await apiClient<PagedResult<ApiVinyl>>("/api/v1/vinyl?pageSize=100");return x.items.map(i=>({id:i.id,title:i.title,artist:"Montauk selection",year:String(i.releaseYear??"—"),genre:"Vinyl",tone:"blue"})); }
export const getFeaturedVinyl=():Promise<PagedResult<ApiVinyl>>=>apiClient("/api/v1/vinyl/featured");
export const getRecordOfTheWeek=():Promise<ApiVinyl|null>=>apiClient("/api/v1/vinyl/record-of-the-week");
export const getNowPlaying=():Promise<unknown>=>apiClient("/api/v1/vinyl/now-playing");

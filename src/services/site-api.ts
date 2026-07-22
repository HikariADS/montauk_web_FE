import { apiClient } from "./api-client";
export const getSite=():Promise<Record<string,unknown>>=>apiClient("/api/v1/site");
export const getOpeningHours=():Promise<unknown[]>=>apiClient("/api/v1/opening-hours");
export const getHomepageSections=():Promise<unknown[]>=>apiClient("/api/v1/homepage-sections");

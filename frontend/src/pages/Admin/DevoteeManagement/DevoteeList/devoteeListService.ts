import { ApiResponse, get, patch, post } from "../../../../api";
import { DevoteeStatus } from "./devoteeListEnum";

const devoteeListService = {
  listDevotees: async (
    currentPage: number,
    pageSize: number,
    searchFilter: string
  ): Promise<ApiResponse<any>> => {
    const params = new URLSearchParams();
    params.append("currentPage", currentPage.toString());
    params.append("pageSize", pageSize.toString());
    params.append("searchFilter", searchFilter.toString());
    const queryString = params.toString() ? `?${params.toString()}` : "";

    return await post(`/api/v1/admin/devotees/list${queryString}`, {});
  },
  updateStatus: async (
    devoteeId: string,
    status: DevoteeStatus
  ): Promise<ApiResponse<any>> => {
    return await patch("/api/v1/admin/devotees/status", { devoteeId, status });
  },
  getDevotee: async (devoteeId: string): Promise<ApiResponse<any>> => {
    return await get(`/api/v1/admin/devotees/${devoteeId}`);
  },
  exportDevotee: async (value: any): Promise<ApiResponse<any>> => {
    return await get("/api/v1/admin/devotees/devotees/export-excel", { responseType: "blob" });
  },
};

export default devoteeListService;

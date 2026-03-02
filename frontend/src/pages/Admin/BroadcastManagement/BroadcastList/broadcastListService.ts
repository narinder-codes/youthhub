import { String } from "lodash";
import { ApiResponse, get, patch, post } from "../../../../api";
import { BroadcastStatus } from "./broadcastListEnum";

const broadcastListService = {
  listBroadcasts: async (
    currentPage: number,
    pageSize: number,
    searchFilter: string
  ): Promise<ApiResponse<any>> => {
    const params = new URLSearchParams();
    params.append("currentPage", currentPage.toString());
    params.append("pageSize", pageSize.toString());
    params.append("searchFilter", searchFilter.toString());
    const queryString = params.toString() ? `?${params.toString()}` : "";

    return await get(`/api/v1/admin/broadcasts/list${queryString}`, {});
  },
  updateStatus: async (
    broadcastId: string,
    status: BroadcastStatus
  ): Promise<ApiResponse<any>> => {
    return await patch("/api/v1/admin/broadcasts/updateStatus", {
      broadcastId,
      status,
    });
  },
  createBroadcast: async (values: any): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/broadcasts/create", values);
  },
  updateBroadcast: async (values: any): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/broadcasts/update", values);
  },
  getBroadcast: async (broadcastId: string): Promise<ApiResponse<any>> => {
    return await get(`/api/v1/admin/broadcasts/${broadcastId}`);
}
};

export default broadcastListService;

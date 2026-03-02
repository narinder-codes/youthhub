import { String } from "lodash";
import { ApiResponse, get, patch, post, put } from "../../../../api";
import { SevaStatus } from "./sevaListEnum";

const sevaListService = {
  listSeva: async (
    currentPage: number,
    pageSize: number,
    searchFilter: string
  ): Promise<ApiResponse<any>> => {
    const params = new URLSearchParams();
    params.append("currentPage", currentPage.toString());
    params.append("pageSize", pageSize.toString());
    params.append("searchFilter", searchFilter.toString());
    const queryString = params.toString() ? `?${params.toString()}` : "";

    return await get(`/api/v1/admin/seva/list${queryString}`);
  },
  updateStatus: async (
    sevaId: string,
    status: SevaStatus
  ): Promise<ApiResponse<any>> => {
    return await patch("/api/v1/admin/seva/updateStatus", { sevaId, status });
  },
  getSeva: async (sevaId: string): Promise<ApiResponse<any>> => {
    return await get(`/api/v1/admin/seva/${sevaId}`);
  },
  createSeva: async (values: any): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/seva/create", values);
  },
  updateSeva: async (values: any): Promise<ApiResponse<any>> => {
    return await put("/api/v1/admin/seva/update", values);
  },
  listActiveSevas: async (): Promise<ApiResponse<any>> => {
    return await get("/api/v1/admin/seva/listActive");
  },
};

export default sevaListService;

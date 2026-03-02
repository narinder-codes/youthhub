import { ApiResponse, get, patch, post } from "../../../../api";
import { SupportRequestStatus } from "./customerSupportListEnum";

const customerSupportListService = {
  requestList: async (
    currentPage: number,
    pageSize: number,
    searchFilter: string
  ): Promise<ApiResponse<any>> => {
    const params = new URLSearchParams();
    params.append("currentPage", currentPage.toString());
    params.append("pageSize", pageSize.toString());
    params.append("searchFilter", searchFilter.toString());
    const queryString = params.toString() ? `?${params.toString()}` : "";
    return await get(`/api/v1/admin/supportRequests/list${queryString}`);
  },

  updateRequestStatus: async (
    requestId: string,
    status: SupportRequestStatus
  ): Promise<ApiResponse<any>> => {
    return await patch("/api/v1/admin/supportRequests/updateStatus", {
      requestId,
      status,
    });
  },

  replySupportRequest: async (
    supportRequestId: string,
    text: string
  ): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/supportRequests/replySupportRequest", {
      supportRequestId,
      text,
    });
  },
};

export default customerSupportListService;

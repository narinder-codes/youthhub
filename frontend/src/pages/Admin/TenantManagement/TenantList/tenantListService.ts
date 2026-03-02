import { ApiResponse, post, get } from "../../../../api";

const tenantListService = {
  createTenant: async (payload: any): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/tenants/createTenant", payload);
  },

  getTenants: async (
    pazeSize: number,
    currentPage: number,
    searchFilter?: string,
  ): Promise<ApiResponse<any>> => {
    const queryParams = new URLSearchParams();
    queryParams.append("pageSize", pazeSize.toString());
    queryParams.append("currentPage", currentPage.toString());

    if (searchFilter) {
      queryParams.append("searchFilter", searchFilter);
    }

    const queryString = queryParams.toString();
    return await get(`/api/v1/admin/tenants/getTenants?${queryString}`);
  },
};

export default tenantListService;

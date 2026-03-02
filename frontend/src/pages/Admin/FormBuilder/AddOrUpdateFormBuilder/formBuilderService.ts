import { ApiResponse, get, post, del } from "../../../../api";

const formBuilderService = {
  createFormBuilder: async (values: any): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/formBuilder/createFormBuilder", values);
  },

  updateFormBuilder: async (values: any): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/formBuilder/updateFormBuilder", values);
  },
  listFormBuilders: async (params: {
    pagesize: number;
    currentPage: number;
    searchFilter?: string;
  }): Promise<ApiResponse<any>> => {
    const queryParams = new URLSearchParams();

    queryParams.append("pagesize", params.pagesize.toString());
    queryParams.append("currentPage", params.currentPage.toString());

    if (params.searchFilter) {
      queryParams.append("searchFilter", params.searchFilter);
    }

    const queryString = queryParams.toString();
    return await get(
      `/api/v1/admin/formBuilder/listFormBuilders?${queryString}`,
      {},
    );
  },

  updateFormBuilderStatus: async (
    projectId: number,
    status: number,
  ): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/formBuilder/updateFormBuilderStatus", {
      projectId,
      status,
    });
  },
  getFormBuilderByProjectId: async (
    projectId: string,
  ): Promise<ApiResponse<any>> => {
    return await get(
      `/api/v1/admin/formBuilder/getFormBuilderByProjectId/${projectId}`,
      {},
    );
  },

  getAllFormsByProjectId: async (
    projectId: string,
  ): Promise<ApiResponse<any>> => {
    return await get(
      `/api/v1/admin/formBuilder/getAllFormsByProjectId/${projectId}`,
      {},
    );
  },

  deleteForm: async (payload: any): Promise<ApiResponse<any>> => {
    return await post(`/api/v1/admin/formBuilder/deleteForm`, payload);
  },
};

export default formBuilderService;

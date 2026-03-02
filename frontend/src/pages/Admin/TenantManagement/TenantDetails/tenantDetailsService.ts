import { ApiResponse, post, get, del } from "../../../../api";

const tenantDetailsService = {
  createProject: async (payload: any): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/projects/createProject", payload);
  },

  getProjects: async (tenantId: string): Promise<ApiResponse<any>> => {
    return await get(`/api/v1/admin/projects/${tenantId}/getProjects`);
  },

  deleteProject: async (payload: any): Promise<ApiResponse<any>> => {
    return await post(`/api/v1/admin/projects/deleteProject`, payload);
  },
};

export default tenantDetailsService;

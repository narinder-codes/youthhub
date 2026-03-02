import { ApiResponse, post, get, patch, put } from "../../../../api";
import { BlogStatus } from "./blogListEnum";

const blogsListService = {
  getBlogs: async (
    currentPage: number,
    pageSize: number,
    searchFilter?: string
  ): Promise<ApiResponse<any>> => {
    const params = new URLSearchParams();
    params.append("currentPage", currentPage.toString());
    params.append("pageSize", pageSize.toString());
    if (searchFilter) params.append("searchFilter", searchFilter.toString());
    const queryString = params.toString() ? `?${params.toString()}` : "";
    return await get(`/api/v1/admin/blogs/list${queryString}`);
  },
  updateStatus: async (
    blog_id: number,
    status: BlogStatus
  ): Promise<ApiResponse<any>> => {
    return await patch("/api/v1/admin/blogs/updateStatus", {
      blog_id,
      status,
    });
  },
};

export default blogsListService;
